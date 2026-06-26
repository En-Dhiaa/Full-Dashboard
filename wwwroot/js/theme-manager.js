/* Central Theme Manager Module (theme-manager.js) */

import { stateManager } from './state.js';

export const presets = {
  'default-erp': {
    nameAr: 'نظام حصاد الافتراضي',
    nameEn: 'Default ERP',
    light: {
      global: {
        primary: '#0D522C',
        secondary: '#4EAA37',
        success: '#16a34a',
        warning: '#eab308',
        error: '#dc2626',
        info: '#2563eb',
        accent: '#f59e0b'
      },
      sidebar: {
        background: '#111827',
        text: '#9ca3af',
        icon: '#6b7280',
        hoverBg: '#1f2937',
        hoverText: '#ffffff',
        activeBg: 'rgba(78, 170, 55, 0.12)',
        activeText: '#4EAA37',
        activeIcon: '#4EAA37',
        activeBorder: '#4EAA37',
        separatorBorder: 'rgba(255, 255, 255, 0.08)',
        userCardBg: 'transparent'
      },
      header: {
        background: '#ffffff',
        text: '#0f172a',
        border: 'rgba(15, 23, 42, 0.08)',
        icons: '#64748b',
        breadcrumb: '#0D522C'
      },
      surfaces: {
        pageBg: '#f8fafc',
        cardBg: '#ffffff',
        surfaceBg: '#ffffff',
        border: 'rgba(15, 23, 42, 0.08)',
        shadow: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)'
      },
      tables: {
        headerBg: '#f1f5f9',
        headerText: '#475569',
        rowHover: 'rgba(15, 23, 42, 0.04)',
        selectedRow: 'rgba(13, 82, 44, 0.1)',
        alternateRows: '#f8fafc'
      }
    },
    dark: {
      global: {
        primary: '#4EAA37',
        secondary: '#0D522C',
        success: '#16a34a',
        warning: '#eab308',
        error: '#dc2626',
        info: '#2563eb',
        accent: '#f59e0b'
      },
      sidebar: {
        background: '#080c14',
        text: '#9ca3af',
        icon: '#4b5563',
        hoverBg: '#111827',
        hoverText: '#ffffff',
        activeBg: 'rgba(78, 170, 55, 0.12)',
        activeText: '#4EAA37',
        activeIcon: '#4EAA37',
        activeBorder: '#4EAA37',
        separatorBorder: 'rgba(255, 255, 255, 0.05)',
        userCardBg: '#111827'
      },
      header: {
        background: '#111827',
        text: '#f9fafb',
        border: 'rgba(255, 255, 255, 0.08)',
        icons: '#9ca3af',
        breadcrumb: '#4EAA37'
      },
      surfaces: {
        pageBg: '#080c14',
        cardBg: '#111827',
        surfaceBg: '#1f2937',
        border: 'rgba(255, 255, 255, 0.08)',
        shadow: '0 10px 15px -3px rgb(0 0 0 / 0.3), 0 4px 6px -4px rgb(0 0 0 / 0.3)'
      },
      tables: {
        headerBg: '#1f2937',
        headerText: '#9ca3af',
        rowHover: 'rgba(255, 255, 255, 0.04)',
        selectedRow: 'rgba(78, 170, 55, 0.15)',
        alternateRows: '#111827'
      }
    }
  },
  'agri-green': {
    nameAr: 'الأخضر الزراعي',
    nameEn: 'Agriculture Green',
    light: {
      global: {
        primary: '#1b4332',
        secondary: '#40916c',
        success: '#2d6a4f',
        warning: '#ffb703',
        error: '#d90429',
        info: '#028090',
        accent: '#74c69d'
      },
      sidebar: {
        background: '#1b4332',
        text: '#d8f3dc',
        icon: '#b7e4c7',
        hoverBg: '#2d6a4f',
        hoverText: '#ffffff',
        activeBg: '#40916c',
        activeText: '#ffffff',
        activeIcon: '#ffffff',
        activeBorder: '#95d5b2',
        separatorBorder: 'rgba(255, 255, 255, 0.1)',
        userCardBg: '#081c15'
      },
      header: {
        background: '#f4fbf7',
        text: '#1b4332',
        border: '#d8f3dc',
        icons: '#40916c',
        breadcrumb: '#2d6a4f'
      },
      surfaces: {
        pageBg: '#e9f5ed',
        cardBg: '#ffffff',
        surfaceBg: '#f4fbf7',
        border: '#d8f3dc',
        shadow: '0 2px 4px rgba(27,67,50,0.05)'
      },
      tables: {
        headerBg: '#d8f3dc',
        headerText: '#1b4332',
        rowHover: 'rgba(64, 145, 108, 0.06)',
        selectedRow: 'rgba(64, 145, 108, 0.15)',
        alternateRows: '#f4fbf7'
      }
    },
    dark: {
      global: {
        primary: '#52b788',
        secondary: '#2d6a4f',
        success: '#40916c',
        warning: '#ffb703',
        error: '#ef233c',
        info: '#00a896',
        accent: '#74c69d'
      },
      sidebar: {
        background: '#081c15',
        text: '#b7e4c7',
        icon: '#74c69d',
        hoverBg: '#1b4332',
        hoverText: '#ffffff',
        activeBg: '#2d6a4f',
        activeText: '#ffffff',
        activeIcon: '#ffffff',
        activeBorder: '#52b788',
        separatorBorder: 'rgba(255, 255, 255, 0.05)',
        userCardBg: '#1b4332'
      },
      header: {
        background: '#1b4332',
        text: '#f4fbf7',
        border: '#2d6a4f',
        icons: '#74c69d',
        breadcrumb: '#52b788'
      },
      surfaces: {
        pageBg: '#081c15',
        cardBg: '#1b4332',
        surfaceBg: '#2d6a4f',
        border: 'rgba(255, 255, 255, 0.06)',
        shadow: '0 8px 16px rgba(0, 0, 0, 0.2)'
      },
      tables: {
        headerBg: '#2d6a4f',
        headerText: '#d8f3dc',
        rowHover: 'rgba(255, 255, 255, 0.04)',
        selectedRow: 'rgba(82, 183, 136, 0.2)',
        alternateRows: '#1b4332'
      }
    }
  },
  'vet-blue': {
    nameAr: 'الأزرق البيطري',
    nameEn: 'Veterinary Blue',
    light: {
      global: {
        primary: '#0f4c81',
        secondary: '#1f7a8c',
        success: '#2ec4b6',
        warning: '#ffbf00',
        error: '#e71d36',
        info: '#0077b6',
        accent: '#ff9f1c'
      },
      sidebar: {
        background: '#0f4c81',
        text: '#e0f2fe',
        icon: '#bae6fd',
        hoverBg: '#1d4ed8',
        hoverText: '#ffffff',
        activeBg: '#1f7a8c',
        activeText: '#ffffff',
        activeIcon: '#ffffff',
        activeBorder: '#38bdf8',
        separatorBorder: 'rgba(255, 255, 255, 0.1)',
        userCardBg: '#0c2a4a'
      },
      header: {
        background: '#f0f9ff',
        text: '#0f4c81',
        border: '#e0f2fe',
        icons: '#1f7a8c',
        breadcrumb: '#1f7a8c'
      },
      surfaces: {
        pageBg: '#f0f7f4',
        cardBg: '#ffffff',
        surfaceBg: '#f0f9ff',
        border: '#e0f2fe',
        shadow: '0 2px 8px rgba(15, 76, 129, 0.05)'
      },
      tables: {
        headerBg: '#e0f2fe',
        headerText: '#0f4c81',
        rowHover: 'rgba(31, 122, 140, 0.06)',
        selectedRow: 'rgba(31, 122, 140, 0.15)',
        alternateRows: '#f0f9ff'
      }
    },
    dark: {
      global: {
        primary: '#38bdf8',
        secondary: '#1f7a8c',
        success: '#2ec4b6',
        warning: '#ffbf00',
        error: '#e71d36',
        info: '#0077b6',
        accent: '#ff9f1c'
      },
      sidebar: {
        background: '#0c2a4a',
        text: '#bae6fd',
        icon: '#7dd3fc',
        hoverBg: '#0f4c81',
        hoverText: '#ffffff',
        activeBg: '#1f7a8c',
        activeText: '#ffffff',
        activeIcon: '#ffffff',
        activeBorder: '#38bdf8',
        separatorBorder: 'rgba(255, 255, 255, 0.05)',
        userCardBg: '#0f4c81'
      },
      header: {
        background: '#0f4c81',
        text: '#f0f9ff',
        border: '#1f7a8c',
        icons: '#7dd3fc',
        breadcrumb: '#38bdf8'
      },
      surfaces: {
        pageBg: '#0a192f',
        cardBg: '#0c2a4a',
        surfaceBg: '#0f4c81',
        border: 'rgba(255, 255, 255, 0.06)',
        shadow: '0 8px 20px rgba(0, 0, 0, 0.3)'
      },
      tables: {
        headerBg: '#1f7a8c',
        headerText: '#e0f2fe',
        rowHover: 'rgba(255, 255, 255, 0.04)',
        selectedRow: 'rgba(56, 189, 248, 0.2)',
        alternateRows: '#0c2a4a'
      }
    }
  },
  'corporate-dark': {
    nameAr: 'الداكن للشركات',
    nameEn: 'Corporate Dark',
    light: {
      global: {
        primary: '#1e293b',
        secondary: '#475569',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
        accent: '#6366f1'
      },
      sidebar: {
        background: '#0f172a',
        text: '#94a3b8',
        icon: '#64748b',
        hoverBg: '#1e293b',
        hoverText: '#ffffff',
        activeBg: '#334155',
        activeText: '#ffffff',
        activeIcon: '#ffffff',
        activeBorder: '#38bdf8',
        separatorBorder: 'rgba(255, 255, 255, 0.08)',
        userCardBg: '#1e293b'
      },
      header: {
        background: '#ffffff',
        text: '#0f172a',
        border: '#e2e8f0',
        icons: '#64748b',
        breadcrumb: '#1e293b'
      },
      surfaces: {
        pageBg: '#f1f5f9',
        cardBg: '#ffffff',
        surfaceBg: '#f8fafc',
        border: '#e2e8f0',
        shadow: '0 4px 10px rgba(15, 23, 42, 0.06)'
      },
      tables: {
        headerBg: '#f8fafc',
        headerText: '#475569',
        rowHover: 'rgba(71, 85, 105, 0.04)',
        selectedRow: 'rgba(71, 85, 105, 0.1)',
        alternateRows: '#f1f5f9'
      }
    },
    dark: {
      global: {
        primary: '#38bdf8',
        secondary: '#94a3b8',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
        accent: '#6366f1'
      },
      sidebar: {
        background: '#090d16',
        text: '#94a3b8',
        icon: '#475569',
        hoverBg: '#1e293b',
        hoverText: '#ffffff',
        activeBg: '#334155',
        activeText: '#ffffff',
        activeIcon: '#ffffff',
        activeBorder: '#38bdf8',
        separatorBorder: 'rgba(255, 255, 255, 0.05)',
        userCardBg: '#151c2c'
      },
      header: {
        background: '#1e293b',
        text: '#f8fafc',
        border: '#334155',
        icons: '#94a3b8',
        breadcrumb: '#38bdf8'
      },
      surfaces: {
        pageBg: '#0f172a',
        cardBg: '#1e293b',
        surfaceBg: '#334155',
        border: '#475569',
        shadow: '0 12px 24px rgba(0, 0, 0, 0.4)'
      },
      tables: {
        headerBg: '#334155',
        headerText: '#cbd5e1',
        rowHover: 'rgba(255, 255, 255, 0.05)',
        selectedRow: 'rgba(56, 189, 248, 0.25)',
        alternateRows: '#1e293b'
      }
    }
  },
  'modern-minimal': {
    nameAr: 'العصري البسيط',
    nameEn: 'Modern Minimal',
    light: {
      global: {
        primary: '#18181b',
        secondary: '#71717a',
        success: '#16a34a',
        warning: '#d97706',
        error: '#dc2626',
        info: '#2563eb',
        accent: '#4f46e5'
      },
      sidebar: {
        background: '#ffffff',
        text: '#71717a',
        icon: '#a1a1aa',
        hoverBg: '#f4f4f5',
        hoverText: '#18181b',
        activeBg: '#f4f4f5',
        activeText: '#18181b',
        activeIcon: '#18181b',
        activeBorder: '#18181b',
        separatorBorder: '#e4e4e7',
        userCardBg: '#fafafa'
      },
      header: {
        background: '#ffffff',
        text: '#18181b',
        border: '#e4e4e7',
        icons: '#71717a',
        breadcrumb: '#18181b'
      },
      surfaces: {
        pageBg: '#fafafa',
        cardBg: '#ffffff',
        surfaceBg: '#ffffff',
        border: '#e4e4e7',
        shadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
      },
      tables: {
        headerBg: '#f4f4f5',
        headerText: '#18181b',
        rowHover: '#fafafa',
        selectedRow: '#f4f4f5',
        alternateRows: '#ffffff'
      }
    },
    dark: {
      global: {
        primary: '#f4f4f5',
        secondary: '#a1a1aa',
        success: '#22c55e',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
        accent: '#6366f1'
      },
      sidebar: {
        background: '#18181b',
        text: '#a1a1aa',
        icon: '#52525b',
        hoverBg: '#27272a',
        hoverText: '#f4f4f5',
        activeBg: '#27272a',
        activeText: '#f4f4f5',
        activeIcon: '#f4f4f5',
        activeBorder: '#f4f4f5',
        separatorBorder: '#27272a',
        userCardBg: '#09090b'
      },
      header: {
        background: '#18181b',
        text: '#f4f4f5',
        border: '#27272a',
        icons: '#a1a1aa',
        breadcrumb: '#f4f4f5'
      },
      surfaces: {
        pageBg: '#09090b',
        cardBg: '#18181b',
        surfaceBg: '#27272a',
        border: '#27272a',
        shadow: 'none'
      },
      tables: {
        headerBg: '#27272a',
        headerText: '#f4f4f5',
        rowHover: '#18181b',
        selectedRow: '#27272a',
        alternateRows: '#18181b'
      }
    }
  },
  'high-contrast': {
    nameAr: 'التباين العالي الميسر',
    nameEn: 'High Contrast',
    light: {
      global: {
        primary: '#000000',
        secondary: '#0000ff',
        success: '#008000',
        warning: '#ff8000',
        error: '#ff0000',
        info: '#0000ff',
        accent: '#0000ff'
      },
      sidebar: {
        background: '#000000',
        text: '#ffffff',
        icon: '#ffffff',
        hoverBg: '#0000ff',
        hoverText: '#ffff00',
        activeBg: '#000000',
        activeText: '#ffff00',
        activeIcon: '#ffff00',
        activeBorder: '#ffff00',
        separatorBorder: '#ffffff',
        userCardBg: '#000000'
      },
      header: {
        background: '#ffffff',
        text: '#000000',
        border: '#000000',
        icons: '#000000',
        breadcrumb: '#0000ff'
      },
      surfaces: {
        pageBg: '#ffffff',
        cardBg: '#ffffff',
        surfaceBg: '#ffffff',
        border: '#000000',
        shadow: 'none'
      },
      tables: {
        headerBg: '#000000',
        headerText: '#ffffff',
        rowHover: '#ffff00',
        selectedRow: '#0000ff',
        alternateRows: '#ffffff'
      }
    },
    dark: {
      global: {
        primary: '#ffff00',
        secondary: '#00ffff',
        success: '#00ff00',
        warning: '#ffff00',
        error: '#ff0000',
        info: '#00ffff',
        accent: '#00ffff'
      },
      sidebar: {
        background: '#000000',
        text: '#ffffff',
        icon: '#ffffff',
        hoverBg: '#00ffff',
        hoverText: '#000000',
        activeBg: '#000000',
        activeText: '#ffff00',
        activeIcon: '#ffff00',
        activeBorder: '#ffff00',
        separatorBorder: '#ffffff',
        userCardBg: '#000000'
      },
      header: {
        background: '#000000',
        text: '#ffffff',
        border: '#ffffff',
        icons: '#ffffff',
        breadcrumb: '#ffff00'
      },
      surfaces: {
        pageBg: '#000000',
        cardBg: '#000000',
        surfaceBg: '#000000',
        border: '#ffffff',
        shadow: 'none'
      },
      tables: {
        headerBg: '#ffffff',
        headerText: '#000000',
        rowHover: '#00ffff',
        selectedRow: '#ffff00',
        alternateRows: '#000000'
      }
    }
  }
};

