import { Screen, Text } from '@/components/ui';
import { t } from '@/lib/i18n';
import { cssInterop } from 'nativewind';
import { View } from 'react-native';

cssInterop(View, { className: 'style' });

export default function BrowseScreen() {
  return (
    <Screen edges={['top']}>
      <View className="flex-1 px-edge pt-2 gap-3">
        <Text variant="display">{t('tabs.browse')}</Text>
        <Text variant="body" className="text-inkMuted">
          {t('browse.placeholder')}
        </Text>
      </View>
    </Screen>
  );
}
