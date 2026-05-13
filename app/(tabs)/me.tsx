import { Avatar, Button, Card, Divider, Screen, Text } from '@/components/ui';
import { t } from '@/lib/i18n';
import { useAuth } from '@/stores/auth';
import { cssInterop } from 'nativewind';
import { ScrollView, View } from 'react-native';

cssInterop(View, { className: 'style' });
cssInterop(ScrollView, { className: 'style', contentContainerClassName: 'contentContainerStyle' });

export default function MeScreen() {
  const user = useAuth((s) => s.user);
  const profile = useAuth((s) => s.profile);
  const signOut = useAuth((s) => s.signOut);

  return (
    <Screen edges={['top']}>
      <ScrollView contentContainerClassName="px-edge pt-2 pb-12 gap-6">
        <Text variant="h1">{t('tabs.me')}</Text>

        <Card bordered className="p-4 gap-4">
          <View className="flex-row items-center gap-4">
            <Avatar
              source={profile?.avatar_url ?? null}
              initials={profile?.display_name?.slice(0, 1) ?? user?.email?.slice(0, 1) ?? '?'}
              size="lg"
            />
            <View className="flex-1 gap-1">
              <Text variant="h3">{profile?.display_name ?? '—'}</Text>
              <Text variant="caption" className="text-inkMuted">
                {user?.email ?? ''}
              </Text>
            </View>
          </View>
        </Card>

        <View className="gap-3">
          <Text variant="micro">{t('me.email').toUpperCase()}</Text>
          <Text variant="body">{user?.email ?? '—'}</Text>
        </View>

        <Divider />

        <Text variant="body" className="text-inkMuted">
          {t('me.placeholder.subtitle')}
        </Text>

        <View className="mt-auto pt-6">
          <Button label={t('me.signOut')} variant="ghost" fullWidth onPress={signOut} />
        </View>
      </ScrollView>
    </Screen>
  );
}
