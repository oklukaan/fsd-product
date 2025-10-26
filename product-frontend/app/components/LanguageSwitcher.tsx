'use client';
import { useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();

  const switchLanguage = (newLocale: string) => {
    if (locale === newLocale) return;
    
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
    router.refresh();
  };

  return (
    <div className="flex bg-gray-100 rounded-lg p-1 justify-end">
      <button
        onClick={() => switchLanguage('tr')}
        className={`
          flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all
          ${locale === 'tr' 
            ? 'bg-white text-gray-800 shadow-sm' 
            : 'text-gray-600 hover:text-gray-800'
          }
        `}
      >
        <span>🇹🇷</span>
        <span>TR</span>
      </button>
      
      <button
        onClick={() => switchLanguage('en')}
        className={`
          flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all
          ${locale === 'en' 
            ? 'bg-white text-gray-800 shadow-sm' 
            : 'text-gray-600 hover:text-gray-800'
          }
        `}
      >
        <span>🇺🇸</span>
        <span>EN</span>
      </button>
    </div>
  );
}