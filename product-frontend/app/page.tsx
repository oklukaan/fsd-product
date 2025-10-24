// app/page.tsx
import { useTranslations } from 'next-intl';

import Hero from "./components/Hero";

export default function Home() {
  const t = useTranslations('HomePage');
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <h1>{t('title')}</h1>;
      <Hero />

    </div>
  );
}