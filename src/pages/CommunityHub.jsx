import React from 'react';
import { Link } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { FileText, Bookmark, MessageCircle, ArrowRight, Sparkles, Users } from 'lucide-react';
import ProgressReportTab from '../components/community/ProgressReportTab';
import SharedResourcesTab from '../components/community/SharedResourcesTab';
import PeerConnectionsTab from '../components/community/PeerConnectionsTab';
import LinkedInShareCard from '../components/community/LinkedInShareCard';
import LinkedInIcon from '../components/community/LinkedInIcon';
import useSEO from '@/hooks/useSEO';
import PageHeader from '@/components/brand/PageHeader';

const COMMUNITY_LINKS = [
  {
    to: '/ExpertAdvice',
    icon: Sparkles,
    eyebrow: 'Expert guidance',
    title: 'Expert Advice & Answers',
    text: 'Professional tips on workplace adjustments and career conversations, plus real survivor questions answered by attorneys and oncology pros.',
  },
  {
    to: '/ExpertAdvice?tab=forum',
    icon: MessageCircle,
    eyebrow: 'Peer support',
    title: 'Community Forum',
    text: 'Ask a question, share what worked for you, and talk with other cancer survivors facing the same return-to-work decisions.',
  },
];

export default function CommunityHub() {
  useSEO({
    title: 'Cancer Survivor Return-to-Work Peer Community Hub',
    description:
      'Connect with fellow cancer survivors navigating the return to work, share progress milestones, exchange vetted resources, and ask expert questions.',
    path: '/CommunityHub',
  });
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <PageHeader
        center
        eyebrow="Community"
        title="Cancer Survivor Return-to-Work Community Hub"
        subtitle="You're not alone on this journey. Connect with peers, share your story, and find strength together."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {COMMUNITY_LINKS.map(({ to, icon: Icon, eyebrow, title, text }) => (
          <Link key={to} to={to} className="nv-resource">
            <div className="nv-media" />
            <div className="nv-body">
              <span className="nv-eyebrow nv-eyebrow--primary">{eyebrow}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="nv-meta flex items-center gap-1.5 font-semibold text-brand-primary">
                <Icon className="h-4 w-4" />
                Open
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <Tabs defaultValue="peers">
        <TabsList aria-label="Community tools" className="nv-tabs h-auto">
          <TabsTrigger value="peers" className="nv-tab">
            <Users className="h-4 w-4" />
            <span>Peers</span>
          </TabsTrigger>
          <TabsTrigger value="linkedin" className="nv-tab">
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </TabsTrigger>
          <TabsTrigger value="report" className="nv-tab">
            <FileText className="h-4 w-4" />
            <span>Progress</span>
          </TabsTrigger>
          <TabsTrigger value="resources" className="nv-tab">
            <Bookmark className="h-4 w-4" />
            <span>Resources</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="peers"><PeerConnectionsTab /></TabsContent>
        <TabsContent value="linkedin" className="mt-4"><LinkedInShareCard /></TabsContent>
        <TabsContent value="report"><ProgressReportTab /></TabsContent>
        <TabsContent value="resources"><SharedResourcesTab /></TabsContent>
      </Tabs>
    </div>
  );
}