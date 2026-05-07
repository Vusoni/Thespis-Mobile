import { Button, Screen, Text } from '@/components/ui';
import { t } from '@/lib/i18n';
import { useAuth } from '@/stores/auth';
import { cssInterop } from 'nativewind';
import { View } from 'react-native';

cssInterop(View, { className: 'style' });

export default function MeScreen() {
  const { user, signOut } = useAuth();

  return (
    <Screen edges={['top']}>
      <View className="flex-1 px-edge pt-2 gap-6">
        <Text variant="display">{t('tabs.me')}</Text>
        <View className="gap-1">
          <Text variant="micro">EMAIL</Text>
          <Text variant="body">{user?.email ?? '—'}</Text>
        </View>
        <Text variant="body" className="text-inkMuted">
          {t('me.placeholder')}
        </Text>
        <View className="mt-auto pb-8">
          <Button label="Wyloguj się" variant="ghost" onPress={signOut} />
        </View>
      </View>
    </Screen>
  );
}
