export default function ContactPage() {
  return (
    <section className='mx-auto max-w-6xl px-6 py-10'>
      <h1 className='text-3xl font-semibold tracking-tight'>Contact</h1>
      <p className='mt-2 text-sm text-muted-foreground'>
        Contact details and form placeholder.
      </p>
      <div className='mt-6 grid gap-4 sm:grid-cols-2'>
        <div className='rounded-2xl border p-5'>
          <div className='text-sm text-muted-foreground'>Email</div>
          <div className='text-base font-medium'>hello@example.com</div>
        </div>
        <div className='rounded-2xl border p-5'>
          <div className='text-sm text-muted-foreground'>Phone</div>
          <div className='text-base font-medium'>+00 000 000 000</div>
        </div>
      </div>
    </section>
  );
}
