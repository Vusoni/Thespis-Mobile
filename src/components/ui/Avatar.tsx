import { Image } from 'expo-image';
import { cssInterop } from 'nativewind';
import { View } from 'react-native';
import { Text } from './Text';

cssInterop(Image, { className: 'style' });
cssInterop(View, { className: 'style' });

type Size = 'sm' | 'md' | 'lg' | 'xl';

const sizeClass: Record<Size, string> = {
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-20 h-20',
  xl: 'w-32 h-32',
};

const dotClass: Record<Size, string> = {
  sm: 'w-2 h-2',
  md: 'w-3 h-3',
  lg: 'w-3.5 h-3.5',
  xl: 'w-4 h-4',
};

type Props = {
  source?: string | null;
  initials?: string;
  size?: Size;
  online?: boolean;
  className?: string;
};

export function Avatar({ source, initials, size = 'md', online, className }: Props) {
  return (
    <View className={`relative ${className ?? ''}`}>
      {source ? (
        <Image
          source={source}
          contentFit="cover"
          transition={150}
          className={`${sizeClass[size]} rounded-full bg-surface`}
        />
      ) : (
        <View className={`${sizeClass[size]} rounded-full bg-surface2 items-center justify-center`}>
          {initials ? (
            <Text variant="label" className="text-inkMuted">
              {initials.slice(0, 2).toUpperCase()}
            </Text>
          ) : null}
        </View>
      )}
      {online ? (
        <View
          className={`absolute bottom-0 right-0 ${dotClass[size]} rounded-full bg-success border-2 border-paper`}
        />
      ) : null}
    </View>
  );
}
