/**
 * Event categories shown in onboarding interests, feed filters, and event cards.
 * `id` is the canonical slug stored in `events.category` and `users.interests`.
 */

export type CategoryId =
  | 'theatre'
  | 'cinema'
  | 'music'
  | 'art'
  | 'dance'
  | 'comedy'
  | 'opera'
  | 'standup';

export type Category = {
  id: CategoryId;
  labelPl: string;
  labelEn: string;
  emoji: string;
};

export const CATEGORIES: readonly Category[] = [
  { id: 'theatre', labelPl: 'Teatr', labelEn: 'Theatre', emoji: '🎭' },
  { id: 'cinema', labelPl: 'Kino', labelEn: 'Cinema', emoji: '🎬' },
  { id: 'music', labelPl: 'Muzyka', labelEn: 'Live Music', emoji: '🎶' },
  { id: 'art', labelPl: 'Sztuka', labelEn: 'Art', emoji: '🖼️' },
  { id: 'dance', labelPl: 'Taniec', labelEn: 'Dance', emoji: '💃' },
  { id: 'comedy', labelPl: 'Komedia', labelEn: 'Comedy', emoji: '🎉' },
  { id: 'opera', labelPl: 'Opera', labelEn: 'Opera', emoji: '🎼' },
  { id: 'standup', labelPl: 'Stand-up', labelEn: 'Stand-up', emoji: '🎤' },
] as const;

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  CategoryId,
  Category
>;
