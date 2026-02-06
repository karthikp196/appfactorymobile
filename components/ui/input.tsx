import { styled, Input as TInput } from 'tamagui';

export const Input = styled(TInput, {
  name: 'Input',
  borderWidth: 1,
  borderColor: '$gray7',
  borderRadius: '$4',
  paddingHorizontal: '$3',
  height: '$4',
  fontSize: '$3',
  color: '$color',
  backgroundColor: '$background',
  placeholderTextColor: '$gray9',

  focusStyle: {
    borderColor: '$blue8',
    borderWidth: 2,
  },
});
