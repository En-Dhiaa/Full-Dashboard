/* Header Component (header.js) holding language switcher, theme toggles, search and notifications */

import { stateManager } from '../../js/state.js';
import { navigate } from '../../js/router.js';
import { toggleThemeMode } from '../../js/theme-manager.js';

export function initHeader() {
  stateManager.subscribe('theme', (theme) => {
    applyThemeClass(theme);
    renderHeader();
  });
  stateManager.subscribe('language', (lang) => {
    applyLanguageDirection(lang);
    renderHeader();
  });
  stateManager.subscribe('notifications', () => renderHeader());
  stateManager.subscribe('activeRoute', () => renderHeader());

  // Set initial settings
  applyThemeClass(stateManager.getState().theme);
  applyLanguageDirection(stateManager.getState().language);

  renderHeader();
}

function applyThemeClass(theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

function applyLanguageDirection(lang) {
  const root = document.documentElement;
  root.setAttribute('lang', lang);
  if (lang === 'ar') {
    root.setAttribute('dir', 'rtl');
  } else {
    root.setAttribute('dir', 'ltr');
  }
}

export function renderHeader() {
  const headerEl = document.getElementById("top-header");
  if (!headerEl) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  const sidebarCollapsed = !!state.sidebarCollapsed;
  const theme = state.theme;
  const notifications = state.notifications;
  const unreadCount = notifications.filter(n => !n.read).length;

  // Get active page breadcrumb
  let activeTitle = isAr ? "الرئيسية" : "Home";
  if (state.activeRoute === "/dashboard") activeTitle = isAr ? "لوحة التحكم الرئيسية" : "Executive Dashboard";
  else if (state.activeRoute === "/sales") activeTitle = isAr ? "مركز المبيعات (POS)" : "Sales Center (POS)";
  else if (state.activeRoute === "/invoice-designer") activeTitle = isAr ? "مركز تصميم الفواتير" : "Invoice Design Center";
  else if (state.activeRoute === "/stores") activeTitle = isAr ? "إدارة المتاجر والفروع" : "Stores & Branches Directory";
  else if (state.activeRoute === "/products") activeTitle = isAr ? "إدارة دليل المنتجات" : "Product Catalog Management";
  else if (state.activeRoute === "/inventory") activeTitle = isAr ? "إدارة المخزون والتنبيهات" : "Inventory & Alerts";
  else if (state.activeRoute === "/orders") activeTitle = isAr ? "إدارة الطلبات والفواتير" : "Orders & Invoicing";
  else if (state.activeRoute === "/customers") activeTitle = isAr ? "العملاء وعلاقات العملاء (CRM)" : "CRM Customers Directory";
  else if (state.activeRoute === "/suppliers") activeTitle = isAr ? "الموردين وعقود التوريد" : "Suppliers Directory";
  else if (state.activeRoute === "/warehouse") activeTitle = isAr ? "المستودعات والربط الجغرافي" : "Warehouse & Locations";
  else if (state.activeRoute === "/employees") activeTitle = isAr ? "إدارة الموظفين" : "Employee Management";
  else if (state.activeRoute === "/permissions") activeTitle = isAr ? "الصلاحيات والأدوار" : "Roles & Permissions";
  else if (state.activeRoute === "/accounting") activeTitle = isAr ? "الحسابات العامة والدفاتر" : "ERP General Ledger";
  else if (state.activeRoute === "/settings") activeTitle = isAr ? "إعدادات النظام" : "System Settings";

  const savedSettings = localStorage.getItem('erp_system_settings');
  let settings = {};
  if (savedSettings) {
    try {
      settings = JSON.parse(savedSettings);
    } catch(e) {}
  }

  const systemNameText = settings.systemName || (isAr ? "نظام حصاد الزراعي" : "AgriVet ERP");
  document.title = `${activeTitle} | ${systemNameText}`;

  if (settings.faviconUrl) {
    let faviconEl = document.querySelector("link[rel*='icon']");
    if (!faviconEl) {
      faviconEl = document.createElement("link");
      faviconEl.rel = "shortcut icon";
      document.head.appendChild(faviconEl);
    }
    faviconEl.href = settings.faviconUrl;
  }

  headerEl.innerHTML = `
    <!-- Header Left: Menu Toggle & Title -->
    <div class="flex items-center gap-3">
      <button id="mobile-sidebar-toggle" class="md:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-darkbg-700 rounded-lg transition-colors">
        <i data-lucide="menu" class="w-5 h-5"></i>
      </button>

      <button id="desktop-sidebar-toggle" class="hidden md:inline-flex p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-darkbg-700 rounded-lg transition-colors" title="${isAr ? 'طي الشريط الجانبي' : 'Toggle Sidebar'}">
        <i data-lucide="${sidebarCollapsed ? 'chevron-right' : 'chevron-left'}" class="w-5 h-5 rtl-flip"></i>
      </button>
      
      <div class="hidden sm:flex flex-col">
        <h2 class="text-sm font-bold text-slate-800 dark:text-gray-200">${activeTitle}</h2>
        <div class="flex items-center gap-1.5 text-[10px] text-slate-400">
          <span>${systemNameText}</span>
          <i data-lucide="chevron-left" class="w-2.5 h-2.5 rtl-flip"></i>
          <span class="text-brand-600 dark:text-brand-400 font-medium">${activeTitle}</span>
        </div>
      </div>
    </div>

    <!-- Header Center: Global Search Bar -->
    <div class="flex-1 max-w-md mx-6 hidden md:block relative">
      <div class="relative">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="global-search" 
          type="text" 
          placeholder="${isAr ? 'البحث عن منتج، عميل، أو شحنة... (Ctrl + K)' : 'Search products, customers, or orders... (Ctrl + K)'}" 
          class="w-full pl-4 pr-10 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 placeholder-slate-400 focus:outline-none focus:border-brand-500 dark:focus:border-brand-400 transition-colors"
        >
      </div>
      <!-- Search Results Dropdown -->
      <div id="search-results" class="hidden absolute top-full left-0 right-0 mt-2 bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 rounded-xl shadow-xl z-50 p-2 max-h-72 overflow-y-auto"></div>
    </div>

    <!-- Header Right: Quick Controls -->
    <div class="flex items-center gap-2">
      
      <!-- Theme Switcher -->
      <button id="theme-toggle" class="p-2 text-slate-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-darkbg-700 rounded-xl transition-colors" title="${isAr ? 'تبديل المظهر' : 'Switch Theme'}">
        <i data-lucide="${theme === 'dark' ? 'sun' : 'moon'}" class="w-4.5 h-4.5"></i>
      </button>

      <!-- Language Switcher -->
      <button id="lang-toggle" class="p-2 text-slate-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-darkbg-700 rounded-xl transition-colors font-medium text-xs flex items-center gap-1.5" title="${isAr ? 'English' : 'العربية'}">
        <i data-lucide="languages" class="w-4.5 h-4.5"></i>
        <span class="hidden sm:inline">${isAr ? 'EN' : 'AR'}</span>
      </button>

      <!-- Notifications Menu -->
      <div class="relative">
        <button id="notification-bell" class="p-2 text-slate-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-darkbg-700 rounded-xl transition-colors relative" title="${isAr ? 'الإشعارات' : 'Notifications'}">
          <i data-lucide="bell" class="w-4.5 h-4.5"></i>
          ${unreadCount > 0 ? `
            <span class="absolute top-1.5 right-1.5 w-4 h-4 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
              ${unreadCount}
            </span>
          ` : ''}
        </button>
        
        <!-- Notifications Dropdown Box -->
        <div id="notifications-dropdown" class="hidden absolute left-0 [dir='ltr']&amp;:right-0 [dir='ltr']&amp;:left-auto mt-2.5 w-80 bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 rounded-2xl shadow-xl z-50 overflow-hidden">
          <div class="p-3.5 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/40">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'الإشعارات الواردة' : 'System Alerts'}</h4>
            ${unreadCount > 0 ? `
              <button id="mark-all-read" class="text-[10px] text-brand-600 dark:text-brand-400 hover:underline font-semibold">${isAr ? 'تحديد الكل كمقروء' : 'Mark all read'}</button>
            ` : ''}
          </div>
          <div class="max-h-72 overflow-y-auto p-1.5">
            ${notifications.length === 0 ? `
              <div class="py-6 text-center text-xs text-slate-400">${isAr ? 'لا توجد إشعارات جديدة' : 'No new notifications'}</div>
            ` : notifications.map(notif => `
              <div class="p-2.5 hover:bg-slate-50 dark:hover:bg-darkbg-700/40 rounded-xl transition-all cursor-pointer flex gap-3 ${!notif.read ? 'bg-brand-500/5' : ''}">
                <div class="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1.5 ${notif.type === 'warning' ? 'bg-warning' : notif.type === 'success' ? 'bg-success' : 'bg-info'}"></div>
                <div class="flex-1">
                  <p class="text-xs text-slate-700 dark:text-gray-300 leading-normal">${notif.message}</p>
                  <span class="text-[9px] text-slate-400 block mt-1">${notif.time}</span>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
      
    </div>
  `;

  // Attach Toggle Listeners
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    toggleThemeMode();
  });

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    const nextLang = state.language === 'ar' ? 'en' : 'ar';
    stateManager.setState({ language: nextLang });
    localStorage.setItem('erp_lang', nextLang);
  });

  // Notifications dropdown trigger
  const bell = document.getElementById("notification-bell");
  const notifDropdown = document.getElementById("notifications-dropdown");
  bell?.addEventListener("click", (e) => {
    e.stopPropagation();
    notifDropdown?.classList.toggle("hidden");
  });
  document.addEventListener("click", () => {
    notifDropdown?.classList.add("hidden");
  });

  // Mark all as read
  document.getElementById("mark-all-read")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const readNotifs = notifications.map(n => ({ ...n, read: true }));
    stateManager.setState({ notifications: readNotifs });
  });

  // Mobile drawer trigger
  document.getElementById("mobile-sidebar-toggle")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const sidebar = document.getElementById("sidebar");
    sidebar?.classList.toggle("mobile-visible");
  });

  // Desktop/Global sidebar collapse toggle (placed in header)
  document.getElementById("desktop-sidebar-toggle")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const next = !stateManager.getState().sidebarCollapsed;
    stateManager.setState({ sidebarCollapsed: next });
    localStorage.setItem('erp_sidebar_collapsed', next);
    // Re-render header to update icon
    renderHeader();
  });

  // Prevent closing when clicking inside notifications dropdown
  notifDropdown?.addEventListener("click", (e) => e.stopPropagation());

  // Global Search & Universal Command Palette logic
  const searchInput = document.getElementById("global-search");
  
  const openCommandPalette = () => {
    let palette = document.getElementById("command-palette-modal");
    if (!palette) {
      palette = document.createElement("div");
      palette.id = "command-palette-modal";
      palette.className = "fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 pt-[10vh]";
      document.body.appendChild(palette);
    }
    
    const renderPalette = (filterText = "") => {
      const q = filterText.toLowerCase().trim();
      const currentLanguage = stateManager.getState().language;
      const isArabic = currentLanguage === 'ar';
      
      const navigationItems = [
        { path: "/dashboard", ar: "لوحة التحكم الرئيسية", en: "Executive Dashboard", icon: "layout-dashboard" },
        { path: "/sales", ar: "مركز المبيعات (POS)", en: "Sales Center (POS)", icon: "badge-dollar-sign" },
        { path: "/invoice-designer", ar: "مركز تصميم الفواتير", en: "Invoice Design Center", icon: "palette" },
        { path: "/stores", ar: "إدارة المتاجر والفروع", en: "Stores & Branches Directory", icon: "store" },
        { path: "/products", ar: "إدارة دليل المنتجات", en: "Product Catalog Management", icon: "shopping-bag" },
        { path: "/inventory", ar: "إدارة المخزون والتنبيهات", en: "Inventory & Alerts", icon: "package" },
        { path: "/orders", ar: "إدارة الطلبات والعمليات", en: "Orders & Invoicing", icon: "receipt" },
        { path: "/customers", ar: "العملاء وعلاقات العملاء CRM", en: "CRM Customers Directory", icon: "users" },
        { path: "/suppliers", ar: "الموردين وعقود التوريد", en: "Suppliers Directory", icon: "truck" },
        { path: "/warehouse", ar: "إدارة المستودعات والربط الجغرافي", en: "Warehouse & Locations", icon: "warehouse" },
        { path: "/employees", ar: "إدارة الموظفين والشركاء", en: "Employee Management", icon: "contact-2" },
        { path: "/permissions", ar: "الصلاحيات والأدوار والتحكم", en: "Roles & Permissions", icon: "shield-alert" },
        { path: "/purchases", ar: "المشتريات وإعادة الطلب", en: "Purchases", icon: "shopping-cart" },
        { path: "/accounting", ar: "الحسابات العامة والدفاتر ERP", en: "Accounting ERP", icon: "wallet" },
        { path: "/logistics", ar: "النقل واللوجستيات والتكاليف", en: "Logistics", icon: "navigation" },
        { path: "/reports", ar: "التقارير الإدارية والمالية والتحليلات", en: "Reports & Analytics", icon: "bar-chart-3" },
        { path: "/notifications", ar: "سجل التنبيهات والإشعارات", en: "Notifications Log", icon: "bell-ring" },
        { path: "/communication", ar: "مركز الاتصال والدردشة الموحد (Meta)", en: "Communication Center (Meta)", icon: "message-square-more" },
        { path: "/api-center", ar: "بوابة الربط والمطورين API", en: "API Integration Gateway", icon: "cpu" },
        { path: "/ai-center", ar: "مركز التنبؤات والذكاء الاصطناعي", en: "AI Forecasting Center", icon: "brain" },
        { path: "/security", ar: "مركز الأمن ومراقبة الجلسات", en: "Security Center", icon: "shield-check" },
        { path: "/db-center", ar: "إدارة قواعد البيانات والمقاييس SQL", en: "SQL Server Admin", icon: "database" },
        { path: "/backup-center", ar: "النسخ الاحتياطي والاستعادة السحابية", en: "Backup & Recovery Center", icon: "hard-drive" },
        { path: "/pwa-center", ar: "إدارة تطبيقات PWA والمزامنة", en: "PWA Portal", icon: "smartphone" },
        { path: "/settings", ar: "إعدادات النظام والتخصيص", en: "System Settings", icon: "settings-2" }
      ];

      const actionItems = [
        { action: "toggle-theme", ar: "تبديل المظهر العام (داكن / فاتح)", en: "Toggle Dark / Light Theme", icon: "palette" },
        { action: "switch-language", ar: "تغيير لغة النظام (عربي / English)", en: "Switch System Language (EN / AR)", icon: "languages" },
        { action: "db-backup", ar: "تشغيل محاكاة النسخ الاحتياطي لقاعدة البيانات", en: "Simulate SQL Database Backup", icon: "save" },
        { action: "clear-cache", ar: "مسح الذاكرة المؤقتة وتحديث ملفات PWA", en: "Clear Cache & Update PWA Assets", icon: "refresh-cw" },
        { action: "test-chime", ar: "تشغيل نغمة اختبارية لتنبيه الإشعارات", en: "Play Test Notification Audio Chime", icon: "volume-2" },
        { action: "create-product", ar: "إضافة منتج زراعي أو بيطري جديد", en: "Add New Product / Vaccine", icon: "plus-circle" },
        { action: "create-customer", ar: "إضافة عميل أو مزارع جديد", en: "Add New Farmer / Customer", icon: "user-plus" }
      ];

      let matchedNav = [];
      let matchedAct = [];
      let matchedProducts = [];
      let matchedCustomers = [];
      let matchedSuppliers = [];
      let matchedEmployees = [];
      let matchedOrders = [];
      let matchedInvoices = [];
      let matchedThreads = [];
      let matchedWarehouses = [];

      const activeState = stateManager.getState();

      if (!q) {
        matchedNav = navigationItems.slice(0, 8);
        matchedAct = actionItems.slice(0, 5);
      } else {
        matchedNav = navigationItems.filter(item => item.ar.toLowerCase().includes(q) || item.en.toLowerCase().includes(q) || item.path.includes(q));
        matchedAct = actionItems.filter(item => item.ar.toLowerCase().includes(q) || item.en.toLowerCase().includes(q));
        
        matchedProducts = (activeState.products || []).filter(p => p.Name.toLowerCase().includes(q) || p.SKU.toLowerCase().includes(q) || (p.Barcode && p.Barcode.toLowerCase().includes(q))).slice(0, 3);
        matchedCustomers = (activeState.customers || []).filter(c => c.Name.toLowerCase().includes(q) || c.CustomerCode.toLowerCase().includes(q) || c.Phone.toLowerCase().includes(q)).slice(0, 3);
        matchedSuppliers = (activeState.suppliers || []).filter(s => s.SupplierName.toLowerCase().includes(q) || s.CommercialRegister.toLowerCase().includes(q)).slice(0, 3);
        matchedEmployees = (activeState.users || []).filter(u => u.FirstName.toLowerCase().includes(q) || u.LastName.toLowerCase().includes(q) || u.Email.toLowerCase().includes(q)).slice(0, 3);
        matchedOrders = (activeState.salesOrders || []).filter(o => o.SalesOrderId.toLowerCase().includes(q) || o.CustomerName.toLowerCase().includes(q)).slice(0, 3);
        matchedInvoices = (activeState.invoices || []).filter(i => i.InvoiceId.toLowerCase().includes(q) || i.CustomerName.toLowerCase().includes(q)).slice(0, 3);
        matchedThreads = (activeState.communicationThreads || []).filter(t => t.SenderName.toLowerCase().includes(q) || t.LastMessage.toLowerCase().includes(q)).slice(0, 3);
        matchedWarehouses = (activeState.warehouses || []).filter(w => w.Name.toLowerCase().includes(q) || w.Code.toLowerCase().includes(q)).slice(0, 3);
      }

      const totalItems = matchedNav.length + matchedAct.length + matchedProducts.length + matchedCustomers.length + matchedSuppliers.length + matchedEmployees.length + matchedOrders.length + matchedInvoices.length + matchedThreads.length + matchedWarehouses.length;

      palette.innerHTML = `
        <div class="bg-white dark:bg-darkbg-800 border border-slate-200 dark:border-darkbg-700/80 rounded-2xl shadow-2xl max-w-2xl w-full flex flex-col max-h-[75vh] overflow-hidden animate-fade-in relative z-[10001]">
          <!-- Search Header -->
          <div class="p-4 border-b border-slate-100 dark:border-darkbg-700/60 flex items-center gap-3">
            <span class="text-slate-400"><i data-lucide="search" class="w-5 h-5"></i></span>
            <input 
              type="text" 
              id="palette-search-input" 
              placeholder="${isArabic ? 'ابحث عن أي شيء أو اكتب أمراً سريعاً... (مثال: لوحة التحكم، إضافة منتج)' : 'Search everything or type a command... (e.g. Dashboard, Add product)'}"
              value="${filterText}"
              class="w-full text-sm font-semibold bg-transparent text-slate-800 dark:text-gray-100 focus:outline-none placeholder-slate-400"
              autocomplete="off"
            >
            <button id="close-palette-btn" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Results / List Workspace -->
          <div id="palette-list" class="flex-grow overflow-y-auto p-2 space-y-3">
            ${totalItems === 0 ? `
              <div class="py-12 text-center text-xs text-slate-400 flex flex-col items-center justify-center gap-2">
                <i data-lucide="compass" class="w-8 h-8 text-slate-300 dark:text-slate-600 animate-pulse"></i>
                <span>${isArabic ? 'لم يتم العثور على أي نتائج مطابقة.' : 'No matching results found.'}</span>
              </div>
            ` : ""}

            <!-- Products -->
            ${matchedProducts.length > 0 ? `
              <div>
                <div class="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">${isArabic ? 'المنتجات والأسمدة' : 'Products & Catalog'}</div>
                ${matchedProducts.map(p => `
                  <div class="palette-item flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-700/45 text-slate-700 dark:text-gray-300 transition-colors" data-route="/products">
                    <span class="font-medium flex items-center gap-2"><i data-lucide="shopping-bag" class="w-4 h-4 text-brand-500"></i> ${p.Name}</span>
                    <span class="text-[10px] bg-brand-500/10 text-brand-500 px-1.5 py-0.5 rounded font-mono">${p.SKU}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <!-- Customers -->
            ${matchedCustomers.length > 0 ? `
              <div>
                <div class="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">${isArabic ? 'العملاء والمزارعين (CRM)' : 'CRM Customers'}</div>
                ${matchedCustomers.map(c => `
                  <div class="palette-item flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-700/45 text-slate-700 dark:text-gray-300 transition-colors" data-route="/customers">
                    <span class="font-medium flex items-center gap-2"><i data-lucide="users" class="w-4 h-4 text-info"></i> ${c.Name}</span>
                    <span class="text-[10px] bg-info/10 text-info px-1.5 py-0.5 rounded">${c.CustomerCode}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <!-- Suppliers -->
            ${matchedSuppliers.length > 0 ? `
              <div>
                <div class="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">${isArabic ? 'الموردين وعقود التوريد' : 'Suppliers'}</div>
                ${matchedSuppliers.map(s => `
                  <div class="palette-item flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-700/45 text-slate-700 dark:text-gray-300 transition-colors" data-route="/suppliers">
                    <span class="font-medium flex items-center gap-2"><i data-lucide="truck" class="w-4 h-4 text-amber-500"></i> ${s.SupplierName}</span>
                    <span class="text-[10px] text-slate-400 font-mono">${s.Phone}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <!-- Employees -->
            ${matchedEmployees.length > 0 ? `
              <div>
                <div class="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">${isArabic ? 'الموظفين والمستخدمين' : 'Employees'}</div>
                ${matchedEmployees.map(u => `
                  <div class="palette-item flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-700/45 text-slate-700 dark:text-gray-300 transition-colors" data-route="/employees">
                    <span class="font-medium flex items-center gap-2"><i data-lucide="contact-2" class="w-4 h-4 text-purple-500"></i> ${u.FirstName} ${u.LastName}</span>
                    <span class="text-[10px] text-brand-600 font-semibold">${u.Role}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <!-- Orders -->
            ${matchedOrders.length > 0 ? `
              <div>
                <div class="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">${isArabic ? 'طلبات المبيعات والعمليات' : 'Orders'}</div>
                ${matchedOrders.map(o => `
                  <div class="palette-item flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-700/45 text-slate-700 dark:text-gray-300 transition-colors" data-route="/orders">
                    <span class="font-medium flex items-center gap-2"><i data-lucide="receipt" class="w-4 h-4 text-emerald-500"></i> ${o.CustomerName}</span>
                    <span class="text-[10px] bg-emerald-500/10 text-emerald-600 px-1.5 py-0.5 rounded font-bold">#${o.SalesOrderId}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <!-- Invoices -->
            ${matchedInvoices.length > 0 ? `
              <div>
                <div class="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">${isArabic ? 'الفواتير والمتحصلات المترابطة' : 'Invoices'}</div>
                ${matchedInvoices.map(i => `
                  <div class="palette-item flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-700/45 text-slate-700 dark:text-gray-300 transition-colors" data-route="/orders">
                    <span class="font-medium flex items-center gap-2"><i data-lucide="wallet" class="w-4 h-4 text-indigo-500"></i> ${i.CustomerName}</span>
                    <span class="text-[10px] text-slate-400 font-bold">${i.InvoiceId}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <!-- Conversations -->
            ${matchedThreads.length > 0 ? `
              <div>
                <div class="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">${isArabic ? 'المحادثات وقنوات Meta' : 'Conversations'}</div>
                ${matchedThreads.map(t => `
                  <div class="palette-item flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-700/45 text-slate-700 dark:text-gray-300 transition-colors" data-route="/communication">
                    <span class="font-medium flex items-center gap-2"><i data-lucide="message-square-more" class="w-4 h-4 text-sky-500"></i> ${t.SenderName} (${t.Platform})</span>
                    <span class="text-[9px] text-slate-400 truncate max-w-[150px] font-mono">${t.LastMessage}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <!-- Warehouses -->
            ${matchedWarehouses.length > 0 ? `
              <div>
                <div class="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">${isArabic ? 'المستودعات والربط الجغرافي' : 'Warehouses'}</div>
                ${matchedWarehouses.map(w => `
                  <div class="palette-item flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-700/45 text-slate-700 dark:text-gray-300 transition-colors" data-route="/warehouse">
                    <span class="font-medium flex items-center gap-2"><i data-lucide="warehouse" class="w-4 h-4 text-teal-500"></i> ${w.Name}</span>
                    <span class="text-[10px] bg-teal-500/10 text-teal-600 px-1.5 py-0.5 rounded font-mono">${w.Code}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <!-- Navigation Links -->
            ${matchedNav.length > 0 ? `
              <div>
                <div class="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">${isArabic ? 'الانتقال السريع للصفحات' : 'Quick Navigation'}</div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  ${matchedNav.map(nav => `
                    <div class="palette-item flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-700/45 text-slate-700 dark:text-gray-300 transition-colors" data-route="${nav.path}">
                      <i data-lucide="${nav.icon}" class="w-4 h-4 text-slate-400 flex-shrink-0"></i>
                      <span class="truncate font-semibold">${isArabic ? nav.ar : nav.en}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <!-- Quick Actions -->
            ${matchedAct.length > 0 ? `
              <div>
                <div class="px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">${isArabic ? 'الأوامر والإجراءات السريعة' : 'Quick Actions & Commands'}</div>
                <div class="grid grid-cols-1 gap-1">
                  ${matchedAct.map(act => `
                    <div class="palette-item flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-darkbg-700/45 text-slate-700 dark:text-gray-300 transition-colors" data-action="${act.action}">
                      <span class="font-semibold flex items-center gap-2.5"><i data-lucide="${act.icon}" class="w-4 h-4 text-brand-600"></i> ${isArabic ? act.ar : act.en}</span>
                      <span class="text-[9px] px-2 py-0.5 bg-slate-100 dark:bg-darkbg-900 text-slate-500 rounded font-mono uppercase">${isArabic ? 'تشغيل' : 'Run'}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            ` : ""}
          </div>

          <!-- Shortcuts Footer -->
          <div class="p-3 border-t border-slate-100 dark:border-darkbg-700/60 bg-slate-50/50 dark:bg-darkbg-900/20 flex items-center justify-between text-[9px] text-slate-400 font-medium select-none">
            <div class="flex items-center gap-2">
              <span><kbd class="px-1.5 py-0.5 bg-white dark:bg-darkbg-900 border border-slate-200 dark:border-darkbg-700 rounded shadow-xs">ESC</kbd> ${isArabic ? 'للإغلاق' : 'Close'}</span>
              <span><kbd class="px-1.5 py-0.5 bg-white dark:bg-darkbg-900 border border-slate-200 dark:border-darkbg-700 rounded shadow-xs">Ctrl+P / K</kbd> ${isArabic ? 'للبحث' : 'Search'}</span>
            </div>
            <span class="font-mono text-brand-600 dark:text-brand-400">${isArabic ? 'نظام حصاد ERP الموحد' : 'AgriVet ERP Platform'}</span>
          </div>
        </div>
      `;

      if (window.lucide) {
        window.lucide.createIcons({
          attrs: { class: 'lucide' },
          nameAttr: 'data-lucide',
          node: palette
        });
      }

      // Attach clicks
      palette.querySelectorAll("[data-route]").forEach(el => {
        el.addEventListener("click", () => {
          const path = el.getAttribute("data-route");
          navigate(path);
          closePalette();
        });
      });

      palette.querySelectorAll("[data-action]").forEach(el => {
        el.addEventListener("click", () => {
          const action = el.getAttribute("data-action");
          handlePaletteAction(action);
          closePalette();
        });
      });

      // Bind closing
      document.getElementById("close-palette-btn")?.addEventListener("click", closePalette);
      
      const input = document.getElementById("palette-search-input");
      input?.focus();

      input?.addEventListener("input", (e) => {
        renderPalette(e.target.value);
      });
    };

    const closePalette = () => {
      palette.classList.add("hidden");
    };

    const handlePaletteAction = (action) => {
      const isArabic = stateManager.getState().language === 'ar';
      
      if (action === "toggle-theme") {
        const currentTheme = stateManager.getState().theme;
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        stateManager.setState({ theme: nextTheme });
        localStorage.setItem('erp_theme', nextTheme);
        window.showToast(isArabic ? "تم تبديل المظهر العام للنظام!" : "System theme toggled successfully!", "success");
      } else if (action === "switch-language") {
        const currentLanguage = stateManager.getState().language;
        const nextLang = currentLanguage === 'ar' ? 'en' : 'ar';
        stateManager.setState({ language: nextLang });
        localStorage.setItem('erp_lang', nextLang);
        window.showToast(isArabic ? "Switching to English..." : "جاري التحويل إلى اللغة العربية...", "info");
      } else if (action === "db-backup") {
        navigate("/backup-center");
        window.showToast(isArabic ? "تم التوجيه لمركز النسخ الاحتياطي" : "Redirected to Backup Center", "info");
      } else if (action === "clear-cache") {
        window.showToast(isArabic ? "جاري مسح الذاكرة المؤقتة وإعادة البناء..." : "Clearing browser assets cache & rebuilding app index...", "warning");
        setTimeout(() => {
          window.showToast(isArabic ? "تم مسح الكاش بنجاح!" : "Web assets cache cleared successfully!", "success");
        }, 1200);
      } else if (action === "test-chime") {
        window.showToast(isArabic ? "نغمة إشعار اختبارية نشطة" : "Testing system audio alert chime...", "info");
        try {
          const audio = new Audio('/assets/sounds/message.mp3');
          audio.play();
        } catch(e) {}
      } else if (action === "create-product") {
        navigate("/products");
        window.showToast(isArabic ? "تم الانتقال لصفحة المنتجات" : "Redirected to product listing page", "info");
      } else if (action === "create-customer") {
        navigate("/customers");
        window.showToast(isArabic ? "تم الانتقال لصفحة إدارة العملاء" : "Redirected to CRM listing page", "info");
      }
    };

    palette.classList.remove("hidden");
    renderPalette();

    palette.addEventListener("click", (e) => {
      if (e.target === palette) {
        closePalette();
      }
    });
  };

  searchInput?.addEventListener("focus", (e) => {
    e.preventDefault();
    searchInput.blur();
    openCommandPalette();
  });
  
  searchInput?.addEventListener("click", (e) => {
    e.preventDefault();
    openCommandPalette();
  });

  document.addEventListener("keydown", (e) => {
    const isCommandKey = e.ctrlKey || e.metaKey;
    if (isCommandKey && (e.key === "p" || e.key === "k")) {
      e.preventDefault();
      openCommandPalette();
    }
    if (e.key === "Escape") {
      const palette = document.getElementById("command-palette-modal");
      if (palette && !palette.classList.contains("hidden")) {
        palette.classList.add("hidden");
      }
    }
  });

  // Close mobile sidebar click-out
  document.addEventListener("click", (e) => {
    const sidebar = document.getElementById("sidebar");
    if (sidebar && sidebar.classList.contains("mobile-visible") && !sidebar.contains(e.target) && !document.getElementById("mobile-sidebar-toggle")?.contains(e.target)) {
      sidebar.classList.remove("mobile-visible");
    }
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
export default { initHeader, renderHeader };
