import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: { center: true, padding: '1.5rem', screens: { '2xl': '1280px' } },
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
				secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
				destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
				muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
				accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
				popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
				card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
				paper: { DEFAULT: 'hsl(var(--paper) / <alpha-value>)', raised: 'hsl(var(--paper-raised) / <alpha-value>)' },
				sheet: 'hsl(var(--sheet) / <alpha-value>)',
				ink: { DEFAULT: 'hsl(var(--ink) / <alpha-value>)', 2: 'hsl(var(--ink-2) / <alpha-value>)', 3: 'hsl(var(--ink-3) / <alpha-value>)' },
				night: { DEFAULT: 'hsl(var(--night) / <alpha-value>)', raised: 'hsl(var(--night-raised) / <alpha-value>)', ink: 'hsl(var(--night-ink) / <alpha-value>)', 'ink-2': 'hsl(var(--night-ink-2) / <alpha-value>)' },
				charcoal: 'hsl(var(--charcoal) / <alpha-value>)',
				cream: 'hsl(var(--cream) / <alpha-value>)',
				bronze: { DEFAULT: 'hsl(var(--bronze) / <alpha-value>)', ink: 'hsl(var(--bronze-ink) / <alpha-value>)' },
				champagne: 'hsl(var(--champagne) / <alpha-value>)',
				// legacy tokens kept for existing pages
				aarav: {
					black: 'hsl(var(--charcoal) / <alpha-value>)',
					gold: 'hsl(var(--bronze) / <alpha-value>)',
					gray: {
						100: '#F8F8F8', 200: '#E0E0E0', 300: '#C8C8C8',
						400: '#888888', 500: '#707070', 600: '#505050',
					},
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			fontSize: { nav: ['15px', '22px'], 'serif-md': ['28px', '1.15'] },
			fontFamily: {
				sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
				display: ['"Cormorant Garamond"', 'serif'],
			},
			keyframes: {
				'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
				'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
				'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
				'fade-up': { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } }
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.6s ease-out forwards',
				'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
