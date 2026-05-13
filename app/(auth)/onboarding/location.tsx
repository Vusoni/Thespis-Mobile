import { Button, ProgressDots, Screen, Text } from '@/components/ui';
import { CITIES, type CityId } from '@/constants/cities';
import { isMockMode } from '@/lib/env';
import { t } from '@/lib/i18n';
import { updateProfile } from '@/lib/profile';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/stores/auth';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { cssInterop } from 'nativewind';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

cssInterop(View, { className: 'style' });
cssInterop(Pressable, { className: 'style' });
cssInterop(ScrollView, { className: 'style', contentContainerClassName: 'contentContainerStyle' });

async function cityIdForSlug(slug: CityId): Promise<string | null> {
  if (isMockMode) return slug;
  const { data, error } = await supabase.from('cities').select('id').eq('slug', slug).maybeSingle();
  if (error || !data) return null;
  return data.id;
}

export default function LocationScreen() {
  const router = useRouter();
  const userId = useAuth((s) => s.user?.id);
  const profile = useAuth((s) => s.profile);
  const setProfile = useAuth((s) => s.setProfile);
  const refreshProfile = useAuth((s) => s.refreshProfile);
  const [selected, setSelected] = useState<CityId | null>(null);
  const [saving, setSaving] = useState(false);

  async function onContinue() {
    if (!selected) return;

    if (isMockMode) {
      if (profile) setProfile({ ...profile, city_id: selected });
      router.push('/(auth)/onboarding/profile');
      return;
    }

    if (!userId) return;
    setSaving(true);
    const cityUuid = await cityIdForSlug(selected);
    if (cityUuid) {
      const { error } = await updateProfile(userId, { city_id: cityUuid });
      if (error) {
        console.warn('[onboarding] failed to save city', error.message);
        setSaving(false);
        return;
      }
      await refreshProfile();
    }
    setSaving(false);
    router.push('/(auth)/onboarding/profile');
  }

  return (
    <Screen>
      <ScrollView contentContainerClassName="px-edge pt-12 pb-32 gap-6">
        <ProgressDots step={2} total={3} />
        <View className="gap-3">
          <Text variant="micro" className="text-inkMuted">
            {t('onboarding.step', { current: 2, total: 3 })}
          </Text>
          <Text variant="h2">{t('onboarding.location.title')}</Text>
          <Text variant="bodyLg" className="text-inkMuted">
            {t('onboarding.location.subtitle')}
          </Text>
        </View>

        <View className="gap-3">
          {CITIES.map((city) => {
            const isSel = selected === city.id;
            return (
              <Pressable
                key={city.id}
                onPress={() => setSelected(city.id)}
                className={`flex-row items-center justify-between p-4 rounded-lg border ${
                  isSel ? 'bg-primary/10 border-primary' : 'bg-surface border-line'
                }`}
              >
                <Text variant="bodyLg" className={isSel ? 'text-primary' : 'text-ink'}>
                  {city.label}
                </Text>
                {isSel ? (
                  <Ionicons name="checkmark-circle" size={22} color="#C9A84C" />
                ) : (
                  <View className="w-5 h-5 rounded-full border border-line" />
                )}
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View className="absolute bottom-8 left-0 right-0 px-edge">
        <Button
          label={t('common.continue')}
          fullWidth
          disabled={!selected || saving}
          loading={saving}
          onPress={onContinue}
        />
      </View>
    </Screen>
  );
}
