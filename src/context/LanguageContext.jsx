import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
    en: {
        trustedBy: "Trusted by 500+ Residents",
        heroTitle: "Your Community's",
        heroHighlight: "Trusted Marketplace",
        heroDesc: "Connect with verified local professionals for all your home needs. Safe, reliable, and exclusively for our residence.",
        findWorker: "Find a Worker",
        joinPro: "Join as a Pro",
        stats: {
            workers: "Active Workers",
            users: "Community Users",
            services: "Services Done",
            rating: "User Rating"
        },
        featuresTitle: "Why use our platform?",
        featuresDesc: "We prioritize safety and quality above all else, ensuring a seamless experience for every resident.",
        features: [
            {
                title: "Verified Identity",
                desc: "Every worker passes a strict background check by the Association before listing."
            },
            {
                title: "Local Community",
                desc: "Hire neighbors you trust. Support local skilled labor within our own residence."
            },
            {
                title: "Top Rated Quality",
                desc: "Real reviews from real neighbors. Quality you can rely on for every job."
            }
        ],
        ctaTitle: "Ready to get started?",
        ctaDesc: "Join the smartest community residence app today. Whether you need help or want to help, we have a place for you.",
        ctaButton: "Explore Services",
        searchPlaceholder: "Search for workers, services...",
        listening: "Listening...",
        noResults: "No workers found"
    },
    ml: {
        trustedBy: "500+ താമസക്കാർ വിശ്വസിക്കുന്നു",
        heroTitle: "നിങ്ങളുടെ കമ്മ്യൂണിറ്റിയുടെ",
        heroHighlight: "വിശ്വസ്ത സേവന കേന്ദ്രം",
        heroDesc: "വീട്ടുജോലികൾക്കായി വിശ്വസ്തരായ തൊഴിലാളികളെ കണ്ടെത്താം. സുരക്ഷിതവും വിശ്വസനീയവുമായ സേവനം.",
        findWorker: "ജോലിക്കാരെ കണ്ടെത്താം",
        joinPro: "ജോലിക്കാരനായി ചേരുക",
        stats: {
            workers: "സജീവ ജോലിക്കാർ",
            users: "ഉപഭോക്താക്കൾ",
            services: "പൂർത്തിയായ സേവനങ്ങൾ",
            rating: "റേറ്റിംഗ്"
        },
        featuresTitle: "എന്തുകൊണ്ട് ഞങ്ങളെ തിരഞ്ഞെടുക്കണം?",
        featuresDesc: "സുരക്ഷയ്ക്കും ഗുണനിലവാരത്തിനും ഞങ്ങൾ മുൻഗണന നൽകുന്നു.",
        features: [
            {
                title: "തിരിച്ചറിയൽ രേഖകൾ",
                desc: "ഓരോ തൊഴിലാളിയെയും അസോസിയേഷൻ കർശനമായി പരിശോധിച്ച ശേഷം മാത്രമേ ഉൾപ്പെടുത്തൂ."
            },
            {
                title: "പ്രാദേശിക കൂട്ടായ്മ",
                desc: "വിശ്വസ്തരായ അയൽക്കാരെ ജോലിക്കായി വിളിക്കാം/നിയമിക്കാം."
            },
            {
                title: "മികച്ച നിലവാരം",
                desc: "യഥാർത്ഥ അയൽക്കാരിൽ നിന്നുള്ള സാക്ഷ്യപത്രങ്ങൾ. ഏത് ജോലിയും വിശ്വസ്തതയോടെ ചെയ്‌തുതീർക്കാം."
            }
        ],
        ctaTitle: "തുടങ്ങാൻ തയ്യാറാണോ?",
        ctaDesc: "ഏറ്റവും മികച്ച കമ്മ്യൂണിറ്റി ആപ്പിൽ ഇന്നുതന്നെ അംഗമാകൂ.",
        ctaButton: "സേവനങ്ങൾ കാണുക",
        searchPlaceholder: "ജോലിക്കാരെയും സേവനങ്ങളെയും തിരയുക...",
        listening: "ശ്രദ്ധിക്കുന്നു...",
        noResults: "തൊഴിലാളികളെ കണ്ടെത്തിയില്ല",
    }
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ml' : 'en');
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t: translations[language] }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
