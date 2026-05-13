import { Avatar, Button, Input, ProgressDots, Screen, Text, Toast } from '@/components/ui';
import { isMockMode } from '@/lib/env';
import { t } from '@/lib/i18n';
import { updateProfile } from '@/lib/profile';
import { captureException } from '@/lib/sentry';
import { useAuth } from '@/stores/auth';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { cssInterop } from 'nativewind';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';

cssInterop(View, { className: 'style' });
cssInterop(Pressable, { className: 'style' });
cssInterop(KeyboardAvoidingView, { className: 'style' });
cssInterop(ScrollView, { className: 'style', contentContainerClassName: 'contentContainerStyle' });

const BIO_MAX = 160;

export default function ProfileOnboardingScreen() {
  const router = useRouter();
  const userId = useAuth((s) => s.user?.id);
  const profile = useAuth((s) => s.profile);
  const setProfile = useAuth((s) => s.setProfile);
  const refreshProfile = useAuth((s) => s.refreshProfile);

  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; variant: 'error' } | null>(null);

  async function pickPhoto() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (result.canceled) return;
      const asset = result.assets[0];
      if (!asset) return;
      // Foundation phase: keep the local URI as a preview. Real Supabase
      // Storage upload to the `avatars` bucket lands in the next phase.
      setAvatarUri(asset.uri);
    } catch (e) {
      captureException(e);
      setToast({ message: t('onboarding.profile.uploadError'), variant: 'error' });
      setTimeout(() => setToast(null), 2500);
    }
  }

  async function persistAndFinish(skip: boolean) {
    if (!skip && displayName.trim().length === 0) {
      setError(t('onboarding.profile.nameRequired'));
      return;
    }
    setError(null);

    if (isMockMode) {
      if (profile) {
        setProfile({
          ...profile,
          display_name: skip ? profile.display_name : displayName.trim(),
          bio: skip ? profile.bio : bio.trim() || null,
          avatar_url: skip ? profile.avatar_url : avatarUri,
          onboarded_at: new Date().toISOString(),
        });
      }
      router.replace('/(tabs)');
      return;
    }

    if (!userId) return;
    setSaving(true);
    const { error: err } = await updateProfile(userId, {
      display_name: skip ? undefined : displayName.trim(),
      bio: skip ? undefined : bio.trim() || null,
      avatar_url: skip ? undefined : avatarUri,
      onboarded_at: new Date().toISOString(),
    });
    setSaving(false);
    if (err) {
      setToast({ message: t('onboarding.profile.saveError'), variant: 'error' });
      setTimeout(() => setToast(null), 2500);
      return;
    }
    await refreshProfile();
    router.replace('/(tabs)');
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="px-edge pt-12 pb-32 gap-6"
          keyboardShouldPersistTaps="handled"
        >
          <ProgressDots step={3} total={3} />
          <View className="gap-3">
            <Text variant="micro" className="text-inkMuted">
              {t('onboarding.step', { current: 3, total: 3 })}
            </Text>
            <Text variant="h2">{t('onboarding.profile.title')}</Text>
            <Text variant="bodyLg" className="text-inkMuted">
              {t('onboarding.profile.subtitle')}
            </Text>
          </View>

          <View className="items-center gap-3">
            <Pressable onPress={pickPhoto} className="active:opacity-80">
              {avatarUri ? (
                <Avatar source={avatarUri} size="xl" />
              ) : (
                <View className="w-32 h-32 rounded-full bg-surface2 border-2 border-dashed border-line items-center justify-center">
                  <Ionicons name="camera-outline" size={32} color="#9A9590" />
                </View>
              )}
            </Pressable>
            <Pressable onPress={pickPhoto}>
              <Text variant="label" className="text-primary">
                {t('onboarding.profile.upload')}
              </Text>
            </Pressable>
          </View>

          <View className="gap-4">
            <Input
              label={t('onboarding.profile.name.label')}
              value={displayName}
              onChangeText={(v) => {
                setDisplayName(v);
                if (error) setError(null);
              }}
              placeholder={t('onboarding.profile.name.placeholder')}
              autoCapitalize="words"
              error={error}
              maxLength={40}
            />
            <View className="gap-2">
              <Input
                label={t('onboarding.profile.bio.label')}
                value={bio}
                onChangeText={(v) => setBio(v.slice(0, BIO_MAX))}
                placeholder={t('onboarding.profile.bio.placeholder')}
                multiline
                maxLength={BIO_MAX}
              />
              <Text variant="caption" className="text-inkMuted text-right">
                {t('onboarding.profile.bioCount', { count: bio.length })}
              </Text>
            </View>
          </View>
        </ScrollView>

        <View className="absolute bottom-8 left-0 right-0 px-edge gap-3">
          <Button
            label={t('onboarding.profile.finish')}
            fullWidth
            loading={saving}
            onPress={() => persistAndFinish(false)}
          />
          <Pressable
            onPress={() => persistAndFinish(true)}
            className="self-center py-2"
            disabled={saving}
          >
            <Text variant="caption" className="text-inkMuted">
              {t('onboarding.profile.skip')}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      {toast ? <Toast visible message={toast.message} variant={toast.variant} /> : null}
    </Screen>
  );
}
