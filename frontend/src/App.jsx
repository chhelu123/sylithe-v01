import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom';

// --- COMPONENTS ---
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ErrorBoundary from './ErrorBoundary';

// --- MAIN PAGES ---
import Signup from './pages/Signup';
import Login from './pages/Login';



// --- METHODOLOGY PAGES ---
import LulcClassification from './pages/solutions/methodology/LulcClassification';
import ChmModel from './pages/solutions/methodology/ChmModel';
import DcabModel from './pages/solutions/methodology/DcabModel';
import AgbCalculation from './pages/solutions/methodology/AgbCalculation';
import ChmDashboard from './pages/solutions/methodology/ChmDashboard';
import ProjectsRegistry from './pages/ProjectsRegistry';
import Dashboard from './pages/Dashboard';

// --- LEGAL PAGES ---
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';

// --- ABOUT US ---
import AboutUs from './pages/AboutUs';

// --- PLATFORM ---
import Platform from './pages/Platform';

// --- WHAT WE OFFER ---
import WhatWeOffer from './pages/WhatWeOffer';

// --- STAKEHOLDER DASHBOARDS ---
import CorporateDashboard from './pages/dashboards/CorporateDashboard';
import InvestorDashboard from './pages/dashboards/InvestorDashboard';
import DeveloperDashboard from './pages/dashboards/DeveloperDashboard';
import GovernmentDashboard from './pages/dashboards/GovernmentDashboard';

// --- FOR BUYERS ---
import ForBuyers from './pages/ForBuyers';

// --- HOME ---
const Home = () => <HeroSection />;

/* --------------------------------------------------
   Private Route Guard
--------------------------------------------------- */
function PrivateRoute({ children, proOnly = false }) {
  const token = localStorage.getItem('sylithe_token');
  if (!token) return <Navigate to="/login" replace />;

  if (proOnly) {
    const user = JSON.parse(localStorage.getItem('sylithe_user') || '{}');
    if (user.tier !== 'pro') {
      return (
        <div className="relative w-full h-screen overflow-hidden font-sans">
          {/* Blurred page underneath */}
          <div className="w-full h-full blur-md pointer-events-none select-none">
            {children}
          </div>

          {/* Lock overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-50">
            <div className="max-w-sm w-full mx-4 bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-[#FFF7ED] border-2 border-[#fed7aa] flex items-center justify-center mx-auto mb-5 text-3xl">
                🔒
              </div>
              <h2 className="text-xl font-bold text-[#0F172A] mb-2">Pro Access Required</h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                This feature is available on the Pro plan. Contact our team to unlock the full Sylithe platform.
              </p>
              <a
                href="mailto:info@sylithe.com?subject=Upgrade to Pro"
                className="block w-full bg-[#08292f] text-white py-3 rounded-xl font-bold hover:bg-[#062125] transition-all shadow-md mb-3 text-sm"
              >
                Contact Support for Full Access
              </a>
              <a
                href="/projects"
                className="block w-full border border-gray-200 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all text-sm"
              >
                Back to Project Registry
              </a>
            </div>
          </div>
        </div>
      );
    }
  }

  return children;
}

/* --------------------------------------------------
   Layout wrapper (controls Navbar / Footer visibility)
--------------------------------------------------- */
function Layout({ children }) {
  const location = useLocation();
  // Routes where Navbar & Footer must be hidden (app shell pages only)
  const isFullScreenApp =
    location.pathname === '/chm-verification' ||
    location.pathname === '/signup' ||
    location.pathname === '/dashboard' ||
    location.pathname === '/projects' ||
    location.pathname.startsWith('/dashboard/');

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-sans bg-[#F1F1F1] flex flex-col">
      {!isFullScreenApp && <Navbar />}

      <div className="flex-grow">
        {children}
      </div>

      {!isFullScreenApp && <Footer />}
    </div>
  );
}

/* --------------------------------------------------
   Scroll To Top Utility
--------------------------------------------------- */
function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

/* --------------------------------------------------
   APP
--------------------------------------------------- */
function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <ErrorBoundary>
        <Routes>

          {/* --- GLOBAL ROUTES --- */}
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />



          {/* --- METHODOLOGY ROUTES --- */}
          <Route path="/methodology/lulc" element={<LulcClassification />} />
          <Route path="/methodology/chm" element={<ChmModel />} />
          <Route path="/methodology/dcab" element={<DcabModel />} />
          <Route path="/methodology/agb" element={<AgbCalculation />} />

          {/* --- ABOUT US --- */}
          <Route path="/about" element={<AboutUs />} />

          {/* --- PLATFORM --- */}
          <Route path="/platform" element={<Platform />} />

          {/* --- WHAT WE OFFER --- */}
          <Route path="/what-we-offer" element={<WhatWeOffer />} />

          {/* --- FOR BUYERS --- */}
          <Route path="/for-buyers" element={<ForBuyers />} />

          {/* --- PROTECTED ROUTES --- */}
          {/* free + pro */}
          <Route path="/projects" element={<PrivateRoute><ProjectsRegistry /></PrivateRoute>} />
          {/* pro only */}
          <Route path="/dashboard" element={<PrivateRoute proOnly><Dashboard /></PrivateRoute>} />
          <Route path="/chm-verification" element={<PrivateRoute proOnly><ChmDashboard /></PrivateRoute>} />

          {/* Stakeholder Dashboards */}
          <Route path="/dashboard/corporate" element={<PrivateRoute><CorporateDashboard /></PrivateRoute>} />
          <Route path="/dashboard/investor" element={<PrivateRoute><InvestorDashboard /></PrivateRoute>} />
          <Route path="/dashboard/developer" element={<PrivateRoute><DeveloperDashboard /></PrivateRoute>} />
          <Route path="/dashboard/government" element={<PrivateRoute><GovernmentDashboard /></PrivateRoute>} />

          {/* --- LEGAL ROUTES --- */}
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        </Routes>
        </ErrorBoundary>
      </Layout>
    </Router>
  );
}

export default App;
