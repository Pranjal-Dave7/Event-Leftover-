import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import { WarningBanner, ErrorBanner } from '../../components/ui/WarningBanner';
import { PageHeader } from '../../components/ui/PageHeader';
import { BackLink } from '../../components/ui/BackLink';
import { api } from '../../services/api';
import { ShieldAlert, Send } from 'lucide-react';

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
      await api.submitReport({ claim_id: claimId, reason, photo_path: null });
      // Report submitted successfully; adds one strike to the donor account.
      navigate('/ngo/claims', { state: { notice: 'Report submitted. One strike added to the donor account.' } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <BackLink onClick={() => navigate('/ngo/claims')}>Back to Claims</BackLink>

      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-400 shrink-0">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <PageHeader
          title="Report Food Quality Issue"
          subtitle="Valid reports add 1 strike to the donor account (3 strikes = suspension)."
        />
      </div>

      <ErrorBanner>{error}</ErrorBanner>

      <form onSubmit={handleSubmit} className="space-y-4">
        <WarningBanner>
          Only the NGO that collected this food can report it, once per pickup. Please describe the
          issue accurately — false reports can be dismissed by an admin.
        </WarningBanner>

        <Textarea
          label="Reason for Report / Food Quality Issue"
          placeholder="Describe the issue in detail (e.g. storage temperature not maintained, spoiled smell)..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={5}
          required
        />

        <Button type="submit" variant="danger" disabled={loading} size="lg">
          <Send className="w-4 h-4" />
          {loading ? 'Submitting Report...' : 'Submit Report & Add Strike'}
        </Button>
      </form>
    </div>
  );
}
