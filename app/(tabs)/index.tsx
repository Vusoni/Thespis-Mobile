import { ShowCard, type ShowCardData } from '@/components/domain/ShowCard';
import { Button, Screen, Text } from '@/components/ui';
import { type EditorialPickRow, useEditorialPicks } from '@/features/shows/queries';
import { track } from '@/lib/analytics';
import { t } from '@/lib/i18n';
import { useRouter } from 'expo-router';
import { cssInterop } from 'nativewind';
import { useEffect } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';

cssInterop(ScrollView, { className: 'style', contentContainerClassName: 'contentContainerStyle' });
cssInterop(View, { className: 'style' });

function toCard(pick: EditorialPickRow): ShowCardData {
  return {
    id: pick.show.id,
    title: pick.show.title_pl,
    venueName: pick.show.venue?.name ?? '',
    imageUrl: pick.show.image_url,
    blurhash: pick.show.hero_blurhash,
    pitch: pick.pitch_pl,
    forYouIf: pick.for_you_if_pl,
    nextDate: pick.next_performance?.starts_at ?? null,
  };
}

export default function ThisWeekScreen() {
  const router = useRouter();
  const { data, isLoading, isRefetching, refetch, error } = useEditorialPicks();

  useEffect(() => {
    if (data && data.length > 0) {
      track('week_feed_viewed', { count: data.length });
    }
  }, [data]);

  return (
    <Screen edges={['top']}>
      <ScrollView
        contentContainerClassName="px-edge pb-12 pt-2 gap-6"
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => {
              void refetch();
            }}
          />
        }
      >
        <View className="gap-1">
          <Text variant="micro" className="text-accent">
            {t('thisWeek.subtitle')}
          </Text>
          <Text variant="display">{t('thisWeek.header')}</Text>
        </View>

        {isLoading ? <SkeletonCards /> : null}

        {error ? (
          <View className="gap-3 py-8">
            <Text variant="title">{t('thisWeek.error.title')}</Text>
            <Button
              label={t('thisWeek.error.cta')}
              variant="ghost"
              onPress={() => {
                void refetch();
              }}
            />
          </View>
        ) : null}

        {!isLoading && !error && data && data.length === 0 ? (
          <View className="gap-2 py-8">
            <Text variant="title">{t('thisWeek.empty.title')}</Text>
            <Text variant="body" className="text-inkMuted">
              {t('thisWeek.empty.subtitle')}
            </Text>
          </View>
        ) : null}

        {data?.map((pick) => (
          <ShowCard
            key={pick.id}
            data={toCard(pick)}
            onPress={() => router.push(`/show/${pick.show.id}`)}
          />
        ))}
      </ScrollView>
    </Screen>
  );
}

function SkeletonCards() {
  return (
    <View className="gap-6">
      {[0, 1, 2].map((i) => (
        <View key={i} className="rounded-xl bg-line/40 aspect-[4/5] w-full" />
      ))}
    </View>
  );
}
