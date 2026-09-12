export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
  bio: string;
  twitter?: string;
  linkedin?: string;
  github?: string;
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: 2 | 3;
}

export type ContentBlockType =
  | "paragraph"
  | "heading"
  | "code"
  | "callout"
  | "quote"
  | "list"
  | "keyTakeaways"
  | "image"
  | "comparison";

export interface ParagraphBlock {
  type: "paragraph";
  content: string; // Supports bold **text**, links [text](url), inline `code`
}

export interface HeadingBlock {
  type: "heading";
  level: 2 | 3;
  id: string;
  text: string;
}

export interface CodeBlock {
  type: "code";
  language: string;
  code: string;
  filename?: string;
}

export interface CalloutBlock {
  type: "callout";
  variant: "info" | "tip" | "warning" | "highlight";
  title?: string;
  content: string;
}

export interface QuoteBlock {
  type: "quote";
  quote: string;
  author?: string;
  role?: string;
}

export interface ListBlock {
  type: "list";
  ordered?: boolean;
  items: string[];
}

export interface KeyTakeawaysBlock {
  type: "keyTakeaways";
  title?: string;
  takeaways: {
    title: string;
    description: string;
  }[];
}

export interface ImageBlock {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
}

export interface ComparisonBlock {
  type: "comparison";
  title?: string;
  headers: [string, string];
  rows: { left: string; right: string }[];
}

export type BlogContentBlock =
  | ParagraphBlock
  | HeadingBlock
  | CodeBlock
  | CalloutBlock
  | QuoteBlock
  | ListBlock
  | KeyTakeawaysBlock
  | ImageBlock
  | ComparisonBlock;

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  date: string; // e.g., "Sep 12, 2026"
  readTime: string; // e.g., "5 min read"
  category: "Web Engineering" | "UI/UX Design" | "Mobile Development" | "Cloud & DevOps" | "Product Strategy";
  tags: string[];
  featured?: boolean;
  coverImage: string;
  author: BlogAuthor;
  tableOfContents: TableOfContentsItem[];
  content: BlogContentBlock[];
}
