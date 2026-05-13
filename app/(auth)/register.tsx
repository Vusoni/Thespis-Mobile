import { Button, Input, Screen, Text } from '@/components/ui';
import { isMockMode } from '@/lib/env';
import { t } from '@/lib/i18n';
import { captureException } from '@/lib/sentry';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/stores/auth';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { cssInterop } from 'nativewind';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';

cssInterop(View, { className: 'style' });
cssInterop(Pressable, { className: 'style' });
cssInterop(KeyboardAvoidingView, { className: 'style' });
cssInterop(ScrollView, { className: 'style', contentContainerClassName: 'contentContainerStyle' });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen() {
  const router = useRouter();
  const mockSignIn = useAuth((s) => s.mockSignIn);
  const setProfile = useAuth((s) => s.setProfile);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit() {
    if (!EMAIL_RE.test(email)) return setError(t('auth.error.emailInvalid'));
    if (password.length < 8) return setError(t('auth.error.passwordShort'));
    if (password !== confirm) return setError(t('auth.error.passwordMismatch'));
    if (!consent) return setError(t('auth.register.consentRequired'));
    setError(null);

    if (isMockMode) {
      mockSignIn(email);
      // Fresh mock user — empty profile so the onboarding gate triggers.
      setProfile({
        id: 'mock-user-id',
        username: 'mockuser',
        display_name: null,
        bio: null,
        avatar_url: null,
        city_id: null,
        birth_year: null,
        interests: null,
        is_premium: false,
        premium_until: null,
        push_token: null,
        locale: 'pl',
        onboarded_at: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      router.replace('/(auth)/onboarding/interests');
      return;
    }

    setSubmitting(true);
    try {
      const { error: err } = await supabase.auth.signUp({ email, password });
      if (err) throw err;
      // AuthGate routes to onboarding once the session lands.
    } catch (e) {
      captureException(e);
      setError(t('auth.error.signUpFailed'));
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
        <ScrollView
          contentContainerClassName="px-edge pt-12 pb-8 gap-7"
          keyboardShouldPersistTaps="handled"
        >
          <View className="gap-3">
            <Text variant="micro" className="text-primary">
              {t('app.name').toUpperCase()}
            </Text>
            <Text variant="h2">{t('auth.register.title')}</Text>
            <Text variant="bodyLg" className="text-inkMuted">
              {t('auth.register.subtitle')}
            </Text>
          </View>

          <View className="gap-4">
            <Input
              label={t('auth.field.email')}
              value={email}
              onChangeText={(v) => {
                setEmail(v);
                if (error) setError(null);
              }}
              placeholder={t('auth.field.email.placeholder')}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              autoCorrect={false}
            />
            <Input
              label={t('auth.field.password')}
              value={password}
              onChangeText={(v) => {
                setPassword(v);
                if (error) setError(null);
              }}
              placeholder={t('auth.field.password.placeholder')}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password-new"
            />
            <Input
              label={t('auth.field.passwordConfirm')}
              value={confirm}
              onChangeText={(v) => {
                setConfirm(v);
                if (error) setError(null);
              }}
              placeholder={t('auth.field.passwordConfirm.placeholder')}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password-new"
              error={error}
            />
          </View>

          <Pressable
            onPress={() => setConsent(!consent)}
            className="flex-row items-start gap-3"
            accessibilityRole="checkbox"
            accessibilityState={{ checked: consent }}
            hitSlop={6}
          >
            <View
              className={`mt-0.5 w-5 h-5 rounded items-center justify-center border ${
                consent ? 'bg-primary border-primary' : 'bg-surface border-line'
              }`}
            >
              {consent ? <Ionicons name="checkmark" size={14} color="#0D0D0D" /> : null}
            </View>
            <Text variant="body" className="flex-1 text-inkMuted">
              {t('auth.register.consent')}
            </Text>
          </Pressable>

          <Button
            label={t('auth.register.cta')}
            onPress={onSubmit}
            loading={submitting}
            fullWidth
            disabled={!consent}
          />

          <Pressable onPress={() => router.replace('/(auth)/login')} className="items-center pt-2">
            <Text variant="body" className="text-inkMuted">
              {t('auth.register.hasAccount')}
              <Text variant="body" className="text-primary">
                {t('auth.register.loginLink')}
              </Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
