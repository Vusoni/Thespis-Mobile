import { Button, ProgressDots, Screen, Text } from '@/components/ui';
import { CATEGORIES, type CategoryId } from '@/constants/categories';
import { isMockMode } from '@/lib/env';
import { t } from '@/lib/i18n';
import { updateProfile } from '@/lib/profile';
import { useAuth } from '@/stores/auth';
import { useRouter } from 'expo-router';
import { cssInterop } from 'nativewind';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

cssInterop(View, { className: 'style' });
cssInterop(Pressable, { className: 'style' });
cssInterop(ScrollView, { className: 'style', contentContainerClassName: 'contentContainerStyle' });

export default function InterestsScreen() {
  const router = useRouter();
  const userId = useAuth((s) => s.user?.id);
  const profile = useAuth((s) => s.profile);
  const setProfile = useAuth((s) => s.setProfile);
  const refreshProfile = useAuth((s) => s.refreshProfile);
  const [selected, setSelected] = useState<Set<CategoryId>>(new Set());
  const [saving, setSaving] = useState(false);

  function toggle(id: CategoryId) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function onContinue() {
    if (selected.size === 0) return;
    const interests = Array.from(selected);

    if (isMockMode) {
      if (profile) setProfile({ ...profile, interests });
      router.push('/(auth)/onboarding/location');
      return;
    }

    if (!userId) return;
    setSaving(true);
    const { error } = await updateProfile(userId, { interests });
    if (error) {
      console.warn('[onboarding] failed to save interests', error.message);
      setSaving(false);
      return;
    }
    await refreshProfile();
    setSaving(false);
    router.push('/(auth)/onboarding/location');
  }

  return (
    <Screen>
      <ScrollView contentContainerClassName="px-edge pt-12 pb-32 gap-6">
        <ProgressDots step={1} total={3} />
        <View className="gap-3">
          <Text variant="micro" className="text-inkMuted">
            {t('onboarding.step', { current: 1, total: 3 })}
          </Text>
          <Text variant="h2">{t('onboarding.interests.title')}</Text>
          <Text variant="bodyLg" className="text-inkMuted">
            {t('onboarding.interests.subtitle')}
          </Text>
        </View>

        <View className="flex-row flex-wrap" style={{ gap: 12 }}>
          {CATEGORIES.map((cat) => {
            const isSel = selected.has(cat.id);
            return (
              <Pressable
                key={cat.id}
                onPress={() => toggle(cat.id)}
                className={`w-[48%] aspect-square rounded-lg items-center justify-center gap-2 border ${
                  isSel ? 'bg-primary/10 border-primary' : 'bg-surface border-line'
                }`}
              >
                <Text variant="h2" style={{ fontSize: 36, lineHeight: 40 }}>
                  {cat.emoji}
                </Text>
                <Text variant="label" className={isSel ? 'text-primary' : 'text-ink'}>
                  {cat.labelPl}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text variant="caption" className="text-inkMuted text-center">
          {t('onboarding.interests.selectedCount', { count: selected.size })}
        </Text>
      </ScrollView>

      <View className="absolute bottom-8 left-0 right-0 px-edge">
        <Button
          label={t('common.continue')}
          fullWidth
          disabled={selected.size === 0 || saving}
          loading={saving}
          onPress={onContinue}
        />
      </View>
    </Screen>
  );
}
