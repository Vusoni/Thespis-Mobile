import { tokens } from '@/theme/tokens';
import { cssInterop } from 'nativewind';
import { type ReactNode, forwardRef } from 'react';
import { TextInput, type TextInputProps, View } from 'react-native';
import { Text } from './Text';

cssInterop(TextInput, { className: 'style' });
cssInterop(View, { className: 'style' });

type Props = TextInputProps & {
  label?: string;
  error?: string | null;
  rightSlot?: ReactNode;
  className?: string;
};

export const Input = forwardRef<TextInput, Props>(function Input(
  { label, error, rightSlot, className, ...rest },
  ref,
) {
  return (
    <View className="gap-2">
      {label ? (
        <Text variant="label" className="text-inkMuted">
          {label}
        </Text>
      ) : null}
      <View
        className={`flex-row items-center bg-surface border rounded-md ${
          error ? 'border-danger' : 'border-line'
        }`}
      >
        <TextInput
          ref={ref}
          placeholderTextColor={tokens.colors.inkSubtle}
          className={`flex-1 h-12 px-4 font-inter-regular text-body text-ink ${className ?? ''}`}
          {...rest}
        />
        {rightSlot ? <View className="pr-3">{rightSlot}</View> : null}
      </View>
      {error ? (
        <Text variant="caption" className="text-danger">
          {error}
        </Text>
      ) : null}
    </View>
  );
});
