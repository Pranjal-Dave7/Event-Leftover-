import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import { api } from '../../services/api';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export function ReportFormPage() {
  const { claimId } = useParams();
  const navigate = useNavigate();
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!reason.trim()) {
      setError('Please provide a reason for the report.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await api.submitReport({
        claim_id: claimId,
        reason,
        photo_path: null
      });
      alert('Report submitted successfully. This adds one strike to the donor account.');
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
        onClick={() => navigate('/ngo/claims')}
        className="flex items-center text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        <span>Back to Claims</span>
      </button>

      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
          <ShieldAlert className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-bold text-base text-white">Report Food Quality Issue</h2>
          <p className="text-xs text-slate-400">Valid reports add 1 strike to donor account</p>
        </div>
      </div>

      {error && <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          label="Reason for Report / Food Quality Issue"
          placeholder="Describe the issue in detail (e.g. storage temperature not maintained, spoiled smell)..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={4}
          required
        />

        <Button type="submit" variant="danger" disabled={loading}>
          {loading ? 'Submitting Report...' : 'Submit Report & Add Strike'}
        </Button>
      </form>
    </div>
  );
}
