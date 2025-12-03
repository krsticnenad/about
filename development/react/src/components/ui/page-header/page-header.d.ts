export interface BreadcrumbProps {
  title: string;
  link?: string;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbProps[];
}
