import { cssInterop } from 'nativewind';
import { View } from 'react-native';

cssInterop(View, { className: 'style' });

type Props = {
  /** 1-indexed current step. Dots up to and including this step are filled. */
  step: number;
  total?: 3;
};

/**
 * Onboarding progress indicator. Three dots only — the only place this is
 * used is the 3-step onboarding flow. Written as static JSX so we don't
 * have to silence the array-index-as-key lint.
 */
export function ProgressDots({ step }: Props) {
  return (
    <View className="flex-row gap-2">
      <View className={`flex-1 h-1 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-line'}`} />
      <View className={`flex-1 h-1 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-line'}`} />
      <View className={`flex-1 h-1 rounded-full ${step >= 3 ? 'bg-primary' : 'bg-line'}`} />
    </View>
  );
}
