import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation, Navigate, useParams } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import { HomePortal } from './pages/HomePortal';
import { ForJukuPage } from './pages/ForJukuPage';
import { ServiceDetailScholarly } from './pages/v2/ServiceDetailScholarly';
import { BusinessLawScholarly } from './pages/v2/BusinessLawScholarly';
import { PrivacyPolicyScholarly } from './pages/v2/PrivacyPolicyScholarly';
import { LogoPreview } from './pages/v2/LogoPreview';
import { CaseStudyYsKokugo } from './pages/v2/CaseStudyYsKokugo';
import { GuideIndexScholarly } from './pages/v2/GuideIndexScholarly';
import { GuideArticleScholarly } from './pages/v2/GuideArticleScholarly';
import { GaOptout } from './pages/v2/GaOptout';
import { usePageTracking } from './hooks/usePageTracking';

function PageTracker() {
  usePageTracking();
  return null;
}

function StandaloneLayout() {
  return <Outlet />;
}

function ScholarlyTheme() {
  // Scholarly Navy is now the only theme — apply site-wide on client.
  const location = useLocation();
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'scholarly');
  }, [location.pathname]);
  return null;
}

function RedirectV2Service() {
  const { slug = '' } = useParams();
  return <Navigate to={`/service/${slug}`} replace />;
}

export function AppRoutes() {
  return (
    <>
      <PageTracker />
      <ScrollToTop />
      <ScholarlyTheme />
      <Routes>
        <Route element={<StandaloneLayout />}>
          {/* Main Dual-Axis Portal: Parents & Students (/) + Juku Hub (/for-juku) */}
          <Route path="/" element={<HomePortal />} />
          <Route path="/for-juku" element={<ForJukuPage />} />
          <Route path="/service/school-support" element={<Navigate to="/service/consulting" replace />} />
          <Route path="/service/freelance-support" element={<Navigate to="/service/consulting" replace />} />
          <Route path="/service/ai-consulting" element={<Navigate to="/service/consulting" replace />} />
          <Route path="/service/:slug" element={<ServiceDetailScholarly />} />
          <Route path="/business-law" element={<BusinessLawScholarly />} />
          <Route path="/privacypolicy" element={<PrivacyPolicyScholarly />} />
          <Route path="/logo-preview" element={<LogoPreview />} />
          <Route path="/works/ys-kokugo" element={<CaseStudyYsKokugo />} />
          <Route path="/guide" element={<GuideIndexScholarly />} />
          <Route path="/guide/:slug" element={<GuideArticleScholarly />} />
          <Route path="/ga-optout" element={<GaOptout />} />

          {/* Backward-compatibility: legacy /v2 prefix → root */}
          <Route path="/v2" element={<Navigate to="/" replace />} />
          <Route path="/v2/service/:slug" element={<RedirectV2Service />} />
          <Route path="/v2/business-law" element={<Navigate to="/business-law" replace />} />
          <Route path="/v2/privacypolicy" element={<Navigate to="/privacypolicy" replace />} />
          <Route path="/v2/logo-preview" element={<Navigate to="/logo-preview" replace />} />
        </Route>
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
