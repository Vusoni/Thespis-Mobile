import { cssInterop } from 'nativewind';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

cssInterop(RNText, { className: 'style' });

type Variant =
  | 'display'
  | 'displayLg'
  | 'h1'
  | 'h2'
  | 'title'
  | 'body'
  | 'bodyLg'
  | 'caption'
  | 'micro';

const variantClass: Record<Variant, string> = {
  displayLg: 'font-serif text-displayLg text-ink',
  display: 'font-serif text-display text-ink',
  h1: 'font-serif text-h1 text-ink',
  h2: 'font-serif text-h2 text-ink',
  title: 'font-serif text-title text-ink',
  bodyLg: 'font-sans text-bodyLg text-ink',
  body: 'font-sans text-body text-ink',
  caption: 'font-sans text-caption text-inkMuted',
  micro: 'font-sans text-micro text-inkMuted uppercase',
};

export type TextProps = RNTextProps & {
  variant?: Variant;
  className?: string;
};

export function Text({ variant = 'body', className, ...rest }: TextProps) {
  return <RNText className={`${variantClass[variant]} ${className ?? ''}`} {...rest} />;
}
