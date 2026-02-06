import { Redirect, Slot } from 'expo-router';

import { useAuth } from '@/context/auth';

export default function PublicLayout() {
  const { user, isLoading } = useAuth();

  if (!isLoading && user) {
    return <Redirect href="/(protected)/(tabs)" />;
  }

  return <Slot />;
}
