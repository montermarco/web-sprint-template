import Link from 'next/link';

type ServiceItem = {
  slug: string;
  title: string;
  summary: string;
};

const serviceItems: ServiceItem[] = [
  {
    slug: 'digital-twins',
    title: 'Digital Twins',
    summary:
      'High-fidelity digital models to simulate and optimize operations.',
  },
  {
    slug: 'web',
    title: 'Web',
    summary:
      'Modern websites and apps with performance, accessibility, and SEO in mind.',
  },
  {
    slug: 'agentes',
    title: 'Agents',
    summary: 'AI agents for support, sales, and internal automation workflows.',
  },
  {
    slug: 'whatsapp',
    title: 'WhatsApp',
    summary:
      'Interactive WhatsApp flows, templates, and business API integrations.',
  },
];

export default function ServicesPage() {
  return (
    <section className='mx-auto max-w-6xl px-6 py-10'>
      <h1 className='text-3xl font-semibold tracking-tight'>Services</h1>
      <p className='mt-2 text-sm text-muted-foreground'>
        A starter overview you can customize per client after cloning.
      </p>
      <div className='mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
        {serviceItems.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className='group rounded-2xl border p-5 transition-colors hover:border-foreground'
          >
            <div className='text-lg font-medium'>{service.title}</div>
            <div className='mt-2 text-sm text-muted-foreground'>
              {service.summary}
            </div>
            <div className='mt-4 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100'>
              View details →
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
