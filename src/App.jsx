import { useEffect, useState } from 'react';
import './App.css'
import { Toaster } from "@/components/ui/toaster"
import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import VisualEditAgent from '@/lib/VisualEditAgent'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import SessionExpiredNotice from '@/components/SessionExpiredNotice';
import { installUnauthorizedMonitor } from '@/lib/sessionGuard';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { Suspense } from 'react';
import { lazyPage } from '@/lib/lazyPage';
const [Checklist, Roadmap, NavigatorMethod, LegalRightsChecklist, DisclosureGuide, ExpertAdvice, CommunityGuidelines, Login, Register, ForgotPassword, ResetPassword, Mfa, ThankYou, Blog, MyFeedback, EmergencyContacts, PrivacySecurity, AccommodationWorksheet, LegalDirectory, LegalRightsAdvisor, AccommodationLetterGenerator, ToolEngagementDashboard, ManagerGuide, ManagerGuideEs, AccommodationsEs, DisclosureGuideEs, AccommodationTemplates, ChemoBrainGuide, ForClinics] =
  'Checklist Roadmap NavigatorMethod LegalRightsChecklist DisclosureGuide ExpertAdvice CommunityGuidelines Login Register ForgotPassword ResetPassword Mfa ThankYou Blog MyFeedback EmergencyContacts PrivacySecurity AccommodationWorksheet LegalDirectory LegalRightsAdvisor AccommodationLetterGenerator ToolEngagementDashboard ManagerGuide ManagerGuideEs AccommodationsEs DisclosureGuideEs AccommodationTemplates ChemoBrainGuide ForClinics'.split(' ').map(lazyPage);

// Pages that were duplicated as standalone routes and inside a hub. They now
// live only in their hub tab, and the old address redirects there.
const MERGED_PAGES = {
  CommunityHub: '/ExpertAdvice?tab=forum',
  ProgressDashboard: '/MyJourney?tab=dashboard',
  Profile: '/MyJourney?tab=profile',
  Communication: '/CommunicationToolkit?tab=templates',
  EmployerEmailGenerator: '/CommunicationToolkit?tab=email',
  MeetingPrep: '/CommunicationToolkit?tab=meeting',
  ReturnPlanning: '/CareerHub?tab=planning',
  JobBoards: '/CareerHub?tab=jobs',
  EnergyManagement: '/WellbeingHub?tab=energy',
  EmotionalSupport: '/WellbeingHub?tab=emotional',
};
import GoogleAdsSignupTracking from '@/components/analytics/GoogleAdsSignupTracking';
import CookieConsentBanner from '@/components/privacy/CookieConsentBanner';
import { CONSENT_EVENT, readCookieConsent } from '@/lib/cookieConsent';

if (typeof document !== 'undefined' && !window.__gads_loaded) {
    window.__gads_loaded = true;
    window.dataLayer = window.dataLayer || [];
    const inIframe = (() => { try { return window.self !== window.top; } catch { return true; } })();
    window.gtag = function gtag() {
        window.dataLayer.push(arguments);
        if (inIframe) {
            try {
                const args = Array.prototype.slice.call(arguments);
                const cmd = args[0];
                window.parent.postMessage({
                    type: 'base44_gtag_event',
                    event: {
                        source: 'gtag',
                        timestamp: new Date().toLocaleTimeString(),
                        command: cmd,
                        params: args.slice(1),
                        type: cmd === 'event' ? (args[1] || 'event') : cmd,
                    },
                }, '*');
            } catch { /* relay must not break gtag */ }
        }
    };
    const s = document.createElement('script');
    s.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18498327009';
    s.async = true;
    s.onerror = () => {};
    document.head.appendChild(s);
    // The shared document head initializes dataLayer once for GTM and Google Ads.
    window.gtag('config', 'AW-18498327009', { send_page_view: false });
}

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}><Suspense fallback={<p role="status">Loading page…</p>}>{children}</Suspense></Layout>
  : <>{children}</>;

