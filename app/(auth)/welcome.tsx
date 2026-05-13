import { Button, Screen, Text } from '@/components/ui';
import { t } from '@/lib/i18n';
import { useRouter } from 'expo-router';
import { cssInterop } from 'nativewind';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

cssInterop(View, { className: 'style' });
cssInterop(Animated.View, { className: 'style' });

export default function WelcomeScreen() {
  const router = useRouter();
  const glow = useSharedValue(0.35);

  useEffect(() => {
    glow.value = withRepeat(
      withTiming(0.75, { duration: 2400, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [glow]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
    transform: [{ scale: 0.85 + glow.value * 0.25 }],
  }));

  return (
    <Screen edges={['top', 'bottom']}>
      <View className="flex-1 items-center justify-center px-edge">
        <Animated.View
          pointerEvents="none"
          className="absolute bg-primary rounded-full"
          style={[
            {
              width: 480,
              height: 480,
              top: '18%',
              shadowColor: '#C9A84C',
              shadowOpacity: 0.5,
              shadowRadius: 80,
              shadowOffset: { width: 0, height: 0 },
            },
            glowStyle,
          ]}
        />

        <View className="items-center gap-5 z-10">
          <Text variant="micro" className="text-primary tracking-widest">
            {t('welcome.eyebrow').toUpperCase()}
          </Text>
          <Text variant="h1" className="text-center px-4">
            {t('welcome.heroline')}
          </Text>
          <Text variant="bodyLg" className="text-center text-inkMuted px-6">
            {t('welcome.tagline')}
          </Text>
        </View>

        <View className="absolute bottom-10 left-0 right-0 px-edge gap-3">
          <Button
            label={t('welcome.cta.start')}
            variant="primary"
            fullWidth
            onPress={() => router.push('/(auth)/register')}
          />
          <Button
            label={t('welcome.cta.login')}
            variant="ghost"
            fullWidth
            onPress={() => router.push('/(auth)/login')}
          />
        </View>
      </View>
    </Screen>
  );
}
