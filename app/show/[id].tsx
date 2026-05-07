import { Screen, Text } from '@/components/ui';
import { useLocalSearchParams } from 'expo-router';
import { cssInterop } from 'nativewind';
import { View } from 'react-native';

cssInterop(View, { className: 'style' });

export default function ShowDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen>
      <View className="flex-1 px-edge pt-2 gap-3">
        <Text variant="micro">SPEKTAKL</Text>
        <Text variant="display">Szczegóły wkrótce</Text>
        <Text variant="body" className="text-inkMuted">
          ID: {id}
        </Text>
      </View>
    </Screen>
  );
}
