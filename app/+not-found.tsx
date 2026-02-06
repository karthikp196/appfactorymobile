import { Link, Stack } from 'expo-router';
import { YStack } from 'tamagui';

import { Text } from '@/components/ui';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <YStack flex={1} justifyContent="center" alignItems="center" padding="$4" gap="$4">
        <Text preset="title">Page not found</Text>
        <Link href="/">
          <Text preset="body" color="$blue10">
            Go to home screen
          </Text>
        </Link>
      </YStack>
    </>
  );
}
