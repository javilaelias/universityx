'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Award, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import type { ProgramArea, ProgramCourseStatus, ProgramDetail } from '@/lib/api';
import type { TranslationKey } from '@/lib/i18n';
import { useLang } from '@/contexts/app-context';

const STATUS_KEY: Record<ProgramCourseStatus, TranslationKey> = {
  available:   'programs.status.available',
  in_review:   'programs.status.in_review',
  coming_soon: 'programs.status.coming_soon',
};
const STATUS_CLASS: Record<ProgramCourseStatus, string> = {
  available:   'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  in_review:   'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  coming_soon: 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-slate-300',
};
const AREA_KEY: Record<ProgramArea, TranslationKey> = {
  general:   'programs.area.general',
  base:      'programs.area.base',
  specialty: 'programs.area.specialty',
  elective:  'programs.area.elective',
  capstone:  'programs.area.capstone',
};

type State = { kind: 'loading' } | { kind: 'not_found' } | { kind: 'error' } | { kind: 'ok'; program: ProgramDetail };

export default function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t }    = useLang();
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    let alive = true;
    setState({ kind: 'loading' });
    fetch(`/api/programs/${encodeURIComponent(slug)}`)
      .then(async r => {
        if (r.status === 404) { if (alive) setState({ kind: 'not_found' }); return; }
        if (!r.ok) throw new Error(String(r.status));
        const program: ProgramDetail = await r.json();
        if (alive) setState({ kind: 'ok', program });
      })
      .catch(() => { if (alive) setState({ kind: 'error' }); });
    return () => { alive = false; };
  }, [slug]);

  const back = (
    <Link href="/programs" className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-brand-600">
      <ArrowLeft className="h-4 w-4" /> {t('programs.back')}
    </Link>
  );

  if (state.kind === 'loading') {
    return (
      <div className="space-y-4" aria-busy="true">
        {back}
        <div className="card animate-pulse space-y-3 p-6">
          <div className="h-6 w-1/2 rounded bg-gray-200 dark:bg-slate-700" />
          <div className="h-3 w-full rounded bg-gray-200 dark:bg-slate-700" />
        </div>
      </div>
    );
  }
  if (state.kind !== 'ok') {
    return (
      <div className="space-y-4">
        {back}
        <div role="alert">
          <h1 className="text-xl font-semibold">
            {state.kind === 'not_found' ? t('programs.not_found') : t('programs.error')}
          </h1>
        </div>
      </div>
    );
  }

  const p = state.program;
  return (
    <div className="ux-appear space-y-6">
      {back}
      <header className="card space-y-2 p-6">
        <h1 className="text-2xl font-bold">{p.name}</h1>
        {p.description && <p className="text-sm text-[var(--muted)]">{p.description}</p>}
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[var(--muted)]">
          <span>{t('programs.terms', { n: p.term_count })} · {t('programs.credits', { n: p.total_credits })}</span>
          {p.certificate_title && (
            <span className="inline-flex items-center gap-1"><Award className="h-3.5 w-3.5" /> {p.certificate_title}</span>
          )}
        </p>
      </header>

      <div className="space-y-4">
        {p.terms.map(term => (
          <section key={term.term} aria-labelledby={`term-${term.term}`} className="card overflow-hidden">
            <h2 id={`term-${term.term}`} className="border-b border-[var(--border)] px-4 py-3 text-sm font-semibold">
              {t('programs.term', { n: term.term })}
            </h2>
            {term.courses.length === 0 ? (
              <p className="px-4 py-3 text-sm text-[var(--muted)]">{t('programs.term_empty')}</p>
            ) : (
              <ul className="divide-y divide-[var(--border)]">
                {term.courses.map((c, i) => {
                  const body = (
                    <>
                      <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                        <span className="flex-1 text-sm">{c.title}</span>
                        <span className="flex items-center gap-3">
                          <span className="hidden text-xs text-[var(--muted)] sm:inline">
                            {t(AREA_KEY[c.area] ?? 'programs.area.general')}
                          </span>
                          <span className="text-xs text-[var(--muted)] sm:w-20 sm:text-right">{t('programs.credits', { n: c.credits })}</span>
                          <span className={clsx('shrink-0 rounded-full px-2 py-0.5 text-center text-xs font-medium sm:w-28', STATUS_CLASS[c.status])}>
                            {t(STATUS_KEY[c.status])}
                          </span>
                        </span>
                      </span>
                    </>
                  );
                  return (
                    <li key={i} data-status={c.status}>
                      {c.status === 'available' && c.id ? (
                        <Link
                          href={`/courses/${c.id}`}
                          className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-brand-50 dark:hover:bg-brand-900/20"
                        >
                          {body}
                          <ChevronRight className="h-4 w-4 shrink-0 text-[var(--muted)] group-hover:text-brand-600" />
                        </Link>
                      ) : (
                        <div className="flex items-center gap-3 px-4 py-3">
                          {body}
                          <span className="w-4 shrink-0" aria-hidden="true" />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
