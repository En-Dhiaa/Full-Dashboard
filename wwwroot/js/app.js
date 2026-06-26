/* Application Bootstrap (app.js) setting up layout component layers and loading starting route */

import { initSidebar } from '../components/layout/sidebar.js';
import { initHeader } from '../components/layout/header.js';
import { navigate } from './router.js';
import { initOfflineDB } from './offline-db.js';
import { showToast } from './toast.js';
import { applyTheme } from './theme-manager.js';
import { stateManager } from './state.js';

// Bind to window for global access across SPA pages
window.showToast = showToast;

document.addEventListener("DOMContentLoaded", () => {
  // Apply saved dynamic settings (theme, typography, branding)
  const savedSettings = localStorage.getItem('erp_system_settings');
  if (savedSettings) {
    try {
      applyTheme(savedSettings);
    } catch(e) {
      console.warn("Failed to parse system settings on boot:", e);
    }
  }

  // Initialize Offline IndexedDB
  initOfflineDB().catch(err => console.warn('Offline DB init warning:', err));

  // Initialize Sidebar (layout sidebar)
  initSidebar();

  // Initialize Header (global control bar)
  initHeader();

  // Route to active page or default (Dashboard Home Page)
  const currentPath = window.location.pathname === '/' ? '/dashboard' : window.location.pathname;
  navigate(currentPath, false);

  // Global script execution error handling interceptor
  window.onerror = function (message, source, lineno, colno, error) {
    const isAr = stateManager.getState().language === 'ar';
    console.error("Global Catch Error Handler:", message, source, lineno, error);
    window.showToast(
      isAr ? `حدث خطأ تقني داخلي: ${message}` : `Unhandled script exception captured: ${message}`, 
      "error"
    );
    return false;
  };

  // Network connection state observer (Offline/Online Indicators)
  window.addEventListener('offline', () => {
    const isAr = stateManager.getState().language === 'ar';
    window.showToast(
      isAr ? "انقطع الاتصال بالشبكة! تم تنشيط وضع العمل المحلي (IndexedDB Offline Mode)." : "Connection offline! Switched to offline database sync mode.", 
      "warning"
    );
  });
  window.addEventListener('online', () => {
    const isAr = stateManager.getState().language === 'ar';
    window.showToast(
      isAr ? "تم استعادة الاتصال بالإنترنت! جاري مزامنة قواعد البيانات الخلفية..." : "Connection restored! Syncing offline queues in the background.", 
      "success"
    );
  });

  // Register PWA Service Worker for Offline Compatibility
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('Service Worker registered successfully:', reg.scope))
        .catch(err => console.error('Service Worker registration failed:', err));
    });
  }
});
