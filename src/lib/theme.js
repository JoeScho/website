export const THEME_EVENT = 'themechange';

export const isDark = () => document.documentElement.classList.contains('dark');

export const setTheme = (dark) => {
  document.documentElement.classList.toggle('dark', dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // Storage can be blocked (private mode); the theme still applies for this visit.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
};

export const toggleTheme = () => setTheme(!isDark());

// Runs in <head> before paint. Also reads the key the old Chakra site used,
// so returning visitors keep their choice.
export const themeScript = `(function(){try{var s=localStorage.getItem('theme')||localStorage.getItem('chakra-ui-color-mode');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()`;
