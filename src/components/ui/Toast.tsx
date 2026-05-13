import { cssInterop } from 'nativewind';
import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Text } from './Text';

cssInterop(Animated.View, { className: 'style' });

type Variant = 'success' | 'error' | 'info';

const containerClass: Record<Variant, string> = {
  success: 'bg-success',
  error: 'bg-danger',
  info: 'bg-surface2 border border-line',
};

type Props = {
  visible: boolean;
  message: string;
  variant?: Variant;
};

/**
 * Minimal floating toast. Stateless — host screen drives `visible`.
 */
export function Toast({ visible, message, variant = 'info' }: Props) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    opacity.value = withTiming(visible ? 1 : 0, { duration: 200 });
    translateY.value = withTiming(visible ? 0 : 20, { duration: 200 });
  }, [visible, opacity, translateY]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      className={`absolute bottom-12 self-center px-5 py-3 rounded-full ${containerClass[variant]}`}
      style={style}
    >
      <Text variant="label">{message}</Text>
    </Animated.View>
  );
}
