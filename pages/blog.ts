import { AUTHORS, Author } from './authors';

export interface BlogPost {
  slug: string;
  title: string;
  author: Author;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  imageUrl: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'getting-started-with-ai-code-builder',
    title: 'Getting Started with AI Code Builder',
    author: AUTHORS['alex-chen'],
    date: 'October 15, 2025',
    excerpt: 'Learn how to go from zero to a fully functional component in minutes using our AI Code Builder. We cover the basics of context-aware code generation and how to integrate it into your existing projects.',
    content: `
      <p>The AI Code Builder is designed to be intuitive, but understanding its core principles can dramatically increase your productivity. At its heart, the builder is not just a snippet generator; it's a context-aware assistant that reads your project's style, dependencies, and existing patterns to generate code that feels native to your codebase.</p>
      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-3">1. Providing Context</h3>
      <p>The quality of the generated code is directly proportional to the quality of the context you provide. Start by giving it a clear, concise prompt. Instead of "create a button," try "create a primary action button with a loading state, using our design system's color tokens."</p>
      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-3">2. Iterating on Output</h3>
      <p>Don't expect the first generation to be perfect every time. Use the output as a starting point. You can ask the AI to refactor its own code. For example, after generating a component, you can ask it to "extract the button logic into a separate custom hook." This iterative process is where the magic happens.</p>
      <img src="https://images.unsplash.com/photo-1678566153938-0fb39975687f?q=80&w=2070" alt="Code on a screen" class="rounded-lg my-6" />
      <p>By mastering these simple techniques, you can reduce boilerplate by up to 80% and spend more time on what truly matters: building great features.</p>
    `,
    tags: ['AI', 'Development', 'Productivity'],
    imageUrl: 'https://images.unsplash.com/photo-1678566153938-0fb39975687f?q=80&w=2070',
  },
  {
    slug: 'the-art-of-the-prompt',
    title: 'The Art of the Prompt: Designing for AI',
    author: AUTHORS['priya-sharma'],
    date: 'October 02, 2025',
    excerpt: 'As designers, our tools are evolving. The new frontier isn\'t just pixels and vectors; it\'s words. This post explores how to write effective prompts for AI tools to generate stunning and consistent UI designs.',
    content: `
      <p>In the age of AI, the role of a designer is shifting from a pure creator to a curator and director. Your ability to communicate your vision to an AI is becoming as important as your mastery of Figma or Sketch. An effective prompt is clear, specific, and layered with constraints.</p>
      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-3">Anatomy of a Great Design Prompt</h3>
      <p>A great prompt includes the component's purpose, its state, its style, and its context. For example: "Generate a user profile card for a social media app. It should include a circular avatar, a username, a handle, and a follow button. The style should be minimalist, with a white background, rounded corners, and a subtle shadow. The follow button should have a primary and a secondary state."</p>
      <p>This level of detail guides the AI, reducing ambiguity and leading to more predictable, high-quality results. As designers, we must learn to "speak" the language of these new creative partners.</p>
    `,
    tags: ['Design', 'AI', 'UX'],
    imageUrl: 'https://images.unsplash.com/photo-1696204520322-06bbf5848814?q=80&w=2070',
  },
];