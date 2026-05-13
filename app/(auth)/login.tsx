import { Button, Divider, Input, Screen, Text } from '@/components/ui';
import { track } from '@/lib/analytics';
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

export default function LoginScreen() {
  const router = useRouter();
  const mockSignIn = useAuth((s) => s.mockSignIn);
  const setProfile = useAuth((s) => s.setProfile);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit() {
    if (!EMAIL_RE.test(email)) {
      setError(t('auth.error.emailInvalid'));
      return;
    }
    if (password.length < 8) {
      setError(t('auth.error.passwordShort'));
      return;
    }
    setError(null);

    if (isMockMode) {
      track('login_succeeded', { mock: true });
      mockSignIn(email);
      // Mock login: pretend the user is already onboarded so the gate routes
      // straight to the tabs instead of the onboarding stack.
      setProfile({
        id: 'mock-user-id',
        username: 'mockuser',
        display_name: 'Mock User',
        bio: null,
        avatar_url: null,
        city_id: null,
        birth_year: null,
        interests: ['theatre'],
        is_premium: false,
        premium_until: null,
        push_token: null,
        locale: 'pl',
        onboarded_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      router.replace('/(tabs)');
      return;
    }

    setSubmitting(true);
    try {
      const { error: err } = await supabase.auth.signInWithPassword({ email, password });
      if (err) throw err;
      track('login_succeeded', { mock: false });
      // AuthGate handles the redirect once profile lands.
    } catch (e) {
      captureException(e);
      setError(t('auth.error.signInFailed'));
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
            <Text variant="h2">{t('auth.login.title')}</Text>
            <Text variant="bodyLg" className="text-inkMuted">
              {t('auth.login.subtitle')}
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
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="password"
              error={error}
              rightSlot={
                <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={8}>
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#9A9590"
                  />
                </Pressable>
              }
            />
          </View>

          <Button label={t('auth.login.cta')} onPress={onSubmit} loading={submitting} fullWidth />

          <View className="flex-row items-center gap-3">
            <Divider className="flex-1" />
            <Text variant="caption" className="text-inkMuted">
              {t('auth.or')}
            </Text>
            <Divider className="flex-1" />
          </View>

          <View className="gap-3">
            {Platform.OS === 'ios' ? (
              <Button
                label={t('auth.continueApple')}
                variant="secondary"
                fullWidth
                onPress={() => {
                  /* TODO: wire expo-apple-authentication in next phase */
                }}
              />
            ) : null}
            <Button
              label={t('auth.continueGoogle')}
              variant="secondary"
              fullWidth
              onPress={() => {
                /* TODO: wire Google OAuth in next phase */
              }}
            />
          </View>

          <Pressable
            onPress={() => router.replace('/(auth)/register')}
            className="items-center pt-2"
          >
            <Text variant="body" className="text-inkMuted">
              {t('auth.login.noAccount')}
              <Text variant="body" className="text-primary">
                {t('auth.login.signupLink')}
              </Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
