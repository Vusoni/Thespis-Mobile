import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

cssInterop(View, { className: 'style' });
cssInterop(SafeAreaView, { className: 'style' });

type Props = ViewProps & {
  children: ReactNode;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  className?: string;
};

export function Screen({ children, edges = ['top', 'bottom'], className, ...rest }: Props) {
  return (
    <SafeAreaView edges={edges} className={`flex-1 bg-paper ${className ?? ''}`} {...rest}>
      {children}
    </SafeAreaView>
  );
}
