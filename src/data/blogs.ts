import { BlogPost } from "@/types/blog";

/**
 * ============================================================================
 * VDS_SPHERE BLOG REGISTRY (GIT-DRIVEN CMS)
 * ============================================================================
 * 
 * HOW TO ADD A NEW BLOG POST:
 * 1. Add a new object to the `BLOG_POSTS` array below.
 * 2. Fill in the metadata (slug, title, excerpt, date, readTime, category, tags, author, coverImage).
 * 3. Populate the `content` array with blocks (paragraph, heading, code, callout, quote, list, keyTakeaways, image).
 * 4. Commit and push to Git: `git add . && git commit -m "feat: add new blog" && git push`
 * 5. Your deployment pipeline will automatically build and publish the new article with full SEO!
 * ============================================================================
 */

export const BLOG_AUTHORS = {
  vishnu: {
    name: "Vishnu Dev",
    role: "Founder & Lead Architect",
    avatar: "/images/hero-face.png",
    bio: "Founding engineer and systems architect at VDS_SPHERE. Obsessed with high-performance web systems, reactive 3D graphics, and intuitive digital experiences.",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  designTeam: {
    name: "VDS_SPHERE Design Studio",
    role: "UI/UX & Product Design",
    avatar: "/images/vdslogo.png",
    bio: "The multidisciplinary design collective at VDS_SPHERE crafting modern design systems, micro-interactions, and conversion-optimized interfaces.",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
  engineeringTeam: {
    name: "VDS_SPHERE Core Engineering",
    role: "Full-Stack & Cloud Systems",
    avatar: "/images/vdslogo.png",
    bio: "Core engineering team behind mission-critical client platforms, distributed serverless architectures, and next-gen frontend apps.",
    github: "https://github.com",
  },
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "scaling-nextjs-applications-production-guide",
    title: "Architecting High-Performance Next.js Applications: Production Lessons",
    subtitle: "A deep dive into React Server Components, streaming hydration, sub-second TTFB, and bundle optimization for enterprise scale.",
    excerpt: "Learn how we engineer Next.js architectures that handle millions of interactions with sub-second page loads, minimal client bundle sizes, and rock-solid caching.",
    date: "Sep 10, 2026",
    readTime: "7 min read",
    category: "Web Engineering",
    tags: ["Next.js", "React 19", "Performance", "Architecture", "TypeScript"],
    featured: true,
    coverImage: "/images/projects/project-1.jpg",
    author: BLOG_AUTHORS.vishnu,
    tableOfContents: [
      { id: "the-shift-to-server-components", title: "1. The Architectural Shift to Server Components", level: 2 },
      { id: "streaming-and-suspense-boundaries", title: "2. Streaming Hydration & Suspense Boundaries", level: 2 },
      { id: "optimizing-server-side-caching", title: "3. Strategic Server-Side Caching & Revalidation", level: 2 },
      { id: "code-splitting-and-bundle-diet", title: "4. Bundle Pruning & Dynamic Imports", level: 2 },
      { id: "production-takeaways", title: "5. Key Production Takeaways", level: 2 },
    ],
    content: [
      {
        type: "paragraph",
        content: "Modern web applications demand unmatched speed, seamless interactivity, and top-tier SEO. In our work at **VDS_SPHERE**, we frequently engineer high-traffic web apps where milliseconds directly correlate with conversion rates and user retention.",
      },
      {
        type: "callout",
        variant: "highlight",
        title: "The Golden Rule of Frontend Performance",
        content: "The fastest code is the code you never send to the browser. Leveraging React Server Components (RSC) allows us to eliminate megabytes of client JavaScript before it ever touches the wire.",
      },
      {
        type: "heading",
        level: 2,
        id: "the-shift-to-server-components",
        text: "1. The Architectural Shift to Server Components",
      },
      {
        type: "paragraph",
        content: "With Next.js and React 19, the mental model flips from *'everything runs in the browser by default'* to *'everything runs on the server unless interactivity is strictly required'*. Heavy markdown parsers, syntax highlighters, and data transformation logic never need to ship in the client bundle.",
      },
      {
        type: "code",
        language: "tsx",
        filename: "src/app/dashboard/page.tsx",
        code: `// Server Component by default - Zero client bundle overhead
import { Suspense } from "react";
import { fetchAnalyticsData } from "@/lib/db";
import { MetricsGrid } from "@/components/MetricsGrid";
import { SkeletonLoader } from "@/components/SkeletonLoader";

export default async function DashboardPage() {
  // Direct async server data fetch without client useEffect or useState waterfall
  const data = await fetchAnalyticsData();

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Real-Time Telemetry</h1>
      <Suspense fallback={<SkeletonLoader />}>
        <MetricsGrid initialMetrics={data} />
      </Suspense>
    </main>
  );
}`,
      },
      {
        type: "heading",
        level: 2,
        id: "streaming-and-suspense-boundaries",
        text: "2. Streaming Hydration & Suspense Boundaries",
      },
      {
        type: "paragraph",
        content: "Instead of waiting for every single database query to resolve before transmitting HTML, **Streaming SSR** allows the initial shell of the page (navbars, hero sections, static copy) to arrive in the client's browser within **~40 milliseconds**.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Pro Tip on Suspense Boundaries",
        content: "Wrap slow API calls or heavy third-party widgets in dedicated `<Suspense>` boundaries. Your Time-To-First-Byte (TTFB) and First Contentful Paint (FCP) will remain instantaneous.",
      },
      {
        type: "heading",
        level: 2,
        id: "optimizing-server-side-caching",
        text: "3. Strategic Server-Side Caching & Revalidation",
      },
      {
        type: "paragraph",
        content: "Granular tag-based revalidation (`revalidateTag`) ensures your edge cache remains blazingly fast while staying strictly in sync with database mutations without unnecessary cold starts.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Use tag-based cache keys (`fetch(url, { next: { tags: ['products'] } })`) for deterministic edge invalidation.",
          "Avoid caching user-specific authentication payloads at the CDN layer; isolate private routes into dynamic server segments.",
          "Employ `stale-while-revalidate` policies on public asset CDN distributions.",
        ],
      },
      {
        type: "quote",
        quote: "Architecture is about the trade-offs you make today that prevent catastrophic rewrites tomorrow. Keep client bundles featherlight.",
        author: "Vishnu Dev",
        role: "Founder, VDS_SPHERE",
      },
      {
        type: "heading",
        level: 2,
        id: "code-splitting-and-bundle-diet",
        text: "4. Bundle Pruning & Dynamic Imports",
      },
      {
        type: "paragraph",
        content: "For interactive libraries like 3D canvases (`three`, `ogl`) or charting suites, dynamic imports with `ssr: false` ensure that client bundles load on-demand only when scrolled into the viewport.",
      },
      {
        type: "code",
        language: "tsx",
        filename: "src/components/InteractiveCanvas.tsx",
        code: `import dynamic from "next/dynamic";

// Dynamically load heavy 3D engine only on client viewport entry
const Heavy3DScene = dynamic(() => import("./ThreeScene"), {
  ssr: false,
  loading: () => <div className="h-96 w-full animate-pulse bg-gray-100 rounded-2xl" />,
});

export function HeroVisual() {
  return <Heavy3DScene />;
}`,
      },
      {
        type: "heading",
        level: 2,
        id: "production-takeaways",
        text: "5. Key Production Takeaways",
      },
      {
        type: "keyTakeaways",
        title: "Summary Checklist for Next.js 16 Systems",
        takeaways: [
          {
            title: "Zero Client Bloat",
            description: "Keep standard page layouts as Server Components to reduce initial JavaScript payload by 60-80%.",
          },
          {
            title: "Granular Streaming",
            description: "Use Suspense boundaries around third-party scripts and database calls to guarantee instant visual response.",
          },
          {
            title: "Deterministic Invalidation",
            description: "Utilize tag-based cache revalidation for lightning-fast reads with immediate write consistency.",
          },
        ],
      },
    ],
  },
  {
    slug: "designing-frictionless-mobile-ecommerce-ux",
    title: "The Anatomy of a 3-Second Checkout: Mobile E-Commerce UX Principles",
    subtitle: "How we eliminated cognitive drag and cart abandonment to achieve a 94% retention rate for modern direct-to-consumer mobile apps.",
    excerpt: "Cognitive overload is the number one cause of cart abandonment. Here is how we engineered frictionless checkout flows for consumer apps like Zirise.",
    date: "Sep 05, 2026",
    readTime: "6 min read",
    category: "UI/UX Design",
    tags: ["UI/UX Design", "Mobile Apps", "E-Commerce", "Conversion", "Figma"],
    coverImage: "/images/zirise/hero_mockup_2.png",
    author: BLOG_AUTHORS.designTeam,
    tableOfContents: [
      { id: "the-psychology-of-mobile-cart-abandonment", title: "1. The Psychology of Mobile Cart Abandonment", level: 2 },
      { id: "one-tap-delivery-controls", title: "2. One-Tap Delivery & Subscription Controls", level: 2 },
      { id: "visual-hierarchy-and-thumb-zones", title: "3. Ergonomics & Thumb-Zone Friendly Controls", level: 2 },
      { id: "micro-interactions-that-build-trust", title: "4. Micro-Interactions That Build Trust", level: 2 },
    ],
    content: [
      {
        type: "paragraph",
        content: "In mobile commerce, every unnecessary form field, ambiguous icon, or delayed animation degrades conversion. When we engineered the **Zirise Dairy & Biotics mobile experience**, our core objective was clear: allow users to configure a weekly fresh subscription and complete checkout in under **3 seconds**.",
      },
      {
        type: "heading",
        level: 2,
        id: "the-psychology-of-mobile-cart-abandonment",
        text: "1. The Psychology of Mobile Cart Abandonment",
      },
      {
        type: "paragraph",
        content: "Users on mobile devices are constantly dealing with distractions. If an app forces them to fill in redundant addresses, decipher unexpected shipping fees, or navigate nested modal menus, drop-off spikes exponentially.",
      },
      {
        type: "callout",
        variant: "warning",
        title: "The 3 Critical Friction Points in Mobile Checkout",
        content: "1. Forcing account registration before showing total cost.\n2. Hidden fees revealed at the final payment step.\n3. Cluttered form inputs that cause mobile keyboard misclicks.",
      },
      {
        type: "heading",
        level: 2,
        id: "one-tap-delivery-controls",
        text: "2. One-Tap Delivery & Subscription Controls",
      },
      {
        type: "paragraph",
        content: "For daily essentials like organic dairy and pantry goods, recurring subscriptions should never feel like a permanent lock-in. We designed an interactive calendar carousel where users can pause, skip, or modify delivery dates with a single swipe gesture.",
      },
      {
        type: "quote",
        quote: "True design elegance in product engineering is when complex business logic feels effortlessly simple to the end consumer.",
        author: "VDS_SPHERE Design Studio",
      },
      {
        type: "heading",
        level: 2,
        id: "visual-hierarchy-and-thumb-zones",
        text: "3. Ergonomics & Thumb-Zone Friendly Controls",
      },
      {
        type: "paragraph",
        content: "Over 80% of one-handed mobile interactions occur in the bottom third of modern phone screens. We anchored all primary call-to-actions, cart counters, and payment sheet triggers directly in the natural thumb zone.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Fixed bottom action bar with high-contrast 'Slide to Confirm Order' slider.",
          "Apple Pay & Google Pay native biometrics integration for zero-typing checkout.",
          "Haptic feedback triggers on successful payment confirmation.",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "micro-interactions-that-build-trust",
        text: "4. Micro-Interactions That Build Trust",
      },
      {
        type: "keyTakeaways",
        title: "Key Mobile UX Principles",
        takeaways: [
          {
            title: "Biometric 1-Tap Payments",
            description: "Eliminate manual credit card entries by integrating device-native Apple Pay and Google Wallet APIs.",
          },
          {
            title: "Predictive Cart Totals",
            description: "Display exact delivered price upfront, including tax and discounts, avoiding surprise pricing surges.",
          },
          {
            title: "Haptic Confirmation",
            description: "Subtle tactile vibrations provide psychological assurance that the transaction succeeded.",
          },
        ],
      },
    ],
  },
  {
    slug: "cross-platform-react-native-design-systems",
    title: "Building Unified Cross-Platform Design Systems for Scale",
    subtitle: "How to maintain design parity, accessible color tokens, and shared component primitives across iOS, Android, and Web.",
    excerpt: "Discover our systematic approach to managing multi-brand design tokens, responsive typography hierarchies, and reusable UI components across all platforms.",
    date: "Aug 28, 2026",
    readTime: "5 min read",
    category: "Mobile Development",
    tags: ["React Native", "Design Systems", "Mobile", "TypeScript", "Tailwind"],
    coverImage: "/images/projects/project-2.jpg",
    author: BLOG_AUTHORS.engineeringTeam,
    tableOfContents: [
      { id: "the-challenge-of-fragmentation", title: "1. The Challenge of Platform Fragmentation", level: 2 },
      { id: "single-source-of-truth-tokens", title: "2. Single Source of Truth Design Tokens", level: 2 },
      { id: "composable-ui-primitives", title: "3. Composable UI Primitives", level: 2 },
      { id: "automated-token-syncing", title: "4. Automated Token Syncing Pipelines", level: 2 },
    ],
    content: [
      {
        type: "paragraph",
        content: "When engineering digital products that span both native mobile apps (iOS & Android) and responsive web dashboards, design drift is the most common operational hazard. Without a strictly governed design system, spacing, colors, and typographic scale quickly diverge.",
      },
      {
        type: "heading",
        level: 2,
        id: "the-challenge-of-fragmentation",
        text: "1. The Challenge of Platform Fragmentation",
      },
      {
        type: "paragraph",
        content: "Native platforms have distinct navigation conventions, typography engines, and touch targets. Attempting to force a web paradigm onto iOS or an Android paradigm onto web alienates users on both ends.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Platform-Specific vs Shared Design",
        content: "Share 100% of your color tokens, spacing scales, and typography hierarchies, but respect native gesture navigation and OS-level animations.",
      },
      {
        type: "heading",
        level: 2,
        id: "single-source-of-truth-tokens",
        text: "2. Single Source of Truth Design Tokens",
      },
      {
        type: "paragraph",
        content: "We store design tokens in version-controlled JSON definitions. A compiler script transforms these tokens into CSS custom properties for Tailwind and typed JavaScript constants for React Native.",
      },
      {
        type: "code",
        language: "json",
        filename: "tokens/colors.json",
        code: `{
  "brand": {
    "primary": { "value": "#000000" },
    "accent": { "value": "#F97316" },
    "surface": { "value": "#FFFFFF" },
    "subtle": { "value": "#F8FAFC" }
  },
  "spacing": {
    "xs": "4px",
    "sm": "8px",
    "md": "16px",
    "lg": "24px",
    "xl": "32px"
  }
}`,
      },
      {
        type: "heading",
        level: 2,
        id: "composable-ui-primitives",
        text: "3. Composable UI Primitives",
      },
      {
        type: "paragraph",
        content: "By building primitive wrappers around basic elements (Typography, Buttons, Containers, Modals), product engineers can assemble complex views in minutes while adhering strictly to global brand guidelines.",
      },
      {
        type: "heading",
        level: 2,
        id: "automated-token-syncing",
        text: "4. Automated Token Syncing Pipelines",
      },
      {
        type: "keyTakeaways",
        title: "Design System Architecture Takeaways",
        takeaways: [
          {
            title: "Automated Token Builds",
            description: "Generate platform-specific types and stylesheets directly from a single JSON/Figma token source.",
          },
          {
            title: "Consistent Spacing Rhythm",
            description: "Stick to an 8-point spatial grid system across both native apps and web responsive layouts.",
          },
          {
            title: "Zero UI Regressions",
            description: "Automate visual snapshot testing across iOS, Android, and Web in your CI/CD pipeline.",
          },
        ],
      },
    ],
  },
  {
    slug: "modern-freelance-agency-tech-stack-2026",
    title: "Our 2026 Agency Tech Stack: Why We Choose TypeScript, Next.js, Three.js & Tailwind",
    subtitle: "The engineering toolchain that empowers our freelance team to ship high-polish, scalable digital products at startup speed.",
    excerpt: "An inside look at our battle-tested agency tech stack, developer tooling, and modern workflow for building bespoke digital experiences.",
    date: "Aug 15, 2026",
    readTime: "5 min read",
    category: "Product Strategy",
    tags: ["Agency Stack", "TypeScript", "Three.js", "Web Development", "Best Practices"],
    coverImage: "/images/projects/project-3.jpg",
    author: BLOG_AUTHORS.vishnu,
    tableOfContents: [
      { id: "the-modern-agency-philosophy", title: "1. The Modern Agency Philosophy", level: 2 },
      { id: "why-typescript-is-non-negotiable", title: "2. Why TypeScript is Non-Negotiable", level: 2 },
      { id: "immersive-3d-and-webgl-with-threejs", title: "3. Immersive 3D & WebGL with Three.js / OGL", level: 2 },
      { id: "our-deployment-and-ci-pipeline", title: "4. Our Git-Push Deployment Pipeline", level: 2 },
    ],
    content: [
      {
        type: "paragraph",
        content: "At **VDS_SPHERE**, we reject bloated, legacy toolchains. We believe modern client projects should be engineered with tools that combine developer ergonomics, rock-solid type safety, and breathtaking visual aesthetics.",
      },
      {
        type: "heading",
        level: 2,
        id: "the-modern-agency-philosophy",
        text: "1. The Modern Agency Philosophy",
      },
      {
        type: "paragraph",
        content: "Every tool in our stack is chosen to maximize speed-to-market without sacrificing code quality or runtime performance. We favor clean composability over monolithic frameworks.",
      },
      {
        type: "heading",
        level: 2,
        id: "why-typescript-is-non-negotiable",
        text: "2. Why TypeScript is Non-Negotiable",
      },
      {
        type: "paragraph",
        content: "Strict TypeScript ensures that client data models, component props, and API payloads are verified at compile time. Runtime type errors are virtually eliminated before a single line is deployed to staging.",
      },
      {
        type: "heading",
        level: 2,
        id: "immersive-3d-and-webgl-with-threejs",
        text: "3. Immersive 3D & WebGL with Three.js / OGL",
      },
      {
        type: "paragraph",
        content: "Static 2D websites are increasingly falling out of favor for premium agency landing pages. By integrating lightweight WebGL shaders and Three.js physics canvases, we deliver interactive experiences that leave lasting impressions on potential clients.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "GPU Optimization for WebGL",
        content: "Always throttle render loops when canvas elements are off-screen. Listen to IntersectionObserver events to pause GPU requestAnimationFrame calls and preserve battery life.",
      },
      {
        type: "heading",
        level: 2,
        id: "our-deployment-and-ci-pipeline",
        text: "4. Our Git-Push Deployment Pipeline",
      },
      {
        type: "paragraph",
        content: "With continuous integration connected directly to GitHub, every commit triggers automated linting, type validation, static HTML compilation, and global edge cache deployment in under **90 seconds**.",
      },
      {
        type: "keyTakeaways",
        title: "Key Takeaways from the VDS_SPHERE Stack",
        takeaways: [
          {
            title: "Strict Type Safety",
            description: "Zero runtime crashes through end-to-end TypeScript coverage from database queries to UI components.",
          },
          {
            title: "Sensory Web Design",
            description: "Blend modern typography with tasteful WebGL particle shaders and micro-interactions.",
          },
          {
            title: "Zero-Maintenance Static Pipelines",
            description: "Deploy fast, globally distributed static pages via Git without relying on vulnerable CMS backends.",
          },
        ],
      },
    ],
  },
];

