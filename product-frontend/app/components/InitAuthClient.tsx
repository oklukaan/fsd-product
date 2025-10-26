'use client';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { initializeAuth } from '../../lib/slices/authSlice';

export default function InitAuthClient() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);

  return null;
}
