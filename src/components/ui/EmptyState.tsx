import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Text } from './Text';

cssInterop(View, { className: 'style' });

type Props = {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ title, subtitle, icon, action, className }: Props) {
  return (
    <View className={`items-center justify-center py-12 px-6 gap-3 ${className ?? ''}`}>
      {icon}
      <Text variant="h3" className="text-center">
        {title}
      </Text>
      {subtitle ? (
        <Text variant="body" className="text-center text-inkMuted">
          {subtitle}
        </Text>
      ) : null}
      {action ? <View className="mt-2">{action}</View> : null}
    </View>
  );
}
