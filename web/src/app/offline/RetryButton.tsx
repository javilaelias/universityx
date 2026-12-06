'use client';

import { useLang } from '@/contexts/app-context';

export default function RetryButton() {
  const { t } = useLang();
  return (
    <button
      onClick={() => window.location.reload()}
      className="rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100"
    >
      {t('common.retry')}
    </button>
  );
}
