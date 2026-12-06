'use client';

import { useState }  from 'react';
import { useRouter } from 'next/navigation';
import Link          from 'next/link';
import { ArrowLeft, BookOpen, Loader2 } from 'lucide-react';
import { useLang } from '@/contexts/app-context';

function toSlug(v: string) {
  return v
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function NewCoursePage() {
  const router = useRouter();
  const { t } = useLang();
  const [title,       setTitle]       = useState('');
  const [slug,        setSlug]        = useState('');
  const [description, setDescription] = useState('');
  const [level,       setLevel]       = useState('beginner');
  const [language,    setLanguage]    = useState('es');
  const [tags,        setTagsRaw]     = useState('');
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');

  function handleTitleChange(v: string) {
    setTitle(v);
    setSlug(toSlug(v));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const tagsArr = tags.split(',').map(s => s.trim()).filter(Boolean);

    const res = await fetch('/api/courses', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ title, slug, description: description || undefined, level, language, tags: tagsArr }),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? t('instr.create_err'));
      return;
    }

    const { course } = await res.json();
    router.push(`/instructor/courses/${course.id}/edit?tab=curriculum`);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/instructor" className="btn-ghost rounded-lg p-2">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)]">{t('instr.new_course')}</h1>
          <p className="text-sm text-[var(--muted)]">{t('instr.new_subtitle')}</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600">
          <BookOpen className="h-7 w-7 text-white" />
        </div>

        {/* Título */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--text)]">
            {t('instr.f.title')} <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={e => handleTitleChange(e.target.value)}
            placeholder={t('instr.f.title_ph')}
            className="input"
            autoFocus
          />
        </div>

        {/* Slug */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--text)]">
            {t('instr.f.slug')} <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={slug}
            onChange={e => setSlug(e.target.value)}
            placeholder="fundamentos-python"
            pattern="[a-z0-9-]+"
            className="input font-mono text-sm"
          />
          <p className="mt-1 text-xs text-[var(--muted)]">{t('instr.f.slug_hint')}</p>
        </div>

        {/* Descripción */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--text)]">{t('instr.f.description')}</label>
          <textarea
            rows={3}
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder={t('instr.f.description_ph')}
            className="input resize-none"
          />
        </div>

        {/* Nivel + Idioma */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[var(--text)]">{t('instr.f.level')}</label>
            <select value={level} onChange={e => setLevel(e.target.value)} className="input">
              <option value="beginner">{t('catalog.level.beginner')}</option>
              <option value="intermediate">{t('catalog.level.intermediate')}</option>
              <option value="advanced">{t('catalog.level.advanced')}</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[var(--text)]">{t('instr.f.language')}</label>
            <select value={language} onChange={e => setLanguage(e.target.value)} className="input">
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>

        {/* Tags */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--text)]">{t('instr.f.tags')}</label>
          <input
            type="text"
            value={tags}
            onChange={e => setTagsRaw(e.target.value)}
            placeholder={t('instr.f.tags_ph')}
            className="input"
          />
          <p className="mt-1 text-xs text-[var(--muted)]">{t('instr.f.tags_hint')}</p>
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
            {error}
          </p>
        )}

        <div className="flex gap-3 pt-2">
          <Link href="/instructor" className="btn-ghost flex-1 border border-[var(--border)] text-center">
            {t('common.cancel')}
          </Link>
          <button type="submit" disabled={loading} className="btn-primary flex flex-1 items-center justify-center gap-2">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? t('instr.creating') : t('instr.create')}
          </button>
        </div>
      </form>
    </div>
  );
}
