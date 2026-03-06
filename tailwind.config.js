/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/components/**/*.{vue,js,ts}',
        './app/layouts/**/*.vue',
        './app/pages/**/*.vue',
        './app/plugins/**/*.{js,ts}',
        './app/app.vue',
        './app/error.vue'
    ],
    theme: {
        extend: {
            colors: {
                // NIH Color Palette
                nih: {
                    blue: {
                        50: '#eff6ff',
                        100: '#dbeafe',
                        200: '#bfdbfe',
                        300: '#93c5fd',
                        400: '#60a5fa',
                        500: '#20558a', // NIH primary blue
                        600: '#1e4d7b',
                        700: '#1a4066',
                        800: '#153351',
                        900: '#0f263d',
                        950: '#091829'
                    },
                    navy: {
                        DEFAULT: '#003366',
                        light: '#004488',
                        dark: '#002244'
                    },
                    teal: {
                        DEFAULT: '#007c91',
                        light: '#009bb3',
                        dark: '#005c6e'
                    },
                    gold: {
                        DEFAULT: '#ffcc00',
                        light: '#ffdd44',
                        dark: '#ddaa00'
                    },
                    gray: {
                        50: '#f8fafc',
                        100: '#f1f5f9',
                        200: '#e2e8f0',
                        300: '#cbd5e1',
                        400: '#94a3b8',
                        500: '#64748b',
                        600: '#475569',
                        700: '#334155',
                        800: '#1e293b',
                        900: '#0f172a'
                    }
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
                heading: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'nav': '0 4px 6px -1px rgba(0, 51, 102, 0.1), 0 2px 4px -2px rgba(0, 51, 102, 0.1)',
                'nav-hover': '0 10px 25px -5px rgba(0, 51, 102, 0.15), 0 8px 10px -6px rgba(0, 51, 102, 0.1)',
                'card': '0 1px 3px rgba(0, 51, 102, 0.08), 0 1px 2px rgba(0, 51, 102, 0.06)',
                'card-hover': '0 10px 40px -10px rgba(0, 51, 102, 0.15)'
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-out',
                'slide-down': 'slideDown 0.25s ease-out',
                'slide-up': 'slideUp 0.2s ease-out',
                'scale-in': 'scaleIn 0.2s ease-out'
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' }
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                slideUp: {
                    '0%': { opacity: '1', transform: 'translateY(0)' },
                    '100%': { opacity: '0', transform: 'translateY(-10px)' }
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' }
                }
            }
        }
    },
    plugins: []
}
