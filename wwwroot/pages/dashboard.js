/* Dashboard Page Module (dashboard.js) rendering KPIs, custom SVG charts, and recent activities */

import { stateManager } from '../js/state.js';

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  const kpis = state.dashboardKPIs;
  const user = state.currentUser;

  // Load Layout Preferences
  const defaultLayout = {
    preset: 'personal',
    showSalesKpi: true,
    showOrdersKpi: true,
    showFarmersKpi: true,
    showWarningsKpi: true,
    showGrowthChart: true,
    showDonutChart: true,
    showOrdersTable: true,
    showStockTable: true,
    showTasksList: true
  };
  
  const savedLayout = localStorage.getItem('erp_dashboard_layout');
  let layout = defaultLayout;
  if (savedLayout) {
    try {
      layout = JSON.parse(savedLayout);
    } catch(e) {}
  }

  // Format currency helper
  const formatCurrency = (val) => {
    return new Intl.NumberFormat(isAr ? 'ar-SA' : 'en-US', {
      style: 'currency',
      currency: 'SAR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const salesText = isAr ? "إجمالي المبيعات" : "Total Revenue";
  const ordersText = isAr ? "الطلبات النشطة" : "Active Orders";
  const farmersText = isAr ? "المزارعين والعملاء" : "Active Farmers";
  const stockAlertsText = isAr ? "تنبيهات المخزون" : "Stock Warnings";
  
  const savedSettings = localStorage.getItem('erp_system_settings');
  let settings = {};
  if (savedSettings) {
    try {
      settings = JSON.parse(savedSettings);
    } catch(e) {}
  }

  const welcomeMessage = settings.welcomeMessage || (isAr 
    ? "هذه نظرة عامة شاملة على مبيعات المزارع، مستويات المخزون والنشاط البيطري."
    : "Here is your agricultural sales overview, inventory health, and clinic operations.");
  
  const companyName = settings.companyName || (isAr ? "مؤسسة الرياض" : "Riyadh Corporation");

  const greeting = isAr 
    ? `مرحباً بك في ${companyName}، ${user.FirstName} ${user.LastName} 👋` 
    : `Welcome to ${companyName}, ${user.FirstName} ${user.LastName} 👋`;
    
  const subtitle = welcomeMessage;

  container.innerHTML = `
    <div class="fade-in space-y-6">
      
      <!-- Greeting Header -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100">${greeting}</h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">${subtitle}</p>
        </div>
        
        <div class="flex items-center gap-2 self-start md:self-auto">
          <button id="toggle-customizer" class="px-4 py-2 border border-brand-500 hover:bg-brand-500/5 text-brand-600 dark:text-brand-400 rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5">
            <i data-lucide="settings" class="w-4 h-4"></i>
            <span>${isAr ? 'تخصيص اللوحة' : 'Customize Board'}</span>
          </button>
          <button id="add-product-shortcut" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>${isAr ? 'إضافة منتج جديد' : 'New Product'}</span>
          </button>
          <button id="refresh-dashboard" class="p-2 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700 hover:bg-slate-50 dark:hover:bg-darkbg-700 text-slate-600 dark:text-gray-300 rounded-xl transition-colors">
            <i data-lucide="refresh-cw" class="w-4 h-4"></i>
          </button>
        </div>
      </div>

      <!-- Advanced Dashboard Customizer Builder Panel -->
      <div id="customizer-panel" class="hidden glass-card border-brand-500/20 bg-brand-500/5 dark:bg-brand-500/10 rounded-2xl p-5 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-200 dark:border-darkbg-700 pb-3">
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-200 flex items-center gap-2">
            <i data-lucide="layout-grid" class="w-5 h-5 text-brand-600"></i>
            <span>${isAr ? 'محرر لوحة القيادة التفاعلية' : 'Interactive Dashboard Designer'}</span>
          </h3>
          
          <div class="flex items-center gap-2">
            <label class="text-xs font-semibold text-slate-500">${isAr ? 'قوالب اللوحة الجاهزة:' : 'Board Presets:'}</label>
            <select id="preset-selector" class="px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700 text-slate-700 dark:text-gray-200 focus:outline-none">
              <option value="personal" ${layout.preset === 'personal' ? 'selected' : ''}>${isAr ? 'اللوحة الشخصية (الكل)' : 'Personal Dashboard (Show All)'}</option>
              <option value="kpi" ${layout.preset === 'kpi' ? 'selected' : ''}>${isAr ? 'لوحة الأداء المالي (KPI)' : 'KPI Dashboard (Core Metrics)'}</option>
              <option value="team" ${layout.preset === 'team' ? 'selected' : ''}>${isAr ? 'لوحة الفريق والمهام' : 'Team & Operations'}</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-gray-300 font-semibold cursor-pointer">
            <input type="checkbox" id="showSalesKpi" ${layout.showSalesKpi ? 'checked' : ''} class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500">
            <span>${isAr ? 'بطاقة المبيعات' : 'Sales KPI Card'}</span>
          </label>
          <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-gray-300 font-semibold cursor-pointer">
            <input type="checkbox" id="showOrdersKpi" ${layout.showOrdersKpi ? 'checked' : ''} class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500">
            <span>${isAr ? 'بطاقة الطلبات' : 'Orders KPI Card'}</span>
          </label>
          <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-gray-300 font-semibold cursor-pointer">
            <input type="checkbox" id="showFarmersKpi" ${layout.showFarmersKpi ? 'checked' : ''} class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500">
            <span>${isAr ? 'بطاقة العملاء' : 'Farmers KPI Card'}</span>
          </label>
          <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-gray-300 font-semibold cursor-pointer">
            <input type="checkbox" id="showWarningsKpi" ${layout.showWarningsKpi ? 'checked' : ''} class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500">
            <span>${isAr ? 'بطاقة تنبيهات المخزون' : 'Stock Warnings Card'}</span>
          </label>
          <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-gray-300 font-semibold cursor-pointer">
            <input type="checkbox" id="showGrowthChart" ${layout.showGrowthChart ? 'checked' : ''} class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500">
            <span>${isAr ? 'مخطط نمو الإيرادات' : 'Growth Line Chart'}</span>
          </label>
          <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-gray-300 font-semibold cursor-pointer">
            <input type="checkbox" id="showDonutChart" ${layout.showDonutChart ? 'checked' : ''} class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500">
            <span>${isAr ? 'مخطط توزيع الأصناف' : 'Category Donut Chart'}</span>
          </label>
          <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-gray-300 font-semibold cursor-pointer">
            <input type="checkbox" id="showOrdersTable" ${layout.showOrdersTable ? 'checked' : ''} class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500">
            <span>${isAr ? 'جدول أحدث المبيعات' : 'Recent Sales Table'}</span>
          </label>
          <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-gray-300 font-semibold cursor-pointer">
            <input type="checkbox" id="showStockTable" ${layout.showStockTable ? 'checked' : ''} class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500">
            <span>${isAr ? 'جدول المخزون الحرج' : 'Critical Stock Table'}</span>
          </label>
          <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-gray-300 font-semibold cursor-pointer">
            <input type="checkbox" id="showTasksList" ${layout.showTasksList ? 'checked' : ''} class="w-4 h-4 rounded text-brand-600 focus:ring-brand-500">
            <span>${isAr ? 'جدول زيارات ومهام البيطرة' : 'Ongoing Tasks Card'}</span>
          </label>
        </div>

        <div class="flex justify-end gap-2 pt-2 select-none">
          <button id="save-layout-btn" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors">
            ${isAr ? 'حفظ تصميم اللوحة' : 'Save Layout configuration'}
          </button>
        </div>
      </div>

      <!-- KPI Summary Cards Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <!-- KPI 1: Sales -->
        <div id="widget-sales-kpi" class="glass-card flex items-center justify-between ${layout.showSalesKpi ? '' : 'hidden'}">
          <div class="space-y-1.5">
            <span class="text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider">${salesText}</span>
            <h3 class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${formatCurrency(kpis.totalSales)}</h3>
            <span class="text-[10px] text-success font-semibold flex items-center gap-1">
              <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>
              <span>+${kpis.totalSalesChange}% ${isAr ? 'منذ الشهر الماضي' : 'vs last month'}</span>
            </span>
          </div>
          <div class="w-12 h-12 bg-success/10 text-success rounded-xl flex items-center justify-center">
            <i data-lucide="line-chart" class="w-6 h-6"></i>
          </div>
        </div>

        <!-- KPI 2: Active Orders -->
        <div id="widget-orders-kpi" class="glass-card flex items-center justify-between ${layout.showOrdersKpi ? '' : 'hidden'}">
          <div class="space-y-1.5">
            <span class="text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider">${ordersText}</span>
            <h3 class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${kpis.activeOrders}</h3>
            <span class="text-[10px] text-success font-semibold flex items-center gap-1">
              <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>
              <span>+${kpis.activeOrdersChange}% ${isAr ? 'زيادة في الطلبات' : 'increase'}</span>
            </span>
          </div>
          <div class="w-12 h-12 bg-brand-500/10 text-brand-500 rounded-xl flex items-center justify-center">
            <i data-lucide="shopping-cart" class="w-6 h-6"></i>
          </div>
        </div>

        <!-- KPI 3: Active Farmers -->
        <div id="widget-farmers-kpi" class="glass-card flex items-center justify-between ${layout.showFarmersKpi ? '' : 'hidden'}">
          <div class="space-y-1.5">
            <span class="text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider">${farmersText}</span>
            <h3 class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${kpis.activeFarmers}</h3>
            <span class="text-[10px] text-success font-semibold flex items-center gap-1">
              <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>
              <span>+${kpis.activeFarmersChange}% ${isAr ? 'عملاء جدد' : 'new users'}</span>
            </span>
          </div>
          <div class="w-12 h-12 bg-info/10 text-info rounded-xl flex items-center justify-center">
            <i data-lucide="users-2" class="w-6 h-6"></i>
          </div>
        </div>

        <!-- KPI 4: Stock Alerts -->
        <div id="widget-warnings-kpi" class="glass-card flex items-center justify-between ${layout.showWarningsKpi ? '' : 'hidden'}">
          <div class="space-y-1.5">
            <span class="text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider">${stockAlertsText}</span>
            <h3 class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${kpis.inventoryAlertsCount}</h3>
            <span class="text-[10px] text-danger font-semibold flex items-center gap-1">
              <i data-lucide="alert-triangle" class="w-3.5 h-3.5"></i>
              <span>${isAr ? 'تتطلب إعادة طلب فوراً' : 'requires reordering'}</span>
            </span>
          </div>
          <div class="w-12 h-12 bg-danger/10 text-danger rounded-xl flex items-center justify-center">
            <i data-lucide="package-search" class="w-6 h-6"></i>
          </div>
        </div>

      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Sales & Purchase Growth Line Chart (Pure SVG) -->
        <div id="widget-growth-chart" class="lg:col-span-2 glass-card flex flex-col ${layout.showGrowthChart ? '' : 'hidden'}">
          <div class="flex justify-between items-center mb-4">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'النمو المالي والشرائي للمؤسسة' : 'Financial Revenue & Purchase Growth'}</h4>
            <span class="text-[10px] bg-slate-100 dark:bg-darkbg-700 text-slate-500 dark:text-gray-300 px-2 py-0.5 rounded-lg">${isAr ? 'آخر 6 أشهر (SVG محلي)' : 'Last 6 Months (Native SVG)'}</span>
          </div>
          <div id="sales-growth-svg-container" class="flex-1 min-h-[260px] relative w-full h-full flex items-center justify-center">
            <!-- Injected by drawCharts -->
          </div>
        </div>

        <!-- Category Distribution Donut Chart (Pure SVG) -->
        <div id="widget-donut-chart" class="glass-card flex flex-col ${layout.showDonutChart ? '' : 'hidden'}">
          <div class="flex justify-between items-center mb-4">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'توزيع المواد حسب التصنيف' : 'Catalog Category Distribution'}</h4>
          </div>
          <div id="category-donut-svg-container" class="flex-1 min-h-[260px] flex items-center justify-center relative w-full h-full">
            <!-- Injected by drawCharts -->
          </div>
        </div>

      </div>

      <!-- Detailed Info Tables & Action Logs -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Table Widget: Recent Orders -->
        <div id="widget-orders-table" class="glass-card flex flex-col ${layout.showOrdersTable ? '' : 'hidden'}">
          <div class="flex justify-between items-center mb-3">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'آخر عمليات الشراء والطلبات' : 'Recent Sales Orders'}</h4>
            <button id="view-orders-link" class="text-[10px] text-brand-600 dark:text-brand-400 hover:underline font-semibold">${isAr ? 'عرض كافة الطلبات' : 'View all orders'}</button>
          </div>
          <div class="overflow-x-auto flex-1">
            <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
              <thead>
                <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold">
                  <th class="py-2.5">${isAr ? 'رقم الطلب' : 'Order ID'}</th>
                  <th class="py-2.5">${isAr ? 'العميل' : 'Customer'}</th>
                  <th class="py-2.5">${isAr ? 'المجموع' : 'Total'}</th>
                  <th class="py-2.5">${isAr ? 'تاريخ الطلب' : 'Date'}</th>
                  <th class="py-2.5">${isAr ? 'الحالة' : 'Status'}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/50">
                ${state.orders.slice(0, 4).map(o => {
                  let statusClass = "bg-warning/10 text-warning"; // Processing
                  let statusText = isAr ? "معالجة" : "Processing";
                  
                  if (o.Status === 4) {
                    statusClass = "bg-success/10 text-success";
                    statusText = isAr ? "مكتمل" : "Delivered";
                  } else if (o.Status === 1) {
                    statusClass = "bg-info/10 text-info";
                    statusText = isAr ? "قيد الانتظار" : "Pending";
                  } else if (o.Status === 5) {
                    statusClass = "bg-danger/10 text-danger";
                    statusText = isAr ? "ملغي" : "Cancelled";
                  }

                  return `
                    <tr class="text-slate-700 dark:text-gray-300 border-b border-gray-50 dark:border-darkbg-700/30 last:border-0">
                      <td class="py-3 font-semibold text-slate-800 dark:text-gray-100">#${o.OrderId}</td>
                      <td class="py-3 truncate max-w-[140px]" title="${o.CustomerName}">${o.CustomerName}</td>
                      <td class="py-3 font-bold">${formatCurrency(o.TotalAmount)}</td>
                      <td class="py-3 text-slate-400">${o.OrderDate}</td>
                      <td class="py-3">
                        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Inventory low stock warning panel -->
        <div id="widget-stock-table" class="glass-card flex flex-col ${layout.showStockTable ? '' : 'hidden'}">
          <div class="flex justify-between items-center mb-3">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'مستويات المخزون الحرجة والحرارة' : 'Critical Stock Alert Panel'}</h4>
            <button id="view-inventory-link" class="text-[10px] text-brand-600 dark:text-brand-400 hover:underline font-semibold">${isAr ? 'إجراء جرد مخزني' : 'Run inventory audit'}</button>
          </div>
          <div class="overflow-x-auto flex-1">
            <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
              <thead>
                <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold">
                  <th class="py-2.5">${isAr ? 'اسم الصنف' : 'Product'}</th>
                  <th class="py-2.5">${isAr ? 'المستودع' : 'Warehouse'}</th>
                  <th class="py-2.5 text-center">${isAr ? 'الكمية المتوفرة' : 'Available'}</th>
                  <th class="py-2.5 text-center">${isAr ? 'الكمية المحجوزة' : 'Reserved'}</th>
                  <th class="py-2.5">${isAr ? 'حالة المخزون' : 'Stock level'}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/50">
                ${state.inventory.map(inv => {
                  const isLow = inv.QuantityAvailable <= 20;
                  const barColor = isLow ? "bg-danger" : "bg-success";
                  const levelText = isLow ? (isAr ? 'منخفض حرج' : 'Low alert') : (isAr ? 'مستقر' : 'Healthy');

                  return `
                    <tr class="text-slate-700 dark:text-gray-300 border-b border-gray-50 dark:border-darkbg-700/30 last:border-0">
                      <td class="py-3 truncate max-w-[130px] font-medium text-slate-800 dark:text-gray-200" title="${inv.ProductName}">${inv.ProductName}</td>
                      <td class="py-3 text-slate-400">${inv.WarehouseId}</td>
                      <td class="py-3 text-center font-bold">${inv.QuantityAvailable}</td>
                      <td class="py-3 text-center text-slate-400">${inv.QuantityReserved}</td>
                      <td class="py-3">
                        <div class="flex items-center gap-2">
                          <div class="w-16 h-1.5 bg-gray-100 dark:bg-darkbg-700 rounded-full overflow-hidden hidden sm:block">
                            <div class="h-full ${barColor}" style="width: ${Math.min((inv.QuantityAvailable / 100) * 100, 100)}%"></div>
                          </div>
                          <span class="text-[9px] font-bold ${isLow ? 'text-danger' : 'text-success'}">${levelText}</span>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <!-- Live Tasks & Team Actions -->
      <div id="widget-tasks-list" class="glass-card ${layout.showTasksList ? '' : 'hidden'}">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200 mb-3">${isAr ? 'المهام والزيارات البيطرية الجارية' : 'Ongoing Veterinary Visits & Tasks'}</h4>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${state.tasks.map(t => {
            let badgeColor = "bg-warning/10 text-warning";
            let stateLabel = isAr ? "جاري العمل" : "In Progress";
            
            if (t.Status === 3) {
              badgeColor = "bg-success/10 text-success";
              stateLabel = isAr ? "مكتملة" : "Completed";
            } else if (t.Status === 1) {
              badgeColor = "bg-info/10 text-info";
              stateLabel = isAr ? "انتظار" : "Pending";
            }

            return `
              <div class="p-3 border border-gray-100 dark:border-darkbg-700/60 rounded-xl hover:border-brand-500 transition-colors flex flex-col justify-between h-28">
                <div class="flex justify-between items-start">
                  <span class="text-[9px] text-slate-400 font-semibold">${t.ProjectName}</span>
                  <span class="px-1.5 py-0.5 rounded text-[8px] font-bold ${badgeColor}">${stateLabel}</span>
                </div>
                <h5 class="text-xs font-bold text-slate-800 dark:text-gray-100 line-clamp-1 mt-1.5">${t.Title}</h5>
                <div class="flex items-center gap-1.5 text-[9px] text-slate-400 mt-2 border-t border-gray-50/50 dark:border-darkbg-700/30 pt-1.5">
                  <i data-lucide="user" class="w-3 h-3"></i>
                  <span>${t.AssignedTo}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

    </div>
  `;

  // Attach Builder panel toggle
  document.getElementById("toggle-customizer")?.addEventListener("click", () => {
    document.getElementById("customizer-panel")?.classList.toggle("hidden");
  });

  // Preset selector changes
  document.getElementById("preset-selector")?.addEventListener("change", (e) => {
    const val = e.target.value;
    const isKpi = val === 'kpi';
    const isTeam = val === 'team';
    
    document.getElementById("showSalesKpi").checked = !isTeam;
    document.getElementById("showOrdersKpi").checked = true;
    document.getElementById("showFarmersKpi").checked = !isTeam;
    document.getElementById("showWarningsKpi").checked = true;
    document.getElementById("showGrowthChart").checked = true;
    document.getElementById("showDonutChart").checked = !isTeam;
    document.getElementById("showOrdersTable").checked = !isKpi;
    document.getElementById("showStockTable").checked = true;
    document.getElementById("showTasksList").checked = !isKpi;
  });

  // Save layout configurations button
  document.getElementById("save-layout-btn")?.addEventListener("click", () => {
    const nextLayout = {
      preset: document.getElementById("preset-selector").value,
      showSalesKpi: document.getElementById("showSalesKpi").checked,
      showOrdersKpi: document.getElementById("showOrdersKpi").checked,
      showFarmersKpi: document.getElementById("showFarmersKpi").checked,
      showWarningsKpi: document.getElementById("showWarningsKpi").checked,
      showGrowthChart: document.getElementById("showGrowthChart").checked,
      showDonutChart: document.getElementById("showDonutChart").checked,
      showOrdersTable: document.getElementById("showOrdersTable").checked,
      showStockTable: document.getElementById("showStockTable").checked,
      showTasksList: document.getElementById("showTasksList").checked
    };
    
    localStorage.setItem('erp_dashboard_layout', JSON.stringify(nextLayout));
    window.showToast(isAr ? "تم حفظ وتطبيق التنسيق المخصص للوحة بنجاح!" : "Dashboard layout saved and compiled successfully!", "success");
    render();
  });

  // Attach dynamic shortcuts
  document.getElementById("add-product-shortcut")?.addEventListener("click", () => {
    import('../js/router.js').then(r => r.navigate('/products'));
  });

  document.getElementById("refresh-dashboard")?.addEventListener("click", () => {
    render();
  });

  document.getElementById("view-orders-link")?.addEventListener("click", () => {
    import('../js/router.js').then(r => r.navigate('/orders'));
  });

  document.getElementById("view-inventory-link")?.addEventListener("click", () => {
    import('../js/router.js').then(r => r.navigate('/inventory'));
  });

  // Render SVG charts
  drawCharts(state, isAr);

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function drawCharts(state, isAr) {
  const lineContainer = document.getElementById('sales-growth-svg-container');
  if (lineContainer) {
    lineContainer.innerHTML = generateLineChartSVG(state, isAr);
  }

  const donutContainer = document.getElementById('category-donut-svg-container');
  if (donutContainer) {
    donutContainer.innerHTML = generateDonutChartSVG(state, isAr);
  }
}

function generateLineChartSVG(state, isAr) {
  const kpis = state.dashboardKPIs.charts.salesGrowth;
  const labels = kpis.labels;
  const sales = kpis.sales;
  const purchases = kpis.purchases;

  const maxVal = Math.max(...sales, ...purchases) * 1.15;
  const minVal = 0;
  
  const width = 500;
  const height = 220;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const graphWidth = width - paddingLeft - paddingRight;
  const graphHeight = height - paddingTop - paddingBottom;

  const getX = (index) => paddingLeft + (index / (labels.length - 1)) * graphWidth;
  const getY = (val) => height - paddingBottom - ((val - minVal) / (maxVal - minVal)) * graphHeight;

  const salesPoints = sales.map((val, i) => ({ x: getX(i), y: getY(val) }));
  const purchasePoints = purchases.map((val, i) => ({ x: getX(i), y: getY(val) }));

  const salesPath = `M ${salesPoints.map(p => `${p.x} ${p.y}`).join(' L ')}`;
  const salesAreaPath = `${salesPath} L ${salesPoints[salesPoints.length - 1].x} ${height - paddingBottom} L ${salesPoints[0].x} ${height - paddingBottom} Z`;
  const purchasePath = `M ${purchasePoints.map(p => `${p.x} ${p.y}`).join(' L ')}`;

  // Y-axis gridlines & labels
  let yAxisHtml = "";
  for (let i = 0; i <= 4; i++) {
    const val = minVal + (i / 4) * (maxVal - minVal);
    const y = getY(val);
    const label = Math.round(val / 1000) + "k";
    yAxisHtml += `
      <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" stroke="currentColor" class="text-gray-100 dark:text-darkbg-700/60" stroke-dasharray="3 3" />
      <text x="${paddingLeft - 8}" y="${y + 3}" class="fill-slate-400 dark:fill-gray-500 font-cairo text-[9px]" text-anchor="end">${label}</text>
    `;
  }

  // X-axis labels & dots
  let xAxisHtml = "";
  let dotsHtml = "";
  labels.forEach((label, i) => {
    const x = getX(i);
    xAxisHtml += `
      <text x="${x}" y="${height - 10}" class="fill-slate-400 dark:fill-gray-500 font-cairo text-[10px]" text-anchor="middle">${label}</text>
    `;

    // Dots & Value Tooltips
    dotsHtml += `
      <!-- Sales dots -->
      <g class="group/dot">
        <circle cx="${salesPoints[i].x}" cy="${salesPoints[i].y}" r="4.5" class="fill-brand-500 dark:fill-brand-400 stroke-white dark:stroke-darkbg-800 cursor-pointer" stroke-width="1.5" />
        <rect x="${salesPoints[i].x - 30}" y="${salesPoints[i].y - 25}" width="60" height="18" rx="4" class="fill-slate-900 text-white opacity-0 group-hover/dot:opacity-100 pointer-events-none transition-opacity duration-200" />
        <text x="${salesPoints[i].x}" y="${salesPoints[i].y - 13}" class="fill-white font-cairo text-[9px] text-center font-bold opacity-0 group-hover/dot:opacity-100 pointer-events-none text-middle" text-anchor="middle">${sales[i].toLocaleString()}</text>
      </g>

      <!-- Purchase dots -->
      <g class="group/pdot">
        <circle cx="${purchasePoints[i].x}" cy="${purchasePoints[i].y}" r="3.5" class="fill-brand-600 dark:fill-brand-600 stroke-white dark:stroke-darkbg-800 cursor-pointer" stroke-width="1.5" />
        <rect x="${purchasePoints[i].x - 30}" y="${purchasePoints[i].y - 25}" width="60" height="18" rx="4" class="fill-slate-900 text-white opacity-0 group-hover/pdot:opacity-100 pointer-events-none transition-opacity duration-200" />
        <text x="${purchasePoints[i].x}" y="${purchasePoints[i].y - 13}" class="fill-white font-cairo text-[9px] text-center font-bold opacity-0 group-hover/pdot:opacity-100 pointer-events-none text-middle" text-anchor="middle">${purchases[i].toLocaleString()}</text>
      </g>
    `;
  });

  return `
    <svg viewBox="0 0 ${width} ${height}" class="w-full h-full text-gray-200 dark:text-gray-800" preserveAspectRatio="none">
      <defs>
        <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4EAA37" stop-opacity="0.18" />
          <stop offset="100%" stop-color="#4EAA37" stop-opacity="0.0" />
        </linearGradient>
      </defs>

      <!-- Grid lines -->
      ${yAxisHtml}

      <!-- Shaded sales area -->
      <path d="${salesAreaPath}" fill="url(#salesGrad)" />

      <!-- Growth paths -->
      <path d="${salesPath}" fill="none" stroke="#4EAA37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="${purchasePath}" fill="none" stroke="#0D522C" stroke-width="1.5" stroke-dasharray="4 4" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Bottom border line -->
      <line x1="${paddingLeft}" y1="${height - paddingBottom}" x2="${width - paddingRight}" y2="${height - paddingBottom}" stroke="currentColor" class="text-gray-300 dark:text-darkbg-700/60" stroke-width="1" />

      <!-- Labels -->
      ${xAxisHtml}

      <!-- Dots & Tooltips -->
      ${dotsHtml}
    </svg>
  `;
}

function generateDonutChartSVG(state, isAr) {
  const kpis = state.dashboardKPIs.charts.categoryDistribution;
  const labels = kpis.labels;
  const data = kpis.data;

  const colors = [
    '#0D522C', // primary brand dark green
    '#4EAA37', // secondary brand highlight green
    '#16a34a', // green
    '#eab308'  // yellow warning
  ];

  const r = 38;
  const cx = 80;
  const cy = 60;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * r; // ~238.76

  let currentOffset = 0;
  let circlesHtml = "";

  data.forEach((val, i) => {
    const percentage = val / 100;
    const length = percentage * circumference;
    const offset = -currentOffset;
    const strokeDash = `${length} ${circumference}`;

    circlesHtml += `
      <circle 
        cx="${cx}" 
        cy="${cy}" 
        r="${r}" 
        fill="none" 
        stroke="${colors[i % colors.length]}" 
        stroke-width="${strokeWidth}" 
        stroke-dasharray="${strokeDash}" 
        stroke-dashoffset="${offset}" 
        transform="rotate(-90 ${cx} ${cy})"
        class="transition-all duration-300 hover:opacity-80 cursor-pointer"
      />
    `;

    currentOffset += length;
  });

  // Generate legends
  let legendHtml = "";
  labels.forEach((label, i) => {
    legendHtml += `
      <div class="flex items-center gap-1.5 text-[10px] text-slate-600 dark:text-gray-300">
        <span class="w-2 h-2 rounded-full flex-shrink-0" style="background-color: ${colors[i % colors.length]}"></span>
        <span class="font-medium truncate max-w-[100px]">${label} (${data[i]}%)</span>
      </div>
    `;
  });

  return `
    <div class="flex flex-col items-center justify-between w-full h-full py-2">
      <div class="w-full flex-1 flex items-center justify-center min-h-[140px]">
        <svg viewBox="0 0 160 120" class="h-full" style="max-height: 150px;">
          <!-- Background track circle -->
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" class="text-gray-100 dark:text-darkbg-700/40" stroke-width="${strokeWidth}" />
          <!-- Slices -->
          ${circlesHtml}
          <!-- Central text title -->
          <text x="${cx}" y="${cy + 3}" class="fill-slate-800 dark:fill-gray-100 font-extrabold text-[9px]" text-anchor="middle">${isAr ? 'التصنيفات' : 'Categories'}</text>
        </svg>
      </div>
      <div class="grid grid-cols-2 gap-x-4 gap-y-2 w-full px-4 border-t border-gray-100 dark:border-darkbg-700/60 pt-3 mt-1">
        ${legendHtml}
      </div>
    </div>
  `;
}
