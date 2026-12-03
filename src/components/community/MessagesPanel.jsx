import React, { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, ArrowLeft, MessageCircle } from 'lucide-react';
import { format } from 'date-fns';

// Build a stable conversation key from two profile IDs
function convKey(a, b) {
  return [a, b].sort().join('_');
}

function MessageBubble({ msg, myProfileId }) {
  const isMe = msg.sender_profile_id === myProfileId;
  return (
    <div className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-2`}>
      <div className={`max-w-[75%] px-4 py-2 rounded-brand-lg text-sm [overflow-wrap:anywhere] ${isMe ? 'bg-brand-primary text-primary-foreground rounded-br-sm' : 'bg-brand-muted text-brand-text rounded-bl-sm'}`}>
        {!isMe && <p className="text-xs font-semibold text-brand-primary mb-0.5">{msg.sender_display_name}</p>}
        <p>{msg.content}</p>
        <p className={`text-xs mt-1 ${isMe ? 'text-primary-foreground' : 'text-brand-muted-foreground'}`}>
          {format(new Date(msg.created_date), 'h:mm a')}
        </p>
      </div>
    </div>
  );
}

function ConversationView({ myProfile, otherProfile, onBack }) {
  const queryClient = useQueryClient();
  const [text, setText] = useState('');
  const bottomRef = useRef(null);
  const key = convKey(myProfile.id, otherProfile.id);

  const { data: messages = [] } = useQuery({
    queryKey: ['directMessages', key],
    queryFn: () => base44.entities.DirectMessage.filter({ conversation_key: key }, 'created_date', 200),
    // New messages arrive through the subscription below; this slow poll is
    // only a safety net for a dropped live connection.
    refetchInterval: 30_000,
  });

  // Real-time subscription
  useEffect(() => {
    const unsub = base44.entities.DirectMessage.subscribe((event) => {
      if (event.data?.conversation_key === key) {
        queryClient.invalidateQueries({ queryKey: ['directMessages', key] });
        queryClient.invalidateQueries({ queryKey: ['dmConversations'] });
      }
    });
    return unsub;
  }, [key, queryClient]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMutation = useMutation({
    mutationFn: (/** @type {string} */ draft) => base44.entities.DirectMessage.create({
      conversation_key: key,
      sender_profile_id: myProfile.id,
      sender_display_name: myProfile.display_name,
      content: draft.trim(),
    }),
    onSuccess: (_, /** @type {string} */ draft) => {
      setText(current => current === draft ? '' : current);
      queryClient.invalidateQueries({ queryKey: ['directMessages', key] });
      queryClient.invalidateQueries({ queryKey: ['dmConversations'] });
    }
  });

  const handleSend = () => {
    if (!text.trim() || sendMutation.isPending) return;
    sendMutation.mutate(text);
  };

  return (
    <div className="nv-card flex flex-col h-[min(600px,75dvh)] overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-brand-border bg-brand-surface">
        <button onClick={onBack} aria-label="Back to conversations" className="nv-btn nv-btn--text nv-btn--icon">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="w-9 h-9 rounded-full bg-brand-secondary flex items-center justify-center text-brand-text font-bold text-sm flex-shrink-0">
          {otherProfile.display_name?.[0]?.toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-brand-text font-semibold text-sm [overflow-wrap:anywhere]">{otherProfile.display_name}</p>
          <p className="text-brand-muted-foreground text-xs">{otherProfile.industry}</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1 bg-brand-background">
        {messages.length === 0 && (
          <div className="text-center py-12 text-brand-muted-foreground">
            <MessageCircle className="h-10 w-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">Send a message to start the conversation!</p>
          </div>
        )}
        {messages.map(msg => <MessageBubble key={msg.id} msg={msg} myProfileId={myProfile.id} />)}
        <div ref={bottomRef} />
      </div>
      <div className="px-4 py-3 border-t border-brand-border bg-brand-surface flex gap-2">
        <Input value={text} onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
          aria-label="Message" placeholder="Type a message…" className="flex-1 min-w-0" />
        <Button onClick={handleSend} disabled={!text.trim() || sendMutation.isPending} aria-label="Send message" size="icon" className="shrink-0">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default function MessagesPanel({ myPeerProfile, allPeers }) {
  const [openConv, setOpenConv] = useState(null); // { myProfile, otherProfile }

  const myProfile = myPeerProfile;

  const matchedProfiles = React.useMemo(() => {
    const results = [];
    if (myPeerProfile) {
      const sentIds = myPeerProfile.connection_requests_sent || [];
      const receivedIds = myPeerProfile.connection_requests_received || [];
      const matchedIds = new Set([...sentIds, ...receivedIds]);
      allPeers.forEach(p => {
        if (matchedIds.has(p.id)) results.push({ profile: p });
      });
    }
    // Deduplicate by profile id
    const seen = new Set();
    return results.filter(r => {
      if (seen.has(r.profile.id)) return false;
      seen.add(r.profile.id);
      return true;
    });
  }, [myPeerProfile, allPeers]);

  // Unread counts per conversation
  const queryClient = useQueryClient();
  const myId = myProfile?.id;
  const conversationKeys = React.useMemo(() => matchedProfiles.map(({ profile }) => convKey(myId, profile.id)), [matchedProfiles, myId]);
  const { data: unreadCounts = {} } = useQuery({
    queryKey: ['dmConversations', myId, conversationKeys],
    queryFn: async () => {
      const { rows } = await base44.entities.DirectMessage.aggregate({
        query: { conversation_key: { $in: conversationKeys }, sender_profile_id: { $ne: myId }, is_read: { $ne: true } },
        groupBy: 'conversation_key',
      });
      return Object.fromEntries(rows.map(row => [row.conversation_key, row.count]));
    },
    enabled: !!myId && conversationKeys.length > 0 && !openConv,
  });
  useEffect(() => {
    if (!myId || !conversationKeys.length || openConv) return;
    return base44.entities.DirectMessage.subscribe(event => {
      if (event.type === 'delete' || conversationKeys.includes(event.data?.conversation_key)) {
        queryClient.invalidateQueries({ queryKey: ['dmConversations', myId] });
      }
    });
  }, [myId, conversationKeys, openConv, queryClient]);
  const getUnread = otherProfile => unreadCounts[convKey(myId, otherProfile.id)] || 0;

  if (openConv) {
    return (
      <ConversationView
        myProfile={openConv.myProfile}
        otherProfile={openConv.otherProfile}
        onBack={() => setOpenConv(null)}
      />
    );
  }

  if (!myProfile) {
    return (
      <div className="text-center py-16 text-brand-muted-foreground">
        <MessageCircle className="h-12 w-12 mx-auto mb-3 opacity-30" />
        <p className="font-medium">No profile yet</p>
        <p className="text-sm mt-1">Join the Peers program to start messaging matched connections.</p>
      </div>
    );
  }

  if (matchedProfiles.length === 0) {
    return (
      <div className="text-center py-16 text-brand-muted-foreground">
        <MessageCircle className="h-12 w-12 mx-auto mb-3 opacity-30" />
        <p className="font-medium">No connections yet</p>
        <p className="text-sm mt-1">Send connection requests in the Peers tab to unlock messaging.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-brand-muted-foreground text-sm">{matchedProfiles.length} connection{matchedProfiles.length !== 1 ? 's' : ''}</p>
      {matchedProfiles.map(({ profile }) => {
        const unread = getUnread(profile);
        return (
          <button
            key={profile.id}
            onClick={() => setOpenConv({ myProfile: myPeerProfile, otherProfile: profile })}
            className="nv-card w-full flex items-center gap-3 px-4 py-3 text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-brand-secondary flex items-center justify-center text-brand-text font-bold flex-shrink-0">
              {profile.display_name?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-brand-text font-semibold text-sm [overflow-wrap:anywhere]">{profile.display_name}</p>
              <p className="text-brand-muted-foreground text-xs [overflow-wrap:anywhere]">{profile.industry} · Peer</p>
            </div>
            {unread > 0 && (
              <span className="bg-brand-primary text-primary-foreground text-xs font-bold rounded-full px-2 py-0.5 flex-shrink-0">
                {unread}
              </span>
            )}
            <Send className="h-4 w-4 text-brand-muted-foreground flex-shrink-0" />
          </button>
        );
      })}
    </div>
  );
}