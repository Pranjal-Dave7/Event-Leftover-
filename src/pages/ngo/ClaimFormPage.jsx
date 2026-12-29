import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ClaimForm } from '../../components/claims/ClaimForm';
import { api } from '../../services/api';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft } from 'lucide-react';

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
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <button
        onClick={() => navigate(`/ngo/listing/${id}`)}
        className="flex items-center text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        <span>Back to Listing</span>
      </button>

      <div>
        <h2 className="font-bold text-base text-white">Claim Surplus Food</h2>
        <p className="text-xs text-slate-400">Enter pickup volunteer details</p>
      </div>

      {error && <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl">{error}</div>}

      <ClaimForm onSubmit={handleClaimSubmit} loading={loading} />
    </div>
  );
}
