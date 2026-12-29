import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [snapshot, setSnapshot] = useState({ users: [], listings: [], claims: [], reports: [] });
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);

  // 1-second interval clock for countdown timers & expiry sync
  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const refreshData = async () => {
    const user = await api.getCurrentUser();
    setCurrentUser(user);
    const data = await api.getSnapshot();
    setSnapshot(data);
    setLoading(false);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleSwitchUser = async (userId) => {
    const updatedUser = await api.switchUser(userId);
    setCurrentUser(updatedUser);
    await refreshData();
  };

  const handleSignOut = async () => {
    await api.signOut();
    setCurrentUser(null);
    await refreshData();
  };

  const value = {
    currentUser,
    snapshot,
    loading,
    tick,
    refreshData,
    handleSwitchUser,
    handleSignOut
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within an AppStateProvider');
  return context;
}
