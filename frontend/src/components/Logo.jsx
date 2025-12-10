import React from 'react';
import { motion } from 'framer-motion';

const Logo = ({ className, variant = 'full' }) => {
    const isDark = document.documentElement.classList.contains('dark');

    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <motion.svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <motion.path
                    d="M20 4L4 12L20 20L36 12L20 4Z"
                    fill="currentColor"
                    className="text-primary"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                />
                <motion.path
                    d="M4 20L20 28L36 20"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-secondary"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                />
                <motion.path
                    d="M4 28L20 36L36 28"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                />
            </motion.svg>

            {variant === 'full' && (
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col"
                >
                    <span className="text-xl font-bold tracking-tight text-foreground leading-none">
                        Madaar
                    </span>
                    <span className="text-xs font-medium text-muted-foreground tracking-widest uppercase">
                        Solutions
                    </span>
                </motion.div>
            )}
        </div>
    );
};

export default Logo;
