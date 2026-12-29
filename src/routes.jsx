import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { RoleGuard } from './components/layout/RoleGuard';

// Shared Pages
import { LandingPage } from './pages/shared/LandingPage';
import { SignUpPage } from './pages/shared/SignUpPage';
import { LogInPage } from './pages/shared/LogInPage';
import { ProfilePage } from './pages/shared/ProfilePage';

// Donor Pages
import { DonorDashboardPage } from './pages/donor/DonorDashboardPage';
import { NewListingPage } from './pages/donor/NewListingPage';
import { AiReviewPage } from './pages/donor/AiReviewPage';
import { DonorListingDetailPage } from './pages/donor/DonorListingDetailPage';

// NGO Pages
import { NgoFeedPage } from './pages/ngo/NgoFeedPage';
import { NgoListingDetailPage } from './pages/ngo/NgoListingDetailPage';
import { ClaimFormPage } from './pages/ngo/ClaimFormPage';
import { MyClaimsPage } from './pages/ngo/MyClaimsPage';
import { ReportFormPage } from './pages/ngo/ReportFormPage';

// Admin Pages
import { AdminNgoApprovalsPage } from './pages/admin/AdminNgoApprovalsPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminSuspendedPage } from './pages/admin/AdminSuspendedPage';

export function AppRoutes() {
  return (
    <Routes>
      {/* Shared Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/login" element={<LogInPage />} />
      <Route path="/profile" element={<ProfilePage />} />

      {/* Donor Routes (F4, F5 - F9) */}
      <Route
        path="/donor/dashboard"
        element={
          <RoleGuard allowedRoles={['donor']}>
            <DonorDashboardPage />
          </RoleGuard>
        }
      />
      <Route
        path="/donor/new"
        element={
          <RoleGuard allowedRoles={['donor']}>
            <NewListingPage />
          </RoleGuard>
        }
      />
      <Route
        path="/donor/ai-review"
        element={
          <RoleGuard allowedRoles={['donor']}>
            <AiReviewPage />
          </RoleGuard>
        }
      />
      <Route
        path="/donor/listing/:id"
        element={
          <RoleGuard allowedRoles={['donor']}>
            <DonorListingDetailPage />
          </RoleGuard>
        }
      />

      {/* NGO Routes (F10 - F16) */}
      <Route
        path="/ngo/feed"
        element={
          <RoleGuard allowedRoles={['ngo']}>
            <NgoFeedPage />
          </RoleGuard>
        }
      />
      <Route
        path="/ngo/listing/:id"
        element={
          <RoleGuard allowedRoles={['ngo']}>
            <NgoListingDetailPage />
          </RoleGuard>
        }
      />
      <Route
        path="/ngo/claim/:id"
        element={
          <RoleGuard allowedRoles={['ngo']}>
            <ClaimFormPage />
          </RoleGuard>
        }
      />
      <Route
        path="/ngo/claims"
        element={
          <RoleGuard allowedRoles={['ngo']}>
            <MyClaimsPage />
          </RoleGuard>
        }
      />
      <Route
        path="/ngo/report/:claimId"
        element={
          <RoleGuard allowedRoles={['ngo']}>
            <ReportFormPage />
          </RoleGuard>
        }
      />

      {/* Admin Routes (F21 - F23) */}
      <Route
        path="/admin/approvals"
        element={
          <RoleGuard allowedRoles={['admin']}>
            <AdminNgoApprovalsPage />
          </RoleGuard>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <RoleGuard allowedRoles={['admin']}>
            <AdminReportsPage />
          </RoleGuard>
        }
      />
      <Route
        path="/admin/suspended"
        element={
          <RoleGuard allowedRoles={['admin']}>
            <AdminSuspendedPage />
          </RoleGuard>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
