/* System Settings & Design Center Page Module (settings.js) */

import { stateManager } from '../js/state.js';
import { saveRecord } from '../js/offline-db.js';
import { renderSidebar } from '../components/layout/sidebar.js';
import { presets, applyTheme, migrateOrGetThemeSettings, getEffectiveTheme } from '../js/theme-manager.js';

const defaultSettings = {
  companyName: "شركة الراجحي الزراعية",
  commercialName: "شركة الراجحي للتنمية الزراعية والبيطرية",
  orgName: "مجموعة الراجحي الاستثمارية",
  tagline: "حصاد واعد لمستقبل الغذاء",
  welcomeMessage: "هذه نظرة عامة شاملة على مبيعات المزارع، مستويات المخزون والنشاط البيطري.",
  systemName: "نظام حصاد للثروة الحيوانية والزراعية",
  companyWebsite: "https://alrajhi-agri.sa",
  email: "info@alrajhi-agri.sa",
  phone: "+966500000001",
  address: "طريق الملك فهد، القصيم، المملكة العربية السعودية",
  socialFacebook: "https://facebook.com/alrajhiagri",
  socialTwitter: "https://twitter.com/alrajhiagri",
  socialInstagram: "https://instagram.com/alrajhiagri",
  socialLinkedin: "https://linkedin.com/company/alrajhiagri",
  logoUrl: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=100",
  faviconUrl: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=32",

  primaryColor: "#0D522C",
  secondaryColor: "#4EAA37",
  backgroundColor: "#f8fafc",
  backgroundColorDark: "#080c14",
  surfaceColor: "#ffffff",
  surfaceColorDark: "#111827",
  successColor: "#16a34a",
  warningColor: "#eab308",
  errorColor: "#dc2626",
  themeMode: "dark",

  sidebarBg: "#111827",
  sidebarText: "#9ca3af",
  sidebarActive: "#4EAA37",
  sidebarHover: "#1f2937",
  sidebarBorder: "rgba(255, 255, 255, 0.08)",
  sidebarIcon: "#6b7280",

  fontFamily: "Cairo",
  arabicFont: "Cairo",
  englishFont: "Inter",
  customFontUrl: "",
  fontSize: "14px",
  lineHeight: "1.6",
  letterSpacing: "0px",

  soundEnabled: true,
  soundUrl: "/assets/sounds/message.mp3",
  prioritySoundHigh: "/assets/sounds/error.mp3",
  prioritySoundMedium: "/assets/sounds/warning.mp3",
  prioritySoundLow: "/assets/sounds/success.mp3",
  mobileVibration: true,
  notifCategorySystem: true,
  notifCategorySales: true,
  notifCategorySupport: true,
  notifCategoryInventory: true,

  mfaEnabled: true,
  otpSms: true,
  otpEmail: true,
  otpApp: false,
  googleLogin: true,
  appleLogin: false,
  microsoftLogin: true,
  passwordMinLength: 8,
  passwordRequireSpecial: true,
  passwordExpiryDays: 90,
  sessionTimeout: 30,
  multiDeviceAllowed: true,

  backupSchedule: "daily",
  backupTargetServer: true,
  backupTargetCloud: true,
  backupTargetSan: false,
  highContrastEnabled: false,
  dyslexiaFontEnabled: false,
  focusAssistEnabled: false,
  quietHoursEnabled: false,
  dashboardDefaultPreset: "personal",
  toastPosition: "top-right"
};

const defaultNavigationItems = [
  { path: "/dashboard", icon: "layout-dashboard", ar: "لوحة التحكم", en: "Dashboard" },
  { path: "/sales", icon: "badge-dollar-sign", ar: "مركز المبيعات", en: "Sales Center" },
  { path: "/invoice-designer", icon: "palette", ar: "تصميم الفواتير", en: "Invoice Design Center" },
  { path: "/stores", icon: "store", ar: "المتاجر والفروع", en: "Stores & Branches" },
  { path: "/products", icon: "shopping-bag", ar: "إدارة المنتجات", en: "Products" },
  { path: "/inventory", icon: "package", ar: "المخزون والقطع", en: "Inventory" },
  { path: "/orders", icon: "receipt", ar: "إدارة الطلبات", en: "Orders" },
  { path: "/customers", icon: "users", ar: "العملاء (CRM)", en: "Customers (CRM)" },
  { path: "/suppliers", icon: "truck", ar: "الموردين والشركاء", en: "Suppliers" },
  { path: "/warehouse", icon: "warehouse", ar: "إدارة المستودعات", en: "Warehouse" },
  { path: "/employees", icon: "contact-2", ar: "إدارة الموظفين", en: "Employees" },
  { path: "/permissions", icon: "shield-alert", ar: "الصلاحيات والأدوار", en: "Roles & Permissions" },
  { path: "/purchases", icon: "shopping-cart", ar: "المشتريات والتوريد", en: "Purchases" },
  { path: "/accounting", icon: "wallet", ar: "الحسابات العامة ERP", en: "Accounting ERP" },
  { path: "/logistics", icon: "navigation", ar: "النقل واللوجستيات", en: "Logistics" },
  { path: "/reports", icon: "bar-chart-3", ar: "التقارير والتحليلات", en: "Reports" },
  { path: "/notifications", icon: "bell-ring", ar: "سجل الإشعارات", en: "Notifications Log" },
  { path: "/communication", icon: "message-square-more", ar: "مركز الاتصال (Meta)", en: "Communication Center" },
  { path: "/api-center", icon: "cpu", ar: "بوابة الربط والمطورين", en: "API Integration" },
  { path: "/ai-center", icon: "brain", ar: "مركز الذكاء الاصطناعي", en: "AI Center" },
  { path: "/security", icon: "shield-check", ar: "مركز الأمن والأمان", en: "Security Center" },
  { path: "/db-center", icon: "database", ar: "إدارة قواعد البيانات", en: "SQL Server Admin" },
  { path: "/backup-center", icon: "hard-drive", ar: "النسخ الاحتياطي والاسترداد", en: "Backup & Recovery" },
  { path: "/pwa-center", icon: "smartphone", ar: "إدارة التطبيقات PWA", en: "PWA Portal" },
  { path: "/settings", icon: "settings-2", ar: "إعدادات النظام", en: "Settings" }
];

function loadNavigationLayout() {
  const saved = localStorage.getItem('erp_sidebar_layout');
  if (saved) {
    try {
      const layout = JSON.parse(saved);
      const sorted = [];
      layout.forEach(lItem => {
        const match = defaultNavigationItems.find(m => m.path === lItem.path);
        if (match) {
          sorted.push({ ...match, visible: lItem.visible });
        }
      });
      defaultNavigationItems.forEach(m => {
        if (!sorted.some(s => s.path === m.path)) {
          sorted.push({ ...m, visible: true });
        }
      });
      return sorted;
    } catch(e) {
      console.warn("Error loading nav layout:", e);
    }
  }
  return defaultNavigationItems.map(m => ({ ...m, visible: true }));
}

let localNavigationLayout = [];

