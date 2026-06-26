/* Reports & Analytics Page Module (reports.js) */

import { stateManager } from '../js/state.js';

let activeCategory = 'executive'; 
// 'executive', 'sales', 'purchases', 'inventory', 'accounting', 'crm', 'logistics', 'communication'

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';

  container.innerHTML = `
    <div class="fade-in space-y-4 print:p-0">
      
      <!-- Top header layout -->
      <div class="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 border-b border-gray-200 dark:border-darkbg-700/60 pb-4 print:hidden">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="bar-chart-3" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'التقارير الإدارية والتحليلات البيانية' : 'Executive Reports & Analytics'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'عرض مؤشرات الأداء الرئيسية للمبيعات والمخازن، مع توفير خيارات التصدير والطباعة.' : 'Consolidated business growth reports, audit ledgers and downloadable spreadsheets.'}
          </p>
        </div>

        <!-- Category switchers -->
        <div class="flex flex-wrap bg-slate-100 dark:bg-darkbg-900/40 p-1 rounded-xl text-xs border border-gray-100 dark:border-darkbg-700 select-none max-w-full overflow-x-auto gap-1">
          <button data-cat="executive" class="cat-tab px-3 py-1.5 rounded-lg transition-all ${activeCategory === 'executive' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'ملخص تنفيذي' : 'Executive'}</button>
          <button data-cat="sales" class="cat-tab px-3 py-1.5 rounded-lg transition-all ${activeCategory === 'sales' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'المبيعات' : 'Sales'}</button>
          <button data-cat="purchases" class="cat-tab px-3 py-1.5 rounded-lg transition-all ${activeCategory === 'purchases' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'المشتريات' : 'Purchases'}</button>
          <button data-cat="inventory" class="cat-tab px-3 py-1.5 rounded-lg transition-all ${activeCategory === 'inventory' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'المخزون' : 'Inventory'}</button>
          <button data-cat="accounting" class="cat-tab px-3 py-1.5 rounded-lg transition-all ${activeCategory === 'accounting' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'الحسابات' : 'Accounting'}</button>
          <button data-cat="crm" class="cat-tab px-3 py-1.5 rounded-lg transition-all ${activeCategory === 'crm' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'العملاء CRM' : 'CRM'}</button>
          <button data-cat="logistics" class="cat-tab px-3 py-1.5 rounded-lg transition-all ${activeCategory === 'logistics' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'اللوجستيات' : 'Logistics'}</button>
          <button data-cat="communication" class="cat-tab px-3 py-1.5 rounded-lg transition-all ${activeCategory === 'communication' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'الاتصال' : 'Communication'}</button>
        </div>
      </div>

      <!-- Main report content workspace -->
      <div id="reports-workspace" class="space-y-4"></div>

    </div>
  `;

  // Bind tab buttons
  container.querySelectorAll(".cat-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-cat");
      render();
    });
  });

  renderCategoryContent(isAr);

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderCategoryContent(isAr) {
  const ws = document.getElementById("reports-workspace");
  if (!ws) return;

  const state = stateManager.getState();

  // Export center template helper
  const getExportHeader = (title) => `
    <div class="flex flex-col sm:flex-row justify-between sm:items-center border-b border-gray-100 dark:border-darkbg-700/60 pb-3 gap-2 print:hidden select-none">
      <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100">${title}</h4>
      <div class="flex flex-wrap gap-1.5">
        <button class="export-btn px-2.5 py-1 bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700 hover:bg-slate-100 rounded-lg text-[10px] font-bold text-slate-600 dark:text-gray-300 flex items-center gap-1" data-format="CSV">
          <i data-lucide="download" class="w-3 h-3"></i> <span>CSV</span>
        </button>
        <button class="export-btn px-2.5 py-1 bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700 hover:bg-slate-100 rounded-lg text-[10px] font-bold text-slate-600 dark:text-gray-300 flex items-center gap-1" data-format="Excel">
          <i data-lucide="sheet" class="w-3 h-3"></i> <span>Excel</span>
        </button>
        <button class="export-btn px-2.5 py-1 bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700 hover:bg-slate-100 rounded-lg text-[10px] font-bold text-slate-600 dark:text-gray-300 flex items-center gap-1" data-format="PDF">
          <i data-lucide="file-text" class="w-3 h-3"></i> <span>PDF</span>
        </button>
        <button class="export-btn px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-[10px] font-bold flex items-center gap-1" data-format="print">
          <i data-lucide="printer" class="w-3 h-3"></i> <span>${isAr ? 'طباعة مخصصة' : 'Print friendly'}</span>
        </button>
      </div>
    </div>
  `;

  if (activeCategory === 'executive') {
    ws.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left summary details -->
        <div class="lg:col-span-2 glass-card space-y-4">
          ${getExportHeader(isAr ? 'تقرير ملخص الأداء التنفيذي المالي' : 'Executive Business Growth Summary')}
          
          <div class="space-y-4 text-xs font-medium text-slate-700 dark:text-gray-200 leading-relaxed">
            <p>${isAr ? 'يستعرض هذا التقرير الأداء العام للمبيعات، إشغال المخزون، ونشاط الفحوصات البيطرية في الفروع.' : 'This report summarizes group-level operational progress, covering sales, storage capacity utilization, and vet checkups.'}</p>
            
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div class="p-3 bg-slate-50 dark:bg-darkbg-900/40 border border-gray-100 dark:border-darkbg-700/40 rounded-xl space-y-1">
                <span class="text-slate-400 block text-[9px]">${isAr ? 'المبيعات الإجمالية:' : 'Total Group Sales:'}</span>
                <span class="text-sm font-extrabold text-brand-600 dark:text-brand-400">${state.dashboardKPIs.totalSales.toLocaleString()} SAR</span>
              </div>
              <div class="p-3 bg-slate-50 dark:bg-darkbg-900/40 border border-gray-100 dark:border-darkbg-700/40 rounded-xl space-y-1">
                <span class="text-slate-400 block text-[9px]">${isAr ? 'الطلبات النشطة:' : 'Total Active Orders:'}</span>
                <span class="text-sm font-extrabold text-slate-700 dark:text-gray-300">${state.dashboardKPIs.activeOrders}</span>
              </div>
              <div class="p-3 bg-slate-50 dark:bg-darkbg-900/40 border border-gray-100 dark:border-darkbg-700/40 rounded-xl space-y-1">
                <span class="text-slate-400 block text-[9px]">${isAr ? 'المزارعين والعملاء:' : 'Active Farmers CRM:'}</span>
                <span class="text-sm font-extrabold text-success">${state.dashboardKPIs.activeFarmers}</span>
              </div>
            </div>

            <!-- Extra table -->
            <div class="border border-gray-100 dark:border-darkbg-700/60 rounded-xl overflow-hidden mt-4">
              <table class="w-full text-right rtl:text-right ltr:text-left text-[11px]" id="report-table">
                <thead>
                  <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-semibold border-b border-gray-100 dark:border-darkbg-700">
                    <th class="p-3">${isAr ? 'مؤشر الأداء' : 'KPI Category'}</th>
                    <th class="p-3 text-center">${isAr ? 'النسبة / القيمة' : 'Current Value'}</th>
                    <th class="p-3 text-center">${isAr ? 'النمو الشهري' : 'MoM Growth'}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/40 text-slate-700 dark:text-gray-300">
                  <tr>
                    <td class="p-3 font-semibold">${isAr ? 'مبيعات الأسمدة' : 'Fertilizer Revenue'}</td>
                    <td class="p-3 text-center">620,000 SAR</td>
                    <td class="p-3 text-center text-success font-semibold">+14.2%</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-semibold">${isAr ? 'أدوية ولقاحات بيطرية' : 'Clinic Sales'}</td>
                    <td class="p-3 text-center">380,500 SAR</td>
                    <td class="p-3 text-center text-success font-semibold">+8.5%</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-semibold">${isAr ? 'مستشعرات الرطوبة IoT' : 'Smart Agriculture Devices'}</td>
                    <td class="p-3 text-center">240,000 SAR</td>
                    <td class="p-3 text-center text-danger font-semibold">-2.1%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Right charts block -->
        <div class="glass-card space-y-4 print:hidden">
          <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 pb-2">${isAr ? 'معدلات النمو المالي' : 'Monthly Performance Trends'}</h4>
          <div class="relative w-full h-44 flex items-center justify-center bg-slate-50 dark:bg-darkbg-900/40 rounded-xl overflow-hidden">
            <svg viewBox="0 0 100 50" class="w-full h-full text-brand-600 fill-current opacity-10">
              <path d="M 0 50 Q 25 30 50 15 T 100 5 L 100 50 L 0 50 Z"/>
            </svg>
            <span class="absolute text-brand-600 font-extrabold text-xs font-mono">+12.5% vs Q1</span>
          </div>
        </div>

      </div>
    `;
  } else if (activeCategory === 'sales') {
    ws.innerHTML = `
      <div class="glass-card space-y-4">
        ${getExportHeader(isAr ? 'تقرير تفاصيل مبيعات المنتجات والفواتير' : 'Sales Orders & Invoicing Audit Report')}
        
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs" id="report-table">
            <thead>
              <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-semibold border-b border-gray-100 dark:border-darkbg-700">
                <th class="p-3">${isAr ? 'العميل' : 'Customer'}</th>
                <th class="p-3">${isAr ? 'رقم الطلب' : 'Sales Order ID'}</th>
                <th class="p-3">${isAr ? 'التاريخ' : 'Date'}</th>
                <th class="p-3 text-center">${isAr ? 'المجموع' : 'Total'}</th>
                <th class="p-3 text-center">${isAr ? 'الحالة' : 'Status'}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/40 text-slate-700 dark:text-gray-300">
              ${(state.salesOrders || []).map(so => `
                <tr>
                  <td class="p-3 font-semibold">${so.CustomerName}</td>
                  <td class="p-3 font-mono">${so.SalesOrderId}</td>
                  <td class="p-3 text-slate-400">${so.Date}</td>
                  <td class="p-3 text-center font-bold">${so.TotalAmount.toLocaleString()} SAR</td>
                  <td class="p-3 text-center">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${so.Status === 4 ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}">
                      ${so.Status === 4 ? (isAr ? 'مكتمل' : 'Delivered') : (isAr ? 'قيد المعالجة' : 'Processing')}
                    </span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (activeCategory === 'purchases') {
    ws.innerHTML = `
      <div class="glass-card space-y-4">
        ${getExportHeader(isAr ? 'تقرير المشتريات وعقود التوريد الخارجية' : 'Purchase Orders & Supplier replenishment')}
        
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs" id="report-table">
            <thead>
              <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-semibold border-b border-gray-100 dark:border-darkbg-700">
                <th class="p-3">${isAr ? 'المورد' : 'Supplier'}</th>
                <th class="p-3">${isAr ? 'الرقم المرجعي' : 'PO ID'}</th>
                <th class="p-3">${isAr ? 'التاريخ' : 'Date'}</th>
                <th class="p-3 text-center">${isAr ? 'المجموع' : 'Total'}</th>
                <th class="p-3 text-center">${isAr ? 'حالة التوريد' : 'Status'}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/40 text-slate-700 dark:text-gray-300">
              ${(state.purchaseOrders || []).map(po => `
                <tr>
                  <td class="p-3 font-semibold">${po.SupplierName}</td>
                  <td class="p-3 font-mono">${po.PurchaseOrderId}</td>
                  <td class="p-3 text-slate-400">${po.Date}</td>
                  <td class="p-3 text-center font-bold">${po.TotalAmount.toLocaleString()} SAR</td>
                  <td class="p-3 text-center">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${po.Status === 4 ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}">
                      ${po.Status === 4 ? (isAr ? 'مستلم' : 'Received') : (isAr ? 'قيد الشحن' : 'Shipped')}
                    </span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (activeCategory === 'inventory') {
    ws.innerHTML = `
      <div class="glass-card space-y-4">
        ${getExportHeader(isAr ? 'تقرير حالة جرد المخزون والتخزين الجغرافي' : 'Inventory Stock Audit & Storage Distribution')}
        
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs" id="report-table">
            <thead>
              <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-semibold border-b border-gray-100 dark:border-darkbg-700">
                <th class="p-3">${isAr ? 'الصنف' : 'Product'}</th>
                <th class="p-3">${isAr ? 'المستودع' : 'Warehouse Code'}</th>
                <th class="p-3 text-center">${isAr ? 'المتاح في الرف' : 'Available'}</th>
                <th class="p-3 text-center">${isAr ? 'المحجوز للشحن' : 'Reserved'}</th>
                <th class="p-3 text-center">${isAr ? 'الوضع الإجمالي' : 'Status'}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/40 text-slate-700 dark:text-gray-300">
              ${(state.inventory || []).map(inv => {
                const isLow = inv.QuantityAvailable <= 20;
                return `
                  <tr>
                    <td class="p-3 font-semibold">${inv.ProductName}</td>
                    <td class="p-3 font-mono">${inv.WarehouseId}</td>
                    <td class="p-3 text-center font-bold">${inv.QuantityAvailable}</td>
                    <td class="p-3 text-center text-slate-400">${inv.QuantityReserved}</td>
                    <td class="p-3 text-center">
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold ${isLow ? 'bg-danger/10 text-danger animate-pulse' : 'bg-success/10 text-success'}">
                        ${isLow ? (isAr ? 'منخفض حرج' : 'Low level') : (isAr ? 'مستقر' : 'Stable')}
                      </span>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (activeCategory === 'accounting') {
    ws.innerHTML = `
      <div class="glass-card space-y-4">
        ${getExportHeader(isAr ? 'تقرير الحسابات العامة وقيود اليومية Balanced JV' : 'Accounting Trial Balance & Financial Journals')}
        
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs" id="report-table">
            <thead>
              <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-semibold border-b border-gray-100 dark:border-darkbg-700">
                <th class="p-3">${isAr ? 'رقم القيد' : 'JV Entry No'}</th>
                <th class="p-3">${isAr ? 'البيان' : 'Description'}</th>
                <th class="p-3">${isAr ? 'التاريخ' : 'Date'}</th>
                <th class="p-3 text-center">${isAr ? 'حالة الترحيل' : 'Status'}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/40 text-slate-700 dark:text-gray-300">
              ${(state.recentJournalEntries || []).map(je => `
                <tr>
                  <td class="p-3 font-mono font-semibold">${je.EntryNumber}</td>
                  <td class="p-3 text-slate-600 dark:text-gray-400">${je.Description}</td>
                  <td class="p-3 text-slate-400">${je.EntryDate}</td>
                  <td class="p-3 text-center">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${je.Status === 2 ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}">
                      ${je.Status === 2 ? (isAr ? 'مرحل' : 'Posted') : (isAr ? 'مسودة' : 'Draft')}
                    </span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (activeCategory === 'crm') {
    ws.innerHTML = `
      <div class="glass-card space-y-4">
        ${getExportHeader(isAr ? 'تحليلات سلوك العملاء وفئات الولاء' : 'Farmers Loyalty Tiers & Segment Analysis')}
        
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs" id="report-table">
            <thead>
              <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-semibold border-b border-gray-100 dark:border-darkbg-700">
                <th class="p-3">${isAr ? 'المزارع' : 'Customer Name'}</th>
                <th class="p-3">${isAr ? 'الشريحة' : 'Segment'}</th>
                <th class="p-3 text-center">${isAr ? 'نقاط الولاء' : 'Loyalty Points'}</th>
                <th class="p-3 text-center">${isAr ? 'المشتريات الإجمالية' : 'Total Spent'}</th>
                <th class="p-3 text-center">${isAr ? 'الدرجة' : 'Tier'}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/40 text-slate-700 dark:text-gray-300">
              ${(state.customers || []).map(cust => `
                <tr>
                  <td class="p-3 font-semibold">${cust.Name}</td>
                  <td class="p-3 text-slate-500">${cust.Segment}</td>
                  <td class="p-3 text-center font-bold text-brand-600 dark:text-brand-400">${cust.LoyaltyPoints}</td>
                  <td class="p-3 text-center font-extrabold text-slate-800 dark:text-gray-200">${cust.TotalSpent.toLocaleString()} SAR</td>
                  <td class="p-3 text-center">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-darkbg-900 text-slate-700 dark:text-gray-300">
                      ${cust.LoyaltyTier}
                    </span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (activeCategory === 'logistics') {
    ws.innerHTML = `
      <div class="glass-card space-y-4">
        ${getExportHeader(isAr ? 'تحليلات تكاليف التوزيع والشحن اللوجستي' : 'Logistics Costs & Driver Delivery Profits')}
        
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs" id="report-table">
            <thead>
              <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-semibold border-b border-gray-100 dark:border-darkbg-700">
                <th class="p-3">${isAr ? 'اسم السائق' : 'Driver Name'}</th>
                <th class="p-3">${isAr ? 'رقم الشحنة' : 'Shipment ID'}</th>
                <th class="p-3 text-center">${isAr ? 'رسوم الشحن' : 'Delivery Fee'}</th>
                <th class="p-3 text-center">${isAr ? 'تكلفة المحروقات' : 'Fuel Cost'}</th>
                <th class="p-3 text-center">${isAr ? 'صافي الربح' : 'Net Profit'}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/40 text-slate-700 dark:text-gray-300">
              ${(state.shipments || []).map(ship => `
                <tr>
                  <td class="p-3 font-semibold">${ship.DriverName}</td>
                  <td class="p-3 font-mono">${ship.ShipmentId}</td>
                  <td class="p-3 text-center font-bold text-brand-600">${ship.DeliveryCharges} SAR</td>
                  <td class="p-3 text-center text-danger font-mono">${ship.Cost} SAR</td>
                  <td class="p-3 text-center text-success font-extrabold">${ship.Profit} SAR</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (activeCategory === 'communication') {
    ws.innerHTML = `
      <div class="glass-card space-y-4">
        ${getExportHeader(isAr ? 'تقرير مؤشرات الاتصال والرد التلقائي Meta' : 'Meta Channels (WhatsApp/Messenger) Chat logs')}
        
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs" id="report-table">
            <thead>
              <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-semibold border-b border-gray-100 dark:border-darkbg-700">
                <th class="p-3">${isAr ? 'اسم العميل' : 'Sender Name'}</th>
                <th class="p-3">${isAr ? 'القناة' : 'Platform'}</th>
                <th class="p-3">${isAr ? 'آخر رسالة' : 'Last message snippet'}</th>
                <th class="p-3 text-center">${isAr ? 'الحالة' : 'Read status'}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/40 text-slate-700 dark:text-gray-300">
              ${(state.communicationThreads || []).map(t => `
                <tr>
                  <td class="p-3 font-semibold">${t.SenderName}</td>
                  <td class="p-3 font-mono text-brand-500">${t.Platform}</td>
                  <td class="p-3 truncate max-w-[200px]" title="${t.LastMessage}">${t.LastMessage}</td>
                  <td class="p-3 text-center">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${t.Unread ? 'bg-danger/10 text-danger' : 'bg-slate-100 text-slate-500'}">
                      ${t.Unread ? (isAr ? 'غير مقروء' : 'Unread') : (isAr ? 'مقروء' : 'Read')}
                    </span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Bind Export Center handlers
  ws.querySelectorAll(".export-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const format = btn.getAttribute("data-format");
      
      if (format === 'print') {
        // Trigger clean print layout friendly mode
        window.print();
        return;
      }

      if (format === 'CSV' || format === 'Excel') {
        // Generate actual CSV data in browser
        const table = document.getElementById("report-table");
        if (!table) return;

        let csvContent = "";
        const rows = table.querySelectorAll("tr");
        rows.forEach(row => {
          const cols = row.querySelectorAll("th, td");
          const rowData = [];
          cols.forEach(col => {
            // strip tags and clean whitespace
            let text = col.innerText.replace(/(\r\n|\n|\r)/gm, "").trim();
            text = text.replace(/"/g, '""'); // double quotes escaping
            rowData.push(`"${text}"`);
          });
          csvContent += rowData.join(",") + "\r\n";
        });

        // Create Blob and download
        const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `agrivet_report_${activeCategory}_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        window.showToast(isAr 
          ? `تم توليد وتنزيل تقرير (${activeCategory}) بصيغة (${format})!` 
          : `Generated and compiled (${activeCategory}) spreadsheet table downloaded!`, "success");
      } else {
        // PDF Simulation
        window.showToast(isAr 
          ? `تم توليد ملف PDF لتقرير (${activeCategory}) بنجاح!` 
          : `Compiled print-ready PDF for report (${activeCategory}).`, "success");
      }
    });
  });
}
