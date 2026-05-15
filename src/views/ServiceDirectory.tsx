import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { MarkdownContent } from '@/components/MarkdownContent';
import { PUBLIC_REACT_ROUTES } from '@/config';
import { SERVICES_CATALOG, SERVICE_MD_LOADERS } from '@/config/servicesCatalog';

const servicesBase = PUBLIC_REACT_ROUTES.SERVICES_ROUTE.replace(/\/$/, '');

async function loadServiceMarkdown(slug: string): Promise<string> {
  const loader = SERVICE_MD_LOADERS[slug];
  if (!loader) return '';
  const file = await loader();
  const response = await fetch(file.default);
  return response.text();
}

export const ServiceDirectory = () => {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const [markdown, setMarkdown] = useState('');
  const [loading, setLoading] = useState(false);

  const selected = slug ? SERVICES_CATALOG.find((s) => s.slug === slug) : undefined;

  useEffect(() => {
    if (!slug) {
      setMarkdown('');
      return;
    }
    let cancelled = false;
    setLoading(true);
    loadServiceMarkdown(slug)
      .then((text) => {
        if (!cancelled) setMarkdown(text);
      })
      .catch(() => {
        if (!cancelled) setMarkdown('');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const openService = (serviceSlug: string) => {
    navigate(`${servicesBase}/${serviceSlug}`);
  };

  return (
    <div className='max-w-5xl'>
      <h1 className='text-cTertiary font-semibold text-4xl mb-2'>Services</h1>
      <p className='text-slate-400 mb-6 text-sm md:text-base'>
        Five attack/defence services are hosted during UMCS AD 2026. Select a service to read its full description.
      </p>

      <div className='overflow-x-auto rounded-lg border border-slate-600/50 mb-8'>
        <table className='table w-full bg-cSecondary text-slate-200'>
          <thead>
            <tr className='bg-cPrimary/80 text-cTertiary uppercase text-sm'>
              <th>Service</th>
              <th className='hidden sm:table-cell'>Summary</th>
              <th className='whitespace-nowrap'>Port</th>
            </tr>
          </thead>
          <tbody>
            {SERVICES_CATALOG.map((service) => {
              const isActive = slug === service.slug;
              return (
                <tr
                  key={service.slug}
                  className={isActive ? 'bg-cTertiary/10' : 'hover:bg-cPrimary/40 cursor-pointer'}
                  onClick={() => openService(service.slug)}
                >
                  <td>
                    <button
                      type='button'
                      className='text-left font-semibold text-cTertiary hover:text-cQuaternary transition-colors'
                      onClick={(e) => {
                        e.stopPropagation();
                        openService(service.slug);
                      }}
                    >
                      {service.name}
                    </button>
                  </td>
                  <td className='hidden sm:table-cell text-slate-400 text-sm max-w-md'>{service.summary}</td>
                  <td className='font-mono text-sm whitespace-nowrap'>
                    {service.port ?? '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {!slug && (
        <p className='text-slate-500 text-sm italic border border-slate-600/40 rounded-lg p-4 bg-cSecondary/40'>
          Click a service name above to view its description.
        </p>
      )}

      {slug && !selected && (
        <p className='text-rose-300 rounded-lg border border-rose-500/40 p-4'>
          Unknown service.{' '}
          <Link to={servicesBase} className='text-cTertiary underline'>
            Back to list
          </Link>
        </p>
      )}

      {selected && (
        <section className='rounded-lg border border-cTertiary/30 bg-cSecondary/60 p-5 md:p-6 shadow-xl'>
          <div className='flex flex-wrap items-baseline justify-between gap-3 mb-4 border-b border-slate-600/50 pb-4'>
            <h2 className='text-cTertiary text-2xl font-semibold'>{selected.name}</h2>
            <Link to={servicesBase} className='text-sm text-slate-400 hover:text-cTertiary'>
              ← All services
            </Link>
          </div>
          {loading ? (
            <p className='text-slate-400 animate-pulse'>Loading description…</p>
          ) : markdown.trim() ? (
            <MarkdownContent content={markdown} />
          ) : (
            <p className='text-slate-400'>
              No description found. Add <code className='text-cTertiary'>src/assets/services/{slug}.md</code>.
            </p>
          )}
        </section>
      )}
    </div>
  );
};
