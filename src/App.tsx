import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { useLanguage } from "./i18n/useLanguage";
import { SiteNavbar } from "./components/site/SiteNavbar";
import NotFound from "./pages/NotFound";

const HomePage = lazy(() => import("./pages/HomePage"));
const DeployPage = lazy(() => import("./pages/DeployPage"));
const IntegratePage = lazy(() => import("./pages/IntegratePage"));
const DocsPage = lazy(() => import("./pages/DocsPage"));
const ChangelogPage = lazy(() => import("./pages/ChangelogPage"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function RouteFallback() {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
      {t.common.loading}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ScrollToTop />
      <SiteNavbar />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/zh" element={<HomePage />} />
          <Route path="/en" element={<HomePage />} />

          <Route path="/deploy" element={<DeployPage />} />
          <Route path="/zh/deploy" element={<DeployPage />} />
          <Route path="/en/deploy" element={<DeployPage />} />

          <Route path="/integrate" element={<IntegratePage />} />
          <Route path="/zh/integrate" element={<IntegratePage />} />
          <Route path="/en/integrate" element={<IntegratePage />} />

          <Route path="/docs" element={<DocsPage />} />
          <Route path="/zh/docs" element={<DocsPage />} />
          <Route path="/en/docs" element={<DocsPage />} />

          <Route path="/changelog" element={<ChangelogPage />} />
          <Route path="/changelog/:version" element={<ChangelogPage />} />
          <Route path="/zh/changelog" element={<ChangelogPage />} />
          <Route path="/zh/changelog/:version" element={<ChangelogPage />} />
          <Route path="/en/changelog" element={<ChangelogPage />} />
          <Route path="/en/changelog/:version" element={<ChangelogPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </LanguageProvider>
  );
}
