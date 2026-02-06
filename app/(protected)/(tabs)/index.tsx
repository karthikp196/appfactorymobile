import { YStack } from 'tamagui';

import { Text } from '@/components/ui';

export default function HomeScreen() {
  return (
    <YStack flex={1} justifyContent="center" alignItems="center">
      <Text preset="title">Home</Text>
    </YStack>
  );
}
