/* Sidebar Component (sidebar.js) containing dynamic modules navigation */

import { stateManager } from '../../js/state.js';
import { navigate } from '../../js/router.js';

// Default menu items configuration
const defaultMenuItems = [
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
  { path: "/payments", icon: "credit-card", ar: "إدارة المدفوعات", en: "Payment Management" },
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

export function initSidebar() {
  // Subscribe to state changes affecting the sidebar
  stateManager.subscribe('activeRoute', () => renderSidebar());
  stateManager.subscribe('sidebarCollapsed', (collapsed) => {
    const sidebarEl = document.getElementById("sidebar");
    if (sidebarEl) {
      if (collapsed) {
        sidebarEl.classList.add("collapsed");
      } else {
        sidebarEl.classList.remove("collapsed");
      }
    }
    renderSidebar();
  });
  stateManager.subscribe('language', () => renderSidebar());

  renderSidebar();
}

export function renderSidebar() {
  const sidebarEl = document.getElementById("sidebar");
  if (!sidebarEl) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  const collapsed = state.sidebarCollapsed;

  const savedSettings = localStorage.getItem('erp_system_settings');
  let settings = {};
  if (savedSettings) {
    try {
      settings = JSON.parse(savedSettings);
    } catch(e) {}
  }

  const titleText = collapsed ? "" : (settings.systemName || (isAr ? "نظام زراعي بيطري" : "AgriVet ERP"));
  const subtitleText = collapsed ? "" : (settings.companyName || (isAr ? "مؤسسة الرياض" : "Riyadh Corporation"));
  const logoUrl = settings.logoUrl;

  // Read sidebar dynamic layout preferences (reorder and hide)
  let menuItems = [...defaultMenuItems];
  const savedLayout = localStorage.getItem('erp_sidebar_layout');
  if (savedLayout) {
    try {
      const layout = JSON.parse(savedLayout);
      const sorted = [];
      layout.forEach(layoutItem => {
        const found = defaultMenuItems.find(m => m.path === layoutItem.path);
        if (found) {
          sorted.push({ ...found, visible: layoutItem.visible });
        }
      });
      // Add items not present in layout
      defaultMenuItems.forEach(m => {
        if (!sorted.some(s => s.path === m.path)) {
          sorted.push({ ...m, visible: true });
        }
      });
      menuItems = sorted;
    } catch (e) {
      console.warn("Failed to load sidebar layout:", e);
    }
  } else {
    // default visible
    menuItems = defaultMenuItems.map(m => ({ ...m, visible: true }));
  }

  // Group configurations for items
  const sectionNames = {
    core: { ar: "المساحة العامة والتقارير", en: "Workspace & Analytics" },
    sales: { ar: "إدارة المبيعات والبيع", en: "Sales & Cashier POS" },
    inventory: { ar: "المخزون والتوريد", en: "Inventory & Purchases" },
    crm: { ar: "العلاقات والتواصل", en: "CRM & Meta Channels" },
    finance: { ar: "الحسابات والمالية", en: "Finance & Payments" },
    security: { ar: "الموظفين والصلاحيات", en: "Staff & Security" },
    system: { ar: "تهيئة وإدارة النظام", en: "System Administration" }
  };

  const itemSections = {
    "/dashboard": "core",
    "/reports": "core",
    "/sales": "sales",
    "/orders": "sales",
    "/logistics": "sales",
    "/products": "inventory",
    "/inventory": "inventory",
    "/warehouse": "inventory",
    "/purchases": "inventory",
    "/suppliers": "inventory",
    "/customers": "crm",
    "/communication": "crm",
    "/notifications": "crm",
    "/accounting": "finance",
    "/payments": "finance",
    "/employees": "security",
    "/permissions": "security",
    "/security": "security",
    "/api-center": "system",
    "/ai-center": "system",
    "/db-center": "system",
    "/backup-center": "system",
    "/pwa-center": "system",
    "/settings": "system",
    "/invoice-designer": "system"
  };

  // Generate Menu Items HTML
  let currentSection = null;
  const menuHtml = menuItems
    .filter(item => item.visible !== false)
    .map(item => {
      const isActive = state.activeRoute === item.path;
      const label = isAr ? item.ar : item.en;
      
      const itemSec = itemSections[item.path] || 'system';
      let sectionHeaderHtml = "";
      if (itemSec !== currentSection) {
        currentSection = itemSec;
        const sectionLabel = isAr ? sectionNames[itemSec].ar : sectionNames[itemSec].en;
        sectionHeaderHtml = collapsed ? `
          <div class="h-px bg-slate-200 dark:bg-darkbg-700/60 my-2.5 opacity-40 mx-4"></div>
        ` : `
          <div class="px-5 pt-3.5 pb-1 text-[9px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-gray-500">
            ${sectionLabel}
          </div>
        `;
      }

      return `
        ${sectionHeaderHtml}
        <div 
          class="sidebar-link group flex items-center gap-3 px-4 py-3 cursor-pointer text-sm font-medium transition-all rounded-lg mx-2 my-0.5 ${isActive ? 'active' : ''}" 
          data-route="${item.path}"
          title="${collapsed ? label : ''}"
        >
          <div class="flex items-center justify-center w-5 h-5 flex-shrink-0">
            <i data-lucide="${item.icon}" class="w-5 h-5 transition-transform group-hover:scale-110"></i>
          </div>
          ${!collapsed ? `<span class="transition-opacity duration-200">${label}</span>` : ''}
        </div>
      `;
    }).join("");

  // Generate User Footer HTML
  const user = state.currentUser;
  const userHtml = collapsed 
    ? `
      <div 
        id="sidebar-user-card"
        class="flex justify-center py-4 border-t cursor-pointer transition-all duration-200" 
        data-route="/security"
        style="border-top-color: var(--sidebar-border); background-color: var(--sidebar-user-bg);"
        onmouseover="this.style.backgroundColor='var(--sidebar-hover-bg)';"
        onmouseout="this.style.backgroundColor='var(--sidebar-user-bg)';"
      >
        <img class="w-9 h-9 rounded-xl object-cover" style="border: 2px solid var(--sidebar-border);" src="${user.ProfileImageUrl}" alt="User">
      </div>
    `
    : `
      <div 
        id="sidebar-user-card"
        class="flex items-center gap-3 p-3 border-t mt-auto transition-all duration-200 cursor-pointer" 
        data-route="/security"
        style="border-top-color: var(--sidebar-border); background-color: var(--sidebar-user-bg); color: var(--sidebar-text);"
        onmouseover="this.style.backgroundColor='var(--sidebar-hover-bg)';"
        onmouseout="this.style.backgroundColor='var(--sidebar-user-bg)';"
      >
        <img class="w-10 h-10 rounded-xl object-cover" style="border: 2px solid var(--sidebar-border);" src="${user.ProfileImageUrl}" alt="User">
        <div class="flex-1 min-w-0" onclick="window.location.pathname = '/security';">
          <h4 class="text-xs font-bold truncate" style="color: var(--sidebar-text);">${user.FirstName} ${user.LastName}</h4>
          <span class="text-[10px] font-semibold uppercase tracking-wider block mt-0.5" style="color: var(--sidebar-active-text);">${user.Role === 'Admin' ? (isAr ? 'مدير النظام' : 'Administrator') : user.Role}</span>
        </div>
        <button 
          id="sidebar-logout" 
          class="p-2 rounded-lg transition-all duration-200 flex items-center justify-center" 
          style="color: var(--sidebar-icon); background-color: transparent; border: none;"
          onmouseover="this.style.color='var(--danger)'; this.style.backgroundColor='rgba(220, 38, 38, 0.1)';"
          onmouseout="this.style.color='var(--sidebar-icon)'; this.style.backgroundColor='transparent';"
          title="${isAr ? 'تسجيل الخروج' : 'Log Out'}"
        >
          <i data-lucide="log-out" class="w-4 h-4"></i>
        </button>
      </div>
    `;

  sidebarEl.innerHTML = `
    <!-- Sidebar Header -->
    <div class="flex items-center justify-between h-[70px] px-4 border-b border-gray-100 dark:border-darkbg-700" style="border-bottom-color: var(--sidebar-border)">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-9 h-9 bg-brand-600/10 text-brand-600 dark:text-brand-400 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
          ${logoUrl ? `<img src="${logoUrl}" class="w-full h-full object-cover">` : `<i data-lucide="sprout" class="w-5 h-5"></i>`}
        </div>
        ${!collapsed ? `
          <div class="flex flex-col min-w-0">
            <span class="text-xs font-bold text-slate-800 dark:text-gray-100 truncate">${titleText}</span>
            <span class="text-[10px] text-slate-400 truncate">${subtitleText}</span>
          </div>
        ` : ''}
      </div>
      
      <!-- Sidebar header actions (collapse control moved to Header) -->
    </div>

    <!-- Sidebar Menu List -->
    <div class="flex-1 overflow-y-auto py-2">
      ${menuHtml}
    </div>

    <!-- Sidebar Footer -->
    ${userHtml}
  `;

  // Apply customized sidebar styling dynamically using logical properties
  sidebarEl.style.backgroundColor = 'var(--sidebar-bg)';
  sidebarEl.style.borderInlineEnd = '1px solid var(--sidebar-border)';
  sidebarEl.style.borderInlineStart = 'none';

  // Attach Navigation Listeners
  sidebarEl.querySelectorAll("[data-route]").forEach(el => {
    el.addEventListener("click", () => {
      const route = el.getAttribute("data-route");
      navigate(route);
    });
  });

  // Collapse is controlled from Header toggle (desktop/mobile)

  // Attach Logout Listener
  document.getElementById("sidebar-logout")?.addEventListener("click", () => {
    alert(isAr ? "تسجيل خروج محاكاة" : "Simulated Log Out");
  });

  // Initialize icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

export default { initSidebar, renderSidebar };
