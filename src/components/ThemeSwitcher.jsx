import { FiMoon, FiSun } from 'react-icons/fi'

const ThemeSwitcher = ({ theme, onToggleTheme }) => {
  return (
    <button
      onClick={onToggleTheme}
      aria-label="Toggle theme"
      className="inline-flex items-center justify-center rounded-full border border-slate-200/80 bg-white/90 p-2 text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800"
    >
      {theme === 'dark' ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
    </button>
  )
}

export default ThemeSwitcher
