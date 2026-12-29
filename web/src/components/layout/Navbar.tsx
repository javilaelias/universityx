'use client';

import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, Layers, Shield, LayoutDashboard, LogOut, Moon, PenSquare, Sun, TicketCheck, User } from 'lucide-react';
import clsx from 'clsx';
import NotificationBell from './NotificationBell';
import BrandLogo from '@/components/BrandLogo';
import { useBrand } from '@/contexts/brand-context';
import { useTheme, useLang } from '@/contexts/app-context';

export default function Navbar() {
  const { data: session } = useSession();
  const path = usePathname();
  const { theme, toggle: toggleTheme } = useTheme();
  const { t, toggle: toggleLang, lang } = useLang();
  const brand = useBrand();

  const isInstructor = session?.user?.role === 'instructor' || session?.user?.role === 'admin';
  const isAdmin      = session?.user?.role === 'admin';

  const NAV = [
    { href: '/dashboard',  label: t('nav.dashboard'),   icon: LayoutDashboard },
    { href: '/courses',    label: t('nav.courses'),      icon: GraduationCap   },
    { href: '/programs',   label: t('nav.programs'),     icon: Layers          },
    ...(isInstructor ? [{ href: '/instructor', label: t('nav.instructor'), icon: PenSquare }] : []),
    ...(isAdmin ? [{ href: '/admin', label: t('nav.admin'), icon: Shield }] : []),
    { href: '/tickets',    label: t('nav.support'),      icon: TicketCheck     },
    { href: '/profile',    label: t('nav.profile'),      icon: User            },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400">
          <BrandLogo className="h-6 w-6" />
          <span className="sr-only sm:not-sr-only">{brand.name}</span>
        </Link>

        {/* Nav links */}
        <nav className="hidden gap-1 sm:flex">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              title={label}
              aria-label={label}
              className={clsx(
                'flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                path.startsWith(href)
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400'
                  : 'text-[var(--muted)] hover:bg-brand-50 dark:hover:bg-brand-900/20',
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden xl:inline">{label}</span>
            </Link>
          ))}
        </nav>

        {/* Acciones */}
        <div className="flex items-center gap-1">
          <NotificationBell />

          {/* Toggle idioma */}
          <button
            onClick={toggleLang}
            title={t('nav.lang')}
            className="btn-ghost px-2.5 py-2 text-xs font-semibold tracking-wider"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>

          {/* Toggle tema */}
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? t('nav.theme.light') : t('nav.theme.dark')}
            aria-label={theme === 'dark' ? t('nav.theme.light') : t('nav.theme.dark')}
            className="btn-ghost px-2.5 py-2"
          >
            {theme === 'dark'
              ? <Sun  className="h-4 w-4" />
              : <Moon className="h-4 w-4" />
            }
          </button>

          <span className="ml-1 hidden max-w-[12rem] truncate text-sm text-[var(--muted)] lg:block">
            {session?.user?.name ?? session?.user?.email}
          </span>

          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="btn-ghost gap-1.5 px-3 py-2 text-sm"
            title={t('nav.logout')}
            aria-label={t('nav.logout')}
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden lg:inline">{t('nav.logout')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
