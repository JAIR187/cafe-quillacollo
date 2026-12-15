import { useEffect, useState } from 'react';

// Hook para controlar o tema (light/dark) com persistência em localStorage
export function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    // Lê o tema salvo; se não houver, verifica a preferência do sistema
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    // Aplica/remove a classe 'dark' no <html> — o Tailwind v4 lê essa classe
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return { theme, toggleTheme };
}