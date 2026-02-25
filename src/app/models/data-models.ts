// DATA MODELS FOR FLUTTER CONVERSION
// These models represent the core data structures used throughout the app

/**
 * Task Model
 * Represents a weekly task that users need to complete
 */
export interface Task {
  id: number;
  title: string;
  points: number;
  icon: 'HelpCircle' | 'BookOpen' | 'Video' | 'FileText' | 'Heart';
  completed: boolean;
  week?: number;
}

/**
 * Reward Model
 * Represents rewards users can redeem with points
 */
export interface Reward {
  id: number;
  title: string;
  description: string;
  points: number;
  icon: string; // Emoji icon
}

/**
 * Resource Model
 * Represents educational content available to users
 */
export interface Resource {
  id: number;
  title: string;
  description: string;
  icon: 'BookOpen' | 'Video' | 'FileText' | 'Headphones' | 'Apple';
  color: string; // Hex color code
  type: 'Article' | 'Guide' | 'Video' | 'Template' | 'Audio';
}

/**
 * Message Model
 * Represents chat messages between user and healthcare provider
 */
export interface Message {
  id: number;
  text: string;
  sender: 'user' | 'nutritionist';
  timestamp: string;
}

/**
 * User Progress Model
 * Represents user's overall progress in the program
 */
export interface UserProgress {
  currentWeek: number;
  totalWeeks: number;
  tasksDone: number;
  totalPoints: number;
  weeksLeft: number;
  weeklyProgress: number; // Percentage (0-100)
}

/**
 * User Stats Model
 * Represents various user statistics
 */
export interface UserStats {
  lifetimePoints: number;
  pendingRequests: number;
  availablePoints: number;
}

// SAMPLE DATA FOR TESTING

export const sampleTasks: Task[] = [
  {
    id: 1,
    title: 'Complete Week 7 Health Survey',
    points: 25,
    icon: 'HelpCircle',
    completed: true,
    week: 7,
  },
  {
    id: 2,
    title: 'Read: Nutrition in Second Trimester',
    points: 15,
    icon: 'BookOpen',
    completed: true,
    week: 7,
  },
  {
    id: 3,
    title: 'Watch: Prenatal Yoga Basics',
    points: 20,
    icon: 'Video',
    completed: false,
    week: 7,
  },
  {
    id: 4,
    title: 'Update Birth Plan Preferences',
    points: 30,
    icon: 'FileText',
    completed: false,
    week: 8,
  },
  {
    id: 5,
    title: 'Log Daily Wellness Check-in',
    points: 10,
    icon: 'Heart',
    completed: false,
    week: 7,
  },
];

export const sampleRewards: Reward[] = [
  {
    id: 1,
    title: 'Free Prenatal Kit',
    description: 'A curated wellness kit for expecting moms',
    points: 60,
    icon: '🎁',
  },
  {
    id: 2,
    title: 'Premium Content Access',
    description: 'Access to exclusive educational content for 1 month',
    points: 300,
    icon: '🎁',
  },
  {
    id: 3,
    title: 'Gift Card $10',
    description: 'Digital gift card redeemable at major retailers',
    points: 500,
    icon: '🎁',
  },
];

export const sampleResources: Resource[] = [
  {
    id: 1,
    title: 'Pregnancy Week by Week',
    description: 'Comprehensive guide to each week of pregnancy',
    icon: 'BookOpen',
    color: '#0766F1',
    type: 'Article',
  },
  {
    id: 2,
    title: 'Nutrition During Pregnancy',
    description: 'Essential nutrients and meal planning tips',
    icon: 'Apple',
    color: '#10B981',
    type: 'Guide',
  },
  {
    id: 3,
    title: 'Prenatal Yoga Videos',
    description: 'Safe exercises for every trimester',
    icon: 'Video',
    color: '#F59E0B',
    type: 'Video',
  },
  {
    id: 4,
    title: 'Birth Plan Templates',
    description: 'Create your personalized birth plan',
    icon: 'FileText',
    color: '#C654D8',
    type: 'Template',
  },
  {
    id: 5,
    title: 'Meditation & Relaxation',
    description: 'Guided meditations for expectant mothers',
    icon: 'Headphones',
    color: '#0766F1',
    type: 'Audio',
  },
];

export const sampleMessages: Message[] = [
  {
    id: 1,
    text: "I've updated your meal plan for the second trimester.",
    sender: 'nutritionist',
    timestamp: 'Yesterday',
  },
  {
    id: 2,
    text: 'Please review when you get a chance and let me know if you have any questions.',
    sender: 'nutritionist',
    timestamp: 'Yesterday',
  },
  {
    id: 3,
    text: 'Will check it out today. Thanks!',
    sender: 'user',
    timestamp: 'Yesterday',
  },
];

export const sampleUserProgress: UserProgress = {
  currentWeek: 7,
  totalWeeks: 40,
  tasksDone: 12,
  totalPoints: 340,
  weeksLeft: 33,
  weeklyProgress: 70, // 70% of weekly tasks done
};

export const sampleUserStats: UserStats = {
  lifetimePoints: 1150,
  pendingRequests: 2,
  availablePoints: 130,
};
