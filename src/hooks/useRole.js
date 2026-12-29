import { useAppState } from '../context/AppStateContext';

export function useRole() {
  const { currentUser } = useAppState();
  return {
    role: currentUser?.role || 'guest',
    isDonor: currentUser?.role === 'donor',
    isNgo: currentUser?.role === 'ngo',
    isAdmin: currentUser?.role === 'admin',
    isApproved: currentUser?.verification_status === 'approved',
    isSuspended: currentUser?.is_suspended || false
  };
}
