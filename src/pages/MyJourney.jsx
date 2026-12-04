import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, CheckSquare, User } from 'lucide-react';
import Profile from './Profile';
import ProgressDashboard from './ProgressDashboard';
import Checklist from './Checklist';
import useSEO from '@/hooks/useSEO';
import DownloadReturnSummaryButton from '@/components/summary/DownloadReturnSummaryButton';
import LinkedInShareDialog from '@/components/community/LinkedInShareDialog';
import PageHeader from '@/components/brand/PageHeader';

export default function MyJourney() {
  useSEO({
    title: 'My Return-to-Work Journey Dashboard & Checklist',
    description:
      'Track your return-to-work milestones, complete your step-by-step preparation checklist, and download your personalized return summary in one place.',
    path: '/MyJourney',
  });
  const [params] = useSearchParams();
  const requestedTab = params.get('tab');
  const [tab, setTab] = useState(['dashboard', 'checklist', 'profile'].includes(requestedTab) ? requestedTab : 'dashboard');
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        eyebrow="Your return journey"
        title="My Return-to-Work Journey & Progress Hub"
        subtitle="Your progress analytics, preparation checklist, and personal profile all in one place."
        actions={
          <div className="flex flex-wrap gap-2">
            <LinkedInShareDialog />
            <DownloadReturnSummaryButton />
          </div>
        }
      />

      <Tabs value={tab} onValueChange={setTab} className="space-y-6">
        <TabsList className="nv-tabs h-auto">
          <TabsTrigger value="dashboard" className="nv-tab">
            <TrendingUp className="hidden h-4 w-4 sm:block" />
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="checklist" className="nv-tab">
            <CheckSquare className="hidden h-4 w-4 sm:block" />
            Checklist
          </TabsTrigger>
          <TabsTrigger value="profile" className="nv-tab">
            <User className="hidden h-4 w-4 sm:block" />
            My Profile
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard">
          <ProgressDashboard embedded />
        </TabsContent>
        <TabsContent value="checklist">
          <Checklist embedded />
        </TabsContent>
        <TabsContent value="profile">
          <Profile embedded />
        </TabsContent>
      </Tabs>
    </div>
  );
}