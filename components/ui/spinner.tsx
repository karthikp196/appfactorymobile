import { styled, Spinner as TSpinner } from 'tamagui';

export const Spinner = styled(TSpinner, {
  name: 'Spinner',
  color: '$blue10',

  variants: {
    size: {
      sm: { size: 'small' },
      md: { size: 'large' },
      lg: { size: 'large' },
    },
  } as const,

  defaultVariants: {
    size: 'md',
  },
});
