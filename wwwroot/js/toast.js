/* Global Enterprise Alert / Toast Notification System (toast.js) */

import { stateManager } from './state.js';

// Inject Toast Styles in Document Head
function injectToastStyles() {
  if (document.getElementById("toast-styles-override")) return;

  const styleEl = document.createElement("style");
  styleEl.id = "toast-styles-override";
  styleEl.innerHTML = `
    /* Container layout */
    #toast-container {
      position: fixed;
      z-index: 99999;
      display: flex;
      flex-direction: column;
      gap: 0.625rem;
      max-width: 360px;
      width: calc(100% - 2rem);
      pointer-events: none;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    #toast-container.top-right {
      top: 1.5rem;
      right: 1.5rem;
    }
    #toast-container.top-center {
      top: 1.5rem;
      left: 50%;
      transform: translateX(-50%);
      align-items: center;
    }
    #toast-container.bottom-right {
      bottom: 1.5rem;
      right: 1.5rem;
      flex-direction: column-reverse; /* New items appear at bottom, flow upwards */
    }

    /* Toast Item Card Design */
    .toast-card {
      pointer-events: auto;
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 0.875rem 1rem;
      background-color: rgba(255, 255, 255, 0.98);
      border: 1px solid rgba(226, 232, 240, 0.8);
      border-left: 4px solid var(--toast-accent);
      border-radius: 12px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02);
      transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      opacity: 0;
      max-height: 200px;
      width: 100%;
    }
    
    /* Dark Mode Theme styling */
    .dark .toast-card {
      background-color: rgba(17, 24, 39, 0.98);
      border-color: rgba(31, 41, 55, 0.8);
      box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.3), 0 1px 3px rgba(255, 255, 255, 0.02);
    }

    /* Animation Entry transitions */
    .top-right .toast-card {
      transform: translateX(110%);
    }
    .bottom-right .toast-card {
      transform: translateX(110%);
    }
    .top-center .toast-card {
      transform: translateY(-110%);
    }

    .toast-card.show {
      opacity: 1;
      transform: translate(0) !important;
    }

    /* Stacking and closing animations */
    .toast-card.closing {
      opacity: 0;
      max-height: 0;
      padding-top: 0 !important;
      padding-bottom: 0 !important;
      margin-top: 0 !important;
      margin-bottom: 0 !important;
      border-width: 0 !important;
      overflow: hidden;
      transform: scale(0.9) !important;
    }

    /* Mobile responsive media queries */
    @media (max-width: 640px) {
      #toast-container {
        left: 1rem !important;
        right: 1rem !important;
        max-width: none !important;
        width: auto !important;
      }
      #toast-container.top-center {
        transform: none !important;
      }
    }

    /* Content styling details */
    .toast-icon-badge {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background-color: var(--toast-accent-bg);
      color: var(--toast-accent);
      flex-shrink: 0;
      margin-top: 0.125rem;
    }
    
    .toast-body {
      flex-grow: 1;
      min-width: 0;
    }
    
    .toast-header-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }
    
    .toast-title {
      font-size: 0.775rem;
      font-weight: 700;
      color: #1e293b;
      line-height: 1.2;
    }
    
    .dark .toast-title {
      color: #f1f5f9;
    }
    
    .toast-message {
      font-size: 0.725rem;
      color: #64748b;
      margin-top: 0.125rem;
      line-height: 1.35;
      word-wrap: break-word;
    }
    
    .dark .toast-message {
      color: #94a3b8;
    }
    
    .toast-footer {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 0.375rem;
    }
    
    .toast-time {
      font-size: 0.65rem;
      color: #94a3b8;
    }
    
    .dark .toast-time {
      color: #64748b;
    }
    
    .toast-action-btn {
      font-size: 0.65rem;
      font-weight: 700;
      color: var(--primary, #0D522C);
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0;
      text-decoration: underline;
      transition: opacity 0.2s;
    }
    
    .toast-action-btn:hover {
      opacity: 0.8;
    }
    
    .toast-close-btn {
      flex-shrink: 0;
      color: #94a3b8;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0.125rem;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s, color 0.2s;
    }
    
    .toast-close-btn:hover {
      background-color: #f1f5f9;
      color: #475569;
    }
    
    .dark .toast-close-btn:hover {
      background-color: #1f2937;
      color: #e5e7eb;
    }
  `;
  document.head.appendChild(styleEl);
}

