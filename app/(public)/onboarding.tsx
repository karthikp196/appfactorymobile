import { YStack } from 'tamagui';

import { Button, Text } from '@/components/ui';

export default function OnboardingScreen() {
  return (
    <YStack flex={1} justifyContent="center" alignItems="center" padding="$4" gap="$4">
      <Text preset="title">Welcome</Text>
      <Text preset="body" textAlign="center" color="$gray10">
        Get started with Habitz and build habits that stick.
      </Text>
      <Button variant="primary" size="md">
        Get Started
      </Button>
    </YStack>
  );
}
