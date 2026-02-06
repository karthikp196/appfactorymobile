import { styled, Button as TButton } from 'tamagui';

export const Button = styled(TButton, {
  name: 'Button',
  borderRadius: '$4',

  variants: {
    variant: {
      primary: {
        backgroundColor: '$blue10',
        color: '$white1',
        hoverStyle: { backgroundColor: '$blue11' },
        pressStyle: { backgroundColor: '$blue11', opacity: 0.9 },
      },
      secondary: {
        backgroundColor: '$gray4',
        color: '$gray12',
        hoverStyle: { backgroundColor: '$gray5' },
        pressStyle: { backgroundColor: '$gray5', opacity: 0.9 },
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '$gray7',
        color: '$gray12',
        hoverStyle: { backgroundColor: '$gray2' },
        pressStyle: { backgroundColor: '$gray3' },
      },
    },
    size: {
      sm: { height: '$3', paddingHorizontal: '$3', fontSize: '$2' },
      md: { height: '$4', paddingHorizontal: '$4', fontSize: '$3' },
      lg: { height: '$5', paddingHorizontal: '$5', fontSize: '$4' },
    },
  } as const,

  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});
