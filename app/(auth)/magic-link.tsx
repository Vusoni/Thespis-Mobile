import { Screen, Text } from '@/components/ui';
import { t } from '@/lib/i18n';
import { useLocalSearchParams } from 'expo-router';
import { cssInterop } from 'nativewind';
import { View } from 'react-native';

cssInterop(View, { className: 'style' });

export default function MagicLinkScreen() {
  const { email } = useLocalSearchParams<{ email?: string }>();

  return (
    <Screen>
      <View className="flex-1 px-edge justify-center gap-4">
        <Text variant="micro" className="text-accent">
          {t('app.name').toUpperCase()}
        </Text>
        <Text variant="display">{t('auth.magicLink.title')}</Text>
        <Text variant="bodyLg" className="text-inkMuted">
          {t('auth.magicLink.subtitle', { email: email ?? '' })}
        </Text>
      </View>
    </Screen>
  );
}
