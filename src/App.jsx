import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import ToastContainer from './components/ToastContainer';

import SplashPage from './pages/SplashPage';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import DestinationsPage from './pages/DestinationsPage';
import DestinationDetailsPage from './pages/DestinationDetailsPage';
import InteractiveMapPage from './pages/InteractiveMapPage';
import AboutPage from './pages/AboutPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import ProfileDashboardPage from './pages/ProfileDashboardPage';
import FavoritesPage from './pages/FavoritesPage';
import ItinerariesPage from './pages/ItinerariesPage';
import MyReviewsPage from './pages/MyReviewsPage';
import ExplorePlayPage from './pages/ExplorePlayPage';
import AccountSettingsPage from './pages/AccountSettingsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <Routes>
          <Route path="/splash" element={<SplashPage autoRedirect={false} />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/destinations/:slug" element={<DestinationDetailsPage />} />
          <Route path="/map" element={<InteractiveMapPage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Auth Routes */}
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Traveler Account Routes */}
          <Route path="/account" element={<ProfileDashboardPage />} />
          <Route path="/account/favorites" element={<FavoritesPage />} />
          <Route path="/account/itineraries" element={<ItinerariesPage />} />
          <Route path="/account/reviews" element={<MyReviewsPage />} />
          <Route path="/account/challenges" element={<ExplorePlayPage />} />
          <Route path="/account/settings" element={<AccountSettingsPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
