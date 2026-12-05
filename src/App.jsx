import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './index.css';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import BackgroundCurves from './components/BackgroundCurves';
import WhatsAppButton from './components/WhatsAppButton';

const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const ProductListingPage = lazy(() => import('./pages/ProductListingPage'));
const SearchResultsPage = lazy(() => import('./pages/SearchResultsPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const DeveloperPage = lazy(() => import('./pages/DeveloperPage'));

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isDeveloperRoute = location.pathname === '/developer';

  return (
    <>
      <ScrollToTop />
      <div className={isAdminRoute ? 'app admin-app' : 'app'}>
        {!isAdminRoute && !isDeveloperRoute && <BackgroundCurves />}
        {!isAdminRoute && !isDeveloperRoute && <Header />}
        <Suspense fallback={<div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#082A4A', fontWeight: 600 }}>Loading...</div>}>
          <Routes>
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/developer" element={<DeveloperPage />} />
            <Route path="/" element={<MainContent />} />
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/category/laptops/tablets" element={<Navigate to="/category/mobiles/tablets" replace />} />
            <Route path="/category/personal-care" element={<Navigate to="/category/home-appliances/trimmers" replace />} />
            <Route path="/category/personal-care/:subcategoryId" element={<Navigate to="/category/home-appliances/trimmers" replace />} />
            <Route path="/category/:categoryId" element={<CategoryPage />} />
            <Route path="/category/:categoryId/:subcategoryId" element={<ProductListingPage />} />
          </Routes>
        </Suspense>
        {!isAdminRoute && !isDeveloperRoute && <Footer />}
        {!isAdminRoute && <WhatsAppButton />}
      </div>
    </>
  );
}

function App() {
  return <Router><AppContent /></Router>;
}

export default App;