// State key
let activeTab = 'branding'; // 'branding', 'theme', 'typography', 'notifications', 'auth', 'backup', 'preferences', 'navigation'
let localSettings = loadSettings();
let restorePoints = [
  { id: 'bp-01', name: 'Full ERP Database Auto-Backup', type: 'Scheduled (Daily)', date: '2026-06-15 00:00:05', size: '42.5 MB', target: 'Server Storage & AWS S3', status: 'Completed' },
  { id: 'bp-02', name: 'Identity & Permissions Manual Snapshot', type: 'Manual', date: '2026-06-14 16:45:12', size: '1.8 MB', target: 'Server Storage', status: 'Completed' },
  { id: 'bp-03', name: 'Product Catalog Pre-Update Backup', type: 'Manual', date: '2026-06-12 11:30:00', size: '12.4 MB', target: 'Cloud Storage', status: 'Completed' }
];

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';

  container.innerHTML = `
    <div class="fade-in space-y-4">
      
      <!-- Top header layout -->
      <div>
        <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
          <i data-lucide="settings-2" class="w-6 h-6 text-brand-600"></i>
          <span>${isAr ? 'مركز إعدادات النظام ومركز التصميم' : 'System Settings & Design Center'}</span>
        </h1>
        <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
          ${isAr ? 'تخصيص الهوية التجارية للفروع، إدارة الخطوط والسمات، ضبط معايير المصادقة، وإدارة النسخ الاحتياطي السحابي.' : 'Customize multi-branch branding, fonts, layout themes, security policies, and server/cloud backup modules.'}
        </p>
      </div>

      <!-- Settings Layout wrapper -->
      <div class="flex flex-col lg:flex-row gap-6 h-[calc(100vh-160px)] items-stretch">
        
        <!-- Left Sidebar: Settings Tabs Selection -->
        <div class="w-full lg:w-64 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700/80 rounded-2xl flex flex-row lg:flex-col p-2 gap-1 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto shrink-0 select-none">
          <button data-tab="branding" class="settings-tab-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap lg:w-full
            ${activeTab === 'branding' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-darkbg-700/30 hover:text-slate-800 dark:hover:text-gray-200'}">
            <i data-lucide="building-2" class="w-4 h-4"></i>
            <span>${isAr ? 'الهوية والشعار' : 'Branding Center'}</span>
          </button>
          
          <button data-tab="theme" class="settings-tab-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap lg:w-full
            ${activeTab === 'theme' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-darkbg-700/30 hover:text-slate-800 dark:hover:text-gray-200'}">
            <i data-lucide="palette" class="w-4 h-4"></i>
            <span>${isAr ? 'ألوان النظام والمظهر' : 'Theme Center'}</span>
          </button>
          
          <button data-tab="typography" class="settings-tab-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap lg:w-full
            ${activeTab === 'typography' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-darkbg-700/30 hover:text-slate-800 dark:hover:text-gray-200'}">
            <i data-lucide="type" class="w-4 h-4"></i>
            <span>${isAr ? 'الخطوط والطباعة' : 'Typography Center'}</span>
          </button>
          
          <button data-tab="notifications" class="settings-tab-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap lg:w-full
            ${activeTab === 'notifications' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-darkbg-700/30 hover:text-slate-800 dark:hover:text-gray-200'}">
            <i data-lucide="bell-ring" class="w-4 h-4"></i>
            <span>${isAr ? 'إعدادات الإشعارات والأصوات' : 'Notification Center'}</span>
          </button>
          
          <button data-tab="auth" class="settings-tab-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap lg:w-full
            ${activeTab === 'auth' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-darkbg-700/30 hover:text-slate-800 dark:hover:text-gray-200'}">
            <i data-lucide="shield-check" class="w-4 h-4"></i>
            <span>${isAr ? 'التحقق الثنائي ومصادقة المستخدم' : 'Authentication & Security'}</span>
          </button>
          
          <button data-tab="backup" class="settings-tab-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap lg:w-full
            ${activeTab === 'backup' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-darkbg-700/30 hover:text-slate-800 dark:hover:text-gray-200'}">
            <i data-lucide="database" class="w-4 h-4"></i>
            <span>${isAr ? 'النسخ الاحتياطي والاستعادة' : 'Backup & Cloud Sync'}</span>
          </button>

          <button data-tab="preferences" class="settings-tab-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap lg:w-full
            ${activeTab === 'preferences' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-darkbg-700/30 hover:text-slate-800 dark:hover:text-gray-200'}">
            <i data-lucide="sliders" class="w-4 h-4"></i>
            <span>${isAr ? 'التفضيلات وإمكانية الوصول' : 'Preferences & Accessibility'}</span>
          </button>

          <button data-tab="navigation" class="settings-tab-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap lg:w-full
            ${activeTab === 'navigation' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-darkbg-700/30 hover:text-slate-800 dark:hover:text-gray-200'}">
            <i data-lucide="menu" class="w-4 h-4"></i>
            <span>${isAr ? 'مدير القائمة والتنقل' : 'Navigation Manager'}</span>
          </button>
        </div>

        <!-- Right / Main Content: Form View -->
        <div class="flex-1 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700/80 rounded-2xl flex flex-col overflow-hidden">
          <form id="settings-main-form" class="flex-1 flex flex-col h-full overflow-hidden">
            <!-- Scrollable Tab Content View -->
            <div id="settings-tab-content" class="flex-1 overflow-y-auto p-6 space-y-6">
              <!-- Rendered dynamically below -->
            </div>

            <!-- Fixed Footer Actions -->
            <div class="p-4 border-t border-gray-200 dark:border-darkbg-700/60 bg-slate-50/50 dark:bg-darkbg-900/10 flex items-center justify-between gap-4 select-none shrink-0">
              <button type="button" id="reset-default-settings-btn" class="px-4 py-2 border border-danger/30 hover:bg-danger/5 text-danger font-semibold rounded-xl text-xs transition-colors flex items-center gap-1.5">
                <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
                <span>${isAr ? 'إعادة ضبط المصنع' : 'Reset to Defaults'}</span>
              </button>

              <div class="flex items-center gap-2">
                <button type="submit" class="px-6 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-1.5">
                  <i data-lucide="save" class="w-4 h-4"></i>
                  <span>${isAr ? 'حفظ كافة التغييرات' : 'Save Settings'}</span>
                </button>
              </div>
            </div>
          </form>
        </div>

      </div>

      <!-- Backup Progress Overlay Simulator Modal -->
      <div id="backup-simulator-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col p-6 space-y-4">
          <div class="flex flex-col items-center text-center space-y-3">
            <div class="w-12 h-12 rounded-full bg-brand-600/10 flex items-center justify-center text-brand-600 animate-spin">
              <i data-lucide="loader-2" class="w-6 h-6"></i>
            </div>
            <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100" id="backup-modal-title">
              ${isAr ? 'جاري تصدير النسخة الاحتياطية...' : 'Generating System Backup...'}
            </h3>
            <p class="text-[10px] text-slate-400" id="backup-modal-desc">
              ${isAr ? 'جاري ضغط قواعد بيانات SQL وخوادم الملفات المحلية وتحويلها لسحابة AWS S3...' : 'Compressing SQL server databases, static attachments and uploading to AWS cloud storage...'}
            </p>
          </div>
          <!-- Progress bar -->
          <div class="w-full bg-slate-100 dark:bg-darkbg-900 rounded-full h-2 overflow-hidden">
            <div id="backup-progress-fill" class="bg-brand-600 h-2 w-0 transition-all duration-300"></div>
          </div>
          <div class="flex justify-between items-center text-[10px] text-slate-400 font-mono">
            <span id="backup-progress-pct">0%</span>
            <span id="backup-progress-bytes">0 MB / 45 MB</span>
          </div>
        </div>
      </div>

    </div>
  `;

  // Bind tab buttons
  container.querySelectorAll(".settings-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeTab = btn.getAttribute("data-tab");
      render();
    });
  });

  // Render active tab view content
  renderActiveTabContent(isAr);

  // Bind forms & triggers
  setupSettingsHandlers(isAr);

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderActiveTabContent(isAr) {
  const contentEl = document.getElementById("settings-tab-content");
  if (!contentEl) return;

  if (activeTab === 'branding') {
    contentEl.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Corporate Identity Profiles -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="building-2" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'بيانات المنشأة والفرع الرئيسي' : 'Corporate Identity Parameters'}</span>
          </h3>
          
          <div class="space-y-3">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-slate-400">${isAr ? 'اسم الشركة الرئيسي *' : 'Company Name *'}</label>
                <input type="text" name="companyName" value="${localSettings.companyName || ''}" class="form-input text-xs" required>
              </div>
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-slate-400">${isAr ? 'الاسم التجاري للمؤسسة:' : 'Commercial Name:'}</label>
                <input type="text" name="commercialName" value="${localSettings.commercialName || ''}" class="form-input text-xs">
              </div>
            </div>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-slate-400">${isAr ? 'اسم المجموعة / المنظمة:' : 'Organization Name:'}</label>
                <input type="text" name="orgName" value="${localSettings.orgName || ''}" class="form-input text-xs">
              </div>
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-slate-400">${isAr ? 'شعار المنشأة (Tagline):' : 'Tagline / Slogan:'}</label>
                <input type="text" name="tagline" value="${localSettings.tagline || ''}" class="form-input text-xs">
              </div>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400">${isAr ? 'العنوان الجغرافي الرئيسي:' : 'Corporate Address:'}</label>
              <input type="text" name="address" value="${localSettings.address || ''}" class="form-input text-xs">
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-slate-400">${isAr ? 'البريد الإلكتروني الموحد:' : 'Contact Email:'}</label>
                <input type="email" name="email" value="${localSettings.email || ''}" class="form-input text-xs font-mono">
              </div>
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-slate-400">${isAr ? 'رقم الهاتف الموحد:' : 'Contact Phone:'}</label>
                <input type="tel" name="phone" value="${localSettings.phone || ''}" class="form-input text-xs font-mono">
              </div>
            </div>
          </div>
        </div>

        <!-- System Branding Interface & Media Assets -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="layout" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'هوية واجهة النظام والوسائط' : 'System Interface Parameters'}</span>
          </h3>

          <div class="space-y-3">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="space-y-1 col-span-2">
                <label class="text-[10px] font-bold text-slate-400">${isAr ? 'اسم النظام المعروض *' : 'System Title Display *'}</label>
                <input type="text" name="systemName" value="${localSettings.systemName || ''}" class="form-input text-xs" required>
              </div>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400">${isAr ? 'رسالة الترحيب بلوحة التحكم:' : 'Dashboard Welcome Message:'}</label>
              <textarea name="welcomeMessage" class="form-input text-xs h-12 resize-none" rows="2">${localSettings.welcomeMessage || ''}</textarea>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400">${isAr ? 'موقع الشركة الإلكتروني:' : 'Company Website URL:'}</label>
              <input type="url" name="companyWebsite" value="${localSettings.companyWebsite || ''}" class="form-input text-xs" placeholder="https://">
            </div>

            <div class="grid grid-cols-2 gap-4 pt-1">
              <!-- Logo upload drag-drop -->
              <div class="border-2 border-dashed border-gray-200 dark:border-darkbg-700 rounded-xl p-3 flex flex-col items-center justify-center text-center space-y-1.5 relative cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-900/10 transition-colors">
                <input type="file" id="logo-file-input" class="absolute inset-0 opacity-0 cursor-pointer" accept="image/*">
                <img id="logo-preview" src="${localSettings.logoUrl || ''}" class="w-12 h-12 object-cover rounded-lg border border-gray-100 dark:border-darkbg-700 bg-slate-50">
                <div class="text-[9px] font-bold text-slate-700 dark:text-gray-300">${isAr ? 'الشعار الرئيسي' : 'Upload Logo'}</div>
                <span class="text-[7px] text-slate-400">Max 2MB</span>
              </div>

              <!-- Favicon upload drag-drop -->
              <div class="border-2 border-dashed border-gray-200 dark:border-darkbg-700 rounded-xl p-3 flex flex-col items-center justify-center text-center space-y-1.5 relative cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-900/10 transition-colors">
                <input type="file" id="favicon-file-input" class="absolute inset-0 opacity-0 cursor-pointer" accept="image/*">
                <img id="favicon-preview" src="${localSettings.faviconUrl || ''}" class="w-8 h-8 object-cover rounded-md border border-gray-100 dark:border-darkbg-700 bg-slate-50">
                <div class="text-[9px] font-bold text-slate-700 dark:text-gray-300">${isAr ? 'أيقونة Favicon' : 'Upload Favicon'}</div>
                <span class="text-[7px] text-slate-400">Max 128KB</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Social Media links -->
        <div class="glass-card md:col-span-2 space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="share-2" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'قنوات التواصل الاجتماعي وربط الحسابات' : 'Corporate Social Accounts Connect'}</span>
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 flex items-center gap-1"><i data-lucide="facebook" class="w-3 h-3 text-info"></i><span>Facebook</span></label>
              <input type="url" name="socialFacebook" value="${localSettings.socialFacebook}" class="form-input text-xs font-mono">
            </div>
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 flex items-center gap-1"><i data-lucide="twitter" class="w-3 h-3 text-slate-800 dark:text-gray-200"></i><span>Twitter / X</span></label>
              <input type="url" name="socialTwitter" value="${localSettings.socialTwitter}" class="form-input text-xs font-mono">
            </div>
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 flex items-center gap-1"><i data-lucide="instagram" class="w-3 h-3 text-pink-500"></i><span>Instagram</span></label>
              <input type="url" name="socialInstagram" value="${localSettings.socialInstagram}" class="form-input text-xs font-mono">
            </div>
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 flex items-center gap-1"><i data-lucide="linkedin" class="w-3 h-3 text-brand-600"></i><span>LinkedIn Profile</span></label>
              <input type="url" name="socialLinkedin" value="${localSettings.socialLinkedin}" class="form-input text-xs font-mono">
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === 'theme') {
    const resolved = getEffectiveTheme(localSettings.theme);
    const custom = localSettings.theme.custom || {};

    const renderColorField = (section, key, labelAr, labelEn) => {
      const label = isAr ? labelAr : labelEn;
      const isCustom = custom[section] && custom[section][key] !== undefined && custom[section][key] !== null && custom[section][key] !== '';
      const resolvedVal = resolved[section][key] || '#000000';
      
      return `
        <div class="flex items-center justify-between border-b border-gray-100 dark:border-darkbg-700/60 pb-2">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="text-[10px] font-bold text-slate-700 dark:text-gray-300 truncate">${label}</span>
            ${isCustom ? `<span class="w-1.5 h-1.5 rounded-full bg-brand-600 dark:bg-brand-400" title="${isAr ? 'معدل ومخصص' : 'Custom override active'}"></span>` : ''}
          </div>
          <div class="flex items-center gap-2">
            <input type="color" data-theme-section="${section}" data-theme-key="${key}" value="${resolvedVal.startsWith('#') ? resolvedVal : '#000000'}" class="w-8 h-8 rounded border border-gray-200 dark:border-darkbg-700 cursor-pointer">
            <input type="text" data-theme-section="${section}" data-theme-key="${key}" value="${resolvedVal}" class="w-20 px-2 py-1 text-[10px] font-mono bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700 rounded text-slate-700 dark:text-gray-300 focus:outline-none">
          </div>
        </div>
      `;
    };

    contentEl.innerHTML = `
      <div class="space-y-6">
        <!-- Preset and Theme Mode Selector card -->
        <div class="glass-card grid grid-cols-1 md:grid-cols-2 gap-6 select-none">
          <!-- Presets -->
          <div class="space-y-3">
            <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
              <i data-lucide="swatch-book" class="w-4 h-4 text-brand-600"></i>
              <span>${isAr ? 'قوالب المظهر الجاهزة' : 'Theme Presets'}</span>
            </h3>
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400">${isAr ? 'تطبيق قالب فوري للنظام:' : 'Apply system preset color scheme:'}</label>
              <select name="themePreset" class="form-input text-xs font-semibold">
                <option value="default-erp" ${localSettings.theme.preset === 'default-erp' ? 'selected' : ''}>💼 Default ERP</option>
                <option value="agri-green" ${localSettings.theme.preset === 'agri-green' ? 'selected' : ''}>🌾 Agriculture Green</option>
                <option value="vet-blue" ${localSettings.theme.preset === 'vet-blue' ? 'selected' : ''}>🩺 Veterinary Blue</option>
                <option value="corporate-dark" ${localSettings.theme.preset === 'corporate-dark' ? 'selected' : ''}>🏢 Corporate Dark</option>
                <option value="modern-minimal" ${localSettings.theme.preset === 'modern-minimal' ? 'selected' : ''}>✨ Modern Minimal</option>
                <option value="high-contrast" ${localSettings.theme.preset === 'high-contrast' ? 'selected' : ''}>♿ High Contrast</option>
              </select>
            </div>
          </div>

          <!-- Theme Mode -->
          <div class="space-y-3">
            <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
              <i data-lucide="sun-moon" class="w-4 h-4 text-brand-600"></i>
              <span>${isAr ? 'وضع المظهر العام (Theme Mode)' : 'System UI Theme Mode'}</span>
            </h3>
            <div class="grid grid-cols-3 gap-2">
              <label class="border-2 rounded-xl p-3 flex flex-col items-center justify-center text-center space-y-1.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-900/10 transition-colors
                ${localSettings.theme.mode === 'light' ? 'border-brand-600 bg-brand-600/5' : 'border-gray-100 dark:border-darkbg-700'}"
              >
                <input type="radio" name="themeMode" value="light" class="sr-only" ${localSettings.theme.mode === 'light' ? 'checked' : ''}>
                <i data-lucide="sun" class="w-5 h-5 text-amber-500"></i>
                <span class="text-[10px] font-bold">${isAr ? 'وضع النهار' : 'Light Mode'}</span>
              </label>

              <label class="border-2 rounded-xl p-3 flex flex-col items-center justify-center text-center space-y-1.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-900/10 transition-colors
                ${localSettings.theme.mode === 'dark' ? 'border-brand-600 bg-brand-600/5' : 'border-gray-100 dark:border-darkbg-700'}"
              >
                <input type="radio" name="themeMode" value="dark" class="sr-only" ${localSettings.theme.mode === 'dark' ? 'checked' : ''}>
                <i data-lucide="moon" class="w-5 h-5 text-indigo-500"></i>
                <span class="text-[10px] font-bold">${isAr ? 'وضع الليل' : 'Dark Mode'}</span>
              </label>

              <label class="border-2 rounded-xl p-3 flex flex-col items-center justify-center text-center space-y-1.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-900/10 transition-colors
                ${localSettings.theme.mode === 'auto' ? 'border-brand-600 bg-brand-600/5' : 'border-gray-100 dark:border-darkbg-700'}"
              >
                <input type="radio" name="themeMode" value="auto" class="sr-only" ${localSettings.theme.mode === 'auto' ? 'checked' : ''}>
                <i data-lucide="monitor" class="w-5 h-5 text-slate-500"></i>
                <span class="text-[10px] font-bold">${isAr ? 'تلقائي / النظام' : 'Auto Mode'}</span>
              </label>
            </div>
          </div>
        </div>

        <!-- Section configuration panel grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- A) Global Colors -->
          <div class="glass-card space-y-4">
            <div class="flex items-center justify-between border-b border-gray-100 dark:border-darkbg-700 pb-2">
              <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
                <i data-lucide="palette" class="w-4 h-4 text-brand-600"></i>
                <span>${isAr ? 'الألوان العامة للتطبيق' : 'Global Application Colors'}</span>
              </h3>
              <button type="button" data-reset-section="global" class="text-[9px] font-bold text-danger hover:underline flex items-center gap-1">
                <i data-lucide="rotate-ccw" class="w-3 h-3"></i>
                <span>${isAr ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>
            <div class="space-y-3">
              ${renderColorField('global', 'primary', 'اللون الأساسي للعلامة', 'Primary Color')}
              ${renderColorField('global', 'secondary', 'اللون الثانوي التميزي', 'Secondary Color')}
              ${renderColorField('global', 'success', 'لون إشارة النجاح', 'Success Color')}
              ${renderColorField('global', 'warning', 'لون التحذير والتنبيه', 'Warning Color')}
              ${renderColorField('global', 'error', 'لون الخطأ والرفض', 'Error Color')}
              ${renderColorField('global', 'info', 'لون الإرشادات والمعلومات', 'Info Color')}
              ${renderColorField('global', 'accent', 'لون التمييز (Accent)', 'Accent Color')}
            </div>
          </div>

          <!-- B) Sidebar settings -->
          <div class="glass-card space-y-4">
            <div class="flex items-center justify-between border-b border-gray-100 dark:border-darkbg-700 pb-2">
              <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
                <i data-lucide="layout-sidebar" class="w-4 h-4 text-brand-600"></i>
                <span>${isAr ? 'مظهر وألوان القائمة الجانبية' : 'Sidebar Theme Settings'}</span>
              </h3>
              <button type="button" data-reset-section="sidebar" class="text-[9px] font-bold text-danger hover:underline flex items-center gap-1">
                <i data-lucide="rotate-ccw" class="w-3 h-3"></i>
                <span>${isAr ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>
            <div class="space-y-3 max-h-[350px] overflow-y-auto pr-1">
              ${renderColorField('sidebar', 'background', 'خلفية القائمة الجانبية', 'Sidebar Background')}
              ${renderColorField('sidebar', 'text', 'لون النص للعنصر', 'Sidebar Text')}
              ${renderColorField('sidebar', 'icon', 'لون الأيقونات الافتراضي', 'Sidebar Icon Color')}
              ${renderColorField('sidebar', 'hoverBg', 'خلفية تحويم المؤشر (Hover)', 'Hover Background')}
              ${renderColorField('sidebar', 'hoverText', 'نص تحويم المؤشر (Hover)', 'Hover Text')}
              ${renderColorField('sidebar', 'activeBg', 'خلفية العنصر النشط المختار', 'Active Background')}
              ${renderColorField('sidebar', 'activeText', 'نص العنصر النشط المختار', 'Active Text')}
              ${renderColorField('sidebar', 'activeIcon', 'أيقونة العنصر النشط المختار', 'Active Icon')}
              ${renderColorField('sidebar', 'activeBorder', 'حافة العنصر النشط المختار', 'Active Border')}
              ${renderColorField('sidebar', 'separatorBorder', 'إطار الفواصل والخطوط', 'Separator Border')}
              ${renderColorField('sidebar', 'userCardBg', 'خلفية بطاقة حساب المستخدم', 'User Card Background')}
            </div>
          </div>

          <!-- C) Header Settings -->
          <div class="glass-card space-y-4">
            <div class="flex items-center justify-between border-b border-gray-100 dark:border-darkbg-700 pb-2">
              <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
                <i data-lucide="layout-template" class="w-4 h-4 text-brand-600"></i>
                <span>${isAr ? 'مظهر وألوان ترويسة الصفحة' : 'Header Theme Settings'}</span>
              </h3>
              <button type="button" data-reset-section="header" class="text-[9px] font-bold text-danger hover:underline flex items-center gap-1">
                <i data-lucide="rotate-ccw" class="w-3 h-3"></i>
                <span>${isAr ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>
            <div class="space-y-3">
              ${renderColorField('header', 'background', 'خلفية رأس الصفحة الموحد', 'Header Background')}
              ${renderColorField('header', 'text', 'لون العنوان والخطوط', 'Header Text')}
              ${renderColorField('header', 'border', 'لون الفاصل السفلي', 'Header Border')}
              ${renderColorField('header', 'icons', 'لون أيقونات التحكم والأزرار', 'Header Icons')}
              ${renderColorField('header', 'breadcrumb', 'لون مسار التنقل النشط', 'Breadcrumb Color')}
            </div>
          </div>

          <!-- D) Surfaces settings -->
          <div class="glass-card space-y-4">
            <div class="flex items-center justify-between border-b border-gray-100 dark:border-darkbg-700 pb-2">
              <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
                <i data-lucide="layers" class="w-4 h-4 text-brand-600"></i>
                <span>${isAr ? 'الخلفيات وأسطح البطاقات' : 'Card & Surface Settings'}</span>
              </h3>
              <button type="button" data-reset-section="surfaces" class="text-[9px] font-bold text-danger hover:underline flex items-center gap-1">
                <i data-lucide="rotate-ccw" class="w-3 h-3"></i>
                <span>${isAr ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>
            <div class="space-y-3">
              ${renderColorField('surfaces', 'pageBg', 'لون خلفية صفحات النظام', 'Page Background')}
              ${renderColorField('surfaces', 'cardBg', 'لون خلفية بطاقات البيانات', 'Card Background')}
              ${renderColorField('surfaces', 'surfaceBg', 'لون خلفية الأسطح والمربعات', 'Surface Color')}
              ${renderColorField('surfaces', 'border', 'لون حواف العناصر والبطاقات', 'Border Color')}
              
              <div class="flex items-center justify-between pb-1">
                <span class="text-[10px] font-bold text-slate-700 dark:text-gray-300">${isAr ? 'تأثير ظل البطاقات:' : 'Card Shadow Style:'}</span>
                <select data-theme-section="surfaces" data-theme-key="shadow" class="w-40 px-2 py-0.5 text-[10px] bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700 rounded text-slate-700 dark:text-gray-300 font-semibold focus:outline-none">
                  <option value="none" ${resolved.surfaces.shadow === 'none' ? 'selected' : ''}>None / بدون ظل</option>
                  <option value="0 1px 3px rgba(0,0,0,0.1)" ${resolved.surfaces.shadow === '0 1px 3px rgba(0,0,0,0.1)' ? 'selected' : ''}>Soft / خفيف جداً</option>
                  <option value="0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)" ${resolved.surfaces.shadow === '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)' ? 'selected' : ''}>Medium / متوسط</option>
                  <option value="0 10px 15px -3px rgb(0 0 0 / 0.3), 0 4px 6px -4px rgb(0 0 0 / 0.3)" ${resolved.surfaces.shadow === '0 10px 15px -3px rgb(0 0 0 / 0.3), 0 4px 6px -4px rgb(0 0 0 / 0.3)' ? 'selected' : ''}>Large / كبير</option>
                </select>
              </div>
            </div>
          </div>

          <!-- E) Tables settings -->
          <div class="glass-card space-y-4 md:col-span-2">
            <div class="flex items-center justify-between border-b border-gray-100 dark:border-darkbg-700 pb-2">
              <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
                <i data-lucide="table-properties" class="w-4 h-4 text-brand-600"></i>
                <span>${isAr ? 'مظهر وتخصيص جداول البيانات' : 'Tables & DataGrid Settings'}</span>
              </h3>
              <button type="button" data-reset-section="tables" class="text-[9px] font-bold text-danger hover:underline flex items-center gap-1">
                <i data-lucide="rotate-ccw" class="w-3 h-3"></i>
                <span>${isAr ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${renderColorField('tables', 'headerBg', 'خلفية ترويسة الجدول', 'Header Background')}
              ${renderColorField('tables', 'headerText', 'لون خطوط ترويسة الجدول', 'Header Text')}
              ${renderColorField('tables', 'rowHover', 'لون خلفية الصف عند التحويم', 'Row Hover background')}
              ${renderColorField('tables', 'selectedRow', 'لون خلفية الصف المختار', 'Selected Row background')}
              <div class="md:col-span-2">
                ${renderColorField('tables', 'alternateRows', 'الصفوف البديلة الزوجية (Zebra)', 'Alternate Rows (Zebra)')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === 'typography') {
    contentEl.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Font Selection -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="case-sensitive" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'دليل الخطوط وعائلة الخط الافتراضية' : 'Font Family Settings'}</span>
          </h3>

          <div class="space-y-3">
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400">${isAr ? 'عائلة الخط الافتراضي (Font Family):' : 'Active Font Family (Global):'}</label>
              <select name="fontFamily" class="form-input text-xs font-semibold">
                <option value="Cairo" ${localSettings.fontFamily === 'Cairo' ? 'selected' : ''}>Cairo (Arabic Recommended)</option>
                <option value="Amiri" ${localSettings.fontFamily === 'Amiri' ? 'selected' : ''}>Amiri (Traditional Arabic Serif)</option>
                <option value="Tajawal" ${localSettings.fontFamily === 'Tajawal' ? 'selected' : ''}>Tajawal (Modern Arabic Sans)</option>
                <option value="Inter" ${localSettings.fontFamily === 'Inter' ? 'selected' : ''}>Inter (English Recommended)</option>
                <option value="Roboto" ${localSettings.fontFamily === 'Roboto' ? 'selected' : ''}>Roboto (Material Sans)</option>
              </select>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400">${isAr ? 'خط المحتوى العربي المفضل:' : 'Preferred Arabic Font:'}</label>
              <select name="arabicFont" class="form-input text-xs">
                <option value="Cairo" ${localSettings.arabicFont === 'Cairo' ? 'selected' : ''}>Cairo</option>
                <option value="Amiri" ${localSettings.arabicFont === 'Amiri' ? 'selected' : ''}>Amiri</option>
                <option value="Tajawal" ${localSettings.arabicFont === 'Tajawal' ? 'selected' : ''}>Tajawal</option>
              </select>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400">${isAr ? 'خط المحتوى الإنجليزي المفضل:' : 'Preferred English Font:'}</label>
              <select name="englishFont" class="form-input text-xs">
                <option value="Inter" ${localSettings.englishFont === 'Inter' ? 'selected' : ''}>Inter</option>
                <option value="Roboto" ${localSettings.englishFont === 'Roboto' ? 'selected' : ''}>Roboto</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Custom Font File Upload -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="file-up" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'رفع خط مخصص للشركة (Custom Font)' : 'Corporate Custom Font Upload'}</span>
          </h3>

          <div class="border-2 border-dashed border-gray-200 dark:border-darkbg-700 rounded-xl p-5 flex flex-col items-center justify-center text-center space-y-3 cursor-pointer relative hover:bg-slate-50 dark:hover:bg-darkbg-900/10">
            <input type="file" id="font-file-input" class="absolute inset-0 opacity-0 cursor-pointer" accept=".ttf,.otf,.woff,.woff2">
            <div class="w-10 h-10 rounded-full bg-brand-600/10 text-brand-600 flex items-center justify-center"><i data-lucide="upload-cloud" class="w-5 h-5"></i></div>
            <div class="text-[10px] font-bold text-slate-700 dark:text-gray-200" id="font-upload-label">${isAr ? 'اسحب ملف الخط أو تصفح ملفاتك' : 'Upload custom Web Font'}</div>
            <span class="text-[8px] text-slate-400">TTF, OTF, WOFF, WOFF2 (Max 5MB)</span>
          </div>

          <div class="space-y-1">
            <label class="text-[10px] font-bold text-slate-400">${isAr ? 'أو رابط ملف خط ويب (Web Font URL):' : 'Or Custom Web Font CDN URL:'}</label>
            <input type="url" name="customFontUrl" value="${localSettings.customFontUrl}" class="form-input text-xs font-mono" placeholder="https://fonts.cdn/customfont.woff2">
          </div>
        </div>

        <!-- Font Sizes and Spacings layout slider -->
        <div class="glass-card md:col-span-2 space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="sliders" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'معايير أحجام الحروف والتباعد' : 'Sizing & Spacing Configurations'}</span>
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-500">
            <div class="space-y-1.5">
              <div class="flex justify-between font-bold text-[10px]">
                <span>${isAr ? 'الحجم الافتراضي للنصوص:' : 'Base Font Size:'}</span>
                <span id="font-size-val" class="text-slate-800 dark:text-gray-200">${localSettings.fontSize}</span>
              </div>
              <input type="range" name="fontSize" min="11" max="18" step="1" value="${parseInt(localSettings.fontSize)}" class="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-600">
            </div>

            <div class="space-y-1.5">
              <div class="flex justify-between font-bold text-[10px]">
                <span>${isAr ? 'ارتفاع الأسطر (Line Height):' : 'Line Height:'}</span>
                <span id="line-height-val" class="text-slate-800 dark:text-gray-200">${localSettings.lineHeight}</span>
              </div>
              <input type="range" name="lineHeight" min="1.2" max="2.0" step="0.1" value="${parseFloat(localSettings.lineHeight)}" class="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-600">
            </div>

            <div class="space-y-1.5">
              <div class="flex justify-between font-bold text-[10px]">
                <span>${isAr ? 'تباعد الحروف (Letter Spacing):' : 'Letter Spacing:'}</span>
                <span id="letter-spacing-val" class="text-slate-800 dark:text-gray-200">${localSettings.letterSpacing}</span>
              </div>
              <input type="range" name="letterSpacing" min="-1" max="3" step="0.5" value="${parseFloat(localSettings.letterSpacing)}" class="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-600">
            </div>
          </div>
        </div>
      </div>
    `;

    // Connect slider text values
    const fontSizeSlider = contentEl.querySelector('input[name="fontSize"]');
    const fontSizeVal = document.getElementById("font-size-val");
    fontSizeSlider?.addEventListener("input", (e) => {
      fontSizeVal.textContent = `${e.target.value}px`;
    });

    const lineHeightSlider = contentEl.querySelector('input[name="lineHeight"]');
    const lineHeightVal = document.getElementById("line-height-val");
    lineHeightSlider?.addEventListener("input", (e) => {
      lineHeightVal.textContent = e.target.value;
    });

    const letterSpacingSlider = contentEl.querySelector('input[name="letterSpacing"]');
    const letterSpacingVal = document.getElementById("letter-spacing-val");
    letterSpacingSlider?.addEventListener("input", (e) => {
      letterSpacingVal.textContent = `${e.target.value}px`;
    });
  } else if (activeTab === 'notifications') {
    contentEl.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Audio Preferences -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="volume-2" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'أصوات التنبيهات ونظام الرنين' : 'Audio Notification Preferences'}</span>
          </h3>

          <div class="space-y-4">
            <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl flex items-center justify-between">
              <div class="space-y-0.5">
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-xs">${isAr ? 'تمكين أصوات إشعارات النظام' : 'Enable sound indicators'}</span>
                <span class="text-[9px] text-slate-400 block">${isAr ? 'تشغيل رنين خفيف عند استلام إشعارات مهمة' : 'Play simple chime on active system events'}</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="soundEnabled" ${localSettings.soundEnabled ? 'checked' : ''} class="sr-only peer">
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>

            <!-- Custom Sound URL -->
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400">${isAr ? 'رابط ملف صوت التنبيه الافتراضي:' : 'Default Alert Audio URL:'}</label>
              <div class="flex gap-2">
                <input type="url" name="soundUrl" value="${localSettings.soundUrl}" class="form-input text-xs font-mono flex-1">
                <button type="button" class="play-sound-btn px-3 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-slate-600 dark:text-gray-200" data-target="soundUrl"><i data-lucide="play" class="w-4 h-4"></i></button>
              </div>
            </div>
          </div>
        </div>

        <!-- Priority Sounds settings -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="headphones" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'رنين التنبيهات حسب أولوية الحدث' : 'Event Priority Ring tones'}</span>
          </h3>

          <div class="space-y-3">
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 flex items-center gap-1"><span class="w-1.5 h-1.5 bg-danger rounded-full"></span><span>${isAr ? 'رنين الأحداث الطارئة (High Priority):' : 'Critical Event Sound (High):'}</span></label>
              <div class="flex gap-2">
                <input type="url" name="prioritySoundHigh" value="${localSettings.prioritySoundHigh}" class="form-input text-xs font-mono flex-1">
                <button type="button" class="play-sound-btn px-3 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-slate-600 dark:text-gray-200" data-target="prioritySoundHigh"><i data-lucide="play" class="w-4 h-4"></i></button>
              </div>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 flex items-center gap-1"><span class="w-1.5 h-1.5 bg-warning rounded-full"></span><span>${isAr ? 'رنين الأحداث المتوسطة (Medium Priority):' : 'Standard Event Sound (Medium):'}</span></label>
              <div class="flex gap-2">
                <input type="url" name="prioritySoundMedium" value="${localSettings.prioritySoundMedium}" class="form-input text-xs font-mono flex-1">
                <button type="button" class="play-sound-btn px-3 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-slate-600 dark:text-gray-200" data-target="prioritySoundMedium"><i data-lucide="play" class="w-4 h-4"></i></button>
              </div>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 flex items-center gap-1"><span class="w-1.5 h-1.5 bg-success rounded-full"></span><span>${isAr ? 'رنين الأحداث المنخفضة (Low Priority):' : 'Notice Event Sound (Low):'}</span></label>
              <div class="flex gap-2">
                <input type="url" name="prioritySoundLow" value="${localSettings.prioritySoundLow}" class="form-input text-xs font-mono flex-1">
                <button type="button" class="play-sound-btn px-3 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-slate-600 dark:text-gray-200" data-target="prioritySoundLow"><i data-lucide="play" class="w-4 h-4"></i></button>
              </div>
            </div>
          </div>
        </div>

        <!-- Sound Upload & Vibration settings -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="music-4" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'رفع ملف صوتي مخصص واهتزاز الجوال' : 'Vibration & Custom Sound Upload'}</span>
          </h3>

          <div class="space-y-4">
            <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl flex items-center justify-between">
              <div class="space-y-0.5">
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-xs">${isAr ? 'تمكين اهتزاز الجوال (Mobile Vibration)' : 'Mobile Vibration Alert'}</span>
                <span class="text-[9px] text-slate-400 block">${isAr ? 'اهتزاز جهاز الجوال عند تلقي تنبيهات من تطبيق الـ PWA' : 'Triggers hardware vibration on target hand-held client devices'}</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="mobileVibration" ${localSettings.mobileVibration ? 'checked' : ''} class="sr-only peer">
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>

            <div class="border-2 border-dashed border-gray-200 dark:border-darkbg-700 rounded-xl p-4 flex flex-col items-center justify-center text-center space-y-2 relative cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-900/10 transition-colors">
              <input type="file" id="sound-file-input" class="absolute inset-0 opacity-0 cursor-pointer" accept="audio/*">
              <div class="w-8 h-8 rounded-full bg-brand-600/10 text-brand-600 flex items-center justify-center"><i data-lucide="music" class="w-4 h-4"></i></div>
              <div class="text-[9px] font-bold text-slate-700 dark:text-gray-300" id="sound-upload-label">${isAr ? 'تحديث / رفع ملف رنين مخصص' : 'Upload custom ringtone'}</div>
              <span class="text-[8px] text-slate-400">MP3, WAV (Max 1MB)</span>
            </div>
          </div>
        </div>

        <!-- Notification Category Channels configuration -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="layers" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'قنوات وفئات التنبيهات النشطة' : 'Active Notification Categories'}</span>
          </h3>

          <div class="grid grid-cols-2 gap-3">
            <label class="p-3 border border-gray-100 dark:border-darkbg-700/80 rounded-xl flex items-center gap-2.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-900/10">
              <input type="checkbox" name="notifCategorySystem" ${localSettings.notifCategorySystem ? 'checked' : ''} class="w-4 h-4 text-brand-600 border-gray-300 rounded focus:ring-brand-500">
              <div>
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-[10px]">${isAr ? 'أحداث خادم النظام' : 'System Server Logs'}</span>
                <span class="text-[8px] text-slate-400 block">${isAr ? 'تنبيهات البنية التحتية والشبكة' : 'Server and network status'}</span>
              </div>
            </label>

            <label class="p-3 border border-gray-100 dark:border-darkbg-700/80 rounded-xl flex items-center gap-2.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-900/10">
              <input type="checkbox" name="notifCategorySales" ${localSettings.notifCategorySales ? 'checked' : ''} class="w-4 h-4 text-brand-600 border-gray-300 rounded focus:ring-brand-500">
              <div>
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-[10px]">${isAr ? 'المبيعات وعقود الشراء' : 'Sales & Quotes'}</span>
                <span class="text-[8px] text-slate-400 block">${isAr ? 'تأكيد الفواتير والمدفوعات' : 'ERP Billing activities'}</span>
              </div>
            </label>

            <label class="p-3 border border-gray-100 dark:border-darkbg-700/80 rounded-xl flex items-center gap-2.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-900/10">
              <input type="checkbox" name="notifCategorySupport" ${localSettings.notifCategorySupport ? 'checked' : ''} class="w-4 h-4 text-brand-600 border-gray-300 rounded focus:ring-brand-500">
              <div>
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-[10px]">${isAr ? 'دعم علاقات المزارعين' : 'Support Tickets'}</span>
                <span class="text-[8px] text-slate-400 block">${isAr ? 'بلاغات وعيادات الثروة الحيوانية' : 'Veterinary case files'}</span>
              </div>
            </label>

            <label class="p-3 border border-gray-100 dark:border-darkbg-700/80 rounded-xl flex items-center gap-2.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-900/10">
              <input type="checkbox" name="notifCategoryInventory" ${localSettings.notifCategoryInventory ? 'checked' : ''} class="w-4 h-4 text-brand-600 border-gray-300 rounded focus:ring-brand-500">
              <div>
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-[10px]">${isAr ? 'مستويات المخزون والوفرة' : 'Inventory Stock alerts'}</span>
                <span class="text-[8px] text-slate-400 block">${isAr ? 'السماد وتواريخ الصلاحية' : 'NPK and expiry notices'}</span>
              </div>
            </label>
          </div>
        </div>
      </div>
    `;

    // Sound plays bind
    contentEl.querySelectorAll(".play-sound-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetName = btn.getAttribute("data-target");
        const urlInput = contentEl.querySelector(`input[name="${targetName}"]`);
        if (urlInput && urlInput.value) {
          const snd = new Audio(urlInput.value);
          snd.play().catch(e => console.warn("Audio play blocked by browser:", e));
        }
      });
    });
  } else if (activeTab === 'auth') {
    contentEl.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Multifactor Authentication -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="fingerprint" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'التحقق ثنائي الخطوات (MFA Settings)' : 'Multi-Factor Authentication (MFA)'}</span>
          </h3>

          <div class="space-y-4">
            <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl flex items-center justify-between">
              <div class="space-y-0.5">
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-xs">${isAr ? 'فرض المصادقة الثنائية إجبارياً' : 'Force MFA Policy'}</span>
                <span class="text-[9px] text-slate-400 block">${isAr ? 'مطالبة الموظفين بإدخال رمز التحقق عند الدخول' : 'Mandates MFA challenge flow on login'}</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="mfaEnabled" ${localSettings.mfaEnabled ? 'checked' : ''} class="sr-only peer">
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>

            <!-- OTP Channels -->
            <div class="space-y-2">
              <span class="text-[10px] font-bold text-slate-400 block">${isAr ? 'قنوات تفعيل رمز التحقق السريع OTP:' : 'Available One-Time Password channels:'}</span>
              
              <div class="space-y-1.5">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="otpSms" ${localSettings.otpSms ? 'checked' : ''} class="w-3.5 h-3.5 text-brand-600 border-gray-300 rounded">
                  <span class="text-[10px] text-slate-700 dark:text-gray-200 font-medium">${isAr ? 'إرسال رسائل جوال SMS قصيرة' : 'SMS text delivery network'}</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="otpEmail" ${localSettings.otpEmail ? 'checked' : ''} class="w-3.5 h-3.5 text-brand-600 border-gray-300 rounded">
                  <span class="text-[10px] text-slate-700 dark:text-gray-200 font-medium">${isAr ? 'إرسال رسائل بريد إلكتروني فورية' : 'Email secure OTP code'}</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="otpApp" ${localSettings.otpApp ? 'checked' : ''} class="w-3.5 h-3.5 text-brand-600 border-gray-300 rounded">
                  <span class="text-[10px] text-slate-700 dark:text-gray-200 font-medium">${isAr ? 'تطبيقات المصادقة (Google / Microsoft Authenticator)' : 'Secure authenticator apps (TOTP Algorithm)'}</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- Social login providers -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="key-round" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'تسجيل الدخول الاجتماعي الموحد (SSO)' : 'Identity Single Sign-On (SSO) Integrations'}</span>
          </h3>

          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-bold text-slate-700 dark:text-gray-300 flex items-center gap-1.5"><i data-lucide="chrome" class="w-3.5 h-3.5 text-danger"></i><span>Google G-Suite OAuth Login</span></span>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="googleLogin" ${localSettings.googleLogin ? 'checked' : ''} class="sr-only peer">
                <div class="w-8 h-4.5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>

            <div class="flex items-center justify-between">
              <span class="text-[10px] font-bold text-slate-700 dark:text-gray-300 flex items-center gap-1.5"><i data-lucide="apple" class="w-3.5 h-3.5 text-slate-900 dark:text-white"></i><span>Apple ID SSO Login</span></span>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="appleLogin" ${localSettings.appleLogin ? 'checked' : ''} class="sr-only peer">
                <div class="w-8 h-4.5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>

            <div class="flex items-center justify-between">
              <span class="text-[10px] font-bold text-slate-700 dark:text-gray-300 flex items-center gap-1.5"><i data-lucide="windows" class="w-3.5 h-3.5 text-info"></i><span>Microsoft Azure Active Directory Login</span></span>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="microsoftLogin" ${localSettings.microsoftLogin ? 'checked' : ''} class="sr-only peer">
                <div class="w-8 h-4.5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>
          </div>
        </div>

        <!-- Password Policies and Session limits -->
        <div class="glass-card md:col-span-2 space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="lock" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'سياسات أمان كلمات المرور وجلسات الاتصال' : 'Corporate Security & Session Timeouts'}</span>
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'الحد الأدنى لطول كلمة المرور:' : 'Minimum password length:'}</label>
              <input type="number" name="passwordMinLength" value="${localSettings.passwordMinLength}" min="6" max="32" class="form-input text-xs font-mono">
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'صلاحية انتهاء كلمة المرور (أيام):' : 'Password Expiry Period (Days):'}</label>
              <input type="number" name="passwordExpiryDays" value="${localSettings.passwordExpiryDays}" min="0" max="365" class="form-input text-xs font-mono">
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'مهلة انتهاء الجلسة والخمول (دقائق):' : 'Inactivity Session Timeout (Minutes):'}</label>
              <input type="number" name="sessionTimeout" value="${localSettings.sessionTimeout}" min="5" max="480" class="form-input text-xs font-mono">
            </div>

            <div class="p-3 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl flex items-center justify-between">
              <div class="space-y-0.5">
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-[10px]">${isAr ? 'فرض حروف خاصة ورموز' : 'Enforce Special Characters'}</span>
                <span class="text-[8px] text-slate-400 block">${isAr ? 'يجب أن تحتوي كلمة المرور على رمز خاص ورقم واحد على الأقل' : 'Mandates letters, digits & symbols mix'}</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="passwordRequireSpecial" ${localSettings.passwordRequireSpecial ? 'checked' : ''} class="sr-only peer">
                <div class="w-8 h-4.5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>

            <div class="p-3 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl flex items-center justify-between">
              <div class="space-y-0.5">
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-[10px]">${isAr ? 'السماح بتعدد الأجهزة والولوج' : 'Allow Multi-Device Logins'}</span>
                <span class="text-[8px] text-slate-400 block">${isAr ? 'السماح للمستخدم بفتح عدة جلسات متزامنة عبر أجهزة متعددة' : 'Allows active logins from multiple clients'}</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="multiDeviceAllowed" ${localSettings.multiDeviceAllowed ? 'checked' : ''} class="sr-only peer">
                <div class="w-8 h-4.5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === 'backup') {
    const listHtml = restorePoints.map(item => {
      return `
        <tr class="hover:bg-slate-50/80 dark:hover:bg-darkbg-700/20 text-slate-700 dark:text-gray-300">
          <td class="px-4 py-3 font-semibold">${item.name}</td>
          <td class="px-4 py-3 font-mono">${item.type}</td>
          <td class="px-4 py-3 font-mono text-[10px]">${item.date}</td>
          <td class="px-4 py-3 font-semibold text-brand-600">${item.size}</td>
          <td class="px-4 py-3 text-[10px] text-slate-400">${item.target}</td>
          <td class="px-4 py-3"><span class="px-1.5 py-0.5 bg-success/15 text-success rounded text-[9px] font-bold">${item.status}</span></td>
          <td class="px-4 py-3 text-right">
            <div class="flex justify-end gap-1.5">
              <button type="button" class="restore-point-btn p-1 border border-brand-500/30 hover:bg-brand-500/10 text-brand-600 rounded-lg" data-id="${item.id}" title="${isAr ? 'استعادة هذا الملف' : 'Restore'}"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i></button>
              <button type="button" class="download-point-btn p-1 border border-gray-200 dark:border-darkbg-700 hover:bg-slate-100 dark:hover:bg-darkbg-900 rounded-lg" data-id="${item.id}" title="${isAr ? 'تحميل ملف ZIP' : 'Download ZIP'}"><i data-lucide="download" class="w-3.5 h-3.5"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    contentEl.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Backup Scheduler settings -->
        <div class="lg:col-span-1 glass-card space-y-4 h-fit">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="clock" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'جدولة النسخ الاحتياطي التلقائي' : 'Auto-Backup Scheduler'}</span>
          </h3>

          <div class="space-y-3">
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400">${isAr ? 'تكرار النسخ المجدول:' : 'Scheduled Cycle Interval:'}</label>
              <select name="backupSchedule" class="form-input text-xs font-semibold">
                <option value="daily" ${localSettings.backupSchedule === 'daily' ? 'selected' : ''}>📅 Daily Backup (At Midnight)</option>
                <option value="weekly" ${localSettings.backupSchedule === 'weekly' ? 'selected' : ''}>📅 Weekly Backup (Friday Midnight)</option>
                <option value="monthly" ${localSettings.backupSchedule === 'monthly' ? 'selected' : ''}>📅 Monthly Backup (1st of Month)</option>
                <option value="manual" ${localSettings.backupSchedule === 'manual' ? 'selected' : ''}>🚫 Disable Scheduled Backup (Manual only)</option>
              </select>
            </div>

            <!-- Storage Destinations -->
            <div class="space-y-2 pt-2">
              <span class="text-[10px] font-bold text-slate-400 block">${isAr ? 'وجهات حفظ ملف النسخة الاحتياطية:' : 'Backup Destination Storages:'}</span>
              
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="backupTargetServer" ${localSettings.backupTargetServer ? 'checked' : ''} class="w-3.5 h-3.5 text-brand-600 border-gray-300 rounded">
                <span class="text-[10px] text-slate-700 dark:text-gray-200 font-medium">${isAr ? 'تخزين داخلي بملفات الخادم المحلي' : 'Local server disks / SAN storage'}</span>
              </label>

              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="backupTargetCloud" ${localSettings.backupTargetCloud ? 'checked' : ''} class="w-3.5 h-3.5 text-brand-600 border-gray-300 rounded">
                <span class="text-[10px] text-slate-700 dark:text-gray-200 font-medium">${isAr ? 'نسخة سحابية إضافية (AWS S3 Bucket)' : 'Secure AWS S3 Bucket Cloud vault'}</span>
              </label>

              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="backupTargetSan" ${localSettings.backupTargetSan ? 'checked' : ''} class="w-3.5 h-3.5 text-brand-600 border-gray-300 rounded">
                <span class="text-[10px] text-slate-700 dark:text-gray-200 font-medium">${isAr ? 'شبكة تخزين مخصصة (SAN/NAS storage)' : 'Corporate NAS / SAN volume share'}</span>
              </label>
            </div>

            <!-- Instant manual backup trigger -->
            <button type="button" id="manual-backup-trigger-btn" class="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 mt-4">
              <i data-lucide="database" class="w-4 h-4"></i>
              <span>${isAr ? 'بدء نسخ احتياطي فوري الآن' : 'Trigger Full Backup Now'}</span>
            </button>
          </div>
        </div>

        <!-- Restore points database list -->
        <div class="lg:col-span-2 glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="history" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'أرشيف نقاط الاستعادة والنسخ السابقة' : 'Restore Points & Archived Databases'}</span>
          </h3>

          <div class="overflow-x-auto">
            <table class="w-full text-left [dir='rtl']&amp;:text-right border-collapse">
              <thead>
                <tr class="border-b border-gray-100 dark:border-darkbg-700/80 text-[10px] text-slate-400 font-bold uppercase">
                  <th class="px-4 py-2">${isAr ? 'اسم الملف والمحتوى' : 'Filename & Details'}</th>
                  <th class="px-4 py-2">${isAr ? 'نوع النسخ' : 'Type'}</th>
                  <th class="px-4 py-2">${isAr ? 'تاريخ التوليد' : 'Date Created'}</th>
                  <th class="px-4 py-2">${isAr ? 'الحجم' : 'Size'}</th>
                  <th class="px-4 py-2">${isAr ? 'الوجهة' : 'Destination'}</th>
                  <th class="px-4 py-2">${isAr ? 'الحالة' : 'Status'}</th>
                  <th class="px-4 py-2 text-right"></th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50 dark:divide-darkbg-900/40 text-[10px]">
                ${listHtml}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    // Bind triggers inside backup tab
    contentEl.querySelector("#manual-backup-trigger-btn")?.addEventListener("click", () => {
      triggerBackupSimulation(isAr);
    });

    contentEl.querySelectorAll(".download-point-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const match = restorePoints.find(bp => bp.id === id);
        if (match) {
          alert(isAr 
            ? `جاري تحميل ملف النسخة الاحتياطية (${match.name}.zip) بنجاح!` 
            : `Initiated download of backup file archive: ${match.name}.zip`);
        }
      });
    });

    contentEl.querySelectorAll(".restore-point-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const match = restorePoints.find(bp => bp.id === id);
        if (match) {
          triggerRestoreSimulation(match, isAr);
        }
      });
    });
  } else if (activeTab === 'preferences') {
    contentEl.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- User Preference Configs -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="sliders" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'تفضيلات لوحة التحكم والتشغيل' : 'Dashboard Preset Preferences'}</span>
          </h3>
          
          <div class="space-y-4">
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'تنسيق لوحة التحكم الافتراضية:' : 'Default landing dashboard layout preset:'}</label>
              <select name="dashboardDefaultPreset" class="form-input text-xs">
                <option value="personal" ${localSettings.dashboardDefaultPreset === 'personal' ? 'selected' : ''}>${isAr ? 'اللوحة الشخصية (الافتراضية)' : 'Personal Dashboard (Default)'}</option>
                <option value="kpi" ${localSettings.dashboardDefaultPreset === 'kpi' ? 'selected' : ''}>${isAr ? 'لوحة مؤشرات الأداء المالي (KPI)' : 'KPI Dashboard'}</option>
                <option value="team" ${localSettings.dashboardDefaultPreset === 'team' ? 'selected' : ''}>${isAr ? 'لوحة فريق العمل والمهام' : 'Team Operations'}</option>
              </select>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'موضع تنبيهات النظام (Toasts):' : 'Toast Notification Position:'}</label>
              <select name="toastPosition" class="form-input text-xs font-semibold">
                <option value="top-right" ${localSettings.toastPosition === 'top-right' ? 'selected' : ''}>${isAr ? 'أعلى اليمين' : 'Top Right (Default)'}</option>
                <option value="top-center" ${localSettings.toastPosition === 'top-center' ? 'selected' : ''}>${isAr ? 'أعلى الوسط' : 'Top Center'}</option>
                <option value="bottom-right" ${localSettings.toastPosition === 'bottom-right' ? 'selected' : ''}>${isAr ? 'أسفل اليمين' : 'Bottom Right'}</option>
              </select>
            </div>

            <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl flex items-center justify-between">
              <div class="space-y-0.5">
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-xs">${isAr ? 'ساعات الهدوء وكتم الإشعارات' : 'Quiet Hours Notification Mute'}</span>
                <span class="text-[9px] text-slate-400 block">${isAr ? 'كتم التنبيهات الصوتية ليلاً لتجنب الإزعاج' : 'Mutes audio indicators during overnight system operations'}</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="quietHoursEnabled" ${localSettings.quietHoursEnabled ? 'checked' : ''} class="sr-only peer">
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>
          </div>
        </div>

        <!-- Accessibility -->
        <div class="glass-card space-y-4">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="accessibility" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'تسهيلات الوصول البصرية والسمعية' : 'Visual Accessibility Improvements'}</span>
          </h3>

          <div class="space-y-4">
            <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl flex items-center justify-between">
              <div class="space-y-0.5">
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-xs">${isAr ? 'تفعيل وضع التباين العالي (High Contrast)' : 'High Contrast Mode'}</span>
                <span class="text-[9px] text-slate-400 block">${isAr ? 'تحويل الخلفيات للون أسود خالص والحواف لألوان ناصعة' : 'Switches styles to solid black backgrounds & clean borders'}</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="highContrastEnabled" ${localSettings.highContrastEnabled ? 'checked' : ''} class="sr-only peer">
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>

            <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl flex items-center justify-between">
              <div class="space-y-0.5">
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-xs">${isAr ? 'خط القراءة السهلة (Dyslexia Font)' : 'Dyslexia-Friendly Typography'}</span>
                <span class="text-[9px] text-slate-400 block">${isAr ? 'تبديل الخط الافتراضي لخط عريض واسع الحواف' : 'Enforces responsive cursive typography shapes for ease of reading'}</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="dyslexiaFontEnabled" ${localSettings.dyslexiaFontEnabled ? 'checked' : ''} class="sr-only peer">
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>

            <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl flex items-center justify-between">
              <div class="space-y-0.5">
                <span class="font-bold text-slate-800 dark:text-gray-200 block text-xs">${isAr ? 'مساعد تتبع التركيز للوحة المفاتيح' : 'Focus Assist Highlight'}</span>
                <span class="text-[9px] text-slate-400 block">${isAr ? 'رسم إطار برتقالي سميك للمفاتيح النشطة بالـ Tab' : 'Renders thick borders around active elements for key navigation'}</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" name="focusAssistEnabled" ${localSettings.focusAssistEnabled ? 'checked' : ''} class="sr-only peer">
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === 'navigation') {
    if (localNavigationLayout.length === 0) {
      localNavigationLayout = loadNavigationLayout();
    }

    const itemsHtml = localNavigationLayout.map((item, index) => {
      const label = isAr ? item.ar : item.en;
      return `
        <tr class="hover:bg-slate-50/80 dark:hover:bg-darkbg-700/20 text-slate-700 dark:text-gray-300 border-b border-gray-100 dark:border-darkbg-700/60" data-path="${item.path}">
          <td class="px-4 py-3 font-semibold flex items-center gap-2">
            <div class="w-5 h-5 flex items-center justify-center">
              <i data-lucide="${item.icon}" class="w-4 h-4 text-slate-400"></i>
            </div>
            <span>${label}</span>
          </td>
          <td class="px-4 py-3 font-mono text-[10px] text-slate-400">${item.path}</td>
          <td class="px-4 py-3">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" class="nav-toggle-visibility sr-only peer" data-path="${item.path}" ${item.visible !== false ? 'checked' : ''}>
              <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
            </label>
          </td>
          <td class="px-4 py-3 text-right">
            <div class="flex justify-end gap-1.5">
              <button type="button" class="nav-move-up-btn p-1 border border-gray-200 dark:border-darkbg-700 hover:bg-slate-100 dark:hover:bg-darkbg-900 rounded-lg" data-index="${index}" title="${isAr ? 'نقل لأعلى' : 'Move Up'}" ${index === 0 ? 'disabled' : ''}>
                <i data-lucide="chevron-up" class="w-3.5 h-3.5"></i>
              </button>
              <button type="button" class="nav-move-down-btn p-1 border border-gray-200 dark:border-darkbg-700 hover:bg-slate-100 dark:hover:bg-darkbg-900 rounded-lg" data-index="${index}" title="${isAr ? 'نقل لأسفل' : 'Move Down'}" ${index === localNavigationLayout.length - 1 ? 'disabled' : ''}>
                <i data-lucide="chevron-down" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    contentEl.innerHTML = `
      <div class="glass-card space-y-4">
        <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
          <i data-lucide="menu" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'مدير التنقل وترتيب عناصر القائمة' : 'Sidebar Navigation Manager'}</span>
        </h3>
        
        <p class="text-[10px] text-slate-400">
          ${isAr ? 'قم بتمكين أو إخفاء عناصر القائمة الجانبية وإعادة ترتيبها لتناسب سرعة عمل موظفيك والكاشير.' : 'Toggle visibility and reorder navigation items to fit your operations workflow.'}
        </p>

        <div class="overflow-x-auto">
          <table class="w-full text-left [dir='rtl']&amp;:text-right border-collapse">
            <thead>
              <tr class="border-b border-gray-100 dark:border-darkbg-700/80 text-[10px] text-slate-400 font-bold uppercase">
                <th class="px-4 py-2">${isAr ? 'اسم الوحدة' : 'Module Name'}</th>
                <th class="px-4 py-2">${isAr ? 'المسار البرمجي' : 'Path'}</th>
                <th class="px-4 py-2">${isAr ? 'الحالة (ظاهر)' : 'Visible'}</th>
                <th class="px-4 py-2 text-right"></th>
              </tr>
            </thead>
            <tbody class="text-[10px]">
              ${itemsHtml}
            </tbody>
          </table>
        </div>

        <div class="pt-4 flex justify-end gap-2 border-t border-gray-100 dark:border-darkbg-700/60">
          <button type="button" id="save-navigation-layout-btn" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center gap-1.5">
            <i data-lucide="save" class="w-4 h-4"></i>
            <span>${isAr ? 'حفظ ترتيب وتخصيص القائمة' : 'Save Sidebar Layout'}</span>
          </button>
        </div>
      </div>
    `;

    // Bind layout settings buttons
    contentEl.querySelectorAll(".nav-toggle-visibility").forEach(cb => {
      cb.addEventListener("change", () => {
        const path = cb.getAttribute("data-path");
        const idx = localNavigationLayout.findIndex(m => m.path === path);
        if (idx !== -1) {
          localNavigationLayout[idx].visible = cb.checked;
        }
      });
    });

    contentEl.querySelectorAll(".nav-move-up-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.getAttribute("data-index"));
        if (index > 0) {
          const temp = localNavigationLayout[index];
          localNavigationLayout[index] = localNavigationLayout[index - 1];
          localNavigationLayout[index - 1] = temp;
          render();
        }
      });
    });

    contentEl.querySelectorAll(".nav-move-down-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.getAttribute("data-index"));
        if (index < localNavigationLayout.length - 1) {
          const temp = localNavigationLayout[index];
          localNavigationLayout[index] = localNavigationLayout[index + 1];
          localNavigationLayout[index + 1] = temp;
          render();
        }
      });
    });

    contentEl.querySelector("#save-navigation-layout-btn")?.addEventListener("click", () => {
      localStorage.setItem('erp_sidebar_layout', JSON.stringify(localNavigationLayout.map(item => ({
        path: item.path,
        visible: item.visible !== false
      }))));
      renderSidebar();
      alert(isAr ? "تم حفظ وتحديث القائمة الجانبية بنجاح!" : "Sidebar custom navigation layout saved successfully!");
    });
  }
}

function loadSettings() {
  const saved = localStorage.getItem('erp_system_settings');
  let settings = { ...defaultSettings };
  if (saved) {
    try {
      settings = { ...settings, ...JSON.parse(saved) };
    } catch (e) {
      console.warn("Error parsing system settings:", e);
    }
  }
  if (!settings.theme) {
    settings.theme = migrateOrGetThemeSettings(settings);
  }
  return settings;
}

function setupSettingsHandlers(isAr) {
  // Reset Defaults (Full Reset)
  const resetBtn = document.getElementById("reset-default-settings-btn");
  resetBtn?.addEventListener("click", () => {
    const confirmMsg = isAr 
      ? "هل أنت متأكد من إعادة ضبط المظهر والإعدادات العامة إلى القيم الافتراضية للشركة؟" 
      : "Are you sure you want to restore all general variables and themes to factory system defaults?";
    if (confirm(confirmMsg)) {
      // Full reset of theme configuration
      localSettings.theme = {
        mode: 'dark',
        preset: 'default-erp',
        custom: {
          global: {},
          sidebar: {},
          header: {},
          surfaces: {},
          tables: {}
        }
      };
      // Reset deprecated flat colors for backward compatibility
      localSettings.primaryColor = defaultSettings.primaryColor;
      localSettings.secondaryColor = defaultSettings.secondaryColor;
      localSettings.backgroundColor = defaultSettings.backgroundColor;
      localSettings.surfaceColor = defaultSettings.surfaceColor;
      localSettings.sidebarBg = defaultSettings.sidebarBg;
      localSettings.sidebarText = defaultSettings.sidebarText;
      localSettings.sidebarActive = defaultSettings.sidebarActive;
      localSettings.sidebarHover = defaultSettings.sidebarHover;
      localSettings.sidebarBorder = defaultSettings.sidebarBorder;
      localSettings.sidebarIcon = defaultSettings.sidebarIcon;
      
      // Save and apply
      localStorage.setItem('erp_system_settings', JSON.stringify(localSettings));
      applyTheme(localSettings);
      stateManager.setState({ theme: 'dark' });

      // Audit trail
      const state = stateManager.getState();
      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "SettingsCenter",
        Action: "RESET_DEFAULTS",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: "إعادة تعيين كافة إعدادات الهوية والتصميم للأرقام الافتراضية للنظام"
      };
      stateManager.setState({ auditLogs: [auditEntry, ...state.auditLogs] });

      alert(isAr ? "تمت إعادة تعيين معايير النظام الزراعي!" : "Factory defaults restored!");
      render();
    }
  });

  // Main Form Submit (Saves whatever tab state is loaded)
  const mainForm = document.getElementById("settings-main-form");
  mainForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    // Map inputs of active tab
    const formData = new FormData(mainForm);
    const updatedFields = {};

    for (let key of formData.keys()) {
      updatedFields[key] = formData.get(key);
    }

    // Handle checkboxes of active tab
    if (activeTab === 'notifications') {
      localSettings.soundEnabled = mainForm.elements["soundEnabled"] ? mainForm.elements["soundEnabled"].checked : localSettings.soundEnabled;
      localSettings.mobileVibration = mainForm.elements["mobileVibration"] ? mainForm.elements["mobileVibration"].checked : localSettings.mobileVibration;
      localSettings.notifCategorySystem = mainForm.elements["notifCategorySystem"] ? mainForm.elements["notifCategorySystem"].checked : localSettings.notifCategorySystem;
      localSettings.notifCategorySales = mainForm.elements["notifCategorySales"] ? mainForm.elements["notifCategorySales"].checked : localSettings.notifCategorySales;
      localSettings.notifCategorySupport = mainForm.elements["notifCategorySupport"] ? mainForm.elements["notifCategorySupport"].checked : localSettings.notifCategorySupport;
      localSettings.notifCategoryInventory = mainForm.elements["notifCategoryInventory"] ? mainForm.elements["notifCategoryInventory"].checked : localSettings.notifCategoryInventory;
    } else if (activeTab === 'auth') {
      localSettings.mfaEnabled = mainForm.elements["mfaEnabled"] ? mainForm.elements["mfaEnabled"].checked : localSettings.mfaEnabled;
      localSettings.otpSms = mainForm.elements["otpSms"] ? mainForm.elements["otpSms"].checked : localSettings.otpSms;
      localSettings.otpEmail = mainForm.elements["otpEmail"] ? mainForm.elements["otpEmail"].checked : localSettings.otpEmail;
      localSettings.otpApp = mainForm.elements["otpApp"] ? mainForm.elements["otpApp"].checked : localSettings.otpApp;
      localSettings.googleLogin = mainForm.elements["googleLogin"] ? mainForm.elements["googleLogin"].checked : localSettings.googleLogin;
      localSettings.appleLogin = mainForm.elements["appleLogin"] ? mainForm.elements["appleLogin"].checked : localSettings.appleLogin;
      localSettings.microsoftLogin = mainForm.elements["microsoftLogin"] ? mainForm.elements["microsoftLogin"].checked : localSettings.microsoftLogin;
      localSettings.passwordRequireSpecial = mainForm.elements["passwordRequireSpecial"] ? mainForm.elements["passwordRequireSpecial"].checked : localSettings.passwordRequireSpecial;
      localSettings.multiDeviceAllowed = mainForm.elements["multiDeviceAllowed"] ? mainForm.elements["multiDeviceAllowed"].checked : localSettings.multiDeviceAllowed;
    } else if (activeTab === 'backup') {
      localSettings.backupTargetServer = mainForm.elements["backupTargetServer"] ? mainForm.elements["backupTargetServer"].checked : localSettings.backupTargetServer;
      localSettings.backupTargetCloud = mainForm.elements["backupTargetCloud"] ? mainForm.elements["backupTargetCloud"].checked : localSettings.backupTargetCloud;
      localSettings.backupTargetSan = mainForm.elements["backupTargetSan"] ? mainForm.elements["backupTargetSan"].checked : localSettings.backupTargetSan;
    } else if (activeTab === 'preferences') {
      localSettings.highContrastEnabled = mainForm.elements["highContrastEnabled"] ? mainForm.elements["highContrastEnabled"].checked : localSettings.highContrastEnabled;
      localSettings.dyslexiaFontEnabled = mainForm.elements["dyslexiaFontEnabled"] ? mainForm.elements["dyslexiaFontEnabled"].checked : localSettings.dyslexiaFontEnabled;
      localSettings.focusAssistEnabled = mainForm.elements["focusAssistEnabled"] ? mainForm.elements["focusAssistEnabled"].checked : localSettings.focusAssistEnabled;
      localSettings.quietHoursEnabled = mainForm.elements["quietHoursEnabled"] ? mainForm.elements["quietHoursEnabled"].checked : localSettings.quietHoursEnabled;
      localSettings.dashboardDefaultPreset = mainForm.elements["dashboardDefaultPreset"] ? mainForm.elements["dashboardDefaultPreset"].value : localSettings.dashboardDefaultPreset;
      localSettings.toastPosition = mainForm.elements["toastPosition"] ? mainForm.elements["toastPosition"].value : localSettings.toastPosition;
    }

    localSettings = { ...localSettings, ...updatedFields };

    if (activeTab === 'theme') {
      // Sync structured theme mode and presets
      localSettings.theme.mode = mainForm.elements["themeMode"]?.value || localSettings.theme.mode;
      localSettings.theme.preset = mainForm.elements["themePreset"]?.value || localSettings.theme.preset;
      localSettings.themeMode = localSettings.theme.mode;

      // Sync deprecated flat variable keys for other pages fallback
      const resolved = getEffectiveTheme(localSettings.theme);
      localSettings.primaryColor = resolved.global.primary;
      localSettings.secondaryColor = resolved.global.secondary;
      localSettings.backgroundColor = resolved.surfaces.pageBg;
      localSettings.surfaceColor = resolved.surfaces.cardBg;
      localSettings.sidebarBg = resolved.sidebar.background;
      localSettings.sidebarText = resolved.sidebar.text;
      localSettings.sidebarActive = resolved.sidebar.activeText;
      localSettings.sidebarHover = resolved.sidebar.hoverBg;
      localSettings.sidebarBorder = resolved.sidebar.separatorBorder;
      localSettings.sidebarIcon = resolved.sidebar.icon;

      // Sync global theme toggler
      stateManager.setState({ theme: localSettings.theme.mode === 'auto' ? 'dark' : localSettings.theme.mode });
    }

    // Save
    localStorage.setItem('erp_system_settings', JSON.stringify(localSettings));
    saveRecord('settings', { SettingsId: 'global_settings', ...localSettings }).catch(err => console.warn('IndexedDB write error:', err));
    applyTheme(localSettings);
    renderSidebar();

    // Write audit trail
    const state = stateManager.getState();
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "SettingsCenter",
      Action: "UPDATE_CONFIG",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تعديل معايير تبويب (${activeTab}) وحفظ الإعدادات الهيكلية للنظام`
    };
    stateManager.setState({ auditLogs: [auditEntry, ...state.auditLogs] });

    alert(isAr ? "تم حفظ إعدادات النظام وتحديث التفضيلات بنجاح!" : "System settings compiled and saved successfully!");
  });

  // Handle files simulation (branding/typography uploads)
  const logoInput = document.getElementById("logo-file-input");
  logoInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        document.getElementById("logo-preview").src = evt.target.result;
        localSettings.logoUrl = evt.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

  const faviconInput = document.getElementById("favicon-file-input");
  faviconInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        document.getElementById("favicon-preview").src = evt.target.result;
        localSettings.faviconUrl = evt.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // Live typography font file upload
  const fontInput = document.getElementById("font-file-input");
  fontInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      document.getElementById("font-upload-label").innerHTML = `<span class="text-success font-bold">✔ ${file.name}</span>`;
      // Load custom font dynamically
      const newFont = new FontFace('CustomUploadedFont', `url(${URL.createObjectURL(file)})`);
      newFont.load().then((loadedFace) => {
        document.fonts.add(loadedFace);
        localSettings.fontFamily = 'CustomUploadedFont';
        applyTheme(localSettings);
        renderSidebar();
        alert(isAr 
          ? "تم تحميل ملف الخط وتطبيقه على النظام فوراً!" 
          : "Custom typography file parsed and applied successfully!");
      }).catch(err => {
        alert(isAr ? "فشل تحليل ملف الخط المرفوع." : "Failed to load custom web font file structure.");
        console.error("Font face load error:", err);
      });
    }
  });

  // Theme section handlers (Presets, Modes, Resets, Real-time sync)
  if (activeTab === 'theme') {
    // Preset Selector Change
    const presetSelect = mainForm.querySelector("select[name='themePreset']");
    presetSelect?.addEventListener("change", (e) => {
      localSettings.theme.preset = e.target.value;
      applyTheme(localSettings);
      render();
    });

    // Theme Mode Change
    const modeRadios = mainForm.querySelectorAll("input[name='themeMode']");
    modeRadios.forEach(radio => {
      radio.addEventListener("change", (e) => {
        localSettings.theme.mode = e.target.value;
        localSettings.themeMode = e.target.value;
        applyTheme(localSettings);
        stateManager.setState({ theme: localSettings.theme.mode === 'auto' ? 'dark' : localSettings.theme.mode });
        render();
      });
    });

    // Section Resets
    const resetSectionButtons = mainForm.querySelectorAll("[data-reset-section]");
    resetSectionButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const section = btn.getAttribute("data-reset-section");
        if (section) {
          localSettings.theme.custom[section] = {};
          applyTheme(localSettings);
          render();
          window.showToast(isAr ? "تمت إعادة تعيين القسم بنجاح!" : `Section reset successfully!`, "success");
        }
      });
    });

    // Color Pickers & Text input synchronization with live updates
    const colorPickers = mainForm.querySelectorAll("input[type='color'][data-theme-section]");
    colorPickers.forEach(picker => {
      const section = picker.getAttribute("data-theme-section");
      const key = picker.getAttribute("data-theme-key");
      const textInput = mainForm.querySelector(`input[type='text'][data-theme-section='${section}'][data-theme-key='${key}']`);

      picker.addEventListener("input", (e) => {
        const val = e.target.value;
        if (textInput) textInput.value = val;
        
        if (!localSettings.theme.custom[section]) {
          localSettings.theme.custom[section] = {};
        }
        localSettings.theme.custom[section][key] = val;
        applyTheme(localSettings);
      });

      if (textInput) {
        textInput.addEventListener("input", (e) => {
          const val = e.target.value.trim();
          if (val.match(/^#[0-9A-F]{6}$/i) || val.startsWith('rgba') || val === 'transparent') {
            picker.value = val.startsWith('#') ? val : '#000000';
            
            if (!localSettings.theme.custom[section]) {
              localSettings.theme.custom[section] = {};
            }
            localSettings.theme.custom[section][key] = val;
            applyTheme(localSettings);
          }
        });
      }
    });

    // Card shadow drop-down sync
    const shadowSelect = mainForm.querySelector("select[data-theme-key='shadow']");
    shadowSelect?.addEventListener("change", (e) => {
      const val = e.target.value;
      if (!localSettings.theme.custom['surfaces']) {
        localSettings.theme.custom['surfaces'] = {};
      }
      localSettings.theme.custom['surfaces']['shadow'] = val;
      applyTheme(localSettings);
    });
  }
}

