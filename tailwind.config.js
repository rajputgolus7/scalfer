export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink: 'rgb(var(--bg) / <alpha-value>)', white: 'rgb(var(--fg) / <alpha-value>)', panel: 'rgb(var(--panel) / <alpha-value>)', soft: 'rgb(var(--soft) / <alpha-value>)', muted: 'rgb(var(--muted) / <alpha-value>)', accent: 'rgb(var(--accent) / <alpha-value>)', accent2: 'rgb(var(--accent2) / <alpha-value>)' },
    fontFamily: { display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'], sans: ['Inter', 'system-ui', 'sans-serif'] }
  } },
  plugins: []
}
