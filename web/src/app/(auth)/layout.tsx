import PublicControls from '@/components/layout/PublicControls';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicControls />
      {children}
    </>
  );
}
