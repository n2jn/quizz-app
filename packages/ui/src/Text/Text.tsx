import { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import { Text as RNText } from 'react-native';
import { textStyle } from '../styles';
import React from 'react';

type ITextProps = React.ComponentProps<typeof RNText> &
  VariantProps<typeof textStyle>;


const Text =  React.forwardRef<React.ComponentRef<typeof RNText>, ITextProps>(({  className,
  isTruncated,
  bold,
  underline,
  strikeThrough,
  size = 'md',
  sub,
  italic,
  highlight, children}, ref) => {
    return <RNText className={textStyle({
      isTruncated: isTruncated as boolean,
      bold: bold as boolean,
      underline: underline as boolean,
      strikeThrough: strikeThrough as boolean,
      size,
      sub: sub as boolean,
      italic: italic as boolean,
      highlight: highlight as boolean,
      class: className,
    })} ref={ref}>
        {children}
    </RNText>
})

Text.displayName = 'Text';

export { Text }