export function applyDynamicStyles(settings) {
  applyTheme(settings);
}

/* =========================================================================
   BACKUP & RESTORE SIMULATIONS
   ========================================================================= */
function triggerBackupSimulation(isAr) {
  const modal = document.getElementById("backup-simulator-modal");
  const fill = document.getElementById("backup-progress-fill");
  const pct = document.getElementById("backup-progress-pct");
  const bytes = document.getElementById("backup-progress-bytes");
  const title = document.getElementById("backup-modal-title");
  const desc = document.getElementById("backup-modal-desc");

  if (!modal || !fill || !pct || !bytes) return;

  // Show
  modal.classList.remove("hidden");
  fill.style.width = "0%";
  pct.textContent = "0%";
  bytes.textContent = "0 MB / 45.2 MB";

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress > 100) progress = 100;

    fill.style.width = `${progress}%`;
    pct.textContent = `${progress}%`;
    bytes.textContent = `${( (progress / 100) * 45.2 ).toFixed(1)} MB / 45.2 MB`;

    if (progress === 100) {
      clearInterval(interval);
      setTimeout(() => {
        // Hide modal
        modal.classList.add("hidden");

        // Add restore point
        const dateStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
        const newPoint = {
          id: `bp-${100 + restorePoints.length + 1}`,
          name: isAr ? 'نسخة احتياطية يدوية لقواعد البيانات' : 'Manual Database Snapshot Backup',
          type: 'Manual',
          date: dateStr,
          size: '45.2 MB',
          target: isAr ? 'خادم محلي وسحابة S3' : 'Server Storage & AWS S3',
          status: 'Completed'
        };
        restorePoints = [newPoint, ...restorePoints];

        // Audit Trail
        const state = stateManager.getState();
        const auditEntry = {
          AuditId: state.auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "BackupCenter",
          Action: "CREATE_BACKUP",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `إنشاء نسخة احتياطية يدوية كاملة للنظام وحفظها سحابياً بمقاس (${newPoint.size})`
        };
        stateManager.setState({ auditLogs: [auditEntry, ...state.auditLogs] });

        alert(isAr 
          ? "اكتمل تصدير النسخة الاحتياطية بنجاح وتمت إضافتها لأرشيف نقاط الاستعادة." 
          : "Backup generated and archived successfully!");
        
        renderActiveTabContent(isAr);
      }, 500);
    }
  }, 300);
}