const AuthenticatedApp = () => {
  const { authError } = useAuth();

  // Handle authentication errors — only the "not registered" case shows a
  // dedicated screen. Missing auth is ignored so the app is fully browsable
  // without signing in, and routes render immediately on first paint so the
  // pre-rendered HTML for every route contains the full page content.
  if (authError && authError.type === 'user_not_registered') {
    return <UserNotRegisteredError />;
  }

  // Render the main app
  return (
    <Routes>
      {/* ------- Public routes (no auth required) ------- */}
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/mfa" element={<Mfa />} />
      <Route
        path="/ThankYou"
        element={
          <LayoutWrapper currentPageName="ThankYou">
            <ThankYou />
          </LayoutWrapper>
        }
      />
      <Route
        path="/PrivacySecurity"
        element={
          <LayoutWrapper currentPageName="PrivacySecurity">
            <PrivacySecurity />
          </LayoutWrapper>
        }
      />
      <Route
        path="/Blog"
        element={
          <LayoutWrapper currentPageName="Blog">
            <Blog />
          </LayoutWrapper>
        }
      />
      <Route
        path="/emergency-contacts"
        element={
          <LayoutWrapper currentPageName="EmergencyContacts">
            <EmergencyContacts />
          </LayoutWrapper>
        }
      />
      <Route
        path="/DisclosureGuide"
        element={
          <LayoutWrapper currentPageName="DisclosureGuide">
            <DisclosureGuide />
          </LayoutWrapper>
        }
      />
      <Route path="/WellnessLibrary" element={<Navigate to="/WellbeingHub?tab=resources" replace />} />
      <Route path="/ResourceLibrary" element={<Navigate to="/WellbeingHub?tab=resources" replace />} />
      <Route
        path="/ExpertAdvice"
        element={
          <LayoutWrapper currentPageName="ExpertAdvice">
            <ExpertAdvice />
          </LayoutWrapper>
        }
      />
      <Route
        path="/CommunityGuidelines"
        element={
          <LayoutWrapper currentPageName="CommunityGuidelines">
            <CommunityGuidelines />
          </LayoutWrapper>
        }
      />
      <Route
        path="/ManagerGuide"
        element={
          <LayoutWrapper currentPageName="ManagerGuide">
            <ManagerGuide />
          </LayoutWrapper>
        }
      />
      <Route
        path="/ManagerGuideEs"
        element={
          <LayoutWrapper currentPageName="ManagerGuideEs">
            <ManagerGuideEs />
          </LayoutWrapper>
        }
      />
      <Route
        path="/AccommodationsEs"
        element={
          <LayoutWrapper currentPageName="AccommodationsEs">
            <AccommodationsEs />
          </LayoutWrapper>
        }
      />
      <Route
        path="/DisclosureGuideEs"
        element={
          <LayoutWrapper currentPageName="DisclosureGuideEs">
            <DisclosureGuideEs />
          </LayoutWrapper>
        }
      />
      <Route
        path="/ForClinics"
        element={
          <LayoutWrapper currentPageName="ForClinics">
            <ForClinics />
          </LayoutWrapper>
        }
      />
      <Route path="/ForClinicsAndNurseNavigators" element={<Navigate to="/ForClinics" replace />} />
      <Route path="/Gamification" element={<Navigate to="/MyJourney" replace />} />
      <Route path="/gamification" element={<Navigate to="/MyJourney" replace />} />
      <Route path="/SymptomAnalysis" element={<Navigate to="/WellbeingHub" replace />} />
      <Route path="/symptomanalysis" element={<Navigate to="/WellbeingHub" replace />} />

      {/* ------- App routes (no sign-in required) ------- */}
      <Route>
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/Home" element={<Navigate to="/" replace />} />
        <Route path="/WellnessResources" element={<Navigate to="/WellbeingHub?tab=resources" replace />} />
        {Object.entries(MERGED_PAGES).map(([path, to]) => (
          <Route key={path} path={`/${path}`} element={<Navigate to={to} replace />} />
        ))}
        {Object.entries(Pages)
          .filter(([path]) => path !== 'Home' && path !== 'Checklist' && !MERGED_PAGES[path])
          .map(([path, Page]) => (
            <Route
              key={path}
              path={`/${path}`}
              element={
                <LayoutWrapper currentPageName={path}>
                  <Page />
                </LayoutWrapper>
              }
            />
          ))}
        <Route
          path="/MyFeedback"
          element={
            <LayoutWrapper currentPageName="MyFeedback">
              <MyFeedback />
            </LayoutWrapper>
          }
        />
        {/* The checklist keeps its own indexable landing page instead of
            redirecting into the My Journey hub, so checklist search intent
            lands on a page that declares /Checklist as canonical. */}
        <Route
          path="/Checklist"
          element={
            <LayoutWrapper currentPageName="Checklist">
              <Checklist />
            </LayoutWrapper>
          }
        />
        <Route
          path="/Roadmap"
          element={
            <LayoutWrapper currentPageName="Roadmap">
              <Roadmap />
            </LayoutWrapper>
          }
        />
        <Route
          path="/NavigatorMethod"
          element={
            <LayoutWrapper currentPageName="NavigatorMethod">
              <NavigatorMethod />
            </LayoutWrapper>
          }
        />
        <Route path="/ExpertQA" element={<Navigate to="/ExpertAdvice?tab=qa" replace />} />
        <Route
          path="/LegalRightsChecklist"
          element={
            <LayoutWrapper currentPageName="LegalRightsChecklist">
              <LegalRightsChecklist />
            </LayoutWrapper>
          }
        />
        <Route
          path="/LegalRightsAdvisor"
          element={
            <LayoutWrapper currentPageName="LegalRightsAdvisor">
              <LegalRightsAdvisor />
            </LayoutWrapper>
          }
        />
        <Route
          path="/LegalDirectory"
          element={
            <LayoutWrapper currentPageName="LegalDirectory">
              <LegalDirectory />
            </LayoutWrapper>
          }
        />
        <Route
          path="/AccommodationWorksheet"
          element={
            <LayoutWrapper currentPageName="AccommodationWorksheet">
              <AccommodationWorksheet />
            </LayoutWrapper>
          }
        />
        <Route
          path="/AccommodationTemplates"
          element={
            <LayoutWrapper currentPageName="AccommodationTemplates">
              <AccommodationTemplates />
            </LayoutWrapper>
          }
        />
        <Route
          path="/ChemoBrainGuide"
          element={
            <LayoutWrapper currentPageName="ChemoBrainGuide">
              <ChemoBrainGuide />
            </LayoutWrapper>
          }
        />
        <Route
          path="/AccommodationLetterGenerator"
          element={
            <LayoutWrapper currentPageName="AccommodationLetterGenerator">
              <AccommodationLetterGenerator />
            </LayoutWrapper>
          }
        />
        <Route
          path="/ToolEngagementDashboard"
          element={
            <LayoutWrapper currentPageName="ToolEngagementDashboard">
              <ToolEngagementDashboard />
            </LayoutWrapper>
          }
        />
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {
  const [trackingAllowed, setTrackingAllowed] = useState(false);
  useEffect(() => {
    const syncConsent = event => setTrackingAllowed(event.detail === 'granted');
    setTrackingAllowed(readCookieConsent() === 'granted');
    window.addEventListener(CONSENT_EVENT, syncConsent);
    return () => window.removeEventListener(CONSENT_EVENT, syncConsent);
  }, []);
  // Catch any 401 that no caller handled, wherever it surfaces.
  useEffect(() => {
    installUnauthorizedMonitor();
  }, []);

  return (
    <AuthProvider>
      <CookieConsentBanner />
      {trackingAllowed && <GoogleAdsSignupTracking />}
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <SessionExpiredNotice />
          <Suspense fallback={<p role="status">Loading page…</p>}><AuthenticatedApp /></Suspense>
        </Router>
        <Toaster />
        <SonnerToaster theme="light" richColors position="top-center" />
        <VisualEditAgent />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App