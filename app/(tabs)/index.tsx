import { EmptyState, Screen, Text } from '@/components/ui';
import { t } from '@/lib/i18n';
import { Ionicons } from '@expo/vector-icons';
import { cssInterop } from 'nativewind';
import { View } from 'react-native';

cssInterop(View, { className: 'style' });

/**
 * Foundation-phase stub. Ticketmaster ingestion, EventCard, CategoryFilter
 * and the going / interested attendance flow ship in the next plan.
 */
export default function FeedScreen() {
  return (
    <Screen edges={['top']}>
      <View className="px-edge pt-2 gap-1">
        <Text variant="micro" className="text-primary">
          {t('app.name').toUpperCase()}
        </Text>
        <Text variant="h1">{t('tabs.feed')}</Text>
      </View>
      <View className="flex-1 items-center justify-center">
        <EmptyState
          icon={<Ionicons name="sparkles-outline" size={32} color="#9A9590" />}
          title={t('feed.placeholder.title')}
          subtitle={t('feed.placeholder.subtitle')}
        />
      </View>
    </Screen>
  );
}
