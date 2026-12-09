export const THEME_EVENT = 'themechange';

export const isDark = () => document.documentElement.classList.contains('dark');

// The tab icon is the opposite of the site's theme, so it stands out in the tab bar. The theme script adds the
// <link> before paint; it lives outside React, so navigation never resets it.
// FAVICON is the same as setFavicon, as a string for the inline script.
const FAVICON =
  "function(d){var l=document.getElementById('favicon');if(!l){l=document.createElement('link');l.id='favicon';l.rel='icon';l.type='image/png';document.head.appendChild(l)}l.href='/icons/favicon-'+(d?'light':'dark')+'.png'}";

const setFavicon = (dark) => {
  let link = document.getElementById('favicon');
  if (!link) {
    link = Object.assign(document.createElement('link'), { id: 'favicon', rel: 'icon', type: 'image/png' });
    document.head.appendChild(link);
  }
  link.href = `/icons/favicon-${dark ? 'light' : 'dark'}.png`;
};

export const setTheme = (dark) => {
  document.documentElement.classList.toggle('dark', dark);
  setFavicon(dark);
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
export const themeScript = `(function(){try{var s=localStorage.getItem('theme')||localStorage.getItem('chakra-ui-color-mode');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);(${FAVICON})(d)}catch(e){}})()`;
