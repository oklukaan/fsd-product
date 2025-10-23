'use client';

import { useSelector } from 'react-redux';
import { RootState } from '../../lib/store';

export const useAuth = () => {
  const { user, token, isLoading } = useSelector((state: RootState) => state.auth);
  
  return {
    isAuthenticated: !!user && !!token,
    user,
    token,
    isLoading
  };
};