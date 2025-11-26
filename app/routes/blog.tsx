import { json, type MetaFunction } from '@remix-run/cloudflare';
import { ClientOnly } from 'remix-utils/client-only';
import { BlogGenerator } from '~/components/blog/BlogGenerator.client';
import { Header } from '~/components/header/Header';

export const meta: MetaFunction = () => {
  return [
    { title: 'Blog Post Generator - Bolt' },
    { name: 'description', content: 'Generate SEO-optimized blog posts for Shopify stores using SurferSEO guidelines' }
  ];
};

export const loader = () => json({});

export default function BlogPage() {
  return (
    <div className="flex flex-col h-full w-full">
      <Header />
      <ClientOnly fallback={<div className="flex-1 flex items-center justify-center text-bolt-elements-textSecondary">Loading...</div>}>
        {() => <BlogGenerator />}
      </ClientOnly>
    </div>
  );
}
