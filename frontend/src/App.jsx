import React, { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { OrganizationProvider } from "./context/OrganizationContext";
import CorporateLayout from "./components/layout/CorporateLayout";
import RequireAuth from "./components/auth/RequireAuth";
import RequirePlatformPermission from "./components/auth/RequirePlatformPermission";
import RequireOrganizationPermission from "./components/auth/RequireOrganizationPermission";
import RouteMetadata from "./components/seo/RouteMetadata";
import Analytics from "./components/analytics/Analytics";
import { LoadingState } from "./components/ui/States";
import { ORGANIZATION_PERMISSIONS, PLATFORM_PERMISSIONS } from "./lib/permissions";
import MattSessionBoundary from "./components/matt/MattSessionBoundary";

const ProductionLayout = lazy(() => import("./components/layout/ProductionLayout"));
const DemoShell = lazy(() => import("./components/layout/DemoShell"));
const CorporateHome = lazy(() => import("./routes/CorporateHome"));
const Login = lazy(() => import("./routes/Login"));
const PlaceholderPage = lazy(() => import("./routes/PlaceholderPage"));
const Product = lazy(() => import("./routes/Product"));
const AviationCommercial = lazy(() => import("./routes/AviationCommercial"));
const HowItWorks = lazy(() => import("./routes/HowItWorks"));
const Security = lazy(() => import("./routes/Security"));
const RequestDemo = lazy(() => import("./routes/RequestDemo"));
const PrivacyPage = lazy(() => import("./routes/LegalPages").then((module) => ({ default: module.PrivacyPage })));
const LegalPage = lazy(() => import("./routes/LegalPages").then((module) => ({ default: module.LegalPage })));
const Scenarios = lazy(() => import("./routes/Scenarios"));
const Enterprise = lazy(() => import("./routes/Enterprise"));
const Solutions = lazy(() => import("./routes/Solutions"));
const About = lazy(() => import("./routes/About"));
const Resources = lazy(() => import("./routes/Resources"));
const BlogIndex = lazy(() => import("./routes/Blog").then((module) => ({ default: module.BlogIndex })));
const BlogArticle = lazy(() => import("./routes/Blog").then((module) => ({ default: module.BlogArticle })));
const BlogAuthor = lazy(() => import("./routes/Blog").then((module) => ({ default: module.BlogAuthor })));
const BlogCMS = lazy(() => import("./routes/BlogCMS"));
const AdminCommandCentre = lazy(() => import("./routes/AdminCommandCentre"));
const Intelligence = lazy(() => import("./routes/Intelligence"));
const ProductionDashboard = lazy(() => import("./routes/ProductionDashboard"));
const ProductionContracts = lazy(() => import("./routes/ProductionContracts"));
const ProductionUpload = lazy(() => import("./routes/ProductionUpload"));
const ProductionIntelligence = lazy(() => import("./routes/ProductionIntelligence"));
const ContractWorkspace = lazy(() => import("./routes/ContractWorkspace"));
const ProductionLiveTracking = lazy(() => import("./routes/ProductionLiveTracking"));
const CommercialIntelligenceBoundary = lazy(() => import("./routes/CommercialIntelligenceBoundary"));
const DemoDashboard = lazy(() => import("./routes/demo/DemoDashboard"));
const DemoContracts = lazy(() => import("./routes/demo/DemoContracts"));
const DemoUpload = lazy(() => import("./routes/demo/DemoUpload"));
const DemoWorkspace = lazy(() => import("./routes/demo/DemoWorkspace"));
const DemoLiveTracking = lazy(() => import("./routes/demo/AviationIntelligenceMap"));
const DemoIntelligence = lazy(() => import("./routes/demo/DemoIntelligence"));
const AviationContractDemonstration = lazy(() => import("./routes/demo/AviationContractDemonstration"));
const DemoAdmin = lazy(() => import("./routes/demo/DemoAdmin"));
const Matt = lazy(() => import("./routes/Matt"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      window.requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }));
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function NonDemoAnalytics() {
  const { pathname } = useLocation();
  return /^\/(?:demo|app)(?:\/|$)/i.test(pathname) ? null : <Analytics />;
}

