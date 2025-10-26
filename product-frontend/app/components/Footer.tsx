import { useTranslations } from "next-intl";

export default function Footer() {
    const t = useTranslations('Footer');
    return (
        <footer className="bg-gray-800 text-white py-8">
            <div className="container mx-auto px-4 text-center">
                <p>&copy;       {t('title')}</p>
            </div>
        </footer>
    )
}