'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AutoGrowTextarea from '@/extras/AutoGrowTextarea';

const DEMO_TEXT = `Hey team! Quick update on the Q4 roadmap.

We're prioritizing three main features: the new dashboard redesign, mobile app optimization, and API v3 rollout. Each one has clear deliverables and timelines.

The dashboard redesign is nearly complete—just waiting on final design approval from Sarah. Mobile optimization starts next week with the Android team. API v3 is in testing now and looking solid.

I think we should also add the notification system to this quarter. It keeps coming up in user feedback and would be a quick win. What do you all think?

Let's sync on Thursday to finalize priorities. I'll send a calendar invite.`;

const EASE = [0.25, 0.1, 0.25, 1] as const;

export default function TextareaDemo() {
    const [value, setValue] = useState('');
    const [hasStarted, setHasStarted] = useState(false);

    // Self-typing animation
    useEffect(() => {
        const startDelay = setTimeout(() => {
            setHasStarted(true);
            let currentIndex = 0;

            const typeInterval = setInterval(() => {
                if (currentIndex < DEMO_TEXT.length) {
                    const newValue = DEMO_TEXT.substring(0, currentIndex + 1);
                    setValue(newValue);
                    currentIndex++;
                } else {
                    clearInterval(typeInterval);
                }
            }, 25); // Typing speed - slightly faster

            return () => clearInterval(typeInterval);
        }, 1500); // Initial delay before typing starts

        return () => clearTimeout(startDelay);
    }, []);

    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-8">
            <div className="w-full max-w-2xl">
                {/* Main component with entrance animation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                >
                    <AutoGrowTextarea
                        value={value}
                        onChange={setValue}
                        label="Share your thoughts"
                        placeholder="What's on your mind?"
                        maxLength={1000}
                        minHeight={120}
                        maxHeight={600}
                    />
                </motion.div>


                {/* Replay button */}
                {value.length >= DEMO_TEXT.length && (
                    <motion.div
                        className="mt-6 text-center"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                    >
                        <button
                            onClick={() => {
                                setValue('');
                                setHasStarted(false);
                            }}
                            className="group px-6 py-3 bg-[#0a0a0a] text-white rounded-xl text-[14px] font-(family-name:--font-geist-sans) font-medium tracking-tight hover:bg-[#262626] transition-all duration-200 flex items-center gap-2 mx-auto"
                        >
                            <motion.svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                                whileHover={{ rotate: 180 }}
                                transition={{ duration: 0.3 }}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </motion.svg>
                            Replay
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

