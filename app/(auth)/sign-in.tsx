import { Button, Screen, Text } from '@/components/ui';
import { track } from '@/lib/analytics';
import { isMockMode } from '@/lib/env';
import { t } from '@/lib/i18n';
import { captureException } from '@/lib/sentry';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/stores/auth';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import { cssInterop } from 'nativewind';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, TextInput, View } from 'react-native';

cssInterop(View, { className: 'style' });
cssInterop(TextInput, { className: 'style' });
cssInterop(KeyboardAvoidingView, { className: 'style' });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignInScreen() {
  const router = useRouter();
  const mockSignIn = useAuth((s) => s.mockSignIn);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit() {
    if (!EMAIL_RE.test(email)) {
      setError(t('auth.signIn.email.invalid'));
      return;
    }
    setError(null);

    if (isMockMode) {
      // Day-1 demo: skip the network round-trip, route straight to the feed.
      track('magic_link_sent', { mock: true });
      mockSignIn(email);
      router.replace('/(tabs)');
      return;
    }

    setSubmitting(true);
    try {
      const { error: authErr } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: Linking.createURL('/') },
      });
      if (authErr) throw authErr;
      track('magic_link_sent', { mock: false });
      router.push({ pathname: '/(auth)/magic-link', params: { email } });
    } catch (e) {
      captureException(e);
      setError(t('auth.signIn.error'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="flex-1 px-edge justify-center gap-7">
          <View className="gap-3">
            <Text variant="micro" className="text-accent">
              {t('app.name').toUpperCase()}
            </Text>
            <Text variant="display">{t('auth.signIn.title')}</Text>
            <Text variant="bodyLg" className="text-inkMuted">
              {t('auth.signIn.subtitle')}
            </Text>
          </View>

          <View className="gap-2">
            <Text variant="micro">{t('auth.signIn.email.label')}</Text>
            <TextInput
              value={email}
              onChangeText={(v) => {
                setEmail(v);
                if (error) setError(null);
              }}
              placeholder={t('auth.signIn.email.placeholder')}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              autoCorrect={false}
              className="h-12 px-4 border border-line rounded-md bg-paper text-body text-ink"
              placeholderTextColor="#8A867D"
            />
            {error ? (
              <Text variant="caption" className="text-danger">
                {error}
              </Text>
            ) : null}
          </View>

          <Button label={t('auth.signIn.cta')} onPress={onSubmit} loading={submitting} />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
