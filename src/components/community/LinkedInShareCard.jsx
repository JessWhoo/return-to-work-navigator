import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Copy, ExternalLink, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useUserProgress } from '@/hooks/useUserProgress';
import { base44 } from '@/api/base44Client';
import LinkedInIcon from '@/components/community/LinkedInIcon';
import {
  APP_SHARE_URL,
  buildLinkedInComposerUrl,
  getLinkedInTemplates,
} from '@/lib/linkedinShare';

export default function LinkedInShareCard({ initialText = '', compact = false }) {
  const { data: progress } = useUserProgress();
  const templates = useMemo(() => getLinkedInTemplates(progress), [progress]);
  const [selectedId, setSelectedId] = useState(initialText ? 'custom' : 'milestone');
  const [draft, setDraft] = useState(() => initialText || templates[0].text);
  const [includeLink, setIncludeLink] = useState(true);

  const selectTemplate = (tpl) => {
    setSelectedId(tpl.id);
    setDraft(tpl.text);
  };

  const finalPost = useMemo(() => {
    const body = draft.trim();
    if (!body) return '';
    if (!includeLink || body.includes(APP_SHARE_URL)) return body;
    return `${body}\n\n${APP_SHARE_URL}`;
  }, [draft, includeLink]);

  const handleCopy = async () => {
    if (!finalPost) return;
    await navigator.clipboard.writeText(finalPost);
    toast.success('Post copied — ready to paste on LinkedIn.');
    base44.analytics.track({ eventName: 'linkedin_post_copied', properties: { template: selectedId } });
  };

  const handleOpenLinkedIn = async () => {
    if (!finalPost) return;
    try { await navigator.clipboard.writeText(finalPost); } catch { /* clipboard optional */ }
    window.open(buildLinkedInComposerUrl(finalPost), '_blank', 'noopener,noreferrer');
    toast.success('Opened LinkedIn with your draft (also copied to clipboard).');
    base44.analytics.track({ eventName: 'linkedin_share_opened', properties: { template: selectedId } });
  };

  const content = (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Post starters">
        {templates.map((tpl) => (
          <button
            key={tpl.id}
            type="button"
            aria-pressed={selectedId === tpl.id}
            onClick={() => selectTemplate(tpl)}
            className={`nv-btn nv-btn--sm !whitespace-normal ${selectedId === tpl.id ? '' : 'nv-btn--outline'}`}
          >
            {tpl.label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="linkedin-post-draft" className="block text-sm font-semibold text-brand-text">
          Customize your post (optional)
        </label>
        <Textarea
          id="linkedin-post-draft"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={5}
          placeholder="Write what you'd like to share with your network…"
          className="nv-input text-sm"
        />
      </div>

      <label className="flex items-center gap-2.5 text-sm text-brand-text cursor-pointer select-none">
        <input
          type="checkbox"
          checked={includeLink}
          onChange={(e) => setIncludeLink(e.target.checked)}
          className="h-4 w-4 accent-brand-primary rounded"
        />
        <span>Include link to Return to Work Navigator</span>
      </label>

      <p className="flex items-start gap-2 rounded-brand bg-brand-muted px-3 py-2.5 text-xs text-brand-muted-foreground">
        <ShieldCheck className="h-4 w-4 shrink-0 text-brand-primary mt-0.5" aria-hidden="true" />
        <span>
          Completely optional. Nothing posts automatically—you review and edit everything in LinkedIn before publishing, and medical details are never included.
        </span>
      </p>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <Button onClick={handleOpenLinkedIn} disabled={!finalPost} className="flex-1 !whitespace-normal">
          <LinkedInIcon className="h-4 w-4" />
          Open on LinkedIn
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
        <Button variant="outline" onClick={handleCopy} disabled={!finalPost} className="!whitespace-normal">
          <Copy className="h-4 w-4" />
          Copy text
        </Button>
      </div>
    </div>
  );

  if (compact) return content;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-brand-text text-lg flex items-center gap-2">
          <LinkedInIcon className="h-5 w-5 text-brand-primary" />
          Share Your Journey on LinkedIn
        </CardTitle>
        <p className="text-sm text-brand-muted-foreground">
          Optionally share a return-to-work milestone or invite peers to connect—at your own pace and comfort level.
        </p>
      </CardHeader>
      <CardContent>{content}</CardContent>
    </Card>
  );
}