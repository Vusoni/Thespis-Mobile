import { cssInterop } from 'nativewind';
import { type ReactNode, useEffect } from 'react';
import { Dimensions, Pressable, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

cssInterop(View, { className: 'style' });
cssInterop(Pressable, { className: 'style' });
cssInterop(Animated.View, { className: 'style' });

const SCREEN_H = Dimensions.get('window').height;
const SPRING = { damping: 20, stiffness: 200 };

type Props = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Sheet height in px; defaults to 60% of the screen height. */
  height?: number;
};

export function BottomSheet({ visible, onClose, children, height = SCREEN_H * 0.6 }: Props) {
  const translateY = useSharedValue(SCREEN_H);
  const overlayOpacity = useSharedValue(0);
  const openY = SCREEN_H - height;

  useEffect(() => {
    if (visible) {
      translateY.value = withSpring(openY, SPRING);
      overlayOpacity.value = withTiming(1, { duration: 200 });
    } else {
      translateY.value = withTiming(SCREEN_H, { duration: 200 });
      overlayOpacity.value = withTiming(0, { duration: 150 });
    }
  }, [visible, openY, translateY, overlayOpacity]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));
  const overlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value * 0.55,
  }));

  const drag = Gesture.Pan()
    .onUpdate((e) => {
      translateY.value = openY + Math.max(0, e.translationY);
    })
    .onEnd((e) => {
      const shouldDismiss = e.translationY > height * 0.3 || e.velocityY > 800;
      if (shouldDismiss) {
        translateY.value = withSpring(SCREEN_H, SPRING, () => runOnJS(onClose)());
      } else {
        translateY.value = withSpring(openY, SPRING);
      }
    });

  if (!visible) return null;

  return (
    <View className="absolute inset-0" pointerEvents="box-none">
      <Pressable onPress={onClose} className="absolute inset-0">
        <Animated.View
          className="absolute inset-0 bg-black"
          style={overlayStyle}
          pointerEvents="none"
        />
      </Pressable>
      <GestureDetector gesture={drag}>
        <Animated.View
          className="absolute left-0 right-0 bg-surface2 rounded-t-xl border-t border-line"
          style={[{ height, top: 0 }, sheetStyle]}
        >
          <View className="self-center mt-3 w-10 h-1.5 rounded-full bg-line" />
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}
