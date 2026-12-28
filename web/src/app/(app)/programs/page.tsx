'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Layers } from 'lucide-react';
import type { ProgramSummary } from '@/lib/api';
import { useLang } from '@/contexts/app-context';

export default function ProgramsPage() {
  const { t } = useLang();
  const [programs, setPrograms] = useState<ProgramSummary[] | null>(null);
  const [failed,   setFailed]   = useState(false);

  useEffect(() => {
    fetch('/api/programs')
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(d => setPrograms(d.programs ?? []))
      .catch(() => setFailed(true));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t('programs.title')}</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">{t('programs.subtitle')}</p>
      </div>

      {failed ? (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">{t('programs.error')}</p>
      ) : programs === null ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2" aria-busy="true">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card animate-pulse space-y-3 p-5">
              <div className="h-5 w-2/3 rounded bg-gray-200 dark:bg-slate-700" />
              <div className="h-3 w-full rounded bg-gray-200 dark:bg-slate-700" />
              <div className="h-3 w-1/3 rounded bg-gray-200 dark:bg-slate-700" />
            </div>
          ))}
        </div>
      ) : programs.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-20 text-center text-[var(--muted)]">
          <Layers className="h-10 w-10 opacity-30" />
          <p className="font-medium">{t('programs.empty')}</p>
        </div>
      ) : (
        <ul className="ux-appear grid grid-cols-1 gap-5 md:grid-cols-2">
          {programs.map(p => (
            <li key={p.id}>
              <Link
                href={`/programs/${p.slug}`}
                className="card group flex h-full flex-col gap-2 p-5 transition-shadow hover:shadow-md"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-semibold leading-snug group-hover:text-brand-600">{p.name}</span>
                  <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" />
                </span>
                {p.description && <span className="line-clamp-3 text-sm text-[var(--muted)]">{p.description}</span>}
                <span className="mt-auto pt-2 text-xs font-medium text-[var(--muted)]">
                  {t('programs.terms', { n: p.terms })} · {t('programs.credits', { n: p.total_credits })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
