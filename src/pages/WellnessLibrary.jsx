import React, { useMemo, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search, X, Loader2, Plus, MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import WellnessResourceCard from '@/components/wellness/WellnessResourceCard';
import LibraryErrorPanel from '@/components/wellness/LibraryErrorPanel';
import AddWellnessResourceDialog from '@/components/wellness/AddWellnessResourceDialog';
import WellnessResourceFeedbackDialog from '@/components/wellness/WellnessResourceFeedbackDialog';
import { useWellnessLibrary } from '@/hooks/useWellnessLibrary';
import { useAuth } from '@/lib/AuthContext';
import PageHeader from '@/components/brand/PageHeader';
import useSEO from '@/hooks/useSEO';
import { MOMENTS } from '@/components/wellbeing/momentsData';

// Guides are grouped by the moment they help with, not by clinical category.
const CORE_WELLNESS_GUIDES = [
  {
    id: 'fatigue-pacing',
    moment: 'When the day runs out of energy',
    topics: ['fatigue_management', 'sleep_rest'],
    title: 'Managing Cancer-Related Fatigue & Energy Pacing at Work',
    summary:
      'Schedule demanding cognitive tasks during your peak morning energy window, take 5-minute restorative micro-breaks every 90 minutes, and use a phased part-time schedule during your first month back.',
    to: '/WellbeingHub?tab=energy',
    cta: 'Open energy tracker',
  },
  {
    id: 'cognitive-fog',
    moment: 'When focus slips',
    topics: ['workplace_accommodations', 'fatigue_management'],
    title: 'Practical Strategies for Chemo Brain & Memory Changes',
    summary:
      'Request written meeting agendas and follow-up action items, work from a quiet or remote environment for deep-focus projects, and use single-tasking checklists to reduce cognitive overload.',
    to: '/ChemoBrainGuide',
    cta: 'Read the guide',
  },
  {
    id: 'emotional-readiness',
    moment: 'When it feels like too much',
    topics: ['emotional_wellbeing'],
    title: 'Navigating Return-to-Work Anxiety & Coworker Boundaries',
    summary:
      'Prepare a short, comfortable 1-sentence script for coworker check-ins, practice box breathing before high-stakes supervisor meetings, and lean on oncology social workers or peer support groups.',
    to: '/WellbeingHub?tab=emotional',
    cta: 'Open emotional support',
  },
  {
    id: 'sleep-nutrition',
    moment: 'Your first week back',
    topics: ['sleep_rest', 'nutrition_movement'],
    title: 'Restorative Sleep & Desk Nutrition for Sustained Stamina',
    summary:
      'Keep protein-rich snacks and hydration at your workstation, protect a consistent wind-down routine after workdays, and incorporate gentle 10-minute walks to counter treatment stiffness.',
    to: '/WellbeingHub?tab=energy',
    cta: 'Open energy & rest',
  },
];

export default function WellnessLibrary({ embedded = false }) {
  useSEO({
    title: 'Return-to-Work Moments: Fatigue, Focus & Well-Being Support',
    description:
      'Find the support that matches the moment you are in: your first week back, a day that runs out of energy, focus that slips, asking for what you need, or a day that feels like too much.',
    path: '/WellnessLibrary',
    enabled: !embedded,
  });
  const { isAuthenticated, user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [search, setSearch] = useState('');
  const [momentId, setMomentId] = useState('all');
  const [addOpen, setAddOpen] = useState(false);
  const [feedbackResource, setFeedbackResource] = useState(null);

  // The library is browsed by return-to-work moment, not by clinical topic.
  const moment = MOMENTS.find((m) => m.id === momentId) || null;

  const {
    data, isLoading, isError, refetch, isRefetching,
    fetchNextPage, hasNextPage, isFetchingNextPage,
  } = useWellnessLibrary(moment?.topics || []);

  const resources = useMemo(() => data?.pages.flatMap((p) => p.resources) ?? [], [data]);
  const ratingStats = useMemo(() => {
    const map = {};
    data?.pages.forEach((p) => p.ratings.forEach((r) => { map[r.resource_id] = r; }));
    return map;
  }, [data]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return resources;
    return resources.filter((r) =>
      [r.title, r.summary, r.source, r.topic].join(' ').toLowerCase().includes(q),
    );
  }, [resources, search]);

  const guides = moment
    ? CORE_WELLNESS_GUIDES.filter((guide) => guide.topics.some((t) => moment.topics.includes(t)))
    : CORE_WELLNESS_GUIDES;

  // Keep the newly added resource visible: if the active topic filter excludes
  // it, fall back to All Topics.
  const handleResourceAdded = (resource) => {
    if (moment && !moment.topics.includes(resource?.topic)) setMomentId('all');
  };

  // Feedback is saved to the signed-in account, so visitors sign in first.
  const openResourceFeedback = (resource) => {
    if (!isAuthenticated) {
      base44.auth.redirectToLogin(window.location.pathname);
      return;
    }
    setFeedbackResource(resource);
  };


  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {!embedded && (
        <PageHeader
          eyebrow="Wellness Library"
          title="Find Support for the Moment You're In"
          subtitle="Pick the return-to-work moment that sounds like your week — the first days back, a day that runs out of energy, focus that slips, asking for what you need — and get the tools and trusted resources that answer it."
        />
      )}

      {/* Search + moment filters */}
      <Card>
        <CardContent className="p-5">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by situation (e.g. fatigue, FMLA, telling my manager)..."
              className="nv-input h-12 pl-12 pr-12 text-base"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-pill p-1.5 hover:bg-brand-muted"
                aria-label="Clear search"
              >
                <X className="h-4 w-4 text-brand-muted-foreground" />
              </button>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMomentId('all')}
              aria-pressed={momentId === 'all'}
              className={`nv-btn nv-btn--sm ${momentId === 'all' ? 'nv-btn--secondary' : 'nv-btn--outline'}`}
            >
              All moments
            </button>
            {MOMENTS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMomentId(m.id)}
                aria-pressed={momentId === m.id}
                className={`nv-btn nv-btn--sm ${momentId === m.id ? 'nv-btn--secondary' : 'nv-btn--outline'}`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div className="mt-4">
            <Link
              to="/MyFeedback"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary underline underline-offset-2"
            >
              <MessageSquare className="h-4 w-4" />
              My saved feedback
            </Link>
          </div>
          {isAdmin && (
            <div className="mt-4 border-t border-brand-border pt-4">
              <Button onClick={() => setAddOpen(true)} className="w-full sm:w-auto">
                <Plus className="h-4 w-4" />
                Add resource
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* The chosen moment: what it feels like, and the tools that act on it */}
      {moment && (
        <Card className="nv-card--sage">
          <CardContent className="space-y-3 p-5">
            <p className="nv-eyebrow nv-eyebrow--primary">The moment</p>
            <h2 className="font-heading text-xl font-bold text-brand-text">{moment.label}</h2>
            <p className="text-sm text-brand-muted-foreground leading-relaxed">{moment.description}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {moment.actions.map((action) => (
                <Button key={action.to} asChild variant="outline" size="sm">
                  <Link to={action.to}>
                    {action.label}
                    <ArrowRight className="h-4 w-4 ml-1" aria-hidden="true" />
                  </Link>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Moment-relevant guides (rendered for readers and crawlers) */}
      {guides.length > 0 && (
        <section aria-label="Return-to-work moment guides" className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {guides.map((guide) => (
            <Card key={guide.id} className="nv-card--muted">
              <CardContent className="p-5 space-y-2">
                <span className="nv-eyebrow nv-eyebrow--primary">{guide.moment}</span>
                <h2 className="font-heading text-lg font-bold text-brand-text">{guide.title}</h2>
                <p className="text-sm text-brand-muted-foreground leading-relaxed">{guide.summary}</p>
                <Button asChild variant="outline" size="sm" className="mt-2 w-fit">
                  <Link to={guide.to}>
                    {guide.cta}
                    <ArrowRight className="h-4 w-4 ml-1" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>
      )}

      {/* Results */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-border border-t-brand-primary" />
        </div>
      ) : isError ? (
        <LibraryErrorPanel onRetry={() => refetch()} retrying={isRefetching} />
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Search className="mx-auto mb-3 h-10 w-10 text-brand-muted-foreground" />
            <h3 className="font-heading text-lg font-bold text-brand-text">No resources found</h3>
            <p className="mt-1 text-sm text-brand-muted-foreground">
              Try another search term or moment{hasNextPage ? ', or load more resources below' : ''}.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((resource) => {
            const stats = ratingStats[resource.id];
            return (
              <WellnessResourceCard
                key={resource.id}
                resource={resource}
                avgRating={stats?.average || 0}
                ratingCount={stats?.count || 0}
                myRating={stats?.my_rating || 0}
                myNote={stats?.my_note || ''}
                onFeedback={openResourceFeedback}
              />
            );
          })}
        </div>
      )}

      {!isLoading && !isError && hasNextPage && (
        <div className="flex justify-center pt-2">
          <Button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            variant="outline"
          >
            {isFetchingNextPage && <Loader2 className="h-4 w-4 animate-spin" />}
            Load more resources
          </Button>
        </div>
      )}

      <AddWellnessResourceDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onCreated={handleResourceAdded}
      />

      {feedbackResource && (
        <WellnessResourceFeedbackDialog
          key={feedbackResource.id}
          resource={feedbackResource}
          open
          onOpenChange={(open) => { if (!open) setFeedbackResource(null); }}
        />
      )}
    </div>
  );
}