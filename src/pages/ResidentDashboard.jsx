import React, { useState, useEffect } from 'react';
import { Search, Mic, Star, MapPin, Loader } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

// Mock Data for Workers
const MOCK_WORKERS = [
    { id: 1, name: "Suresh Kevin", role: "Plumber", rating: 4.8, location: "Block A", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200", tags: ['repair', 'water', 'pipe'] },
    { id: 2, name: "Ramesh P", role: "Electrician", rating: 4.9, location: "Block C", image: "https://images.unsplash.com/photo-1581578731117-104f2a417954?auto=format&fit=crop&q=80&w=200", tags: ['wiring', 'light', 'power'] },
    { id: 3, name: "Anita Raj", role: "Maid", rating: 4.7, location: "Block B", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200", tags: ['cleaning', 'cooking', 'house'] },
    { id: 4, name: "John Thomas", role: "Carpenter", rating: 4.6, location: "Block D", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200", tags: ['wood', 'furniture'] },
    { id: 5, name: "Devi Krishna", role: "Babysitter", rating: 4.9, location: "Block A", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200", tags: ['child', 'care'] },
];

import { Capacitor } from '@capacitor/core';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';

const ResidentDashboard = () => {
    const { t, language } = useLanguage();
    const [searchQuery, setSearchQuery] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [workers, setWorkers] = useState(MOCK_WORKERS);

    // Filter workers based on search query
    useEffect(() => {
        const query = searchQuery.toLowerCase();
        const filtered = MOCK_WORKERS.filter(worker =>
            worker.name.toLowerCase().includes(query) ||
            worker.role.toLowerCase().includes(query) ||
            worker.tags.some(tag => tag.includes(query))
        );
        setWorkers(filtered);
    }, [searchQuery]);

    // Cleanup listeners on unmount
    useEffect(() => {
        return () => {
            if (Capacitor.isNativePlatform()) {
                SpeechRecognition.removeAllListeners();
            }
        };
    }, []);

    // Voice Search Handler
    const startListening = async () => {
        if (Capacitor.isNativePlatform()) {
            try {
                // Check and request permissions
                const status = await SpeechRecognition.requestPermissions();
                if (status.speechRecognition !== 'granted') {
                    alert("Microphone permission is required for voice search.");
                    return;
                }

                setIsListening(true);

                // Add listeners
                await SpeechRecognition.removeAllListeners();

                await SpeechRecognition.addListener('speechRecognitionResult', (data) => {
                    if (data.value && data.value.length > 0) {
                        setSearchQuery(data.value[0]);
                    }
                    setIsListening(false);
                });

                await SpeechRecognition.addListener('speechRecognitionPartialResult', (data) => {
                    if (data.value && data.value.length > 0) {
                        setSearchQuery(data.value[0]);
                    }
                });

                await SpeechRecognition.start({
                    language: language === 'ml' ? 'ml-IN' : 'en-US',
                    maxResults: 1,
                    prompt: t.listening,
                    partialResults: true,
                    popup: false,
                });

            } catch (error) {
                console.error("Speech recognition error", error);
                setIsListening(false);
            }
        } else {
            // Web Fallback
            if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
                const SpeechRecognitionWeb = window.SpeechRecognition || window.webkitSpeechRecognition;
                const recognition = new SpeechRecognitionWeb();

                recognition.lang = language === 'ml' ? 'ml-IN' : 'en-US';
                recognition.continuous = false;
                recognition.interimResults = false;

                recognition.onstart = () => setIsListening(true);
                recognition.onend = () => setIsListening(false);
                recognition.onresult = (event) => {
                    const transcript = event.results[0][0].transcript;
                    setSearchQuery(transcript);
                };

                recognition.onerror = (event) => {
                    console.error("Speech recognition error", event.error);
                    setIsListening(false);
                };

                recognition.start();
            } else {
                alert("Voice search is not supported in this browser.");
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header / Search Section */}
            <div className="bg-white sticky top-16 z-30 shadow-sm border-b border-gray-100">
                <div className="container mx-auto px-4 py-4">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4 hidden md:block">{t.findWorker}</h1>

                    <div className="relative max-w-2xl mx-auto md:mx-0">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder={isListening ? t.listening : t.searchPlaceholder}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className={`w-full pl-12 pr-12 py-3 rounded-xl border transition-all ${isListening
                                    ? 'border-blue-500 ring-2 ring-blue-100 bg-blue-50/50'
                                    : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-gray-50 focus:bg-white'
                                    }`}
                            />
                            <button
                                onClick={startListening}
                                className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-colors ${isListening ? 'text-red-500 bg-red-50 animate-pulse' : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'
                                    }`}
                            >
                                <Mic className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="container mx-auto px-4 py-6">
                {workers.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {workers.map((worker) => (
                            <motion.div
                                key={worker.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                whileHover={{ y: -2 }}
                                className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer"
                            >
                                <div className="flex gap-4">
                                    <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                                        <img src={worker.image} alt={worker.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-bold text-gray-900">{worker.name}</h3>
                                                <p className="text-blue-600 text-sm font-medium">{worker.role}</p>
                                            </div>
                                            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                                                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                                <span className="text-xs font-bold text-yellow-700">{worker.rating}</span>
                                            </div>
                                        </div>

                                        <div className="mt-2 flex items-center gap-1 text-gray-500 text-xs">
                                            <MapPin className="w-3 h-3" />
                                            {worker.location}
                                        </div>

                                        <div className="mt-3 flex flex-wrap gap-1">
                                            {worker.tags.map(tag => (
                                                <span key={tag} className="px-2 py-0.5 bg-gray-50 text-gray-600 text-[10px] rounded-md uppercase tracking-wide">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 text-gray-500">
                        <Search className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p className="text-lg">{t.noResults}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResidentDashboard;
