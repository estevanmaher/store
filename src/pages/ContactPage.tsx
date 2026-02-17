import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useTranslation } from 'react-i18next';

export function ContactPage() {
    const { t } = useTranslation();

    return (
        <div className="container mx-auto px-4 py-20 space-y-20">
            <header className="max-w-3xl space-y-6 pt-10">
                <h1 className="text-6xl font-extrabold tracking-tighter text-dark-text">{t('contact.title')}</h1>
                <p className="text-xl text-dark-muted leading-relaxed">
                    {t('contact.subtitle')}
                </p>
            </header>

            <div className="grid lg:grid-cols-2 gap-20">
                {/* Contact Form */}
                <form className="space-y-8 p-10 rounded-[40px] bg-dark-card border border-dark-border">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-dark-muted ml-1">{t('contact.name')}</label>
                            <Input placeholder="John" className="bg-dark-bg border-dark-border rounded-2xl h-14" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-dark-muted ml-1">{t('contact.email')}</label>
                            <Input placeholder="john@example.com" className="bg-dark-bg border-dark-border rounded-2xl h-14" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-dark-muted ml-1">{t('contact.message')}</label>
                        <textarea
                            className="w-full min-h-[150px] bg-dark-bg border border-dark-border rounded-2xl p-4 text-dark-text placeholder:text-dark-muted focus:ring-1 focus:ring-primary-500/50 outline-none transition-all"
                            placeholder="How can we help you?"
                        />
                    </div>
                    <Button className="w-full h-14 rounded-2xl text-lg group">
                        {t('contact.send')}
                        <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Button>
                </form>

                {/* Contact Info */}
                <div className="space-y-12 py-10">
                    <div className="space-y-8">
                        {[
                            { icon: Mail, title: t('contact.email'), detail: "concierge@luxemarket.com" },
                            { icon: Phone, title: t('contact.info'), detail: "+1 (555)Luxury-01" },
                            { icon: MapPin, title: t('about.community'), detail: "77 Luxury Row, Digital Valley, CA" }
                        ].map((item, i) => (
                            <div key={i} className="flex items-start gap-6 group">
                                <div className="w-14 h-14 rounded-2xl bg-dark-card border border-dark-border flex items-center justify-center transition-all group-hover:bg-primary-900/20 group-hover:border-primary-500/30">
                                    <item.icon className="w-6 h-6 text-primary-400" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-dark-muted uppercase tracking-widest mb-1">{item.title}</h4>
                                    <p className="text-xl font-bold text-dark-text">{item.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-8 rounded-[32px] bg-linear-to-br from-primary-900/10 to-indigo-900/10 border border-primary-500/10">
                        <h4 className="font-bold text-dark-text mb-2">Concierge Hours</h4>
                        <p className="text-dark-muted leading-relaxed">
                            Our team is available 24/7 to provide you with the most exceptional service possible.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
