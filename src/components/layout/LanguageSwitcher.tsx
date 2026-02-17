import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import { Button } from '../ui/button';
import { useEffect } from 'react';

export function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'ar' : 'en';
        i18n.changeLanguage(newLang);
    };

    useEffect(() => {
        document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = i18n.language;
    }, [i18n.language]);

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-dark-muted hover:text-dark-text transition-colors"
        >
            <Languages className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">
                {i18n.language === 'en' ? 'AR' : 'EN'}
            </span>
        </Button>
    );
}
