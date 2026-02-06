import { Link } from 'expo-router';
import { YStack } from 'tamagui';

import { Text } from '@/components/ui';

export default function ModalScreen() {
  return (
    <YStack flex={1} justifyContent="center" alignItems="center" padding="$4" gap="$4">
      <Text preset="title">Modal</Text>
      <Link href="/" dismissTo>
        <Text preset="body" color="$blue10">
          Go to home screen
        </Text>
      </Link>
    </YStack>
  );
}
