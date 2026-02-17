import { ShieldCheck, Target, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

export function AboutPage() {
    const { t } = useTranslation();

    return (
        <div className="container mx-auto px-4 py-20 space-y-20">
            <header className="max-w-3xl space-y-6 pt-10">
                <h1 className="text-6xl font-extrabold tracking-tighter text-dark-text">{t('about.story')}</h1>
                <p className="text-xl text-dark-muted leading-relaxed">
                    {t('about.storyDesc')}
                </p>
            </header>

            <section className="grid md:grid-cols-3 gap-12">
                {[
                    { icon: Target, title: t('about.mission'), desc: t('about.missionDesc') },
                    { icon: ShieldCheck, title: t('about.quality'), desc: t('about.qualityDesc') },
                    { icon: Users, title: t('about.community'), desc: t('about.communityDesc') }
                ].map((item, i) => (
                    <div key={i} className="space-y-4 p-8 rounded-3xl bg-dark-card border border-dark-border">
                        <div className="w-12 h-12 rounded-2xl bg-primary-900/20 flex items-center justify-center">
                            <item.icon className="w-6 h-6 text-primary-400" />
                        </div>
                        <h3 className="text-xl font-bold text-dark-text">{item.title}</h3>
                        <p className="text-dark-muted leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </section>

            <section className="relative rounded-[40px] overflow-hidden bg-primary-600 p-12 md:p-20 text-center space-y-8">
                <div className="absolute inset-0 bg-linear-to-br from-indigo-600/50 to-transparent" />
                <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
                    <h2 className="text-4xl font-bold text-white">{t('about.joinTitle')}</h2>
                    <p className="text-primary-100 text-lg">
                        {t('about.joinDesc')}
                    </p>
                    <Link to="/products">
                        <Button className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition-transform hover:bg-white/90">
                            {t('hero.cta')}
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
