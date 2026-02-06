import { Redirect, Slot } from 'expo-router';
import { YStack } from 'tamagui';

import { Spinner } from '@/components/ui';
import { useAuth } from '@/context/auth';

export default function ProtectedLayout() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <YStack flex={1} justifyContent="center" alignItems="center">
        <Spinner size="md" />
      </YStack>
    );
  }

  if (!user) {
    return <Redirect href="/(public)/login" />;
  }

  return <Slot />;
}
