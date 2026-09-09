export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
