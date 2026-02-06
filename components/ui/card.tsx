import { styled, YStack } from 'tamagui';

export const Card = styled(YStack, {
  name: 'Card',
  backgroundColor: '$background',
  borderRadius: '$4',
  padding: '$4',
  elevation: '$1',
  borderWidth: 1,
  borderColor: '$gray4',
});
