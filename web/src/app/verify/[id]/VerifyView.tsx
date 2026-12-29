'use client';

import { Award, CheckCircle, Download, ExternalLink } from 'lucide-react';
import PublicControls from '@/components/layout/PublicControls';
import { useBrand } from '@/contexts/brand-context';
import { useLang } from '@/contexts/app-context';

export interface VerifyData {
  recipientName: string;
  courseName:    string;
  issuerName:    string;
  issuedAt:      string;
}

export default function VerifyView({ id, data }: { id: string; data: VerifyData | null }) {
  const brand = useBrand();
  const { t, lang } = useLang();

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <PublicControls />
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto">
            <Award className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">{t('verify.not_found')}</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('verify.not_found_hint')}</p>
          <a href="/" className="text-brand-700 dark:text-brand-400 text-sm hover:underline">
            {t('verify.home')}
          </a>
        </div>
      </div>
    );
  }

  const issuedDate = new Date(data.issuedAt).toLocaleDateString(lang, {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 flex items-center justify-center p-4">
      <PublicControls />
      <div className="w-full max-w-lg">

        {/* Certificate card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden">

          {/* Header */}
          <div className="bg-brand-700 px-8 py-6 text-center">
            <h1 className="text-2xl font-bold text-white">{brand.name}</h1>
            <p className="text-brand-100 text-sm mt-1">{brand.tagline}</p>
          </div>

          {/* Body */}
          <div className="px-8 py-8 text-center space-y-5">
            <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto">
              <Award className="w-10 h-10 text-amber-500" />
            </div>

            <div>
              <p className="text-xs font-semibold tracking-widest text-gray-600 dark:text-gray-400 uppercase">
                {t('verify.cert_title')}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{t('verify.certifies')}</p>
            </div>

            <p className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">
              {data.recipientName}
            </p>

            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('verify.completed')}</p>
              <p className="text-lg font-semibold text-brand-700 dark:text-brand-400 mt-1">{data.courseName}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('verify.issued_on', { date: issuedDate })}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{t('verify.by', { issuer: data.issuerName })}</p>
            </div>
          </div>

          {/* Verified badge + actions */}
          <div className="border-t border-gray-100 dark:border-gray-700 bg-green-50 dark:bg-green-900/20 px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">{t('verify.verified')}</span>
            </div>
            <a
              href={`/api/credentials/${id}/pdf`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-700 text-white text-xs font-medium hover:bg-brand-800 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              {t('verify.download_pdf')}
            </a>
          </div>

          {/* Credential ID */}
          <div className="bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 px-8 py-3">
            <p className="text-xs text-gray-600 dark:text-gray-400 text-center font-mono truncate">
              ID: {id}
            </p>
          </div>
        </div>

        {/* Open Badge JSON link */}
        <div className="mt-4 text-center">
          <a
            href={`/api/credentials/${id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/90 text-xs underline-offset-2 hover:underline transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {t('verify.view_json')}
          </a>
        </div>
      </div>
    </div>
  );
}