export function showToast(message, type = 'success', duration = 4000, title = '', action = null) {
  // Inject style variables once
  injectToastStyles();

  // Load active language & settings configurations
  const state = stateManager.getState();
  const isAr = state.language === 'ar';

  const savedSettings = localStorage.getItem('erp_system_settings');
  let settings = {};
  if (savedSettings) {
    try {
      settings = JSON.parse(savedSettings);
    } catch(e) {}
  }

  const position = settings.toastPosition || 'top-right';
  const soundEnabled = settings.soundEnabled !== false;

  // Initialize Container or adjust position classes
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }
  container.className = `fixed z-[99999] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none ${position}`;

  // Build toast card component
  const toast = document.createElement("div");
  toast.className = `toast-card select-none`;

  // Map parameters depending on alert severity types
  let accentColor = "#16a34a"; // success green
  let accentBg = "rgba(22, 163, 74, 0.1)";
  let icon = "check-circle-2";
  let soundPath = "/assets/sounds/success.mp3";
  let defaultTitle = isAr ? "تم بنجاح" : "Success";

  if (type === 'warning') {
    accentColor = "#eab308"; // warning yellow
    accentBg = "rgba(234, 179, 8, 0.1)";
    icon = "alert-triangle";
    soundPath = "/assets/sounds/warning.mp3";
    defaultTitle = isAr ? "تنبيه" : "Warning";
  } else if (type === 'error') {
    accentColor = "#dc2626"; // danger red
    accentBg = "rgba(220, 38, 38, 0.1)";
    icon = "x-circle";
    soundPath = "/assets/sounds/error.mp3";
    defaultTitle = isAr ? "خطأ في النظام" : "Error Alert";
  } else if (type === 'info') {
    accentColor = "#2563eb"; // info blue
    accentBg = "rgba(37, 99, 235, 0.1)";
    icon = "info";
    soundPath = "/assets/sounds/message.mp3";
    defaultTitle = isAr ? "إشعار" : "System Info";
  }

  // Set colors inline custom variables
  toast.style.setProperty("--toast-accent", accentColor);
  toast.style.setProperty("--toast-accent-bg", accentBg);

  const displayTitle = title || defaultTitle;
  const timeText = isAr ? "الآن" : "Just now";

  // Build Inner HTML
  toast.innerHTML = `
    <div class="toast-icon-badge">
      <i data-lucide="${icon}" class="w-4 h-4"></i>
    </div>
    <div class="toast-body">
      <div class="toast-header-row">
        <span class="toast-title">${displayTitle}</span>
      </div>
      <p class="toast-message">${message}</p>
      <div class="toast-meta">
        <span class="toast-time">${timeText}</span>
        ${action ? `<button type="button" class="toast-action-btn">${action.text}</button>` : ''}
      </div>
    </div>
    <button type="button" class="toast-close-btn" title="${isAr ? 'إغلاق' : 'Close'}">
      <i data-lucide="x" class="w-3.5 h-3.5"></i>
    </button>
  `;

  // Setup close events
  const closeToast = () => {
    toast.classList.add("closing");
    setTimeout(() => {
      toast.remove();
      if (container.children.length === 0) {
        container.remove();
      }
    }, 350);
  };

  toast.querySelector(".toast-close-btn").addEventListener("click", closeToast);

  // Setup optional action triggers
  if (action && action.callback) {
    toast.querySelector(".toast-action-btn")?.addEventListener("click", () => {
      action.callback();
      closeToast();
    });
  }

  // Auto-dismiss triggers
  if (duration > 0) {
    setTimeout(closeToast, duration);
  }

  // Append & transition in
  container.appendChild(toast);
  
  if (window.lucide) {
    window.lucide.createIcons({
      node: toast
    });
  }

  // Animation show frame
  setTimeout(() => {
    toast.classList.add("show");
  }, 20);

  // Sync to Notification Center state & respect priority
  const newNotif = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    type: type, // success, warning, error, info
    message: (title ? `[${title}] ` : "") + message,
    read: false,
    time: isAr ? "منذ قليل" : "Just now"
  };

  const currentNotifs = [...state.notifications];
  currentNotifs.unshift(newNotif);
  
  // Cap at 20 notifications history
  if (currentNotifs.length > 20) {
    currentNotifs.pop();
  }

  stateManager.setState({ notifications: currentNotifs });

  // Play audio alerts depending on settings
  if (soundEnabled) {
    try {
      const audio = new Audio(soundPath);
      audio.play().catch(e => console.log('Sound play blocked by user interaction requirements'));
    } catch (e) {}
  }
}

// Bind global pointer
if (typeof window !== 'undefined') {
  window.showToast = showToast;
}
export default showToast;
