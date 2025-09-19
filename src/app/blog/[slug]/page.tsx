interface BlogPostPageProps {
  params: { slug: string };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <article className='mx-auto max-w-3xl px-6 py-10'>
      <h1 className='text-3xl font-semibold tracking-tight'>{params.slug}</h1>
      <p className='mt-2 text-sm text-muted-foreground'>
        Replace with fetched content for this slug.
      </p>
      <div className='mt-6 prose dark:prose-invert'>
        <p>Content placeholder.</p>
      </div>
    </article>
  );
}
