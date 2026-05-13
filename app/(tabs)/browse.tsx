import { EmptyState, Screen, Text } from '@/components/ui';
import { t } from '@/lib/i18n';
import { Ionicons } from '@expo/vector-icons';
import { cssInterop } from 'nativewind';
import { View } from 'react-native';

cssInterop(View, { className: 'style' });

export default function BrowseScreen() {
  return (
    <Screen edges={['top']}>
      <View className="px-edge pt-2">
        <Text variant="h1">{t('tabs.browse')}</Text>
      </View>
      <View className="flex-1 items-center justify-center">
        <EmptyState
          icon={<Ionicons name="map-outline" size={32} color="#9A9590" />}
          title={t('browse.placeholder.title')}
          subtitle={t('browse.placeholder.subtitle')}
        />
      </View>
    </Screen>
  );
}
