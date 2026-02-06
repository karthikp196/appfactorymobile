import { styled, SizableText } from 'tamagui';

export const Text = styled(SizableText, {
  name: 'Text',
  color: '$color',

  variants: {
    preset: {
      title: { fontSize: '$8', fontWeight: 'bold', lineHeight: '$8' },
      subtitle: { fontSize: '$6', fontWeight: '600', lineHeight: '$6' },
      body: { fontSize: '$4', lineHeight: '$4' },
      caption: { fontSize: '$2', color: '$gray10', lineHeight: '$2' },
    },
  } as const,

  defaultVariants: {
    preset: 'body',
  },
});
