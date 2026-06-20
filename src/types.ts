export interface PainCard {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Benefit {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export interface Discovery {
  id: string;
  text: string;
}

export interface Testimonial {
  id: string;
  stars: number;
  quote: string;
  author: string;
  handle: string;
  avatarInitials: string;
  imageUrl?: string;
}

export interface CourseModule {
  id: string;
  numLabel: string;
  title: string;
  description: string;
}

export interface BonusItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  oldPrice: string;
  imgDescription: string;
  imageUrl?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
