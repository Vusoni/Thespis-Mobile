import dayjs from 'dayjs';
import { Image } from 'expo-image';
import { cssInterop } from 'nativewind';
import { Pressable, View } from 'react-native';
import 'dayjs/locale/pl';
import { Text } from '@/components/ui/Text';
import { t } from '@/lib/i18n';

cssInterop(Pressable, { className: 'style' });
cssInterop(View, { className: 'style' });
cssInterop(Image, { className: 'style' });

dayjs.locale('pl');

export type ShowCardData = {
  id: string;
  title: string;
  venueName: string;
  imageUrl: string | null;
  blurhash: string | null;
  pitch: string;
  forYouIf: string | null;
  nextDate: string | null; // ISO datetime
};

export function ShowCard({ data, onPress }: { data: ShowCardData; onPress?: () => void }) {
  const date = data.nextDate ? dayjs(data.nextDate).format('D MMMM, dddd · HH:mm') : null;

  return (
    <Pressable
      onPress={onPress}
      className="rounded-xl bg-paper overflow-hidden border border-line active:opacity-90"
    >
      <Image
        source={data.imageUrl}
        placeholder={data.blurhash ? { blurhash: data.blurhash } : undefined}
        contentFit="cover"
        transition={200}
        className="w-full aspect-[4/5] bg-line"
      />
      <View className="p-card gap-2">
        <Text variant="micro" className="text-inkSubtle">
          {data.venueName}
          {date ? ` · ${date}` : ''}
        </Text>
        <Text variant="h2">{data.title}</Text>
        <Text variant="body" className="text-inkMuted mt-1">
          {data.pitch}
        </Text>
        {data.forYouIf ? (
          <View className="mt-3 pt-3 border-t border-line">
            <Text variant="micro" className="text-accent">
              {t('thisWeek.forYouIf')}
            </Text>
            <Text variant="body" className="text-ink mt-1">
              {data.forYouIf}
            </Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}
