'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft, BookOpen, CheckCircle2, ChevronRight,
  Clock, GraduationCap, Loader2, Lock, PlayCircle,
} from 'lucide-react';
import clsx from 'clsx';
import type { CourseDetailResponse } from '@/lib/api';
import { useLang } from '@/contexts/app-context';
import ContentViewer from '@/components/ContentViewer';

const CONTENT_ICON: Record<string, React.ElementType> = {
  video:    PlayCircle,
  document: BookOpen,
  quiz:     GraduationCap,
};

export default function CourseDetailPage() {
  const { id }  = useParams<{ id: string }>();
  const router  = useRouter();
  const { t }   = useLang();
  const [course,    setCourse]   = useState<CourseDetailResponse['course'] | null>(null);
  const [loading,   setLoading]  = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled,  setEnrolled]  = useState(false);
  const [msg,       setMsg]       = useState('');
  const [msgOk,     setMsgOk]     = useState(false);
  const [done,      setDone]      = useState<Set<string>>(new Set());
  const [pct,       setPct]       = useState(0);
  const [openId,    setOpenId]    = useState<string | null>(null);
  const [savingId,  setSavingId]  = useState<string | null>(null);
  const [saveErr,   setSaveErr]   = useState(false);

  async function loadProgress() {
    try {
      const r = await fetch(`/api/courses/${id}/progress`);
      if (!r.ok) return;
      const d = await r.json();
      setPct(Math.round(Number(d.progress_pct) || 0));
      setDone(new Set((d.items ?? []).filter((i: { completed: boolean }) => i.completed)
        .map((i: { content_item_id: string }) => i.content_item_id)));
    } catch { /* el avance se reintenta al siguiente cambio */ }
  }

  async function markViewed(itemId: string) {
    setSavingId(itemId);
    setSaveErr(false);
    try {
      const r = await fetch('/api/progress', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contentItemId: itemId, completed: true }),
      });
      if (!r.ok) throw new Error();
      await loadProgress();
    } catch {
      setSaveErr(true);
    } finally {
      setSavingId(null);
    }
  }

  useEffect(() => {
    fetch(`/api/courses/${id}`)
      .then(r => r.json())
      .then(d => { setCourse(d.course); setEnrolled(Boolean(d.course?.enrolled)); })
      .catch(() => setMsg(t('course.load_err')))
      .finally(() => setLoading(false));
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (enrolled) loadProgress(); }, [enrolled, id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleEnroll() {
    setEnrolling(true);
    setMsg('');
    try {
      const res = await fetch('/api/enrollments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ courseId: id }) });
      if (res.ok) { setEnrolled(true); setMsgOk(true); setMsg(t('course.enrolled_ok')); }
      else {
        const err = await res.json();
        setMsg(err.message ?? t('course.enroll_err'));
      }
    } catch {
      setMsg(t('course.net_err'));
    } finally {
      setEnrolling(false);
    }
  }

  if (loading) return (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 w-1/2 rounded bg-gray-200 dark:bg-slate-700" />
      <div className="h-48 rounded-xl bg-gray-200 dark:bg-slate-700" />
    </div>
  );

  if (!course) return <p className="text-[var(--muted)]">{msg || t('course.not_found')}</p>;

  const totalItems = course.modules.reduce((s, m) => s + m.content_items.length, 0);

  return (
    <div className="space-y-6">
      {/* Back */}
      <button onClick={() => router.back()} className="btn-ghost -ml-1 gap-1.5 text-sm">
        <ArrowLeft className="h-4 w-4" /> {t('course.back')}
      </button>

      {/* Hero */}
      <div className="card overflow-hidden">
        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-brand-700 to-brand-900">
          <GraduationCap className="h-20 w-20 text-white/30" />
        </div>
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">{course.title}</h1>
            <p className="text-[var(--muted)]">{course.description}</p>
            <div className="flex flex-wrap gap-3 text-sm text-[var(--muted)]">
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{totalItems} {t('course.contents')}</span>
              <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" />{course.modules.length} {t('course.modules')}</span>
            </div>
          </div>
          <div className="shrink-0">
            {msg && <p className={clsx('mb-2 text-sm', msgOk ? 'text-green-600' : 'text-red-500')}>{msg}</p>}
            <button
              onClick={handleEnroll}
              disabled={enrolling || enrolled}
              className="btn-primary min-w-[140px]"
            >
              {enrolled ? <><CheckCircle2 className="h-4 w-4" /> {t('course.enrolled')}</> : enrolling ? t('course.enrolling') : t('course.enroll')}
            </button>
          </div>
        </div>
      </div>

      {enrolled && (
        <div className="card space-y-2 p-4" data-testid="course-progress">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">{t('viewer.progress')}</span>
            <span data-testid="course-progress-pct">{pct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-slate-700">
            <div className="h-full bg-brand-600 transition-all motion-reduce:transition-none" style={{ width: `${pct}%` }} />
          </div>
          {pct >= 100 && (
            <p className="flex flex-wrap items-center gap-3 text-sm text-green-600" data-testid="course-complete">
              {t('viewer.complete')}
              <Link href="/profile" className="font-medium underline">{t('viewer.go_profile')}</Link>
            </p>
          )}
          {saveErr && <p className="text-sm text-red-500">{t('viewer.err')}</p>}
        </div>
      )}

      {/* Modules */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">{t('course.syllabus')}</h2>
        {course.modules.map((mod, mi) => (
          <details key={mod.id} open={mi === 0} className="card">
            <summary className="flex cursor-pointer items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700 dark:bg-brand-900/40">
                  {mi + 1}
                </span>
                <span className="font-medium">{mod.title}</span>
                <span className="text-xs text-[var(--muted)]">{mod.content_items.length} {t('course.items')}</span>
              </div>
              <ChevronRight className="h-4 w-4 text-[var(--muted)] transition-transform details-open:rotate-90" />
            </summary>
            <ul className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {mod.content_items.map(item => {
                const Icon = CONTENT_ICON[item.content_type] ?? BookOpen;
                return (
                  <li key={item.id} className="text-sm">
                    {enrolled && item.content_type === 'quiz' ? (
                      <Link
                        href={`/courses/${id}/quiz/${item.id}`}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-colors group"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-brand-500" />
                        <span className="flex-1 group-hover:text-brand-600">{item.title}</span>
                        {item.duration_minutes && (
                          <span className="text-xs text-[var(--muted)]">{item.duration_minutes} {t('course.min')}</span>
                        )}
                        <span className="text-xs font-medium text-brand-700 dark:text-brand-400">{t('course.start')}</span>
                      </Link>
                    ) : (
                      <div className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Icon className="h-4 w-4 shrink-0 text-brand-500" />
                          <span className="flex-1">{item.title}</span>
                          {item.duration_minutes && (
                            <span className="text-xs text-[var(--muted)]">{item.duration_minutes} {t('course.min')}</span>
                          )}
                          {!enrolled && <Lock className="h-3.5 w-3.5 text-gray-300" />}
                          {enrolled && item.content_type !== 'quiz' && (
                            <>
                              <button
                                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                                className="btn-ghost text-xs"
                              >
                                {openId === item.id ? t('viewer.close') : t('viewer.open')}
                              </button>
                              {done.has(item.id) ? (
                                <span className="ux-appear flex items-center gap-1 text-xs font-medium text-green-600">
                                  <CheckCircle2 className="h-3.5 w-3.5" /> {t('viewer.done')}
                                </span>
                              ) : (
                                <button
                                  onClick={() => markViewed(item.id)}
                                  disabled={savingId === item.id}
                                  className="btn-primary text-xs"
                                >
                                  {savingId === item.id && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                                  {savingId === item.id ? t('viewer.marking') : t('viewer.mark')}
                                </button>
                              )}
                            </>
                          )}
                        </div>
                        {enrolled && openId === item.id && (
                          <div className="mt-3">
                            <ContentViewer
                              type={item.content_type}
                              url={item.content_url}
                              markdown={item.body_markdown}
                              onEnded={() => { if (!done.has(item.id) && savingId !== item.id) markViewed(item.id); }}
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
