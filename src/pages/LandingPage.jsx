import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Users, Clock, Star, Search, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const LandingPage = () => {
    const { t, language, toggleLanguage } = useLanguage();

    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Language Toggle - Floating */}
            <div className="absolute top-4 right-4 z-50">
                <button
                    onClick={toggleLanguage}
                    className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 transition-all font-medium text-blue-900"
                >
                    <Globe className="w-4 h-4" />
                    {language === 'en' ? 'മലയാളം' : 'English'}
                </button>
            </div>

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
                {/* Background Decorative Elements */}
                <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-50" />
                <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[500px] h-[500px] rounded-full bg-purple-100 blur-3xl opacity-50" />

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl mx-auto"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-6 border border-blue-100">
                            {t.trustedBy}
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight mb-8 leading-tight">
                            {t.heroTitle} <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                                {t.heroHighlight}
                            </span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                            {t.heroDesc}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link to="/resident" className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-lg transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group">
                                <Search className="w-5 h-5" />
                                {t.findWorker}
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/register-worker" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-100 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2">
                                {t.joinPro}
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <div className="border-y border-gray-100 bg-gray-50/50">
                <div className="container mx-auto px-4 py-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: t.stats.workers, value: "120+" },
                            { label: t.stats.users, value: "850+" },
                            { label: t.stats.services, value: "5k+" },
                            { label: t.stats.rating, value: "4.9/5" },
                        ].map((stat, index) => (
                            <div key={index}>
                                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                                <div className="text-sm text-gray-500 font-medium uppercase tracking-wide">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.featuresTitle}</h2>
                        <p className="text-gray-600 max-w-xl mx-auto">{t.featuresDesc}</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <ShieldCheck className="w-8 h-8 text-green-600" />,
                                title: t.features[0].title,
                                desc: t.features[0].desc
                            },
                            {
                                icon: <Users className="w-8 h-8 text-blue-600" />,
                                title: t.features[1].title,
                                desc: t.features[1].desc
                            },
                            {
                                icon: <Star className="w-8 h-8 text-amber-500" />,
                                title: t.features[2].title,
                                desc: t.features[2].desc
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="p-8 rounded-2xl bg-white border border-gray-100 shadow-xl shadow-gray-100/50 hover:shadow-2xl hover:shadow-gray-200/50 transition-all"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-5xl bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-12 md:p-16 text-center text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl" />
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.ctaTitle}</h2>
                        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">{t.ctaDesc}</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/resident" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-lg">
                                {t.ctaButton}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
