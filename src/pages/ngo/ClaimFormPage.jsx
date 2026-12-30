import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ClaimForm } from '../../components/claims/ClaimForm';
import { api } from '../../services/api';
import { useAppState } from '../../context/AppStateContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { ErrorBanner } from '../../components/ui/WarningBanner';
import { BackLink } from '../../components/ui/BackLink';

export function ClaimFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshData } = useAppState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleClaimSubmit = async (formValues) => {
    setError('');
    setLoading(true);
    try {
      await api.claimListing(id, formValues);
      await refreshData();
      navigate('/ngo/claims');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <BackLink onClick={() => navigate(`/ngo/listing/${id}`)}>Back to Listing</BackLink>

      <PageHeader
        eyebrow="Claim pickup"
        title="Claim Surplus Food"
        subtitle="Enter the pickup volunteer's details to lock this listing and get your OTP."
      />

      <ErrorBanner>{error}</ErrorBanner>

      <ClaimForm onSubmit={handleClaimSubmit} loading={loading} />
    </div>
  );
}
