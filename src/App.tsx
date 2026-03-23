/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { ScrollToTop } from './components/utils/ScrollToTop';
import { LandingPage } from './pages/LandingPage';
import { DiscoveryPage } from './pages/DiscoveryPage';
import { PetDetailsPage } from './pages/PetDetailsPage';
import { AdoptionFormPage } from './pages/AdoptionFormPage';
import { ProfilePage } from './pages/ProfilePage';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/discovery" element={<DiscoveryPage />} />
            <Route path="/pet/:id" element={<PetDetailsPage />} />
            <Route path="/apply" element={<AdoptionFormPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/favorites" element={<DiscoveryPage />} /> {/* Reusing discovery for now */}
          </Routes>
        </main>
        <BottomNav />
        
        <footer className="bg-white pt-20 pb-40 md:pb-20 border-t border-surface-container">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="text-primary">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </div>
              <span className="text-xl font-extrabold text-primary tracking-tight">The Organic Guardian</span>
            </div>
            <p className="text-on-surface-variant text-sm mb-8">© 2024 The Organic Guardian. 以愛守護，為愛重生。</p>
            <div className="flex justify-center gap-6">
              <a href="#" className="text-outline-variant hover:text-primary transition-colors">Facebook</a>
              <a href="#" className="text-outline-variant hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="text-outline-variant hover:text-primary transition-colors">Email</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
