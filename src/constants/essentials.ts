import type { Essential } from '@/types/essential';

// Available daily essential activities

export const DAILY_ESSENTIALS: Essential[] = [
  {
    id: 'drink-water',
    title: 'Drink a glass of water',
    category: 'hydration',
    icon: 'water-outline',
  },
  {
    id: 'eat-meal',
    title: 'Eat a meal',
    category: 'nutrition',
    icon: 'restaurant-outline',
  },
  {
    id: 'brush-teeth',
    title: 'Brush your teeth',
    category: 'hygiene',
    icon: 'sparkles-outline',
  },
  {
    id: 'take-shower',
    title: 'Take a shower',
    category: 'hygiene',
    icon: 'water-outline',
  },
  {
    id: 'stretch',
    title: 'Stretch your body',
    category: 'physical',
    icon: 'body-outline',
  },
  {
    id: 'take-walk',
    title: 'Take a short walk',
    category: 'physical',
    icon: 'walk-outline',
  },
  {
    id: 'take-rest',
    title: 'Take a moment to rest',
    category: 'emotional',
    icon: 'heart-outline',
  },
  {
    id: 'journal',
    title: 'Write in your journal',
    category: 'emotional',
    icon: 'book-outline',
  },
  {
    id: 'reach-out',
    title: 'Reach out to someone you trust',
    category: 'social',
    icon: 'chatbubbles-outline',
  },
];

// Suggested essentials during onboarding

export const DEFAULT_ESSENTIAL_IDS: string[] = [
  'drink-water',
  'eat-meal',
  'brush-teeth',
  'stretch',
  'take-rest',
];