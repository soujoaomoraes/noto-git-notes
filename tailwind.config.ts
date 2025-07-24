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
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'rgb(var(--border) / <alpha-value>)',
				input: {
					DEFAULT: 'rgb(var(--input) / <alpha-value>)',
					border: 'rgb(var(--input-border) / <alpha-value>)'
				},
				ring: 'rgb(var(--ring) / <alpha-value>)',
				background: 'rgb(var(--background) / <alpha-value>)',
				foreground: 'rgb(var(--foreground) / <alpha-value>)',
				surface: {
					DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
					secondary: 'rgb(var(--surface-secondary) / <alpha-value>)'
				},
				
				header: {
					bg: 'rgb(var(--header-bg) / <alpha-value>)',
					foreground: 'rgb(var(--header-foreground) / <alpha-value>)'
				},
				
				sidebar: {
					bg: 'rgb(var(--sidebar-bg) / <alpha-value>)',
					foreground: 'rgb(var(--sidebar-foreground) / <alpha-value>)',
					hover: 'rgb(var(--sidebar-hover) / <alpha-value>)',
					selected: 'rgb(var(--sidebar-selected) / <alpha-value>)',
					'selected-text': 'rgb(var(--sidebar-selected-text) / <alpha-value>)'
				},
				
				notes: {
					bg: 'rgb(var(--notes-bg) / <alpha-value>)',
					border: 'rgb(var(--notes-border) / <alpha-value>)',
					selected: 'rgb(var(--notes-selected) / <alpha-value>)',
					'selected-border': 'rgb(var(--notes-selected-border) / <alpha-value>)'
				},
				
				editor: {
					bg: 'rgb(var(--editor-bg) / <alpha-value>)',
					border: 'rgb(var(--editor-border) / <alpha-value>)',
					toolbar: 'rgb(var(--editor-toolbar) / <alpha-value>)'
				},
				
				primary: {
					DEFAULT: 'rgb(var(--primary) / <alpha-value>)',
					foreground: 'rgb(var(--primary-foreground) / <alpha-value>)',
					hover: 'rgb(var(--primary-hover) / <alpha-value>)'
				},
				secondary: {
					DEFAULT: 'rgb(var(--secondary) / <alpha-value>)',
					foreground: 'rgb(var(--secondary-foreground) / <alpha-value>)'
				},
				destructive: {
					DEFAULT: 'rgb(var(--destructive) / <alpha-value>)',
					foreground: 'rgb(var(--destructive-foreground) / <alpha-value>)'
				},
				muted: {
					DEFAULT: 'rgb(var(--muted) / <alpha-value>)',
					foreground: 'rgb(var(--muted-foreground) / <alpha-value>)'
				},
				accent: {
					DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
					foreground: 'rgb(var(--accent-foreground) / <alpha-value>)'
				},
				popover: {
					DEFAULT: 'rgb(var(--popover) / <alpha-value>)',
					foreground: 'rgb(var(--popover-foreground) / <alpha-value>)'
				},
				card: {
					DEFAULT: 'rgb(var(--card) / <alpha-value>)',
					foreground: 'rgb(var(--card-foreground) / <alpha-value>)'
				},
				
				status: {
					synced: 'rgb(var(--status-synced) / <alpha-value>)',
					pending: 'rgb(var(--status-pending) / <alpha-value>)',
					error: 'rgb(var(--status-error) / <alpha-value>)',
					offline: 'rgb(var(--status-offline) / <alpha-value>)',
					syncing: 'rgb(var(--status-syncing) / <alpha-value>)'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
