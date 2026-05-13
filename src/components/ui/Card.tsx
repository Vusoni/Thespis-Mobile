import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

cssInterop(View, { className: 'style' });

type Props = ViewProps & {
  children?: ReactNode;
  bordered?: boolean;
  className?: string;
};

export function Card({ children, bordered = false, className, ...rest }: Props) {
  return (
    <View
      className={`bg-surface rounded-lg ${bordered ? 'border border-line' : ''} ${className ?? ''}`}
      {...rest}
    >
      {children}
    </View>
  );
}
