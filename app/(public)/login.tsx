import { YStack } from 'tamagui';

import { Button, Text } from '@/components/ui';
import { useAuth } from '@/context/auth';

export default function LoginScreen() {
  const { signIn } = useAuth();

  return (
    <YStack flex={1} justifyContent="center" alignItems="center" padding="$4" gap="$4">
      <Text preset="title">Habitz</Text>
      <Text preset="body" textAlign="center" color="$gray10">
        Build better habits, one day at a time.
      </Text>
      <Button variant="primary" size="lg" onPress={signIn}>
        Sign in with Google
      </Button>
    </YStack>
  );
}