// ============================================================================
// HELPER FUNCTIONS FOR BLOG QUERIES
// ============================================================================

/**
 * Returns all published blog posts sorted by newest first
 */
export function getAllBlogs(): BlogPost[] {
  return [...BLOG_POSTS];
}

/**
 * Returns the primary featured blog post (or the first post if none marked)
 */
export function getFeaturedBlog(): BlogPost {
  return BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];
}

/**
 * Returns a specific blog post by its URL slug
 */
export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
}

/**
 * Returns related blog posts excluding the current one
 */
export function getRelatedBlogs(
  currentSlug: string,
  category: string,
  limit: number = 3
): BlogPost[] {
  const sameCategory = BLOG_POSTS.filter(
    (p) => p.slug !== currentSlug && p.category === category
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const otherPosts = BLOG_POSTS.filter(
    (p) => p.slug !== currentSlug && p.category !== category
  );

  return [...sameCategory, ...otherPosts].slice(0, limit);
}

/**
 * Returns list of unique categories with post counts
 */
export function getAllCategories(): { name: string; count: number }[] {
  const counts: Record<string, number> = {};
  BLOG_POSTS.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  return Object.entries(counts).map(([name, count]) => ({ name, count }));
}

/**
 * Filter blogs by search query and category
 */
export function searchBlogs(
  query: string = "",
  category: string = "All"
): BlogPost[] {
  return BLOG_POSTS.filter((post) => {
    const matchesCategory =
      category === "All" || post.category.toLowerCase() === category.toLowerCase();

    if (!matchesCategory) return false;

    if (!query.trim()) return true;

    const q = query.toLowerCase();
    const titleMatch = post.title.toLowerCase().includes(q);
    const excerptMatch = post.excerpt.toLowerCase().includes(q);
    const tagMatch = post.tags.some((t) => t.toLowerCase().includes(q));

    return titleMatch || excerptMatch || tagMatch;
  });
}
