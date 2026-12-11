/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif']
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        subtle: 'var(--bg-subtle)',
        brand: {
          DEFAULT: 'var(--brand)',
          hover: 'var(--brand-hover)',
          soft: 'var(--brand-soft)',
          contrast: 'var(--brand-contrast)'
        },
        text: {
          strong: 'var(--text-strong)',
          DEFAULT: 'var(--text-default)',
          muted: 'var(--text-muted)'
        },
        border: {
          DEFAULT: 'var(--border-default)',
          strong: 'var(--border-strong)'
        },
        status: {
          todo: 'var(--status-todo)',
          'todo-bg': 'var(--status-todo-bg)',
          doing: 'var(--status-doing)',
          'doing-bg': 'var(--status-doing-bg)',
          done: 'var(--status-done)',
          'done-bg': 'var(--status-done-bg)'
        },
        danger: {
          DEFAULT: 'var(--danger)',
          hover: 'var(--danger-hover)',
          soft: 'var(--danger-soft)'
        },
        success: 'var(--success)',
        skeleton: {
          DEFAULT: 'var(--skeleton)',
          soft: 'var(--skeleton-soft)'
        },
        progress: {
          todo: 'var(--progress-todo)',
          doing: 'var(--progress-doing)',
          done: 'var(--progress-done)',
          track: 'var(--progress-track)'
        }
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(15 23 42 / 0.05), 0 1px 3px 0 rgb(15 23 42 / 0.04)',
        'card-hover': '0 4px 10px -2px rgb(15 23 42 / 0.08), 0 2px 4px -2px rgb(15 23 42 / 0.04)',
        overlay: '0 20px 40px -8px rgb(15 23 42 / 0.18)'
      },
      borderRadius: {
        xl: '12px'
      },
      transitionDuration: {
        fast: '120ms',
        base: '200ms',
        slow: '300ms'
      }
    }
  },
  plugins: []
}
