import { useTheme } from '@/contexts/theme';

export const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    const label:string = theme === 'light' ? 'Mudar para modo escuro' : 'Mudar para modo claro';

    return (
        <button
            onClick={toggleTheme}
            aria-label={label}
            title={label}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        >
            {theme === 'light' ? (
                <span>🌙</span>
            ) : (
                <span>☀️</span>
            )}
        </button>
    )
}