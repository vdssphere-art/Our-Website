# 🚀 How to Add & Publish New Blogs on VDS_SPHERE

This website uses a **Git-Driven Static CMS**. You do not need any database or admin backend! 

Whenever you want to publish a new blog post, simply add your post to the code, commit, and push to Git. Your deployment pipeline will automatically build and publish the post with high-performance static HTML and full SEO metadata.

---

## 📝 3 Simple Steps to Publish a New Blog

### Step 1: Open the Blog Registry
Open the file:
[`src/data/blogs.ts`](file:///c:/Users/Vishnu/Documents/Our-Website/src/data/blogs.ts)

### Step 2: Add Your Blog Post Object to `BLOG_POSTS`
Add a new object inside the `BLOG_POSTS` array:

```typescript
{
  slug: "my-new-awesome-blog-post", // This becomes the URL: /blogs/my-new-awesome-blog-post
  title: "Building Modern AI Agents with TypeScript",
  subtitle: "A practical guide to architecting autonomous agent pipelines with Next.js.",
  excerpt: "Discover how we build low-latency AI agents using streaming APIs and TypeScript.",
  date: "Sep 15, 2026",
  readTime: "5 min read",
  category: "Web Engineering", // Options: "Web Engineering" | "UI/UX Design" | "Mobile Development" | "Cloud & DevOps" | "Product Strategy"
  tags: ["AI", "TypeScript", "Next.js", "Agents"],
  featured: true, // (optional) set to true to feature on the /blogs hero
  coverImage: "/images/projects/project-1.jpg", // path to your image in /public/images/
  author: BLOG_AUTHORS.vishnu, // or BLOG_AUTHORS.designTeam or BLOG_AUTHORS.engineeringTeam
  tableOfContents: [
    { id: "introduction", title: "1. Introduction", level: 2 },
    { id: "core-architecture", title: "2. Core Architecture", level: 2 },
    { id: "key-takeaways", title: "3. Key Takeaways", level: 2 },
  ],
  content: [
    {
      type: "paragraph",
      content: "Here is your opening paragraph. You can format with **bold text**, *italics*, and `inline code` or [clickable links](https://vds-sphere.com).",
    },
    {
      type: "callout",
      variant: "tip", // "info" | "tip" | "warning" | "highlight"
      title: "Pro Tip",
      content: "This renders a styled alert box.",
    },
    {
      type: "heading",
      level: 2,
      id: "introduction", // matches the tableOfContents id above
      text: "1. Introduction",
    },
    {
      type: "code",
      language: "tsx",
      filename: "src/agents/agent.ts",
      code: `export async function runAgent() {\n  console.log("Running...");\n}`,
    },
    {
      type: "quote",
      quote: "Design is not just what it looks like and feels like. Design is how it works.",
      author: "Steve Jobs",
    },
    {
      type: "keyTakeaways",
      title: "Key Takeaways",
      takeaways: [
        {
          title: "Speed Matters",
          description: "Sub-second response times keep users engaged.",
        },
      ],
    },
  ],
},
```

### Step 3: Git Commit & Push
Run in your terminal:
```bash
git add .
git commit -m "feat(blog): publish new post on modern AI agents"
git push origin main
```

🎉 **That's it!** Your pipeline will build the static HTML and publish your new blog post at `/blogs/my-new-awesome-blog-post`.

---

## 🎨 Available Content Block Types

| Block Type | Description |
| :--- | :--- |
| `paragraph` | Standard formatted text supporting `**bold**`, `*italics*`, `[link](url)`, and `` `code` `` |
| `heading` | Section heading (`level: 2` or `3`) with anchor linking and `#` copy button |
| `code` | Syntax-highlighted code container with file name badge and instant **Copy Code** button |
| `callout` | Highlighted alert box with variants: `tip` (green), `info` (blue), `warning` (amber), `highlight` (orange) |
| `quote` | Stylized blockquote with quote icon, author, and role |
| `list` | Bulleted (`ordered: false`) or numbered (`ordered: true`) lists with modern bullet markers |
| `keyTakeaways` | Multi-column takeaway cards with checkmark icons |
| `image` | Responsive image figure with caption |