function triggerRestoreSimulation(point, isAr) {
  const modal = document.getElementById("backup-simulator-modal");
  const fill = document.getElementById("backup-progress-fill");
  const pct = document.getElementById("backup-progress-pct");
  const bytes = document.getElementById("backup-progress-bytes");
  const title = document.getElementById("backup-modal-title");
  const desc = document.getElementById("backup-modal-desc");

  if (!modal || !fill || !pct || !bytes) return;

  title.textContent = isAr ? 'جاري استعادة قواعد البيانات...' : 'Restoring Database Snapshot...';
  desc.textContent = isAr 
    ? `جاري التحقق من تكامل ملف (${point.name}) وإعادة تهيئة الجداول المحاسبية والبيانات...`
    : `Verifying structural integrity of archive (${point.name}) and rebuilding ledger tables...`;

  // Show
  modal.classList.remove("hidden");
  fill.style.width = "0%";
  pct.textContent = "0%";
  bytes.textContent = "0%";

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 12) + 6;
    if (progress > 100) progress = 100;

    fill.style.width = `${progress}%`;
    pct.textContent = `${progress}%`;
    bytes.textContent = `${progress}%`;

    if (progress === 100) {
      clearInterval(interval);
      setTimeout(() => {
        // Hide modal
        modal.classList.add("hidden");

        // Audit Trail
        const state = stateManager.getState();
        const auditEntry = {
          AuditId: state.auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "BackupCenter",
          Action: "RESTORE_BACKUP",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `استعادة قاعدة بيانات النظام لنقطة تاريخية: (${point.name} - ${point.date})`
        };
        stateManager.setState({ auditLogs: [auditEntry, ...state.auditLogs] });

        alert(isAr 
          ? `اكتملت استعادة النظام بنجاح لنقطة الاستعادة: (${point.name})` 
          : `System database restored successfully to snapshot: ${point.name}`);
        
        // Reset title & desc back
        title.textContent = isAr ? 'جاري تصدير النسخة الاحتياطية...' : 'Generating System Backup...';
        desc.textContent = isAr ? 'جاري ضغط قواعد بيانات SQL وخوادم الملفات المحلية وتحويلها لسحابة AWS S3...' : 'Compressing SQL server databases, static attachments and uploading to AWS cloud storage...';
        
        renderActiveTabContent(isAr);
      }, 500);
    }
  }, 250);
}
