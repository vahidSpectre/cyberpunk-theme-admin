import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import StoriesPage from "./pages/StoriesPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import SettingsPage from "./pages/SettingsPage";
import PlaceholderPage from "./pages/PlaceholderPage";
import ParticleBackground from "./components/ParticleBackground";
import NetworkPage from "./pages/NetworkPage";
import LocationsPage from "./pages/LocationsPage";
import FoodMenuPage from "./pages/FoodMenuPage";
import SiteConfigPage from "./pages/SiteConfigPage";
import SignalLossOverlay from "./components/SignalLossOverlay";
import LoginPage from "./pages/LoginPage";
import ProductsPage from "./pages/products/ProductsPage";
import CreateProductPage from "./pages/products/CreateProductPage";
import CategoriesPage from "./pages/products/CategoriesPage";
import CreateCategoryPage from "./pages/products/CreateCategoryPage";
import Header from "./components/Header";
import ProfilePage from "./pages/ProfilePage";
import ServerStatusPage from "./pages/ServerStatusPage";
import ModerationPage from "./pages/ModerationPage";

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isAnimatingSignalLoss, setIsAnimatingSignalLoss] = useState(false);

  const triggerSignalLoss = () => {
    setIsAnimatingSignalLoss(true);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    triggerSignalLoss();
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    triggerSignalLoss();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen text-white relative">
        <ParticleBackground />
        <div className="absolute inset-0 bg-grid-pattern [mask-image:linear-gradient(to_bottom,white_20%,transparent)] opacity-50"></div>
        <div className="absolute inset-0 bg-radial-flare"></div>
        <Routes>
          <Route
            path="/login"
            element={<LoginPage onLoginSuccess={handleLoginSuccess} />}
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        <SignalLossOverlay
          isPlaying={isAnimatingSignalLoss}
          onAnimationEnd={() => setIsAnimatingSignalLoss(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white relative">
      <ParticleBackground />
      <div className="absolute inset-0 bg-grid-pattern [mask-image:linear-gradient(to_bottom,white_20%,transparent)] opacity-50"></div>
      <div className="absolute inset-0 bg-radial-flare"></div>

      <div className="relative z-20">
        <Sidebar
          isOpen={isSidebarOpen}
          setIsOpen={setSidebarOpen}
          onLogout={handleLogout}
        />

        <div className="md:ml-64 transition-transform duration-300 ease-in-out">
          <Header
            isSidebarOpen={isSidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />
          <main>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route
                path="/login"
                element={<Navigate to="/dashboard" replace />}
              />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route
                path="/users"
                element={<UsersPage triggerSignalLoss={triggerSignalLoss} />}
              />
              <Route
                path="/stories"
                element={<StoriesPage triggerSignalLoss={triggerSignalLoss} />}
              />
              <Route
                path="/moderation"
                element={
                  <ModerationPage triggerSignalLoss={triggerSignalLoss} />
                }
              />
              <Route
                path="/products"
                element={<Navigate to="/products/all" replace />}
              />
              <Route
                path="/products/all"
                element={<ProductsPage triggerSignalLoss={triggerSignalLoss} />}
              />
              <Route
                path="/products/create"
                element={
                  <CreateProductPage triggerSignalLoss={triggerSignalLoss} />
                }
              />
              <Route
                path="/products/categories"
                element={
                  <CategoriesPage triggerSignalLoss={triggerSignalLoss} />
                }
              />
              <Route
                path="/products/categories/create"
                element={
                  <CreateCategoryPage triggerSignalLoss={triggerSignalLoss} />
                }
              />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/network" element={<NetworkPage />} />
              <Route path="/locations" element={<LocationsPage />} />
              <Route path="/server-status" element={<ServerStatusPage />} />
              <Route
                path="/reservations"
                element={<PlaceholderPage title="Reservations" />}
              />
              <Route
                path="/food-menu"
                element={<FoodMenuPage triggerSignalLoss={triggerSignalLoss} />}
              />
              <Route path="/site-config" element={<SiteConfigPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route
                path="/profile"
                element={<ProfilePage triggerSignalLoss={triggerSignalLoss} />}
              />
              <Route
                path="*"
                element={<PlaceholderPage title="404 - Not Found" />}
              />
            </Routes>
          </main>
        </div>
      </div>
      <SignalLossOverlay
        isPlaying={isAnimatingSignalLoss}
        onAnimationEnd={() => setIsAnimatingSignalLoss(false)}
      />
    </div>
  );
};

export default App;
