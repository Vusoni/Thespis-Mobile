import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

cssInterop(View, { className: 'style' });
cssInterop(SafeAreaView, { className: 'style' });

type Tone = 'paper' | 'ink';

type Props = ViewProps & {
  children: ReactNode;
  tone?: Tone;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  className?: string;
};

const toneBg: Record<Tone, string> = {
  paper: 'bg-paper',
  ink: 'bg-ink',
};

export function Screen({
  children,
  tone = 'paper',
  edges = ['top', 'bottom'],
  className,
  ...rest
}: Props) {
  return (
    <SafeAreaView edges={edges} className={`flex-1 ${toneBg[tone]} ${className ?? ''}`} {...rest}>
      {children}
    </SafeAreaView>
  );
}