// Help convert hex values to RGB format for Tailwind alpha transparency classes
export function hexToRgb(hex) {
  if (!hex) return '0, 0, 0';
  hex = hex.trim();
  if (hex.startsWith('rgba')) {
    // Return parameters inside rgba(...)
    const match = hex.match(/rgba?\(([^)]+)\)/);
    if (match) {
      const parts = match[1].split(',');
      return parts.slice(0, 3).join(',').trim();
    }
    return '0, 0, 0';
  }
  let c = hex.substring(1);
  if (c.length === 3) {
    c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
  }
  if (c.length !== 6) return '0, 0, 0';
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

export function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function migrateOrGetThemeSettings(systemSettings) {
  const settings = systemSettings || {};
  if (settings.theme && settings.theme.custom) {
    return settings.theme;
  }

  // Perform migration of original top-level properties into nested structured format
  const mode = settings.themeMode || 'dark';
  const theme = {
    mode: mode,
    preset: settings.highContrastEnabled ? 'high-contrast' : 'default-erp',
    custom: {
      global: {
        primary: settings.primaryColor || null,
        secondary: settings.secondaryColor || null,
        success: settings.successColor || null,
        warning: settings.warningColor || null,
        error: settings.errorColor || null,
        info: null,
        accent: null
      },
      sidebar: {
        background: settings.sidebarBg || null,
        text: settings.sidebarText || null,
        icon: settings.sidebarIcon || null,
        hoverBg: settings.sidebarHover || null,
        hoverText: null,
        activeBg: null,
        activeText: settings.sidebarActive || null,
        activeIcon: settings.sidebarActive || null,
        activeBorder: settings.sidebarActive || null,
        separatorBorder: settings.sidebarBorder || null,
        userCardBg: null
      },
      header: {
        background: null,
        text: null,
        border: null,
        icons: null,
        breadcrumb: null
      },
      surfaces: {
        pageBg: settings.backgroundColor || null,
        cardBg: settings.surfaceColor || null,
        surfaceBg: null,
        border: null,
        shadow: null
      },
      tables: {
        headerBg: null,
        headerText: null,
        rowHover: null,
        selectedRow: null,
        alternateRows: null
      }
    }
  };

  return theme;
}

