import Link from 'next/link';

type BlogItem = {
  slug: string;
  title: string;
  summary: string;
};

const blogItems: BlogItem[] = [
  {
    slug: 'first-post',
    title: 'First Post',
    summary: 'Short summary placeholder.',
  },
  {
    slug: 'second-post',
    title: 'Second Post',
    summary: 'Short summary placeholder.',
  },
];

export default function BlogPage() {
  return (
    <section className='mx-auto max-w-6xl px-6 py-10'>
      <h1 className='text-3xl font-semibold tracking-tight'>Blog</h1>
      <p className='mt-2 text-sm text-muted-foreground'>
        Replace with real posts or data source.
      </p>
      <div className='mt-8 grid gap-6 sm:grid-cols-2'>
        {blogItems.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className='group rounded-2xl border p-5 transition-colors hover:border-foreground'
          >
            <div className='text-lg font-medium'>{post.title}</div>
            <div className='mt-2 text-sm text-muted-foreground'>
              {post.summary}
            </div>
            <div className='mt-4 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100'>
              Read →
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