export default function App() {
  const isCommercialIntelligenceHost = window.location.hostname.toLowerCase() === "intelligence.operionos.com";
  return (
    <AuthProvider>
      <OrganizationProvider>
        <MattSessionBoundary>
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<div style={{ padding: 32 }}><LoadingState label="Preparing Operion…" /></div>}>
          <Routes>
            <Route element={<CorporateLayout />}>
              <Route path="/" element={isCommercialIntelligenceHost ? <Navigate to="/app/internal/commercial-intelligence" replace /> : <CorporateHome />} />
              <Route path="/product" element={<Product />} />
              <Route path="/platform" element={<Navigate to="/product" replace />} />
              <Route path="/aviation" element={<AviationCommercial />} />
              <Route path="/industries/aviation" element={<Navigate to="/aviation" replace />} />
              <Route path="/scenarios" element={<Scenarios />} />
              <Route path="/enterprise" element={<Enterprise />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route
                path="/industries"
                element={
                  <PlaceholderPage
                    title="Industries"
                    description="Aviation & Aerospace is Operion's first commercial focus. Industry-specific experiences are being prepared for a later phase."
                  />
                }
              />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/security" element={<Security />} />
              <Route path="/request-demo" element={<RequestDemo />} />
              <Route path="/contact" element={<Navigate to="/request-demo" replace />} />
              <Route path="/about" element={<About />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/authors/:id" element={<BlogAuthor />} />
              <Route path="/blog/:slug" element={<BlogArticle />} />
              <Route path="/intelligence" element={<Intelligence />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/legal" element={<LegalPage />} />
              <Route path="/login" element={<Login />} />
            </Route>

            <Route
              path="/app"
              element={
                <RequireAuth>
                  <ProductionLayout />
                </RequireAuth>
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<ProductionDashboard />} />
              <Route path="contracts" element={<ProductionContracts />} />
              <Route path="contracts/:id" element={<ContractWorkspace />} />
              <Route path="contracts/:id/analysis" element={<Navigate to=".." relative="path" replace />} />
              <Route path="upload" element={<RequireOrganizationPermission permission={ORGANIZATION_PERMISSIONS.CONTRACT_WRITE}><ProductionUpload /></RequireOrganizationPermission>} />
              <Route path="aviation" element={<ProductionIntelligence />} />
              <Route path="admin/blog" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.PLATFORM_ADMIN}><BlogCMS /></RequirePlatformPermission>} />
              <Route path="admin" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.PLATFORM_ADMIN}><AdminCommandCentre /></RequirePlatformPermission>} />
              <Route path="admin/users" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.PLATFORM_ADMIN}><AdminCommandCentre section="users" /></RequirePlatformPermission>} />
              <Route path="admin/organizations" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.PLATFORM_ADMIN}><AdminCommandCentre section="organizations" /></RequirePlatformPermission>} />
              <Route path="admin/contracts" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.PLATFORM_ADMIN}><AdminCommandCentre section="contracts" /></RequirePlatformPermission>} />
              <Route path="admin/analytics" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.PLATFORM_ADMIN}><AdminCommandCentre section="analytics" /></RequirePlatformPermission>} />
              <Route path="internal/commercial-intelligence" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.COMMERCIAL_INTELLIGENCE_READ}><CommercialIntelligenceBoundary /></RequirePlatformPermission>} />
              <Route path="internal/commercial-intelligence/companies" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.COMMERCIAL_INTELLIGENCE_READ}><CommercialIntelligenceBoundary page="companies" /></RequirePlatformPermission>} />
              <Route path="internal/commercial-intelligence/companies/:companyId" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.COMMERCIAL_INTELLIGENCE_READ}><CommercialIntelligenceBoundary page="company" /></RequirePlatformPermission>} />
              <Route path="internal/commercial-intelligence/opportunities" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.COMMERCIAL_INTELLIGENCE_READ}><CommercialIntelligenceBoundary page="opportunities" /></RequirePlatformPermission>} />
              <Route path="internal/commercial-intelligence/opportunities/:opportunityId" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.COMMERCIAL_INTELLIGENCE_READ}><CommercialIntelligenceBoundary page="opportunity" /></RequirePlatformPermission>} />
              <Route path="internal/commercial-intelligence/people" element={<RequirePlatformPermission permission={PLATFORM_PERMISSIONS.COMMERCIAL_INTELLIGENCE_READ}><CommercialIntelligenceBoundary page="people" /></RequirePlatformPermission>} />
              <Route path="intelligence" element={<Navigate to="../aviation" replace />} />
              <Route path="live-tracking" element={<ProductionLiveTracking />} />
              <Route path="matt" element={<Matt />} />
              <Route path="matt/report" element={<Matt reportOnly />} />
              <Route path="*" element={<Navigate to="dashboard" replace />} />
            </Route>

            <Route path="/demo" element={<DemoShell />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<DemoDashboard />} />
              <Route path="contracts" element={<DemoContracts />} />
              <Route path="contracts/:id" element={<Navigate to="overview" replace />} />
              <Route path="contracts/:id/:section" element={<DemoWorkspace />} />
              <Route path="upload" element={<DemoUpload />} />
              <Route path="live-tracking" element={<DemoLiveTracking />} />
              <Route path="matt" element={<Matt demo />} />
              <Route path="matt/report" element={<Matt demo reportOnly />} />
              <Route path="intelligence" element={<DemoIntelligence />} />
              <Route path="aviation-contract-intelligence" element={<AviationContractDemonstration />} />
              <Route path=":admin" element={<DemoAdmin />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </Suspense>
          <RouteMetadata />
          <NonDemoAnalytics />
        </BrowserRouter>
        </MattSessionBoundary>
      </OrganizationProvider>
    </AuthProvider>
  );
}
