'use client';

import { useEffect, useState } from 'react';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'zh-CN', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'vi', label: 'Tiếng Việt' },
] as const;

function setCookie(value: string, expire = false) {
  const tail = expire ? '; expires=Thu, 01 Jan 1970 00:00:00 UTC' : '';
  document.cookie = `googtrans=${value}${tail}; path=/`;
  document.cookie = `googtrans=${value}${tail}; path=/; domain=${location.hostname}`;
}

export function translateTo(lang: string) {
  if (lang === 'en') {
    setCookie('', true);
    location.reload();
    return;
  }
  setCookie(`/en/${lang}`);
  const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
  if (combo) {
    combo.value = lang;
    combo.dispatchEvent(new Event('change'));
  } else {
    location.reload();
  }
}

export default function LanguageSwitcher() {
  const [active, setActive] = useState('en');

  useEffect(() => {
    const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
    if (match) setActive(match[1]);

    // Alt+1..5 keyboard shortcuts
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey) return;
      const lang = LANGUAGES[Number(e.key) - 1];
      if (lang) { setActive(lang.code); translateTo(lang.code); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="lang-switcher-wrap notranslate" translate="no">
      <div className="lang-switcher-inner">
        <span className="lang-switcher-label">🌐 Language:</span>
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            type="button"
            className={`language-btn${active === l.code ? ' active' : ''}`}
            onClick={() => { setActive(l.code); translateTo(l.code); }}
          >
            {l.label}
          </button>
        ))}
      </div>
    </div>
  );
}
