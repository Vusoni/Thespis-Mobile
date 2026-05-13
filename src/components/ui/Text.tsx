import { cssInterop } from 'nativewind';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

cssInterop(RNText, { className: 'style' });

type Variant =
  | 'hero'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'title'
  | 'bodyLg'
  | 'body'
  | 'label'
  | 'caption'
  | 'micro'
  | 'button'
  // Day-1 aliases — keep until all callers migrate.
  | 'display'
  | 'displayLg';

const variantClass: Record<Variant, string> = {
  hero: 'font-fraunces-bold text-hero text-ink',
  h1: 'font-fraunces-bold text-h1 text-ink',
  h2: 'font-fraunces-semibold text-h2 text-ink',
  h3: 'font-fraunces-semibold text-h3 text-ink',
  title: 'font-fraunces-semibold text-title text-ink',
  bodyLg: 'font-inter-regular text-bodyLg text-ink',
  body: 'font-inter-regular text-body text-ink',
  label: 'font-inter-medium text-label text-ink',
  caption: 'font-inter-regular text-caption text-inkMuted',
  micro: 'font-inter-medium text-micro text-inkMuted uppercase',
  button: 'font-inter-semibold text-button text-ink',
  display: 'font-fraunces-bold text-display text-ink',
  displayLg: 'font-fraunces-bold text-displayLg text-ink',
};

export type TextProps = RNTextProps & {
  variant?: Variant;
  className?: string;
};

export function Text({ variant = 'body', className, ...rest }: TextProps) {
  return <RNText className={`${variantClass[variant]} ${className ?? ''}`} {...rest} />;
}
