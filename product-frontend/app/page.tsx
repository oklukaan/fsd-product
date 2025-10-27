// app/page.tsx
import { useTranslations } from 'next-intl';

import LuxuryHero from './components/LuxuryHero';
import BrandBar from './components/BrandBar';
import FeaturedList from './components/FeaturedList';
import BrowseByStyle from './components/BrowseByStyle';

export default function Home() {
  const t = useTranslations('HomePage');
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <LuxuryHero
        eyebrow="New"
        heroImageSrc="lux.png"
      />
      <BrandBar
        dark={true}
      />
      <FeaturedList />
      <BrowseByStyle />
    </div>
  );
}