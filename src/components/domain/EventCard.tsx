import { Badge } from '@/components/ui/Badge';
import { Text } from '@/components/ui/Text';
import { Image } from 'expo-image';
import { cssInterop } from 'nativewind';
import { Pressable, View } from 'react-native';

cssInterop(Pressable, { className: 'style' });
cssInterop(View, { className: 'style' });
cssInterop(Image, { className: 'style' });

export type EventCardData = {
  id: string;
  title: string;
  venueName: string;
  city: string | null;
  category: string | null;
  imageUrl: string | null;
  blurhash: string | null;
  startsAt: string;
};

/**
 * Placeholder shape for the event feed. Built out fully in the next phase
 * alongside the Ticketmaster ingestion and going/interested attendance UI.
 */
export function EventCard({ data, onPress }: { data: EventCardData; onPress?: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="rounded-lg bg-surface overflow-hidden active:opacity-90"
    >
      <Image
        source={data.imageUrl}
        placeholder={data.blurhash ? { blurhash: data.blurhash } : undefined}
        contentFit="cover"
        transition={200}
        className="w-full h-44 bg-line"
      />
      <View className="p-4 gap-2">
        {data.category ? <Badge label={data.category} variant="primary" /> : null}
        <Text variant="h3">{data.title}</Text>
        <Text variant="caption" className="text-inkMuted">
          {data.venueName}
          {data.city ? ` · ${data.city}` : ''}
        </Text>
      </View>
    </Pressable>
  );
}
