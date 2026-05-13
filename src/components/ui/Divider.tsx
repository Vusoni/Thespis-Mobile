import { cssInterop } from 'nativewind';
import { View } from 'react-native';

cssInterop(View, { className: 'style' });

type Props = {
  className?: string;
};

export function Divider({ className }: Props) {
  return <View className={`h-px bg-line w-full ${className ?? ''}`} />;
}
