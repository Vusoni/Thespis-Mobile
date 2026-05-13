import { cssInterop } from 'nativewind';
import { useEffect } from 'react';
import { Dimensions, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

cssInterop(View, { className: 'style' });
cssInterop(Animated.View, { className: 'style' });

const SCREEN_W = Dimensions.get('window').width;

type Props = {
  className?: string;
};

/**
 * Shimmer placeholder. Animates a translucent band across the surface.
 * Use as a sized container — the shimmer fills its bounds.
 */
export function Skeleton({ className }: Props) {
  const translateX = useSharedValue(-SCREEN_W);

  useEffect(() => {
    translateX.value = withRepeat(withTiming(SCREEN_W, { duration: 1200 }), -1, false);
  }, [translateX]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View className={`overflow-hidden bg-surface rounded-md ${className ?? ''}`}>
      <Animated.View
        className="absolute inset-0"
        style={[{ backgroundColor: 'rgba(255,255,255,0.04)' }, style]}
      />
    </View>
  );
}