export function getEffectiveTheme(themeSettings) {
  const theme = themeSettings || { mode: 'dark', preset: 'default-erp', custom: {} };
  const mode = theme.mode === 'auto' ? getSystemTheme() : theme.mode;
  
  const presetKey = theme.preset || 'default-erp';
  const basePreset = (presets[presetKey] || presets['default-erp'])[mode];

  const resolved = {};
  const sections = ['global', 'sidebar', 'header', 'surfaces', 'tables'];
  
  sections.forEach(section => {
    resolved[section] = {};
    const baseSection = basePreset[section] || {};
    const customSection = (theme.custom && theme.custom[section]) || {};

    Object.keys(baseSection).forEach(key => {
      const customVal = customSection[key];
      resolved[section][key] = (customVal !== undefined && customVal !== null && customVal !== '') 
        ? customVal 
        : baseSection[key];
    });
  });

  return resolved;
}

export function applyTheme(systemSettings) {
  let settings = systemSettings;
  if (typeof systemSettings === 'string') {
    try {
      settings = JSON.parse(systemSettings);
    } catch(e) {
      console.error("Failed to parse settings JSON string");
      return;
    }
  }

  // Ensure theme schema exists
  if (!settings.theme) {
    settings.theme = migrateOrGetThemeSettings(settings);
  }

  const resolved = getEffectiveTheme(settings.theme);

  // Apply to document-level element classes for tailwind configurations
  const activeMode = settings.theme.mode === 'auto' ? getSystemTheme() : settings.theme.mode;
  const root = document.documentElement;

  if (activeMode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  // Toggle Accessibility Modes
  root.classList.toggle("high-contrast", !!settings.highContrastEnabled);
  document.body.classList.toggle("dyslexia-font", !!settings.dyslexiaFontEnabled);
  root.classList.toggle("focus-assist", !!settings.focusAssistEnabled);

  // Dynamic CSS Overrides Injector
  let styleEl = document.getElementById("dynamic-theme-override");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "dynamic-theme-override";
    document.head.appendChild(styleEl);
  }

  const g = resolved.global;
  const s = resolved.sidebar;
  const h = resolved.header;
  const sf = resolved.surfaces;
  const t = resolved.tables;

  const font = settings.fontFamily || 'Cairo';
  const size = settings.fontSize || '14px';
  const lineHeight = settings.lineHeight || '1.6';
  const letterSpacing = settings.letterSpacing || '0px';

  styleEl.innerHTML = `
    :root {
      /* Global Application Colors */
      --primary: ${g.primary};
      --primary-rgb: ${hexToRgb(g.primary)};
      --secondary: ${g.secondary};
      --secondary-rgb: ${hexToRgb(g.secondary)};
      --success: ${g.success};
      --warning: ${g.warning};
      --danger: ${g.error};
      --info: ${g.info};
      --accent: ${g.accent};

      /* Fonts config */
      font-size: ${size};
      line-height: ${lineHeight};
      letter-spacing: ${letterSpacing};

      /* Sidebar Settings */
      --sidebar-bg: ${s.background};
      --sidebar-text: ${s.text};
      --sidebar-icon: ${s.icon};
      --sidebar-hover-bg: ${s.hoverBg};
      --sidebar-hover-text: ${s.hoverText || s.text};
      --sidebar-active-bg: ${s.activeBg || 'rgba(' + hexToRgb(s.activeText) + ', 0.12)'};
      --sidebar-active-text: ${s.activeText};
      --sidebar-active-icon: ${s.activeIcon};
      --sidebar-active-border: ${s.activeBorder};
      --sidebar-border: ${s.separatorBorder};
      --sidebar-user-bg: ${s.userCardBg};

      /* Header Settings */
      --header-bg: ${h.background};
      --header-text: ${h.text};
      --header-border: ${h.border};
      --header-icons: ${h.icons};
      --breadcrumb-color: ${h.breadcrumb};

      /* Card & Surface Settings */
      --bg-primary: ${sf.pageBg};
      --bg-secondary: ${sf.cardBg};
      --surface-bg: ${sf.surfaceBg};
      --border-color: ${sf.border};
      --card-shadow: ${sf.shadow};

      /* Tables & DataGrid Settings */
      --table-header-bg: ${t.headerBg};
      --table-header-text: ${t.headerText};
      --table-row-hover: ${t.rowHover};
      --table-selected-row: ${t.selectedRow};
      --table-alternate-row: ${t.alternateRows};
    }

    body {
      font-family: '${font}', 'Cairo', 'Inter', sans-serif !important;
      background-color: var(--bg-primary) !important;
      color: var(--text-primary) !important;
    }

    /* Sidebar Overrides */
    #sidebar {
      background-color: var(--sidebar-bg) !important;
    }
    .sidebar-link {
      color: var(--sidebar-text) !important;
      border-inline-end: 4px solid transparent !important;
    }
    .sidebar-link .flex-shrink-0 {
      color: var(--sidebar-icon) !important;
    }
    .sidebar-link:hover {
      background-color: var(--sidebar-hover-bg) !important;
      color: var(--sidebar-hover-text) !important;
    }
    .sidebar-link:hover .flex-shrink-0 {
      color: var(--sidebar-hover-text) !important;
    }
    .sidebar-link.active {
      background-color: var(--sidebar-active-bg) !important;
      color: var(--sidebar-active-text) !important;
      border-inline-end: 4px solid var(--sidebar-active-border) !important;
    }
    .sidebar-link.active .flex-shrink-0 {
      color: var(--sidebar-active-icon) !important;
    }

    /* Header Overrides */
    #top-header {
      background-color: var(--header-bg) !important;
      border-bottom: 1px solid var(--header-border) !important;
    }
    #top-header h2 {
      color: var(--header-text) !important;
    }
    #top-header button, #top-header i, #top-header #desktop-sidebar-toggle {
      color: var(--header-icons) !important;
    }
    #top-header .text-brand-600, #top-header .dark\\:text-brand-400 {
      color: var(--breadcrumb-color) !important;
    }

    /* Card & Surface Overrides */
    .glass-card, .bg-white, [class*="bg-white"] {
      background-color: var(--bg-secondary) !important;
      border-color: var(--border-color) !important;
      box-shadow: var(--card-shadow) !important;
    }
    #app-content {
      background-color: var(--bg-primary) !important;
    }

    /* Table & DataGrid Overrides */
    table {
      border-color: var(--border-color) !important;
    }
    table thead, table thead tr, table thead th {
      background-color: var(--table-header-bg) !important;
      color: var(--table-header-text) !important;
    }
    table tbody tr {
      border-bottom-color: var(--border-color) !important;
    }
    table tbody tr:hover {
      background-color: var(--table-row-hover) !important;
    }
    table tbody tr.selected, table tbody tr[data-selected="true"] {
      background-color: var(--table-selected-row) !important;
    }
    table tbody tr:nth-child(even) {
      background-color: var(--table-alternate-row) !important;
    }

    /* Buttons & Components relying on variables */
    .bg-brand-600 {
      background-color: var(--primary) !important;
    }
    .hover\\:bg-brand-700:hover {
      background-color: var(--secondary) !important;
    }
    .text-brand-600 {
      color: var(--primary) !important;
    }
    .border-brand-600 {
      border-color: var(--primary) !important;
    }
    .bg-brand-600\\/10 {
      background-color: rgba(var(--primary-rgb), 0.1) !important;
    }
    .text-brand-600 {
      color: var(--primary) !important;
    }

    /* Accessibility Styles */
    .high-contrast {
      --primary: #ffff00 !important;
      --secondary: #00ffff !important;
      --bg-primary: #000000 !important;
      --bg-secondary: #000000 !important;
      --success: #00ff00 !important;
      --warning: #ffff00 !important;
      --danger: #ff0000 !important;
      background-color: #000000 !important;
      color: #ffffff !important;
    }
    .high-contrast body, .high-contrast #sidebar, .high-contrast #top-header, .high-contrast .glass-card, .high-contrast div, .high-contrast span, .high-contrast p, .high-contrast th, .high-contrast td {
      background-color: #000000 !important;
      color: #ffffff !important;
      border-color: #ffffff !important;
    }
    
    .dyslexia-font, .dyslexia-font * {
      font-family: 'Comic Sans MS', cursive, sans-serif !important;
      letter-spacing: 0.08em !important;
      word-spacing: 0.1em !important;
    }

    .focus-assist *:focus {
      outline: 4px solid #f59e0b !important;
      outline-offset: 2px !important;
      box-shadow: 0 0 0 6px rgba(245, 158, 11, 0.4) !important;
    }
  `;
}

export function toggleThemeMode() {
  const savedSettings = localStorage.getItem('erp_system_settings');
  let settings = {};
  if (savedSettings) {
    try {
      settings = JSON.parse(savedSettings);
    } catch(e) {}
  }

  if (!settings.theme) {
    settings.theme = migrateOrGetThemeSettings(settings);
  }

  const currentMode = settings.theme.mode;
  let nextMode = 'light';
  
  if (currentMode === 'light') {
    nextMode = 'dark';
  } else if (currentMode === 'dark') {
    nextMode = 'light';
  } else {
    // Auto Mode -> toggle based on current active system theme
    const active = getSystemTheme();
    nextMode = active === 'dark' ? 'light' : 'dark';
  }

  settings.theme.mode = nextMode;
  // Sync deprecated key if other components check it
  settings.themeMode = nextMode;

  localStorage.setItem('erp_system_settings', JSON.stringify(settings));
  applyTheme(settings);
  stateManager.setState({ theme: nextMode });
}
