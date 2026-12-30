import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const CampusesPage = lazy(() => import('./pages/CampusesPage'));
const FacilitiesPage = lazy(() => import('./pages/FacilitiesPage'));
const AdmissionsPage = lazy(() => import('./pages/AdmissionsPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const FacultyPage = lazy(() => import('./pages/FacultyPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const TransportPage = lazy(() => import('./pages/TransportPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const ShreeKrishnaUdairamsarPage = lazy(() => import('./pages/ShreeKrishnaUdairamsarPage'));
const LittleKrishnaBikanerPage = lazy(() => import('./pages/LittleKrishnaBikanerPage'));
const SchoolAppPage = lazy(() => import('./pages/SchoolAppPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

const Fallback = () => <div className="min-h-[70vh] bg-ink-950" />;

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main-content" className="overflow-x-clip">
        <Suspense fallback={<Fallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/campuses" element={<CampusesPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/transport" element={<TransportPage />} />
            <Route path="/school-app" element={<SchoolAppPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/shree-krishna-public-school-udairamsar" element={<ShreeKrishnaUdairamsarPage />} />
            <Route path="/little-krishna-public-school-bikaner" element={<LittleKrishnaBikanerPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
