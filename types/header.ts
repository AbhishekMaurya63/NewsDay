export interface NavItem {
  label: string;
  href: string;
  dropdown?: string[];
}

export interface NewsCategory {
  id: string;
  name: string;
  color: string;
}

export interface BreakingNewsItem {
  id: string;
  title: string;
  category: string;
  timestamp: Date;
}