import React from 'react';

export interface NavItem {
  name: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  content: string;
  keywords: string[];
}

export interface Service {
  title: string;
  description: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface FooterLink {
  name: string;
  path: string;
}