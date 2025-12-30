
export interface ServiceCardProps {
  title: string;
  description: string;
  items: string[];
  icon: React.ReactNode;
}

export interface UseCase {
  title: string;
  description: string;
  tags: string[];
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark'
}

export enum Page {
  HOME = 'home',
  SERVICES = 'services',
  CONTACT = 'contact'
}
