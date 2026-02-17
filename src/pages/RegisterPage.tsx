import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Mail, Lock, User, ArrowRight, Facebook, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loginStart, loginSuccess } from '../store/slices/authSlice';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { RootState } from '../store/store';
import { useTranslation } from 'react-i18next';

export function RegisterPage() {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { loading, error } = useAppSelector((state: RootState) => state.auth);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(loginStart());

        // Simulate API call
        setTimeout(() => {
            dispatch(loginSuccess({
                id: Math.random().toString(36).substr(2, 9),
                name,
                email,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
            }));
            navigate('/');
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-bg p-4 pt-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md space-y-8 p-10 rounded-[40px] bg-dark-card border border-dark-border relative"
            >
                <Link to="/" className="absolute top-8 right-8 rtl:right-auto rtl:left-8 text-dark-muted hover:text-dark-text transition-colors">
                    <X className="w-6 h-6" />
                </Link>
                <div className="mx-auto w-16 h-16 rounded-2xl bg-primary-900/20 flex items-center justify-center mb-6">
                    <UserPlus className="w-8 h-8 text-primary-400" />
                </div>

                <div className="space-y-2 mb-8 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tighter text-dark-text">
                        {t('auth.createAccount')}
                    </h1>
                    <p className="text-dark-muted">
                        {t('auth.joinCommunity')}
                    </p>
                </div>

                {error && (
                    <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-xl text-red-500 text-sm animate-in fade-in slide-in-from-top-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-dark-muted ml-1 rtl:mr-1 rtl:ml-0 uppercase tracking-wider">
                            {t('auth.name')}
                        </label>
                        <div className="relative group">
                            <User className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-muted group-focus-within:text-primary-400 transition-colors" />
                            <Input
                                type="text"
                                placeholder="John Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="pl-12 pr-4 rtl:pl-4 rtl:pr-12 h-14 bg-dark-bg/50 border-white/5 focus:bg-dark-bg focus:border-primary-500/50 transition-all rounded-2xl"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-dark-muted ml-1 rtl:mr-1 rtl:ml-0 uppercase tracking-wider">
                            {t('auth.email')}
                        </label>
                        <div className="relative group">
                            <Mail className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-muted group-focus-within:text-primary-400 transition-colors" />
                            <Input
                                type="email"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="pl-12 pr-4 rtl:pl-4 rtl:pr-12 h-14 bg-dark-bg/50 border-white/5 focus:bg-dark-bg focus:border-primary-500/50 transition-all rounded-2xl"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-dark-muted ml-1 rtl:mr-1 rtl:ml-0 uppercase tracking-wider">
                            {t('auth.password')}
                        </label>
                        <div className="relative group">
                            <Lock className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-muted group-focus-within:text-primary-400 transition-colors" />
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="pl-12 pr-4 rtl:pl-4 rtl:pr-12 h-14 bg-dark-bg/50 border-white/5 focus:bg-dark-bg focus:border-primary-500/50 transition-all rounded-2xl"
                                required
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl shadow-primary-500/20 group uppercase tracking-widest transition-all hover:scale-[1.02]"
                        disabled={loading}
                    >
                        {loading ? t('auth.creatingAccount') : t('nav.register')}
                        <ArrowRight className="ml-2 rtl:ml-0 rtl:mr-2 h-5 w-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                    </Button>
                </form>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-dark-border"></div>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-dark-card px-2 text-dark-muted">{t('auth.orContinue')}</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="rounded-2xl h-14 bg-dark-bg border-dark-border hover:bg-dark-bg/50 hover:text-blue-500 hover:border-blue-500/50 transition-all">
                        <Facebook className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2" />
                        Facebook
                    </Button>
                    <Button variant="outline" className="rounded-2xl h-14 bg-dark-bg border-dark-border hover:bg-dark-bg/50">
                        <svg className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2" viewBox="0 0 24 24">
                            <path
                                fill="currentColor"
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            />
                            <path
                                fill="currentColor"
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            />
                            <path
                                fill="currentColor"
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                            />
                            <path
                                fill="currentColor"
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            />
                        </svg>
                        Google
                    </Button>
                </div>

                <div className="mt-8 text-center text-sm">
                    <p className="text-dark-muted font-medium">
                        {t('auth.alreadyHaveAccount')}{' '}
                        <Link to="/login" className="text-primary-600 dark:text-primary-400 font-bold hover:underline">
                            {t('nav.login')}
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
