/* Sales Page Module (sales.js) covering Quotations, Sales Orders, Invoices, Returns, and Promotions */

import { stateManager } from '../js/state.js';

let activeTab = 'pos'; // Default tab

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';

  container.innerHTML = `
    <div class="fade-in space-y-6">
      
      <!-- Top header area -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100">
            ${isAr ? 'مركز المبيعات والفوترة الضريبية (Sales Center)' : 'Sales ERP & Cashier POS Workspace'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'نقطة بيع سريعة، إدارة عروض الأسعار، أوامر التوريد، الفواتير الضريبية، ومرتجع المبيعات.' : 'Fast POS cashier screen, seed/fertilizer quotations, orders, tax invoices, and customer returns.'}
          </p>
        </div>
      </div>

      <!-- Tab Navigation -->
      <div class="flex border-b border-gray-100 dark:border-darkbg-700/80 overflow-x-auto gap-2">
        <button id="tab-btn-pos" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="monitor" class="w-4 h-4"></i>
          <span>${isAr ? 'نقطة البيع (الكاشير)' : 'POS Cashier'}</span>
        </button>
        <button id="tab-btn-sales-dashboard" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="bar-chart-3" class="w-4 h-4"></i>
          <span>${isAr ? 'لوحة المبيعات' : 'Sales Dashboard'}</span>
        </button>
        <button id="tab-btn-quotations" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="file-text" class="w-4 h-4"></i>
          <span>${isAr ? 'عروض الأسعار' : 'Quotations'}</span>
        </button>
        <button id="tab-btn-orders" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="shopping-cart" class="w-4 h-4"></i>
          <span>${isAr ? 'أوامر المبيعات' : 'Sales Orders'}</span>
        </button>
        <button id="tab-btn-invoices" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="receipt" class="w-4 h-4"></i>
          <span>${isAr ? 'الفواتير الضريبية (VAT)' : 'Invoices & Tax'}</span>
        </button>
        <button id="tab-btn-returns" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="undo-2" class="w-4 h-4"></i>
          <span>${isAr ? 'مرتجع المبيعات' : 'Sales Returns'}</span>
        </button>
        <button id="tab-btn-promos" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="percent" class="w-4 h-4"></i>
          <span>${isAr ? 'الخصومات والعروض' : 'Discounts & Promos'}</span>
        </button>
      </div>

      <!-- Tab Content Box -->
      <div id="sales-tab-content" class="space-y-6">
        <!-- Loaded dynamically -->
      </div>

    </div>
  `;

  initTabsLogic(isAr);
}

function initTabsLogic(isAr) {
  const switchTab = (tabName) => {
    activeTab = tabName;
    
    const tabs = ['pos', 'sales-dashboard', 'quotations', 'orders', 'invoices', 'returns', 'promos'];
    tabs.forEach(t => {
      const btn = document.getElementById(`tab-btn-${t}`);
      if (!btn) return;
      if (t === tabName) {
        btn.classList.add("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
        btn.classList.remove("border-transparent", "text-slate-500", "dark:text-gray-400");
      } else {
        btn.classList.remove("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
        btn.classList.add("border-transparent", "text-slate-500", "dark:text-gray-400");
      }
    });

    renderTabContent(isAr);
  };

  document.getElementById("tab-btn-pos")?.addEventListener("click", () => switchTab('pos'));
  document.getElementById("tab-btn-sales-dashboard")?.addEventListener("click", () => switchTab('sales-dashboard'));
  document.getElementById("tab-btn-quotations")?.addEventListener("click", () => switchTab('quotations'));
  document.getElementById("tab-btn-orders")?.addEventListener("click", () => switchTab('orders'));
  document.getElementById("tab-btn-invoices")?.addEventListener("click", () => switchTab('invoices'));
  document.getElementById("tab-btn-returns")?.addEventListener("click", () => switchTab('returns'));
  document.getElementById("tab-btn-promos")?.addEventListener("click", () => switchTab('promos'));

  switchTab(activeTab);
}

function renderTabContent(isAr) {
  const contentEl = document.getElementById("sales-tab-content");
  if (!contentEl) return;

  if (activeTab === 'pos') {
    renderPOSContent(contentEl, isAr);
  } else if (activeTab === 'sales-dashboard') {
    renderSalesDashboardContent(contentEl, isAr);
  } else if (activeTab === 'quotations') {
    renderQuotationsContent(contentEl, isAr);
  } else if (activeTab === 'orders') {
    renderOrdersContent(contentEl, isAr);
  } else if (activeTab === 'invoices') {
    renderInvoicesContent(contentEl, isAr);
  } else if (activeTab === 'returns') {
    renderReturnsContent(contentEl, isAr);
  } else if (activeTab === 'promos') {
    renderPromosContent(contentEl, isAr);
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* Helper function to calculate items profit & margin */
function calculateFinancials(items) {
  let totalCost = 0;
  let totalSale = 0;
  
  items.forEach(item => {
    const cost = item.CostPrice || (item.UnitPrice * 0.7); // Fallback cost to 70% of unit price
    totalCost += cost * item.Quantity;
    totalSale += item.UnitPrice * item.Quantity;
  });

  const grossProfit = totalSale - totalCost;
  const margin = totalSale > 0 ? (grossProfit / totalSale) * 100 : 0;
  const vat = totalSale * 0.15; // 15% Standard VAT
  const totalWithVat = totalSale + vat;

  return { totalCost, totalSale, grossProfit, margin, vat, totalWithVat };
}

/* =========================================================================
   1. Quotations Sub-Module
   ========================================================================= */
function renderQuotationsContent(container, isAr) {
  const state = stateManager.getState();
  const quotations = state.quotations || [];

  container.innerHTML = `
    <!-- Stats Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'عروض الأسعار المفتوحة' : 'Total Quotations'}</span>
        <span id="q-total" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'العروض المقبولة' : 'Accepted Quotations'}</span>
        <span id="q-accepted" class="text-lg font-extrabold text-success">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'القيمة الإجمالية المتوقعة' : 'Potential Value'}</span>
        <span id="q-value" class="text-lg font-extrabold text-brand-500">0 SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'متوسط الهامش الربحي' : 'Avg Margin Analysis'}</span>
        <span id="q-avg-margin" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0%</span>
      </div>
    </div>

    <!-- Actions Bar -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="q-search" 
          type="text" 
          placeholder="${isAr ? 'البحث باسم العميل أو العرض...' : 'Search customer or quotation...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <select id="q-status-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
          <option value="1">${isAr ? 'مسودة' : 'Draft'}</option>
          <option value="2">${isAr ? 'مرسل' : 'Sent'}</option>
          <option value="3">${isAr ? 'مقبول' : 'Accepted'}</option>
          <option value="4">${isAr ? 'منتهي الصلاحية' : 'Expired'}</option>
        </select>

        <button id="open-add-q-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إنشاء عرض سعر' : 'Create Quotation'}</span>
        </button>
      </div>
    </div>

    <!-- Quotations Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم العرض' : 'Quotation ID'}</th>
              <th class="p-3.5">${isAr ? 'اسم العميل' : 'Customer Name'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الإصدار' : 'Issue Date'}</th>
              <th class="p-3.5 text-center">${isAr ? 'عدد البنود' : 'Items'}</th>
              <th class="p-3.5 text-center">${isAr ? 'هامش الربح (Margin)' : 'Profit Margin'}</th>
              <th class="p-3.5 text-center">${isAr ? 'القيمة (غير شاملة VAT)' : 'Total Excl. VAT'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="q-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Create/Edit Quotation Modal -->
    <div id="q-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h3 id="q-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-q-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        
        <form id="q-form" class="space-y-4 text-xs">
          <input type="hidden" name="quotationId">
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'العميل *' : 'Customer *'}</label>
            <select name="customerName" required class="form-input text-xs">
              ${state.customers.map(c => `<option value="${c.Name}">${c.Name}</option>`).join("")}
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'التاريخ *' : 'Date *'}</label>
              <input type="date" name="date" required class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة العرض' : 'Quotation Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="1">${isAr ? 'مسودة' : 'Draft'}</option>
                <option value="2">${isAr ? 'مرسل للعميل' : 'Sent'}</option>
                <option value="3">${isAr ? 'مقبول ومعتمد' : 'Accepted'}</option>
                <option value="4">${isAr ? 'ملغي / منتهي' : 'Expired'}</option>
              </select>
            </div>
          </div>

          <!-- Product item input -->
          <div class="p-3 bg-slate-50 dark:bg-darkbg-900 rounded-xl space-y-3">
            <span class="font-bold text-[10px] text-brand-600 dark:text-brand-400 block uppercase">${isAr ? 'البند والكمية المسعرة' : 'Product & Pricing Item'}</span>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'المنتج *' : 'Product *'}</label>
              <select id="q-item-product" class="form-input text-xs">
                ${state.products.map(p => `<option value="${p.Name}" data-price="${p.SalePrice}" data-cost="${p.PurchasePrice}">${p.Name} (${p.SalePrice} SAR)</option>`).join("")}
              </select>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'الكمية المطلوبة *' : 'Quantity *'}</label>
                <input type="number" id="q-item-qty" value="10" min="1" class="form-input text-xs">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'سعر الوحدة بالريال *' : 'Unit Price *'}</label>
                <input type="number" id="q-item-price" value="120" min="1" class="form-input text-xs">
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
            <button type="button" id="cancel-q-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ العرض' : 'Save Quotation'}</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Quotation Details View Modal -->
    <div id="q-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-start">
          <div>
            <h4 id="det-q-id" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="det-q-date" class="text-[10px] text-slate-400 font-mono"></span>
          </div>
          <span id="det-q-status" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
        </div>

        <div class="space-y-2 text-xs text-slate-600 dark:text-gray-300">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'العميل المستهدف:' : 'Customer Name:'}</span>
            <span id="det-q-customer" class="font-semibold text-slate-700 dark:text-gray-200"></span>
          </div>
          
          <div class="space-y-1">
            <span class="text-slate-400 block">${isAr ? 'البنود المسعرة:' : 'Quoted Items:'}</span>
            <div id="det-q-items-list" class="p-2 bg-slate-50 dark:bg-darkbg-900 rounded-lg space-y-1.5 border border-gray-100 dark:border-darkbg-700/60 font-mono text-[10px]"></div>
          </div>

          <!-- Financial Intelligence Card -->
          <div class="p-3 bg-brand-600/5 border border-brand-600/20 rounded-xl space-y-2">
            <span class="font-bold text-[10px] text-brand-600 dark:text-brand-400 flex items-center gap-1">
              <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>
              <span>${isAr ? 'التحليلات المالية والربحية' : 'Financial Intelligence & Margin'}</span>
            </span>
            <div class="grid grid-cols-2 gap-2 text-[10px]">
              <div>
                <span class="text-slate-400 block">${isAr ? 'إجمالي التكاليف (COGS):' : 'Estimated Cost (COGS):'}</span>
                <span id="det-q-cost" class="font-bold text-slate-700 dark:text-gray-300">0 SAR</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'صافي الربح المتوقع:' : 'Net Gross Profit:'}</span>
                <span id="det-q-profit" class="font-bold text-success">0 SAR</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'هامش الربح المستهدف:' : 'Target Gross Margin:'}</span>
                <span id="det-q-margin" class="font-bold text-brand-600 dark:text-brand-400">0%</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'ضريبة القيمة المضافة (15%):' : 'Estimated 15% VAT:'}</span>
                <span id="det-q-vat" class="font-bold text-slate-700 dark:text-gray-300">0 SAR</span>
              </div>
            </div>
            <div class="border-t border-brand-600/10 pt-2 flex justify-between font-bold text-xs text-brand-600 dark:text-brand-400">
              <span>${isAr ? 'المجموع النهائي شامل الضريبة:' : 'Total Value Incl. VAT:'}</span>
              <span id="det-q-total-vat">0 SAR</span>
            </div>
          </div>
        </div>

        <div class="flex gap-2 pt-2">
          <button id="convert-to-so-btn" class="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5">
            <i data-lucide="check-square" class="w-4 h-4"></i>
            <span>${isAr ? 'تحويل لأمر مبيعات' : 'Convert to Order'}</span>
          </button>
          <button id="close-q-details-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold">${isAr ? 'إغلاق' : 'Close'}</button>
        </div>
      </div>
    </div>
  `;

  // Calculate summary metrics
  const totalCount = quotations.length;
  const acceptedCount = quotations.filter(q => q.Status === 3).length;
  
  let potentialSum = 0;
  let totalCostSum = 0;
  
  quotations.forEach(q => {
    const fin = calculateFinancials(q.Items);
    potentialSum += fin.totalSale;
    totalCostSum += fin.totalCost;
  });

  const avgMargin = potentialSum > 0 ? ((potentialSum - totalCostSum) / potentialSum) * 100 : 0;

  document.getElementById("q-total").textContent = totalCount;
  document.getElementById("q-accepted").textContent = acceptedCount;
  document.getElementById("q-value").textContent = `${potentialSum.toLocaleString()} SAR`;
  document.getElementById("q-avg-margin").textContent = `${avgMargin.toFixed(1)}%`;

  // Render Table
  const drawQuotationsTable = () => {
    const tableBody = document.getElementById("q-table-body");
    if (!tableBody) return;

    const query = document.getElementById("q-search")?.value.toLowerCase().trim() || "";
    const filterStatus = document.getElementById("q-status-filter")?.value || "";

    const filtered = quotations.filter(q => {
      const matchesSearch = q.QuotationId.toLowerCase().includes(query) || q.CustomerName.toLowerCase().includes(query);
      const matchesStatus = filterStatus === "" ? true : q.Status === parseInt(filterStatus);
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد عروض أسعار تطابق التصفية.' : 'No quotations matched.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(q => {
      const fin = calculateFinancials(q.Items);
      
      let statusText = isAr ? "مسودة" : "Draft";
      let statusClass = "bg-slate-100 text-slate-400";
      if (q.Status === 2) { statusText = isAr ? "مرسل" : "Sent"; statusClass = "bg-info/10 text-info"; }
      else if (q.Status === 3) { statusText = isAr ? "مقبول" : "Accepted"; statusClass = "bg-success/10 text-success"; }
      else if (q.Status === 4) { statusText = isAr ? "منتهي" : "Expired"; statusClass = "bg-danger/10 text-danger"; }

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${q.QuotationId}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${q.CustomerName}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${q.Date}</td>
          <td class="p-3 text-center font-bold">${q.Items.length}</td>
          <td class="p-3 text-center font-bold text-success">${fin.margin.toFixed(0)}%</td>
          <td class="p-3 text-center font-bold">${fin.totalSale.toLocaleString()} SAR</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">
            <div class="flex items-center justify-center gap-1.5">
              <button class="view-q-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${q.QuotationId}"><i data-lucide="eye" class="w-4 h-4"></i></button>
              <button class="edit-q-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${q.QuotationId}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button class="delete-q-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${q.QuotationId}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Attach Table Actions
    tableBody.querySelectorAll(".view-q-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = quotations.find(x => x.QuotationId === btn.getAttribute("data-id"));
        if (!q) return;

        const fin = calculateFinancials(q.Items);

        document.getElementById("det-q-id").textContent = `#${q.QuotationId}`;
        document.getElementById("det-q-date").textContent = q.Date;
        document.getElementById("det-q-customer").textContent = q.CustomerName;

        let statusText = isAr ? "مسودة" : "Draft";
        let statusClass = "bg-slate-100 text-slate-400";
        if (q.Status === 2) { statusText = isAr ? "مرسل" : "Sent"; statusClass = "bg-info/10 text-info"; }
        else if (q.Status === 3) { statusText = isAr ? "مقبول" : "Accepted"; statusClass = "bg-success/10 text-success"; }
        else if (q.Status === 4) { statusText = isAr ? "منتهي" : "Expired"; statusClass = "bg-danger/10 text-danger"; }

        const statusEl = document.getElementById("det-q-status");
        statusEl.textContent = statusText;
        statusEl.className = `px-2 py-0.5 rounded text-[8px] font-bold ${statusClass}`;

        document.getElementById("det-q-items-list").innerHTML = q.Items.map(item => `
          <div class="flex justify-between">
            <span>${item.ProductName} (x${item.Quantity})</span>
            <span>${(item.UnitPrice * item.Quantity).toLocaleString()} SAR</span>
          </div>
        `).join("");

        document.getElementById("det-q-cost").textContent = `${fin.totalCost.toLocaleString()} SAR`;
        document.getElementById("det-q-profit").textContent = `${fin.grossProfit.toLocaleString()} SAR`;
        document.getElementById("det-q-margin").textContent = `${fin.margin.toFixed(0)}%`;
        document.getElementById("det-q-vat").textContent = `${fin.vat.toLocaleString()} SAR`;
        document.getElementById("det-q-total-vat").textContent = `${fin.totalWithVat.toLocaleString()} SAR`;

        // If already accepted, disable "convert" button
        const convBtn = document.getElementById("convert-to-so-btn");
        if (q.Status === 3) {
          convBtn.onclick = () => {
            convertToOrder(q, isAr);
          };
          convBtn.classList.remove("opacity-50", "pointer-events-none");
        } else {
          convBtn.classList.add("opacity-50", "pointer-events-none");
          convBtn.onclick = null;
        }

        document.getElementById("q-details-modal").classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".edit-q-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = quotations.find(x => x.QuotationId === btn.getAttribute("data-id"));
        if (!q) return;

        const modal = document.getElementById("q-modal");
        const form = document.getElementById("q-form");
        document.getElementById("q-modal-title").textContent = isAr ? 'تعديل عرض السعر' : 'Edit Quotation Details';

        form.querySelector("[name='quotationId']").value = q.QuotationId;
        form.querySelector("[name='customerName']").value = q.CustomerName;
        form.querySelector("[name='date']").value = q.Date;
        form.querySelector("[name='status']").value = q.Status;

        if (q.Items[0]) {
          document.getElementById("q-item-product").value = q.Items[0].ProductName;
          document.getElementById("q-item-qty").value = q.Items[0].Quantity;
          document.getElementById("q-item-price").value = q.Items[0].UnitPrice;
        }

        modal.classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".delete-q-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const q = quotations.find(x => x.QuotationId === id);
        if (!q) return;

        if (confirm(isAr ? `هل أنت متأكد من حذف عرض السعر رقم (${q.QuotationId})؟` : `Are you sure you want to delete quotation (${q.QuotationId})?`)) {
          const remaining = quotations.filter(x => x.QuotationId !== id);
          
          const auditEntry = {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "Quotations",
            Action: "DELETE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `حذف عرض سعر رقم: ${q.QuotationId} للعميل ${q.CustomerName}`
          };

          stateManager.setState({
            quotations: remaining,
            auditLogs: [auditEntry, ...state.auditLogs]
          });

          renderTabContent(isAr);
        }
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // Convert Quotation to Sales Order
  const convertToOrder = (q, isAr) => {
    const state = stateManager.getState();
    const orders = state.salesOrders || [];
    
    // Check if order already exists for this quotation
    if (orders.find(o => o.QuotationId === q.QuotationId)) {
      alert(isAr ? "تم تحويل عرض السعر هذا مسبقاً!" : "This quotation has already been converted to a sales order!");
      return;
    }

    const newOrder = {
      SalesOrderId: `so-${1000 + orders.length + 1}`,
      QuotationId: q.QuotationId,
      CustomerName: q.CustomerName,
      TotalAmount: q.TotalAmount,
      Status: 2, // Confirmed
      Date: new Date().toISOString().split('T')[0],
      Items: q.Items
    };

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "SalesOrders",
      Action: "CREATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تحويل عرض السعر ${q.QuotationId} إلى أمر مبيعات رقم ${newOrder.SalesOrderId}`
    };

    stateManager.setState({
      salesOrders: [newOrder, ...orders],
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    document.getElementById("q-details-modal").classList.add("hidden");
    alert(isAr ? `تم تحويل العرض بنجاح إلى أمر مبيعات بالرقم: ${newOrder.SalesOrderId}!` : `Quotation converted successfully to Sales Order: ${newOrder.SalesOrderId}!`);
    renderTabContent(isAr);
  };

  // Search/Filters events
  document.getElementById("q-search")?.addEventListener("input", drawQuotationsTable);
  document.getElementById("q-status-filter")?.addEventListener("change", drawQuotationsTable);

  // Modal handlers
  const modal = document.getElementById("q-modal");
  const form = document.getElementById("q-form");

  document.getElementById("open-add-q-modal")?.addEventListener("click", () => {
    document.getElementById("q-modal-title").textContent = isAr ? 'إنشاء عرض سعر جديد للعميل' : 'Create New Quotation';
    form.reset();
    form.querySelector("[name='quotationId']").value = "";
    form.querySelector("[name='date']").value = new Date().toISOString().split('T')[0];
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-q-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-q-modal")?.addEventListener("click", closeModal);
  document.getElementById("close-q-details-modal")?.addEventListener("click", () => {
    document.getElementById("q-details-modal").classList.add("hidden");
  });

  // Automatically update unit price in modal on product selection
  document.getElementById("q-item-product")?.addEventListener("change", (e) => {
    const opt = e.target.options[e.target.selectedIndex];
    const price = opt.getAttribute("data-price");
    document.getElementById("q-item-price").value = price;
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const quotationId = formData.get("quotationId");
    const customerName = formData.get("customerName");
    const date = formData.get("date");
    const status = parseInt(formData.get("status"));

    // Item details
    const prodName = document.getElementById("q-item-product").value;
    const qty = parseInt(document.getElementById("q-item-qty").value) || 1;
    const price = parseFloat(document.getElementById("q-item-price").value) || 120.00;

    const opt = document.getElementById("q-item-product").options[document.getElementById("q-item-product").selectedIndex];
    const cost = parseFloat(opt.getAttribute("data-cost")) || 85.00;

    const items = [{
      ProductName: prodName,
      Quantity: qty,
      UnitPrice: price,
      CostPrice: cost,
      TaxRate: 0.15
    }];

    const total = qty * price;

    if (quotationId) {
      // Edit
      const updatedList = quotations.map(q => {
        if (q.QuotationId === quotationId) {
          return {
            ...q,
            CustomerName: customerName,
            Date: date,
            Status: status,
            TotalAmount: total,
            Items: items
          };
        }
        return q;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Quotations",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل بيانات عرض السعر رقم: ${quotationId} للعميل ${customerName}`
      };

      stateManager.setState({
        quotations: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تعديل عرض السعر بنجاح!" : "Quotation updated successfully!");
    } else {
      // Create
      const newQuotation = {
        QuotationId: `q-${100 + quotations.length + 1}`,
        CustomerName: customerName,
        TotalAmount: total,
        Status: status,
        Date: date,
        Items: items
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Quotations",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إصدار عرض سعر جديد رقم: ${newQuotation.QuotationId} بقيمة ${total} ريال للعميل ${customerName}`
      };

      stateManager.setState({
        quotations: [...quotations, newQuotation],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم إنشاء عرض السعر بنجاح!" : "Quotation generated successfully!");
    }

    closeModal();
    renderTabContent(isAr);
  });

  drawQuotationsTable();
}

/* =========================================================================
   2. Sales Orders Sub-Module
   ========================================================================= */
function renderOrdersContent(container, isAr) {
  const state = stateManager.getState();
  const orders = state.salesOrders || [];

  container.innerHTML = `
    <!-- Stats Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي أوامر المبيعات' : 'Total Sales Orders'}</span>
        <span id="so-total" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'أوامر معلقة للشحن' : 'Confirmed Orders'}</span>
        <span id="so-confirmed" class="text-lg font-extrabold text-warning">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'القيمة الإجمالية المنفذة' : 'Completed Sales'}</span>
        <span id="so-value" class="text-lg font-extrabold text-success">0 SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي هامش المبيعات' : 'Avg Order Margin'}</span>
        <span id="so-margin" class="text-lg font-extrabold text-brand-500">0%</span>
      </div>
    </div>

    <!-- Actions Bar -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="so-search" 
          type="text" 
          placeholder="${isAr ? 'البحث بالعميل أو برقم الأمر...' : 'Search customer or order ID...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <select id="so-status-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
          <option value="1">${isAr ? 'مسودة' : 'Draft'}</option>
          <option value="2">${isAr ? 'مؤكد' : 'Confirmed'}</option>
          <option value="3">${isAr ? 'تم الشحن' : 'Shipped'}</option>
          <option value="4">${isAr ? 'مكتمل' : 'Completed'}</option>
          <option value="5">${isAr ? 'ملغي' : 'Cancelled'}</option>
        </select>

        <button id="open-add-so-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إنشاء أمر مبيعات' : 'Create Sales Order'}</span>
        </button>
      </div>
    </div>

    <!-- Sales Orders Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم الأمر' : 'Order ID'}</th>
              <th class="p-3.5">${isAr ? 'العرض المرتبط' : 'Linked Quotation'}</th>
              <th class="p-3.5">${isAr ? 'اسم العميل' : 'Customer Name'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الطلب' : 'Order Date'}</th>
              <th class="p-3.5 text-center">${isAr ? 'القطع' : 'Items'}</th>
              <th class="p-3.5 text-center">${isAr ? 'هامش الربح' : 'Margin'}</th>
              <th class="p-3.5 text-center">${isAr ? 'القيمة الإجمالية' : 'Total Amount'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="so-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Create/Edit Sales Order Modal -->
    <div id="so-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h3 id="so-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-so-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        
        <form id="so-form" class="space-y-4 text-xs">
          <input type="hidden" name="salesOrderId">
          <input type="hidden" name="quotationId">
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'العميل *' : 'Customer *'}</label>
            <select name="customerName" required class="form-input text-xs">
              ${state.customers.map(c => `<option value="${c.Name}">${c.Name}</option>`).join("")}
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تاريخ الطلب *' : 'Order Date *'}</label>
              <input type="date" name="date" required class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة أمر المبيعات' : 'Order Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="1">${isAr ? 'مسودة' : 'Draft'}</option>
                <option value="2">${isAr ? 'مؤكد معلق شحن' : 'Confirmed'}</option>
                <option value="3">${isAr ? 'تم شحن المنتجات' : 'Shipped'}</option>
                <option value="4">${isAr ? 'مكتمل ومسلم' : 'Completed'}</option>
                <option value="5">${isAr ? 'ملغي' : 'Cancelled'}</option>
              </select>
            </div>
          </div>

          <!-- Product item input -->
          <div class="p-3 bg-slate-50 dark:bg-darkbg-900 rounded-xl space-y-3">
            <span class="font-bold text-[10px] text-brand-600 dark:text-brand-400 block uppercase">${isAr ? 'المنتجات المطلوبة للمبيعات' : 'Order Products'}</span>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'المنتج *' : 'Product *'}</label>
              <select id="so-item-product" class="form-input text-xs">
                ${state.products.map(p => `<option value="${p.Name}" data-price="${p.SalePrice}" data-cost="${p.PurchasePrice}">${p.Name} (${p.SalePrice} SAR)</option>`).join("")}
              </select>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'الكمية *' : 'Quantity *'}</label>
                <input type="number" id="so-item-qty" value="5" min="1" class="form-input text-xs">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'سعر البيع *' : 'Sale Price *'}</label>
                <input type="number" id="so-item-price" value="120" min="1" class="form-input text-xs">
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
            <button type="button" id="cancel-so-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ الأمر' : 'Save Sales Order'}</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Sales Order Details Modal -->
    <div id="so-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-start">
          <div>
            <h4 id="det-so-id" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="det-so-date" class="text-[10px] text-slate-400 font-mono"></span>
          </div>
          <span id="det-so-status" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
        </div>

        <div class="space-y-2 text-xs text-slate-600 dark:text-gray-300">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'العميل المشتري:' : 'Customer Name:'}</span>
            <span id="det-so-customer" class="font-semibold text-slate-700 dark:text-gray-200"></span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'العرض المسعر المرتبط:' : 'Linked Quotation Reference:'}</span>
            <span id="det-so-q-link" class="font-mono text-slate-500"></span>
          </div>

          <div class="space-y-1">
            <span class="text-slate-400 block">${isAr ? 'تفاصيل المنتجات:' : 'Order Products List:'}</span>
            <div id="det-so-items-list" class="p-2 bg-slate-50 dark:bg-darkbg-900 rounded-lg space-y-1.5 border border-gray-100 dark:border-darkbg-700/60 font-mono text-[10px]"></div>
          </div>

          <!-- Financial Intelligence Card -->
          <div class="p-3 bg-brand-600/5 border border-brand-600/20 rounded-xl space-y-2">
            <span class="font-bold text-[10px] text-brand-600 dark:text-brand-400 flex items-center gap-1">
              <i data-lucide="wallet" class="w-3.5 h-3.5"></i>
              <span>${isAr ? 'الهامش والتحليل المالي للصفقة' : 'Financial Costing & Margin Audit'}</span>
            </span>
            <div class="grid grid-cols-2 gap-2 text-[10px]">
              <div>
                <span class="text-slate-400 block">${isAr ? 'تكلفة التوريد (COGS):' : 'Product Cost (COGS):'}</span>
                <span id="det-so-cost" class="font-bold text-slate-700 dark:text-gray-300">0 SAR</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'الأرباح المحققة:' : 'Realized Gross Profit:'}</span>
                <span id="det-so-profit" class="font-bold text-success">0 SAR</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'معدل الهامش المالي %:' : 'Gross Margin %:'}</span>
                <span id="det-so-margin-pct" class="font-bold text-brand-600 dark:text-brand-400">0%</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'الضريبة المستحقة (15%):' : '15% VAT Collected:'}</span>
                <span id="det-so-vat" class="font-bold text-slate-700 dark:text-gray-300">0 SAR</span>
              </div>
            </div>
            <div class="border-t border-brand-600/10 pt-2 flex justify-between font-bold text-xs text-brand-600 dark:text-brand-400">
              <span>${isAr ? 'المجموع النهائي للفوترة:' : 'Total billing amount:'}</span>
              <span id="det-so-total-vat">0 SAR</span>
            </div>
          </div>
        </div>

        <div class="flex gap-2 pt-2">
          <button id="generate-invoice-btn" class="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5">
            <i data-lucide="receipt" class="w-4 h-4"></i>
            <span>${isAr ? 'إصدار الفاتورة الضريبية' : 'Generate Tax Invoice'}</span>
          </button>
          <button id="close-so-details-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold">${isAr ? 'إغلاق' : 'Close'}</button>
        </div>
      </div>
    </div>
  `;

  // Stats calculation
  const totalCount = orders.length;
  const confirmedCount = orders.filter(o => o.Status === 2).length;
  let revenueSum = 0;
  let costSum = 0;

  orders.forEach(o => {
    const fin = calculateFinancials(o.Items);
    revenueSum += fin.totalSale;
    costSum += fin.totalCost;
  });

  const avgMargin = revenueSum > 0 ? ((revenueSum - costSum) / revenueSum) * 100 : 0;

  document.getElementById("so-total").textContent = totalCount;
  document.getElementById("so-confirmed").textContent = confirmedCount;
  document.getElementById("so-value").textContent = `${revenueSum.toLocaleString()} SAR`;
  document.getElementById("so-margin").textContent = `${avgMargin.toFixed(1)}%`;

  // Render Table
  const drawOrdersTable = () => {
    const tableBody = document.getElementById("so-table-body");
    if (!tableBody) return;

    const query = document.getElementById("so-search")?.value.toLowerCase().trim() || "";
    const filterStatus = document.getElementById("so-status-filter")?.value || "";

    const filtered = orders.filter(o => {
      const matchesSearch = o.SalesOrderId.toLowerCase().includes(query) || o.CustomerName.toLowerCase().includes(query);
      const matchesStatus = filterStatus === "" ? true : o.Status === parseInt(filterStatus);
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="9" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد أوامر مبيعات تطابق التصفية.' : 'No sales orders matched.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(o => {
      const fin = calculateFinancials(o.Items);
      
      let statusText = isAr ? "مسودة" : "Draft";
      let statusClass = "bg-slate-100 text-slate-400";
      if (o.Status === 2) { statusText = isAr ? "مؤكد" : "Confirmed"; statusClass = "bg-warning/10 text-warning"; }
      else if (o.Status === 3) { statusText = isAr ? "شُحن" : "Shipped"; statusClass = "bg-info/10 text-info"; }
      else if (o.Status === 4) { statusText = isAr ? "مكتمل" : "Completed"; statusClass = "bg-success/10 text-success"; }
      else if (o.Status === 5) { statusText = isAr ? "ملغي" : "Cancelled"; statusClass = "bg-danger/10 text-danger"; }

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${o.SalesOrderId}</td>
          <td class="p-3 font-mono text-[10px] text-slate-400">${o.QuotationId || 'Direct Sale'}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${o.CustomerName}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${o.Date}</td>
          <td class="p-3 text-center font-bold">${o.Items.length}</td>
          <td class="p-3 text-center font-bold text-success">${fin.margin.toFixed(0)}%</td>
          <td class="p-3 text-center font-bold">${fin.totalSale.toLocaleString()} SAR</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">
            <div class="flex items-center justify-center gap-1.5">
              <button class="view-so-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${o.SalesOrderId}"><i data-lucide="eye" class="w-4 h-4"></i></button>
              <button class="edit-so-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${o.SalesOrderId}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button class="delete-so-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${o.SalesOrderId}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Attach Click actions
    tableBody.querySelectorAll(".view-so-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const o = orders.find(x => x.SalesOrderId === btn.getAttribute("data-id"));
        if (!o) return;

        const fin = calculateFinancials(o.Items);

        document.getElementById("det-so-id").textContent = `#${o.SalesOrderId}`;
        document.getElementById("det-so-date").textContent = o.Date;
        document.getElementById("det-so-customer").textContent = o.CustomerName;
        document.getElementById("det-so-q-link").textContent = o.QuotationId || (isAr ? "بيع مباشر" : "Direct Sale");

        let statusText = isAr ? "مسودة" : "Draft";
        let statusClass = "bg-slate-100 text-slate-400";
        if (o.Status === 2) { statusText = isAr ? "مؤكد" : "Confirmed"; statusClass = "bg-warning/10 text-warning"; }
        else if (o.Status === 3) { statusText = isAr ? "شُحن" : "Shipped"; statusClass = "bg-info/10 text-info"; }
        else if (o.Status === 4) { statusText = isAr ? "مكتمل" : "Completed"; statusClass = "bg-success/10 text-success"; }
        else if (o.Status === 5) { statusText = isAr ? "ملغي" : "Cancelled"; statusClass = "bg-danger/10 text-danger"; }

        const statusEl = document.getElementById("det-so-status");
        statusEl.textContent = statusText;
        statusEl.className = `px-2 py-0.5 rounded text-[8px] font-bold ${statusClass}`;

        document.getElementById("det-so-items-list").innerHTML = o.Items.map(item => `
          <div class="flex justify-between">
            <span>${item.ProductName} (x${item.Quantity})</span>
            <span>${(item.UnitPrice * item.Quantity).toLocaleString()} SAR</span>
          </div>
        `).join("");

        document.getElementById("det-so-cost").textContent = `${fin.totalCost.toLocaleString()} SAR`;
        document.getElementById("det-so-profit").textContent = `${fin.grossProfit.toLocaleString()} SAR`;
        document.getElementById("det-so-margin-pct").textContent = `${fin.margin.toFixed(0)}%`;
        document.getElementById("det-so-vat").textContent = `${fin.vat.toLocaleString()} SAR`;
        document.getElementById("det-so-total-vat").textContent = `${fin.totalWithVat.toLocaleString()} SAR`;

        // Generate Invoice Handler
        const invoiceBtn = document.getElementById("generate-invoice-btn");
        
        // If confirmed or shipped, allow generating invoice
        if (o.Status >= 2 && o.Status <= 4) {
          invoiceBtn.onclick = () => {
            generateInvoiceFromOrder(o, isAr);
          };
          invoiceBtn.classList.remove("opacity-50", "pointer-events-none");
        } else {
          invoiceBtn.classList.add("opacity-50", "pointer-events-none");
          invoiceBtn.onclick = null;
        }

        document.getElementById("so-details-modal").classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".edit-so-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const o = orders.find(x => x.SalesOrderId === btn.getAttribute("data-id"));
        if (!o) return;

        const modal = document.getElementById("so-modal");
        const form = document.getElementById("so-form");
        document.getElementById("so-modal-title").textContent = isAr ? 'تعديل أمر مبيعات' : 'Edit Sales Order';

        form.querySelector("[name='salesOrderId']").value = o.SalesOrderId;
        form.querySelector("[name='quotationId']").value = o.QuotationId || "";
        form.querySelector("[name='customerName']").value = o.CustomerName;
        form.querySelector("[name='date']").value = o.Date;
        form.querySelector("[name='status']").value = o.Status;

        if (o.Items[0]) {
          document.getElementById("so-item-product").value = o.Items[0].ProductName;
          document.getElementById("so-item-qty").value = o.Items[0].Quantity;
          document.getElementById("so-item-price").value = o.Items[0].UnitPrice;
        }

        modal.classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".delete-so-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const o = orders.find(x => x.SalesOrderId === id);
        if (!o) return;

        if (confirm(isAr ? `هل أنت متأكد من حذف أمر المبيعات (${o.SalesOrderId})؟` : `Are you sure you want to delete sales order (${o.SalesOrderId})?`)) {
          const remaining = orders.filter(x => x.SalesOrderId !== id);

          const auditEntry = {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "SalesOrders",
            Action: "DELETE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `حذف أمر مبيعات رقم: ${o.SalesOrderId} للعميل ${o.CustomerName}`
          };

          stateManager.setState({
            salesOrders: remaining,
            auditLogs: [auditEntry, ...state.auditLogs]
          });

          renderTabContent(isAr);
        }
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // Generate Invoice from Order
  const generateInvoiceFromOrder = (order, isAr) => {
    const state = stateManager.getState();
    const invoices = state.invoices || [];

    // Check if invoice already exists
    if (invoices.find(inv => inv.SalesOrderId === order.SalesOrderId)) {
      alert(isAr ? "تم إصدار فاتورة مسبقة لهذا الأمر!" : "A tax invoice has already been issued for this sales order!");
      return;
    }

    const fin = calculateFinancials(order.Items);

    const newInvoice = {
      InvoiceId: `inv-2026-${100 + invoices.length + 1}`,
      SalesOrderId: order.SalesOrderId,
      CustomerName: order.CustomerName,
      TotalAmount: fin.totalWithVat,
      TaxAmount: fin.vat,
      PaidAmount: 0.00, // Unpaid initially
      Status: 1, // Unpaid
      Date: new Date().toISOString().split('T')[0],
      DueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      Items: order.Items
    };

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Invoices",
      Action: "CREATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `توليد فاتورة ضريبية رقم ${newInvoice.InvoiceId} لأمر المبيعات ${order.SalesOrderId}`
    };

    stateManager.setState({
      invoices: [newInvoice, ...invoices],
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    document.getElementById("so-details-modal").classList.add("hidden");
    alert(isAr ? `تم توليد الفاتورة الضريبية رقم: ${newInvoice.InvoiceId} بنجاح!` : `Tax invoice ${newInvoice.InvoiceId} generated successfully!`);
    renderTabContent(isAr);
  };

  // Search/Filters events
  document.getElementById("so-search")?.addEventListener("input", drawOrdersTable);
  document.getElementById("so-status-filter")?.addEventListener("change", drawOrdersTable);

  // Modal events
  const modal = document.getElementById("so-modal");
  const form = document.getElementById("so-form");

  document.getElementById("open-add-so-modal")?.addEventListener("click", () => {
    document.getElementById("so-modal-title").textContent = isAr ? 'إنشاء أمر مبيعات جديد' : 'Create Sales Order';
    form.reset();
    form.querySelector("[name='salesOrderId']").value = "";
    form.querySelector("[name='quotationId']").value = "";
    form.querySelector("[name='date']").value = new Date().toISOString().split('T')[0];
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-so-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-so-modal")?.addEventListener("click", closeModal);
  document.getElementById("close-so-details-modal")?.addEventListener("click", () => {
    document.getElementById("so-details-modal").classList.add("hidden");
  });

  // Auto-fill price in modal
  document.getElementById("so-item-product")?.addEventListener("change", (e) => {
    const opt = e.target.options[e.target.selectedIndex];
    const price = opt.getAttribute("data-price");
    document.getElementById("so-item-price").value = price;
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const salesOrderId = formData.get("salesOrderId");
    const quotationId = formData.get("quotationId");
    const customerName = formData.get("customerName");
    const date = formData.get("date");
    const status = parseInt(formData.get("status"));

    // Item details
    const prodName = document.getElementById("so-item-product").value;
    const qty = parseInt(document.getElementById("so-item-qty").value) || 1;
    const price = parseFloat(document.getElementById("so-item-price").value) || 120.00;

    const opt = document.getElementById("so-item-product").options[document.getElementById("so-item-product").selectedIndex];
    const cost = parseFloat(opt.getAttribute("data-cost")) || 85.00;

    const items = [{
      ProductName: prodName,
      Quantity: qty,
      UnitPrice: price,
      CostPrice: cost,
      TaxRate: 0.15
    }];

    const total = qty * price;

    if (salesOrderId) {
      // Edit
      const updatedList = orders.map(o => {
        if (o.SalesOrderId === salesOrderId) {
          return {
            ...o,
            CustomerName: customerName,
            Date: date,
            Status: status,
            TotalAmount: total,
            Items: items
          };
        }
        return o;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "SalesOrders",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل بيانات أمر المبيعات رقم: ${salesOrderId} للعميل ${customerName}`
      };

      stateManager.setState({
        salesOrders: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تحديث أمر المبيعات بنجاح!" : "Sales order updated successfully!");
    } else {
      // Create
      const newOrder = {
        SalesOrderId: `so-${1000 + orders.length + 1}`,
        QuotationId: quotationId,
        CustomerName: customerName,
        TotalAmount: total,
        Status: status,
        Date: date,
        Items: items
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "SalesOrders",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إنشاء أمر مبيعات جديد رقم: ${newOrder.SalesOrderId} للعميل ${customerName} بقيمة ${total} ريال`
      };

      stateManager.setState({
        salesOrders: [...orders, newOrder],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم إنشاء أمر المبيعات بنجاح!" : "Sales order registered successfully!");
    }

    closeModal();
    renderTabContent(isAr);
  });

  drawOrdersTable();
}

/* =========================================================================
   3. Invoices Sub-Module
   ========================================================================= */
function renderInvoicesContent(container, isAr) {
  const state = stateManager.getState();
  const invoices = state.invoices || [];

  container.innerHTML = `
    <!-- Stats Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي الفواتير المصدرة' : 'Invoices Issued'}</span>
        <span id="inv-total" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'المبالغ المحصلة' : 'Payments Collected'}</span>
        <span id="inv-collected" class="text-lg font-extrabold text-success">0 SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'ضريبة القيمة المضافة VAT (15%)' : 'VAT Collected (15%)'}</span>
        <span id="inv-vat" class="text-lg font-extrabold text-brand-500">0 SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'فواتير متأخرة الدفع' : 'Overdue Invoices'}</span>
        <span id="inv-overdue" class="text-lg font-extrabold text-danger">0</span>
      </div>
    </div>

    <!-- Actions Bar -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="inv-search" 
          type="text" 
          placeholder="${isAr ? 'البحث بالعميل أو برقم الفاتورة...' : 'Search customer or invoice ID...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <select id="inv-status-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
          <option value="1">${isAr ? 'غير مدفوعة' : 'Unpaid'}</option>
          <option value="2">${isAr ? 'مدفوعة جزئياً' : 'Partially Paid'}</option>
          <option value="3">${isAr ? 'مدفوعة بالكامل' : 'Paid'}</option>
          <option value="4">${isAr ? 'متأخرة' : 'Overdue'}</option>
        </select>

        <button id="open-add-inv-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إصدار فاتورة مباشرة' : 'Direct Invoice'}</span>
        </button>
      </div>
    </div>

    <!-- Invoices Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم الفاتورة' : 'Invoice ID'}</th>
              <th class="p-3.5">${isAr ? 'اسم العميل' : 'Customer Name'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الإصدار' : 'Issue Date'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الاستحقاق' : 'Due Date'}</th>
              <th class="p-3.5 text-center">${isAr ? 'مبلغ الضريبة' : 'VAT Amount'}</th>
              <th class="p-3.5 text-center">${isAr ? 'المبلغ الإجمالي' : 'Total (Incl. VAT)'}</th>
              <th class="p-3.5 text-center">${isAr ? 'المحصل' : 'Collected'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="inv-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Create/Edit Invoice Modal -->
    <div id="inv-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h3 id="inv-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-inv-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        
        <form id="inv-form" class="space-y-4 text-xs">
          <input type="hidden" name="invoiceId">
          <input type="hidden" name="salesOrderId">
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'العميل *' : 'Customer *'}</label>
            <select name="customerName" required class="form-input text-xs">
              ${state.customers.map(c => `<option value="${c.Name}">${c.Name}</option>`).join("")}
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تاريخ الفاتورة *' : 'Invoice Date *'}</label>
              <input type="date" name="date" required class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تاريخ الاستحقاق *' : 'Due Date *'}</label>
              <input type="date" name="dueDate" required class="form-input text-xs">
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'المبلغ المحصل' : 'Collected Amount'}</label>
              <input type="number" step="0.01" name="paidAmount" class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة السداد' : 'Payment Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="1">${isAr ? 'غير مدفوعة' : 'Unpaid'}</option>
                <option value="2">${isAr ? 'مدفوعة جزئياً' : 'Partially Paid'}</option>
                <option value="3">${isAr ? 'مدفوعة بالكامل' : 'Paid'}</option>
                <option value="4">${isAr ? 'متأخرة السداد' : 'Overdue'}</option>
              </select>
            </div>
          </div>

          <!-- Product item input -->
          <div class="p-3 bg-slate-50 dark:bg-darkbg-900 rounded-xl space-y-3">
            <span class="font-bold text-[10px] text-brand-600 dark:text-brand-400 block uppercase">${isAr ? 'بيانات البند' : 'Product Line'}</span>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'المنتج *' : 'Product *'}</label>
              <select id="inv-item-product" class="form-input text-xs">
                ${state.products.map(p => `<option value="${p.Name}" data-price="${p.SalePrice}" data-cost="${p.PurchasePrice}">${p.Name} (${p.SalePrice} SAR)</option>`).join("")}
              </select>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'الكمية *' : 'Quantity *'}</label>
                <input type="number" id="inv-item-qty" value="10" min="1" class="form-input text-xs">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'سعر البيع *' : 'Unit Price *'}</label>
                <input type="number" id="inv-item-price" value="120" min="1" class="form-input text-xs">
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
            <button type="button" id="cancel-inv-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'إصدار الفاتورة' : 'Save Invoice'}</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Invoice Details Modal -->
    <div id="inv-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-start">
          <div>
            <h4 id="det-inv-id" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="det-inv-date" class="text-[10px] text-slate-400 font-mono block"></span>
            <span id="det-inv-duedate" class="text-[9px] text-slate-400 font-mono"></span>
          </div>
          <span id="det-inv-status" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
        </div>

        <div class="space-y-3 text-xs text-slate-600 dark:text-gray-300">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'العميل الفاتورة باسمه:' : 'Customer Name:'}</span>
            <span id="det-inv-customer" class="font-semibold text-slate-700 dark:text-gray-200"></span>
          </div>

          <div class="space-y-1">
            <span class="text-slate-400 block">${isAr ? 'بنود الفاتورة:' : 'Invoice Items:'}</span>
            <div id="det-inv-items-list" class="p-2 bg-slate-50 dark:bg-darkbg-900 rounded-lg space-y-1.5 border border-gray-100 dark:border-darkbg-700/60 font-mono text-[10px]"></div>
          </div>

          <!-- Cost and Profit statistics -->
          <div class="p-3 bg-brand-600/5 border border-brand-600/20 rounded-xl space-y-2">
            <span class="font-bold text-[10px] text-brand-600 dark:text-brand-400 flex items-center gap-1">
              <i data-lucide="bar-chart-2" class="w-3.5 h-3.5"></i>
              <span>${isAr ? 'هامش الصفقة والتحليل الضريبي المالي' : 'Margin Analysis & ZATCA Tax Compliance'}</span>
            </span>
            
            <div class="grid grid-cols-2 gap-2 text-[10px]">
              <div>
                <span class="text-slate-400 block">${isAr ? 'تكلفة التوريد (COGS):' : 'Inventory Cost (COGS):'}</span>
                <span id="det-inv-cost" class="font-bold text-slate-700 dark:text-gray-300">0 SAR</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'الأرباح التشغيلية:' : 'Net Margin Profit:'}</span>
                <span id="det-inv-profit" class="font-bold text-success">0 SAR</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'نسبة هامش الربح %:' : 'Gross Margin %:'}</span>
                <span id="det-inv-margin" class="font-bold text-brand-600 dark:text-brand-400">0%</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'ضريبة القيمة المضافة (15%):' : 'VAT (15% Collected):'}</span>
                <span id="det-inv-vat-amount" class="font-bold text-slate-700 dark:text-gray-300">0 SAR</span>
              </div>
            </div>
            
            <div class="border-t border-brand-600/10 pt-2 flex justify-between font-bold text-xs text-brand-600 dark:text-brand-400">
              <span>${isAr ? 'المجموع شامل الضريبة:' : 'Total Amount (VAT incl.):'}</span>
              <span id="det-inv-total">0 SAR</span>
            </div>
          </div>

          <!-- ZATCA QR Code Simulation (Offline-First vector QR) -->
          <div class="flex items-center gap-4 p-3 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl">
            <div class="w-16 h-16 bg-white border border-gray-200 p-1 flex items-center justify-center flex-shrink-0">
              <!-- ZATCA compliant mock QR code rendered via SVG -->
              <svg viewBox="0 0 100 100" class="w-full h-full text-slate-900 fill-current">
                <rect x="10" y="10" width="15" height="15"/>
                <rect x="15" y="15" width="5" height="5" class="text-white fill-current"/>
                <rect x="75" y="10" width="15" height="15"/>
                <rect x="80" y="15" width="5" height="5" class="text-white fill-current"/>
                <rect x="10" y="75" width="15" height="15"/>
                <rect x="15" y="80" width="5" height="5" class="text-white fill-current"/>
                <rect x="35" y="35" width="10" height="10"/>
                <rect x="55" y="45" width="15" height="10"/>
                <rect x="40" y="60" width="15" height="15"/>
                <rect x="70" y="70" width="15" height="15"/>
              </svg>
            </div>
            <div>
              <span class="font-bold text-[10px] text-slate-800 dark:text-gray-200 block">${isAr ? 'الربط الضريبي والفوترة الإلكترونية ZATCA' : 'ZATCA E-Invoicing Compliant'}</span>
              <p class="text-[9px] text-slate-400 mt-0.5 leading-normal">${isAr ? 'تم تشفير الفاتورة كرمز استجابة سريع متوافق مع هيئة الزكاة والضريبة والجمارك.' : 'Encrypted QR code generated natively representing ZATCA phase 2 keys.'}</p>
            </div>
          </div>
        </div>

        <button id="close-inv-details-modal" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold">${isAr ? 'إغلاق' : 'Close'}</button>
      </div>
    </div>
  `;

  // Stats calculation
  const total = invoices.length;
  const overdueCount = invoices.filter(inv => inv.Status === 4).length;
  
  let collectedSum = 0;
  let vatSum = 0;

  invoices.forEach(inv => {
    collectedSum += inv.PaidAmount;
    vatSum += inv.TaxAmount;
  });

  document.getElementById("inv-total").textContent = total;
  document.getElementById("inv-collected").textContent = `${collectedSum.toLocaleString()} SAR`;
  document.getElementById("inv-vat").textContent = `${vatSum.toLocaleString()} SAR`;
  document.getElementById("inv-overdue").textContent = overdueCount;

  // Render Table
  const drawInvoicesTable = () => {
    const tableBody = document.getElementById("inv-table-body");
    if (!tableBody) return;

    const query = document.getElementById("inv-search")?.value.toLowerCase().trim() || "";
    const filterStatus = document.getElementById("inv-status-filter")?.value || "";

    const filtered = invoices.filter(inv => {
      const matchesSearch = inv.InvoiceId.toLowerCase().includes(query) || inv.CustomerName.toLowerCase().includes(query);
      const matchesStatus = filterStatus === "" ? true : inv.Status === parseInt(filterStatus);
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="9" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد فواتير تطابق خيارات التصفية.' : 'No invoices matched.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(inv => {
      let statusText = isAr ? "غير مدفوعة" : "Unpaid";
      let statusClass = "bg-slate-100 text-slate-400";
      if (inv.Status === 2) { statusText = isAr ? "مدفوعة جزئياً" : "Partially Paid"; statusClass = "bg-warning/10 text-warning"; }
      else if (inv.Status === 3) { statusText = isAr ? "مدفوعة" : "Paid"; statusClass = "bg-success/10 text-success"; }
      else if (inv.Status === 4) { statusText = isAr ? "متأخرة" : "Overdue"; statusClass = "bg-danger/10 text-danger"; }

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${inv.InvoiceId}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${inv.CustomerName}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${inv.Date}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${inv.DueDate}</td>
          <td class="p-3 text-center font-mono font-bold text-slate-500">${inv.TaxAmount.toLocaleString()} SAR</td>
          <td class="p-3 text-center font-bold">${inv.TotalAmount.toLocaleString()} SAR</td>
          <td class="p-3 text-center font-bold text-success">${inv.PaidAmount.toLocaleString()} SAR</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">
            <div class="flex items-center justify-center gap-1.5">
              <button class="view-inv-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${inv.InvoiceId}"><i data-lucide="eye" class="w-4 h-4"></i></button>
              <button class="edit-inv-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${inv.InvoiceId}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button class="delete-inv-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${inv.InvoiceId}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Attach actions
    tableBody.querySelectorAll(".view-inv-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const inv = invoices.find(x => x.InvoiceId === btn.getAttribute("data-id"));
        if (!inv) return;

        const fin = calculateFinancials(inv.Items);

        document.getElementById("det-inv-id").textContent = `#${inv.InvoiceId}`;
        document.getElementById("det-inv-date").textContent = `${isAr ? 'تاريخ الإصدار:' : 'Issued At:'} ${inv.Date}`;
        document.getElementById("det-inv-duedate").textContent = `${isAr ? 'تاريخ الاستحقاق:' : 'Due At:'} ${inv.DueDate}`;
        document.getElementById("det-inv-customer").textContent = inv.CustomerName;

        let statusText = isAr ? "غير مدفوعة" : "Unpaid";
        let statusClass = "bg-slate-100 text-slate-400";
        if (inv.Status === 2) { statusText = isAr ? "مدفوعة جزئياً" : "Partially Paid"; statusClass = "bg-warning/10 text-warning"; }
        else if (inv.Status === 3) { statusText = isAr ? "مدفوعة" : "Paid"; statusClass = "bg-success/10 text-success"; }
        else if (inv.Status === 4) { statusText = isAr ? "متأخرة" : "Overdue"; statusClass = "bg-danger/10 text-danger"; }

        const statusEl = document.getElementById("det-inv-status");
        statusEl.textContent = statusText;
        statusEl.className = `px-2 py-0.5 rounded text-[8px] font-bold ${statusClass}`;

        document.getElementById("det-inv-items-list").innerHTML = inv.Items.map(item => `
          <div class="flex justify-between">
            <span>${item.ProductName} (x${item.Quantity})</span>
            <span>${(item.UnitPrice * item.Quantity).toLocaleString()} SAR</span>
          </div>
        `).join("");

        document.getElementById("det-inv-cost").textContent = `${fin.totalCost.toLocaleString()} SAR`;
        document.getElementById("det-inv-profit").textContent = `${fin.grossProfit.toLocaleString()} SAR`;
        document.getElementById("det-inv-margin").textContent = `${fin.margin.toFixed(0)}%`;
        document.getElementById("det-inv-vat-amount").textContent = `${inv.TaxAmount.toLocaleString()} SAR`;
        document.getElementById("det-inv-total").textContent = `${inv.TotalAmount.toLocaleString()} SAR`;

        document.getElementById("inv-details-modal").classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".edit-inv-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const inv = invoices.find(x => x.InvoiceId === btn.getAttribute("data-id"));
        if (!inv) return;

        const modal = document.getElementById("inv-modal");
        const form = document.getElementById("inv-form");
        document.getElementById("inv-modal-title").textContent = isAr ? 'تعديل الفاتورة الضريبية' : 'Edit Tax Invoice';

        form.querySelector("[name='invoiceId']").value = inv.InvoiceId;
        form.querySelector("[name='salesOrderId']").value = inv.SalesOrderId || "";
        form.querySelector("[name='customerName']").value = inv.CustomerName;
        form.querySelector("[name='date']").value = inv.Date;
        form.querySelector("[name='dueDate']").value = inv.DueDate;
        form.querySelector("[name='paidAmount']").value = inv.PaidAmount;
        form.querySelector("[name='status']").value = inv.Status;

        if (inv.Items[0]) {
          document.getElementById("inv-item-product").value = inv.Items[0].ProductName;
          document.getElementById("inv-item-qty").value = inv.Items[0].Quantity;
          document.getElementById("inv-item-price").value = inv.Items[0].UnitPrice;
        }

        modal.classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".delete-inv-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const inv = invoices.find(x => x.InvoiceId === id);
        if (!inv) return;

        if (confirm(isAr ? `هل أنت متأكد من رغبتك في حذف وإلغاء الفاتورة (${inv.InvoiceId})؟` : `Are you sure you want to delete invoice (${inv.InvoiceId})?`)) {
          const remaining = invoices.filter(x => x.InvoiceId !== id);

          const auditEntry = {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "Invoices",
            Action: "DELETE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `حذف الفاتورة الضريبية رقم: ${inv.InvoiceId} للعميل ${inv.CustomerName}`
          };

          stateManager.setState({
            invoices: remaining,
            auditLogs: [auditEntry, ...state.auditLogs]
          });

          renderTabContent(isAr);
        }
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // Search/Filters events
  document.getElementById("inv-search")?.addEventListener("input", drawInvoicesTable);
  document.getElementById("inv-status-filter")?.addEventListener("change", drawInvoicesTable);

  // Modal events
  const modal = document.getElementById("inv-modal");
  const form = document.getElementById("inv-form");

  document.getElementById("open-add-inv-modal")?.addEventListener("click", () => {
    document.getElementById("inv-modal-title").textContent = isAr ? 'إصدار فاتورة ضريبية مباشرة' : 'Create Tax Invoice';
    form.reset();
    form.querySelector("[name='invoiceId']").value = "";
    form.querySelector("[name='salesOrderId']").value = "";
    form.querySelector("[name='date']").value = new Date().toISOString().split('T')[0];
    form.querySelector("[name='dueDate']").value = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    form.querySelector("[name='paidAmount']").value = 0.00;
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-inv-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-inv-modal")?.addEventListener("click", closeModal);
  document.getElementById("close-inv-details-modal")?.addEventListener("click", () => {
    document.getElementById("inv-details-modal").classList.add("hidden");
  });

  // Auto-fill price in modal
  document.getElementById("inv-item-product")?.addEventListener("change", (e) => {
    const opt = e.target.options[e.target.selectedIndex];
    const price = opt.getAttribute("data-price");
    document.getElementById("inv-item-price").value = price;
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const invoiceId = formData.get("invoiceId");
    const salesOrderId = formData.get("salesOrderId");
    const customerName = formData.get("customerName");
    const date = formData.get("date");
    const dueDate = formData.get("dueDate");
    const paidAmount = parseFloat(formData.get("paidAmount")) || 0.00;
    const status = parseInt(formData.get("status"));

    // Item details
    const prodName = document.getElementById("inv-item-product").value;
    const qty = parseInt(document.getElementById("inv-item-qty").value) || 1;
    const price = parseFloat(document.getElementById("inv-item-price").value) || 120.00;

    const opt = document.getElementById("inv-item-product").options[document.getElementById("inv-item-product").selectedIndex];
    const cost = parseFloat(opt.getAttribute("data-cost")) || 85.00;

    const items = [{
      ProductName: prodName,
      Quantity: qty,
      UnitPrice: price,
      CostPrice: cost,
      TaxRate: 0.15
    }];

    const totalSale = qty * price;
    const vat = totalSale * 0.15;
    const totalWithVat = totalSale + vat;

    if (invoiceId) {
      // Edit
      const updatedList = invoices.map(i => {
        if (i.InvoiceId === invoiceId) {
          return {
            ...i,
            CustomerName: customerName,
            Date: date,
            DueDate: dueDate,
            PaidAmount: paidAmount,
            Status: status,
            TotalAmount: totalWithVat,
            TaxAmount: vat,
            Items: items
          };
        }
        return i;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Invoices",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل بيانات الفاتورة الضريبية رقم: ${invoiceId} للعميل ${customerName}`
      };

      stateManager.setState({
        invoices: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تحديث الفاتورة الضريبية بنجاح!" : "Tax invoice updated successfully!");
    } else {
      // Create
      const newInvoice = {
        InvoiceId: `inv-2026-${100 + invoices.length + 1}`,
        SalesOrderId: salesOrderId,
        CustomerName: customerName,
        TotalAmount: totalWithVat,
        TaxAmount: vat,
        PaidAmount: paidAmount,
        Status: status,
        Date: date,
        DueDate: dueDate,
        Items: items
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Invoices",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إصدار فاتورة ضريبية مباشرة رقم: ${newInvoice.InvoiceId} بقيمة إجمالية ${totalWithVat} ريال للعميل ${customerName}`
      };

      stateManager.setState({
        invoices: [newInvoice, ...invoices],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم إصدار الفاتورة بنجاح!" : "Tax invoice registered successfully!");
    }

    closeModal();
    renderTabContent(isAr);
  });

  drawInvoicesTable();
}

/* =========================================================================
   4. Sales Returns Sub-Module
   ========================================================================= */
function renderReturnsContent(container, isAr) {
  const state = stateManager.getState();
  const returns = state.salesReturns || [];

  container.innerHTML = `
    <!-- Stats Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي المرتجعات' : 'Total Returns'}</span>
        <span id="ret-total" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'المرتجعات المقبولة' : 'Refunded Amount'}</span>
        <span id="ret-value" class="text-lg font-extrabold text-danger">0 SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'مرتجعات قيد المراجعة' : 'Pending Returns'}</span>
        <span id="ret-pending" class="text-lg font-extrabold text-warning">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'نسبة الارتجاع المئوية' : 'Return Ratio'}</span>
        <span id="ret-ratio" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0%</span>
      </div>
    </div>

    <!-- Actions Bar -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="ret-search" 
          type="text" 
          placeholder="${isAr ? 'البحث بالعميل أو برقم المرتجع...' : 'Search customer or return ID...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <select id="ret-status-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
          <option value="1">${isAr ? 'قيد المراجعة' : 'Pending'}</option>
          <option value="2">${isAr ? 'مقبول' : 'Approved'}</option>
          <option value="3">${isAr ? 'تم استرداد المبلغ' : 'Refunded'}</option>
          <option value="4">${isAr ? 'مرفوض' : 'Rejected'}</option>
        </select>

        <button id="open-add-ret-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'تسجيل مرتجع مبيعات' : 'Create Return'}</span>
        </button>
      </div>
    </div>

    <!-- Returns Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم المرتجع' : 'Return ID'}</th>
              <th class="p-3.5">${isAr ? 'الفاتورة المرتبطة' : 'Linked Invoice'}</th>
              <th class="p-3.5">${isAr ? 'اسم العميل' : 'Customer Name'}</th>
              <th class="p-3.5">${isAr ? 'التاريخ' : 'Return Date'}</th>
              <th class="p-3.5 text-center">${isAr ? 'تكلفة البضاعة التالفة' : 'Damaged Cost'}</th>
              <th class="p-3.5 text-center">${isAr ? 'مبلغ الاسترداد' : 'Refund Value'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="ret-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Create/Edit Return Modal -->
    <div id="ret-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h3 id="ret-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-ret-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        
        <form id="ret-form" class="space-y-4 text-xs">
          <input type="hidden" name="returnId">
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'الفاتورة الضريبية المرتبطة *' : 'Linked Invoice *'}</label>
            <select name="invoiceId" required class="form-input text-xs">
              ${state.invoices.map(inv => `<option value="${inv.InvoiceId}">${inv.InvoiceId} (${inv.CustomerName})</option>`).join("")}
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تاريخ المرتجع *' : 'Return Date *'}</label>
              <input type="date" name="date" required class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة المرتجع' : 'Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="1">${isAr ? 'قيد المراجعة' : 'Pending'}</option>
                <option value="2">${isAr ? 'مقبول' : 'Approved'}</option>
                <option value="3">${isAr ? 'تم استرداد القيمة ماليًا' : 'Refunded'}</option>
                <option value="4">${isAr ? 'مرفوض' : 'Rejected'}</option>
              </select>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الكمية المرتجعة' : 'Quantity Returned'}</label>
              <input type="number" id="ret-qty" value="1" min="1" class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'مبلغ الاسترداد الإجمالي *' : 'Refund Value *'}</label>
              <input type="number" step="0.01" name="returnAmount" required class="form-input text-xs">
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
            <button type="button" id="cancel-ret-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'تسجيل المرتجع' : 'Save Return'}</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Return Details Modal -->
    <div id="ret-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-start">
          <div>
            <h4 id="det-ret-id" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="det-ret-date" class="text-[10px] text-slate-400 font-mono"></span>
          </div>
          <span id="det-ret-status" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
        </div>

        <div class="space-y-2.5 text-xs text-slate-600 dark:text-gray-300">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'العميل:' : 'Customer Name:'}</span>
            <span id="det-ret-customer" class="font-semibold text-slate-700 dark:text-gray-200"></span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'الفاتورة المرتبطة:' : 'Linked Invoice ID:'}</span>
            <span id="det-ret-inv" class="font-mono text-slate-500"></span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'مبلغ الاسترداد المالي للعميل:' : 'Total Refund Value:'}</span>
            <span id="det-ret-value-amount" class="font-bold text-danger"></span>
          </div>

          <div class="space-y-1">
            <span class="text-slate-400 block">${isAr ? 'تفاصيل المرتجع:' : 'Returned Items List:'}</span>
            <div id="det-ret-items-list" class="p-2 bg-slate-50 dark:bg-darkbg-900 rounded-lg space-y-1.5 border border-gray-100 dark:border-darkbg-700/60 font-mono text-[10px]"></div>
          </div>
        </div>

        <div class="flex gap-2">
          <button id="approve-refund-btn" class="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5">
            <i data-lucide="check-circle" class="w-4 h-4"></i>
            <span>${isAr ? 'الموافقة على الاسترداد المالي' : 'Approve Refund'}</span>
          </button>
          <button id="close-ret-details-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold">${isAr ? 'إغلاق' : 'Close'}</button>
        </div>
      </div>
    </div>
  `;

  // Stats calculation
  const totalCount = returns.length;
  const refundValueSum = returns.filter(r => r.Status === 3).reduce((acc, curr) => acc + curr.ReturnAmount, 0);
  const pendingCount = returns.filter(r => r.Status === 1).length;

  const totalInvoicesSum = state.invoices.reduce((acc, curr) => acc + curr.TotalAmount, 0);
  const returnRatio = totalInvoicesSum > 0 ? (refundValueSum / totalInvoicesSum) * 100 : 0;

  document.getElementById("ret-total").textContent = totalCount;
  document.getElementById("ret-value").textContent = `${refundValueSum.toLocaleString()} SAR`;
  document.getElementById("ret-pending").textContent = pendingCount;
  document.getElementById("ret-ratio").textContent = `${returnRatio.toFixed(1)}%`;

  // Render Table
  const drawReturnsTable = () => {
    const tableBody = document.getElementById("ret-table-body");
    if (!tableBody) return;

    const query = document.getElementById("ret-search")?.value.toLowerCase().trim() || "";
    const filterStatus = document.getElementById("ret-status-filter")?.value || "";

    const filtered = returns.filter(r => {
      const matchesSearch = r.ReturnId.toLowerCase().includes(query) || r.CustomerName.toLowerCase().includes(query);
      const matchesStatus = filterStatus === "" ? true : r.Status === parseInt(filterStatus);
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد مرتجعات تطابق خيارات التصفية.' : 'No returns matched.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(r => {
      const fin = calculateFinancials(r.Items);
      
      let statusText = isAr ? "قيد المراجعة" : "Pending";
      let statusClass = "bg-warning/10 text-warning";
      if (r.Status === 2) { statusText = isAr ? "مقبول" : "Approved"; statusClass = "bg-info/10 text-info"; }
      else if (r.Status === 3) { statusText = isAr ? "مسترد" : "Refunded"; statusClass = "bg-success/10 text-success"; }
      else if (r.Status === 4) { statusText = isAr ? "مرفوض" : "Rejected"; statusClass = "bg-danger/10 text-danger"; }

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${r.ReturnId}</td>
          <td class="p-3 font-mono text-[10px] text-slate-400">${r.InvoiceId}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${r.CustomerName}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${r.Date}</td>
          <td class="p-3 text-center font-mono text-[10px] text-slate-400">${fin.totalCost.toLocaleString()} SAR</td>
          <td class="p-3 text-center font-bold text-danger">${r.ReturnAmount.toLocaleString()} SAR</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">
            <div class="flex items-center justify-center gap-1.5">
              <button class="view-ret-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${r.ReturnId}"><i data-lucide="eye" class="w-4 h-4"></i></button>
              <button class="edit-ret-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${r.ReturnId}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button class="delete-ret-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${r.ReturnId}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Table triggers
    tableBody.querySelectorAll(".view-ret-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const r = returns.find(x => x.ReturnId === btn.getAttribute("data-id"));
        if (!r) return;

        document.getElementById("det-ret-id").textContent = `#${r.ReturnId}`;
        document.getElementById("det-ret-date").textContent = r.Date;
        document.getElementById("det-ret-customer").textContent = r.CustomerName;
        document.getElementById("det-ret-inv").textContent = r.InvoiceId;
        document.getElementById("det-ret-value-amount").textContent = `${r.ReturnAmount.toLocaleString()} SAR`;

        let statusText = isAr ? "قيد المراجعة" : "Pending";
        let statusClass = "bg-warning/10 text-warning";
        if (r.Status === 2) { statusText = isAr ? "مقبول" : "Approved"; statusClass = "bg-info/10 text-info"; }
        else if (r.Status === 3) { statusText = isAr ? "مسترد" : "Refunded"; statusClass = "bg-success/10 text-success"; }
        else if (r.Status === 4) { statusText = isAr ? "مرفوض" : "Rejected"; statusClass = "bg-danger/10 text-danger"; }

        const statusEl = document.getElementById("det-ret-status");
        statusEl.textContent = statusText;
        statusEl.className = `px-2 py-0.5 rounded text-[8px] font-bold ${statusClass}`;

        document.getElementById("det-ret-items-list").innerHTML = r.Items.map(item => `
          <div class="flex justify-between">
            <span>${item.ProductName} (x${item.Quantity})</span>
            <span>${(item.UnitPrice * item.Quantity).toLocaleString()} SAR</span>
          </div>
        `).join("");

        // Refund Approval Action
        const refundBtn = document.getElementById("approve-refund-btn");
        if (r.Status === 1 || r.Status === 2) {
          refundBtn.onclick = () => {
            approveRefund(r, isAr);
          };
          refundBtn.classList.remove("opacity-50", "pointer-events-none");
        } else {
          refundBtn.classList.add("opacity-50", "pointer-events-none");
          refundBtn.onclick = null;
        }

        document.getElementById("ret-details-modal").classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".edit-ret-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const r = returns.find(x => x.ReturnId === btn.getAttribute("data-id"));
        if (!r) return;

        const modal = document.getElementById("ret-modal");
        const form = document.getElementById("ret-form");
        document.getElementById("ret-modal-title").textContent = isAr ? 'تعديل مرتجع مبيعات' : 'Edit Sales Return';

        form.querySelector("[name='returnId']").value = r.ReturnId;
        form.querySelector("[name='invoiceId']").value = r.InvoiceId;
        form.querySelector("[name='date']").value = r.Date;
        form.querySelector("[name='status']").value = r.Status;
        form.querySelector("[name='returnAmount']").value = r.ReturnAmount;

        if (r.Items[0]) {
          document.getElementById("ret-qty").value = r.Items[0].Quantity;
        }

        modal.classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".delete-ret-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const r = returns.find(x => x.ReturnId === id);
        if (!r) return;

        if (confirm(isAr ? `هل أنت متأكد من حذف وإلغاء المرتجع (${r.ReturnId})؟` : `Are you sure you want to delete return (${r.ReturnId})?`)) {
          const remaining = returns.filter(x => x.ReturnId !== id);

          const auditEntry = {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "SalesReturns",
            Action: "DELETE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `حذف طلب مرتجع رقم: ${r.ReturnId} للعميل ${r.CustomerName}`
          };

          stateManager.setState({
            salesReturns: remaining,
            auditLogs: [auditEntry, ...state.auditLogs]
          });

          renderTabContent(isAr);
        }
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  const approveRefund = (ret, isAr) => {
    const state = stateManager.getState();
    const list = state.salesReturns || [];

    const updated = list.map(r => {
      if (r.ReturnId === ret.ReturnId) {
        return { ...r, Status: 3 }; // Refunded
      }
      return r;
    });

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "SalesReturns",
      Action: "UPDATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `الموافقة الاستردادية المالية لمرتجع مبيعات رقم ${ret.ReturnId} بمبلغ ${ret.ReturnAmount} ريال`
    };

    stateManager.setState({
      salesReturns: updated,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    document.getElementById("ret-details-modal").classList.add("hidden");
    alert(isAr ? `تمت الموافقة وصرف القيمة المستردة للعميل!` : `Refund approved and issued successfully!`);
    renderTabContent(isAr);
  };

  // Search/Filters events
  document.getElementById("ret-search")?.addEventListener("input", drawReturnsTable);
  document.getElementById("ret-status-filter")?.addEventListener("change", drawReturnsTable);

  // Modal events
  const modal = document.getElementById("ret-modal");
  const form = document.getElementById("ret-form");

  document.getElementById("open-add-ret-modal")?.addEventListener("click", () => {
    document.getElementById("ret-modal-title").textContent = isAr ? 'تسجيل مرتجع مبيعات جديد' : 'Log Sales Return';
    form.reset();
    form.querySelector("[name='returnId']").value = "";
    form.querySelector("[name='date']").value = new Date().toISOString().split('T')[0];
    form.querySelector("[name='returnAmount']").value = 598.00;
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-ret-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-ret-modal")?.addEventListener("click", closeModal);
  document.getElementById("close-ret-details-modal")?.addEventListener("click", () => {
    document.getElementById("ret-details-modal").classList.add("hidden");
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const returnId = formData.get("returnId");
    const invoiceId = formData.get("invoiceId");
    const date = formData.get("date");
    const status = parseInt(formData.get("status"));
    const returnAmount = parseFloat(formData.get("returnAmount")) || 598.00;

    const inv = state.invoices.find(x => x.InvoiceId === invoiceId) || { CustomerName: "Unknown Client", Items: [] };
    const qty = parseInt(document.getElementById("ret-qty").value) || 1;

    const items = inv.Items.map(item => ({
      ...item,
      Quantity: qty
    }));

    if (returnId) {
      // Edit
      const updatedList = returns.map(r => {
        if (r.ReturnId === returnId) {
          return {
            ...r,
            InvoiceId: invoiceId,
            Date: date,
            Status: status,
            ReturnAmount: returnAmount,
            Items: items
          };
        }
        return r;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "SalesReturns",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل مرتجع مبيعات رقم: ${returnId} للعميل ${inv.CustomerName}`
      };

      stateManager.setState({
        salesReturns: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تحديث بيانات المرتجع بنجاح!" : "Sales return updated successfully!");
    } else {
      // Create
      const newReturn = {
        ReturnId: `ret-${100 + returns.length + 1}`,
        InvoiceId: invoiceId,
        CustomerName: inv.CustomerName,
        ReturnAmount: returnAmount,
        Status: status,
        Date: date,
        Items: items
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "SalesReturns",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تسجيل مرتجع مبيعات جديد رقم: ${newReturn.ReturnId} للفاتورة ${invoiceId} بقيمة ${returnAmount} ريال`
      };

      stateManager.setState({
        salesReturns: [...returns, newReturn],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تسجيل المرتجع بنجاح!" : "Sales return recorded successfully!");
    }

    closeModal();
    renderTabContent(isAr);
  });

  drawReturnsTable();
}

/* =========================================================================
   5. Discounts & Promotions Sub-Module
   ========================================================================= */
function renderPromosContent(container, isAr) {
  // We mock a local promo list derived from state or a static set
  const state = stateManager.getState();
  
  // If promotions aren't in state, declare a fallback list
  if (!state.promotions) {
    state.promotions = [
      { PromoId: "pr-1", Code: "HARVEST20", Type: "Percentage", Value: 20, StartDate: "2026-06-01", EndDate: "2026-06-30", Status: 1, UsageCount: 45 },
      { PromoId: "pr-2", Code: "NPKDISC10", Type: "Fixed", Value: 50, StartDate: "2026-06-10", EndDate: "2026-07-10", Status: 1, UsageCount: 12 },
      { PromoId: "pr-3", Code: "VETFREE", Type: "Percentage", Value: 100, StartDate: "2026-05-01", EndDate: "2026-05-31", Status: 0, UsageCount: 89 }
    ];
  }

  const promotions = state.promotions;

  container.innerHTML = `
    <!-- Stats Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي قسائم الخصم' : 'Total Coupons'}</span>
        <span id="prm-total" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'القسائم النشطة حالياً' : 'Active Coupons'}</span>
        <span id="prm-active" class="text-lg font-extrabold text-success">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'عدد مرات استخدام الأكواد' : 'Total Coupon Uses'}</span>
        <span id="prm-uses" class="text-lg font-extrabold text-brand-500">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'معدل الخصومات' : 'Avg Discount Value'}</span>
        <span id="prm-avg" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0%</span>
      </div>
    </div>

    <!-- Actions Bar -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="prm-search" 
          type="text" 
          placeholder="${isAr ? 'البحث بكود الخصم...' : 'Search by coupon code...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <button id="open-add-prm-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إنشاء كود خصم' : 'Add Promo Coupon'}</span>
        </button>
      </div>
    </div>

    <!-- Promos Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'الكود' : 'Coupon Code'}</th>
              <th class="p-3.5">${isAr ? 'نوع الخصم' : 'Discount Type'}</th>
              <th class="p-3.5 text-center">${isAr ? 'قيمة الخصم' : 'Discount Value'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ البدء' : 'Start Date'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الانتهاء' : 'End Date'}</th>
              <th class="p-3.5 text-center">${isAr ? 'عدد مرات الاستخدام' : 'Usage Count'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="prm-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Create/Edit Promo Modal -->
    <div id="prm-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h3 id="prm-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-prm-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        
        <form id="prm-form" class="space-y-4 text-xs">
          <input type="hidden" name="promoId">
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'كود الخصم (رمز كبير) *' : 'Promo Code (Uppercase) *'}</label>
            <input type="text" name="code" required class="form-input text-xs uppercase" placeholder="e.g. GROW2026">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'نوع الخصم' : 'Discount Type'}</label>
              <select name="type" class="form-input text-xs">
                <option value="Percentage">${isAr ? 'نسبة مئوية (%)' : 'Percentage (%)'}</option>
                <option value="Fixed">${isAr ? 'مبلغ ثابت (ريال)' : 'Fixed Cash (SAR)'}</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'القيمة *' : 'Value *'}</label>
              <input type="number" name="value" required class="form-input text-xs" min="1">
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تاريخ البدء *' : 'Start Date *'}</label>
              <input type="date" name="startDate" required class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تاريخ الانتهاء *' : 'End Date *'}</label>
              <input type="date" name="endDate" required class="form-input text-xs">
            </div>
          </div>
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'حالة القسيمة' : 'Coupon Status'}</label>
            <select name="status" class="form-input text-xs">
              <option value="1">${isAr ? 'نشط متوفر' : 'Active'}</option>
              <option value="0">${isAr ? 'موقوف / منتهي' : 'Inactive / Blocked'}</option>
            </select>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
            <button type="button" id="cancel-prm-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ الكود' : 'Save Coupon'}</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Stats calculation
  const totalCount = promotions.length;
  const activeCount = promotions.filter(p => p.Status === 1).length;
  const totalUses = promotions.reduce((acc, curr) => acc + curr.UsageCount, 0);
  
  const totalVal = promotions.filter(p => p.Type === 'Percentage').reduce((acc, curr) => acc + curr.Value, 0);
  const totalPercentageCount = promotions.filter(p => p.Type === 'Percentage').length;
  const avgPct = totalPercentageCount > 0 ? totalVal / totalPercentageCount : 0;

  document.getElementById("prm-total").textContent = totalCount;
  document.getElementById("prm-active").textContent = activeCount;
  document.getElementById("prm-uses").textContent = totalUses;
  document.getElementById("prm-avg").textContent = `${avgPct.toFixed(0)}%`;

  // Render Table
  const drawPromosTable = () => {
    const tableBody = document.getElementById("prm-table-body");
    if (!tableBody) return;

    const query = document.getElementById("prm-search")?.value.toLowerCase().trim() || "";

    const filtered = promotions.filter(p => p.Code.toLowerCase().includes(query));

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد أكواد خصم تطابق خيار البحث.' : 'No promo coupons matched.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(p => {
      let statusText = p.Status === 1 ? (isAr ? "نشط" : "Active") : (isAr ? "منتهي / معطل" : "Inactive");
      let statusClass = p.Status === 1 ? "bg-success/10 text-success" : "bg-danger/10 text-danger";
      
      const typeText = p.Type === 'Percentage' ? (isAr ? "نسبة مئوية (%)" : "Percentage (%)") : (isAr ? "مبلغ ثابت" : "Fixed Cash");
      const valSuffix = p.Type === 'Percentage' ? '%' : ' SAR';

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[11px] text-brand-600 dark:text-brand-400 uppercase tracking-wider">${p.Code}</td>
          <td class="p-3 font-medium">${typeText}</td>
          <td class="p-3 text-center font-bold text-slate-800 dark:text-gray-200">${p.Value}${valSuffix}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${p.StartDate}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${p.EndDate}</td>
          <td class="p-3 text-center font-bold text-brand-600 dark:text-brand-400">${p.UsageCount}</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">
            <div class="flex items-center justify-center gap-1.5">
              <button class="edit-prm-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${p.PromoId}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button class="delete-prm-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${p.PromoId}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Edit Promos
    tableBody.querySelectorAll(".edit-prm-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = promotions.find(x => x.PromoId === btn.getAttribute("data-id"));
        if (!p) return;

        const modal = document.getElementById("prm-modal");
        const form = document.getElementById("prm-form");
        document.getElementById("prm-modal-title").textContent = isAr ? 'تعديل قسيمة الخصم' : 'Edit Promo Coupon';

        form.querySelector("[name='promoId']").value = p.PromoId;
        form.querySelector("[name='code']").value = p.Code;
        form.querySelector("[name='type']").value = p.Type;
        form.querySelector("[name='value']").value = p.Value;
        form.querySelector("[name='startDate']").value = p.StartDate;
        form.querySelector("[name='endDate']").value = p.EndDate;
        form.querySelector("[name='status']").value = p.Status;

        modal.classList.remove("hidden");
      });
    });

    // Delete Promos
    tableBody.querySelectorAll(".delete-prm-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const p = promotions.find(x => x.PromoId === id);
        if (!p) return;

        if (confirm(isAr ? `هل أنت متأكد من حذف قسيمة الخصم (${p.Code})؟` : `Are you sure you want to delete coupon (${p.Code})?`)) {
          const remaining = promotions.filter(x => x.PromoId !== id);

          const auditEntry = {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "Promotions",
            Action: "DELETE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `حذف كود الخصم: ${p.Code}`
          };

          stateManager.setState({
            promotions: remaining,
            auditLogs: [auditEntry, ...state.auditLogs]
          });

          renderTabContent(isAr);
        }
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // Modal handlers
  const modal = document.getElementById("prm-modal");
  const form = document.getElementById("prm-form");

  document.getElementById("open-add-prm-modal")?.addEventListener("click", () => {
    document.getElementById("prm-modal-title").textContent = isAr ? 'إنشاء قسيمة خصم ترويجية جديدة' : 'Create Promo Coupon';
    form.reset();
    form.querySelector("[name='promoId']").value = "";
    form.querySelector("[name='startDate']").value = new Date().toISOString().split('T')[0];
    form.querySelector("[name='endDate']").value = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-prm-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-prm-modal")?.addEventListener("click", closeModal);

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const promoId = formData.get("promoId");
    const code = formData.get("code").toUpperCase();
    const type = formData.get("type");
    const value = parseInt(formData.get("value")) || 10;
    const startDate = formData.get("startDate");
    const endDate = formData.get("endDate");
    const status = parseInt(formData.get("status"));

    if (promoId) {
      // Edit
      const updatedList = promotions.map(p => {
        if (p.PromoId === promoId) {
          return {
            ...p,
            Code: code,
            Type: type,
            Value: value,
            StartDate: startDate,
            EndDate: endDate,
            Status: status
          };
        }
        return p;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Promotions",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل بيانات كود الخصم: ${code}`
      };

      stateManager.setState({
        promotions: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تحديث قسيمة الخصم بنجاح!" : "Promo coupon updated successfully!");
    } else {
      // Create
      const newPromo = {
        PromoId: `pr-${promotions.length + 1}`,
        Code: code,
        Type: type,
        Value: value,
        StartDate: startDate,
        EndDate: endDate,
        Status: status,
        UsageCount: 0
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Promotions",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إنشاء كود خصم ترويجي جديد بالرمز: ${code}`
      };

      stateManager.setState({
        promotions: [...promotions, newPromo],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم إنشاء كود الخصم بنجاح!" : "Promo coupon created successfully!");
    }

    closeModal();
    renderTabContent(isAr);
  });

  drawPromosTable();
}

/* =========================================================================
   POS Cashier Screen & Sales Dashboard Sub-Modules
   ========================================================================= */

// Keep track of POS state in-memory
let posCart = [];
let selectedCustomerId = "walk-in";
let selectedDocType = "tax-invoice"; // tax-invoice, sales-invoice, quotation, proforma
let selectedPaymentMethod = "cash"; // cash, wallet, bank, split
let globalDiscountVal = 0;
let globalDiscountType = "percentage"; // percentage, fixed
let posCategoryFilter = "all";
let posSearchQuery = "";

// Split payment variables
let splitCashAmount = 0;
let splitBankAmount = 0;
let splitWalletAmount = 0;

export function renderPOSContent(container, isAr) {
  const state = stateManager.getState();
  const products = state.products || [];
  const customers = state.customers || [];

  // Local helper to synthesize sound
  const triggerSound = (type) => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (type === 'success') {
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } else if (type === 'error') {
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      }
    } catch (e) {}
  };

  // 1. Get filtered list of products
  const getFilteredProducts = () => {
    return products.filter(p => {
      // Category filter
      if (posCategoryFilter !== 'all') {
        if (posCategoryFilter === 'fertilizer' && p.CategoryId !== 1) return false;
        if (posCategoryFilter === 'seeds' && p.CategoryId !== 2) return false;
        if (posCategoryFilter === 'vet' && p.CategoryId !== 3) return false;
        if (posCategoryFilter === 'equipment' && p.CategoryId !== 4) return false;
      }
      // Search text
      if (posSearchQuery.trim()) {
        const q = posSearchQuery.toLowerCase().trim();
        const matchesName = p.Name.toLowerCase().includes(q);
        const matchesSKU = p.SKU.toLowerCase().includes(q);
        const matchesBarcode = p.Barcode && p.Barcode.toLowerCase().includes(q);
        if (!matchesName && !matchesSKU && !matchesBarcode) return false;
      }
      return true;
    });
  };

  // 2. Calculations
  const getCartTotals = () => {
    let subtotal = 0;
    posCart.forEach(item => {
      subtotal += item.UnitPrice * item.Quantity;
    });
    
    let discount = 0;
    if (globalDiscountType === 'percentage') {
      discount = subtotal * (globalDiscountVal / 100);
    } else {
      discount = globalDiscountVal;
    }
    if (discount > subtotal) discount = subtotal;

    const taxableAmount = subtotal - discount;
    const vat = taxableAmount * 0.15; // 15% VAT
    const netTotal = taxableAmount + vat;

    return { subtotal, discount, vat, netTotal };
  };

  const totals = getCartTotals();

  // 3. Document type details
  const getDocTitle = (type) => {
    if (type === 'tax-invoice') return isAr ? 'فاتورة ضريبية مبسطة' : 'Simplified Tax Invoice';
    if (type === 'sales-invoice') return isAr ? 'فاتورة مبيعات' : 'Sales Invoice';
    if (type === 'quotation') return isAr ? 'عرض سعر مالي' : 'Quotation Proposal';
    return isAr ? 'فاتورة أولية' : 'Proforma Invoice';
  };

  // 4. Generate POS Layout HTML
  container.innerHTML = `
    <style>
      .pos-grid {
        display: grid;
        grid-template-columns: 1.2fr 1fr;
        gap: 1.25rem;
        height: calc(100vh - 165px);
        align-items: stretch;
      }
      @media (max-width: 1024px) {
        .pos-grid {
          grid-template-columns: 1fr;
          height: auto;
        }
      }
      .product-catalog {
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
      }
      .products-list-scroll {
        flex: 1;
        overflow-y: auto;
        padding-right: 2px;
      }
      .pos-cart-panel {
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
      }
      .cart-items-scroll {
        flex: 1;
        overflow-y: auto;
      }
      .product-card-pos {
        transition: transform 0.2s, box-shadow 0.2s;
        cursor: pointer;
        border: 1px solid var(--border-color);
      }
      .product-card-pos:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        border-color: var(--primary);
      }
      .touch-btn {
        touch-action: manipulation;
      }
      /* Custom scrollbars inside POS */
      .products-list-scroll::-webkit-scrollbar, .cart-items-scroll::-webkit-scrollbar {
        width: 4px;
      }
      .products-list-scroll::-webkit-scrollbar-thumb, .cart-items-scroll::-webkit-scrollbar-thumb {
        background: var(--border-color);
        border-radius: 2px;
      }
    </style>

    <div class="pos-grid">
      
      <!-- Catalog Panel (Left) -->
      <div class="glass-card product-catalog">
        
        <!-- Header Filters -->
        <div class="space-y-3 shrink-0 pb-3 border-b border-gray-100 dark:border-darkbg-700/80">
          <div class="flex gap-2">
            <!-- Search bar with QR scan button -->
            <div class="relative flex-1">
              <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                <i data-lucide="search" class="w-4 h-4"></i>
              </span>
              <input 
                id="pos-prod-search" 
                type="text" 
                value="${posSearchQuery}"
                placeholder="${isAr ? 'ابحث باسم المنتج، الكود SKU، أو الباركود...' : 'Search by Name, SKU, Barcode...'}" 
                class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 placeholder-slate-400 focus:outline-none focus:border-brand-500"
              >
            </div>
            
            <button id="pos-qr-scan-btn" class="touch-btn px-3.5 bg-brand-600/10 text-brand-600 hover:bg-brand-600 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5" title="${isAr ? 'محاكاة قارئ الباركود والكاميرا' : 'Simulate Scanner'}">
              <i data-lucide="qr-code" class="w-4 h-4"></i>
              <span class="hidden sm:inline">${isAr ? 'محاكاة ماسح الباركود' : 'Scan'}</span>
            </button>
          </div>

          <!-- Category filter horizontal pill sliders -->
          <div class="flex gap-1.5 overflow-x-auto pb-1 shrink-0">
            <button class="cat-pill px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap border ${posCategoryFilter === 'all' ? 'bg-brand-600 border-brand-600 text-white shadow' : 'border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-50'}" data-cat="all">
              ${isAr ? 'الكل' : 'All Catalog'}
            </button>
            <button class="cat-pill px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap border ${posCategoryFilter === 'seeds' ? 'bg-brand-600 border-brand-600 text-white shadow' : 'border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-50'}" data-cat="seeds">
              ${isAr ? 'البذور والتقاوي' : 'Seeds & Seedlings'}
            </button>
            <button class="cat-pill px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap border ${posCategoryFilter === 'fertilizer' ? 'bg-brand-600 border-brand-600 text-white shadow' : 'border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-50'}" data-cat="fertilizer">
              ${isAr ? 'الأسمدة والمحسنات' : 'NPK Fertilizers'}
            </button>
            <button class="cat-pill px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap border ${posCategoryFilter === 'vet' ? 'bg-brand-600 border-brand-600 text-white shadow' : 'border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-50'}" data-cat="vet">
              ${isAr ? 'العلاجات واللقاحات' : 'Veterinary Medicine'}
            </button>
            <button class="cat-pill px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap border ${posCategoryFilter === 'equipment' ? 'bg-brand-600 border-brand-600 text-white shadow' : 'border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-50'}" data-cat="equipment">
              ${isAr ? 'المعدات والري' : 'Irrigation & Sensors'}
            </button>
          </div>
        </div>

        <!-- Products Grid List -->
        <div class="products-list-scroll pt-3">
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            ${getFilteredProducts().length === 0 ? `
              <div class="col-span-full py-12 text-center text-xs text-slate-400">
                <i data-lucide="package-search" class="w-8 h-8 mx-auto mb-2 opacity-50"></i>
                <span>${isAr ? 'لم نعثر على أي منتجات مطابقة' : 'No products match your search.'}</span>
              </div>
            ` : getFilteredProducts().map(p => {
              const catName = p.CategoryId === 1 ? (isAr ? 'أسمدة' : 'Fertilizer')
                          : p.CategoryId === 2 ? (isAr ? 'بذور' : 'Seeds')
                          : p.CategoryId === 3 ? (isAr ? 'أدوية بيطرية' : 'Veterinary')
                          : (isAr ? 'معدات' : 'Equipment');
              return `
                <div class="product-card-pos p-2.5 rounded-xl bg-white dark:bg-darkbg-800 flex flex-col justify-between" data-pid="${p.ProductId}">
                  <div>
                    <div class="flex justify-between items-start gap-1">
                      <span class="px-1.5 py-0.5 bg-brand-600/10 text-brand-600 dark:text-brand-400 rounded text-[8px] font-bold uppercase truncate">${catName}</span>
                      <span class="text-[8px] text-slate-400 font-mono truncate" title="SKU">${p.SKU}</span>
                    </div>
                    <h4 class="text-[10px] font-bold text-slate-800 dark:text-gray-200 mt-2 line-clamp-2" title="${p.Name}">${p.Name}</h4>
                  </div>
                  <div class="mt-3 flex items-center justify-between">
                    <div class="flex flex-col">
                      <span class="text-[7px] text-slate-400">${isAr ? 'السعر المخفض' : 'Retail Price'}</span>
                      <span class="text-[10px] font-extrabold text-slate-900 dark:text-white">${p.SalePrice.toLocaleString()} SAR</span>
                    </div>
                    <div class="flex flex-col items-end">
                      <span class="text-[7px] text-slate-400">${isAr ? 'المخزون' : 'Stock'}</span>
                      <span class="text-[9px] font-bold ${p.Quantity <= 10 ? 'text-danger' : 'text-slate-500'}">${p.Quantity.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

      </div>

      <!-- Checkout Panel (Right) -->
      <div class="glass-card pos-cart-panel">
        
        <!-- POS Configuration Header -->
        <div class="grid grid-cols-2 gap-2.5 pb-3 border-b border-gray-100 dark:border-darkbg-700/80 shrink-0 select-none">
          <!-- Document type selection -->
          <div class="space-y-1">
            <label class="text-[8px] font-bold text-slate-400 uppercase">${isAr ? 'نوع وثيقة الطلب:' : 'Document Type:'}</label>
            <select id="pos-doc-type" class="w-full p-1.5 text-[10px] rounded-lg bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700 text-slate-700 dark:text-gray-200 outline-none">
              <option value="tax-invoice" ${selectedDocType === 'tax-invoice' ? 'selected' : ''}>📄 ${isAr ? 'فاتورة ضريبية' : 'Tax Invoice'}</option>
              <option value="sales-invoice" ${selectedDocType === 'sales-invoice' ? 'selected' : ''}>📄 ${isAr ? 'فاتورة مبيعات' : 'Sales Invoice'}</option>
              <option value="quotation" ${selectedDocType === 'quotation' ? 'selected' : ''}>📄 ${isAr ? 'عرض سعر proposal' : 'Quotation'}</option>
              <option value="proforma" ${selectedDocType === 'proforma' ? 'selected' : ''}>📄 ${isAr ? 'فاتورة أولية' : 'Proforma Invoice'}</option>
            </select>
          </div>

          <!-- Customer CRM selection -->
          <div class="space-y-1">
            <label class="text-[8px] font-bold text-slate-400 uppercase flex justify-between">
              <span>${isAr ? 'العميل المزارع (CRM):' : 'Select Farmer / Customer:'}</span>
              <button id="pos-quick-add-cust-btn" type="button" class="text-brand-600 hover:underline font-bold text-[8px]">+ ${isAr ? 'جديد' : 'New'}</button>
            </label>
            <select id="pos-customer-select" class="w-full p-1.5 text-[10px] rounded-lg bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700 text-slate-700 dark:text-gray-200 outline-none">
              <option value="walk-in" ${selectedCustomerId === 'walk-in' ? 'selected' : ''}>👤 ${isAr ? 'عميل نقدي عابر' : 'Walk-in Customer (Default)'}</option>
              ${customers.map(c => `
                <option value="${c.CustomerId}" ${selectedCustomerId === c.CustomerId ? 'selected' : ''}>👤 [${c.CustomerCode}] ${c.Name} (${isAr ? 'نقاط' : 'Pts'}: ${c.LoyaltyPoints || 0})</option>
              `).join("")}
            </select>
          </div>
        </div>

        <!-- Cart Items List -->
        <div class="cart-items-scroll py-2 border-b border-gray-100 dark:border-darkbg-700/80">
          ${posCart.length === 0 ? `
            <div class="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <i data-lucide="shopping-basket" class="w-10 h-10 mb-2 opacity-30 animate-pulse"></i>
              <span class="text-xs font-semibold">${isAr ? 'سلة المبيعات فارغة حالياً' : 'Cart is empty. Select products.'}</span>
              <span class="text-[8px] text-slate-400 mt-1">${isAr ? 'انقر على المنتجات باليسار لإضافتها هنا' : 'Click items on the catalog grid to load.'}</span>
            </div>
          ` : `
            <div class="space-y-2.5 p-1">
              ${posCart.map((item, idx) => `
                <div class="cart-item-row flex items-center justify-between p-3 bg-white dark:bg-darkbg-850 rounded-xl border border-gray-150 dark:border-darkbg-700/60 shadow-sm gap-3 ${isAr ? 'flex-row-reverse' : ''}">
                  
                  <!-- 1. Product & Identification Info -->
                  <div class="flex-1 min-w-0 ${isAr ? 'text-right' : 'text-left'} space-y-1">
                    <div class="font-bold text-slate-800 dark:text-gray-100 text-[11px] leading-tight truncate" title="${item.ProductName}">
                      ${item.ProductName}
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 text-[8px] text-slate-400 font-mono ${isAr ? 'flex-row-reverse justify-start' : ''}">
                      <span>SKU: ${item.SKU}</span>
                      <span class="opacity-50">|</span>
                      <span>${isAr ? 'باركود' : 'Barcode'}: ${item.Barcode || '-'}</span>
                    </div>
                    <!-- Unit Selection (Piece / Carton) -->
                    <div class="flex items-center gap-1.5 mt-1 ${isAr ? 'flex-row-reverse justify-start' : ''}">
                      <span class="text-[8px] text-slate-400 font-semibold">${isAr ? 'نوع الوحدة:' : 'Unit:'}</span>
                      <select class="cart-unit-select px-1.5 py-0.5 text-[9px] rounded-lg bg-slate-50 dark:bg-darkbg-950 border border-gray-200 dark:border-darkbg-700 text-slate-700 dark:text-gray-200 outline-none focus:border-brand-500 transition-all font-bold cursor-pointer" data-idx="${idx}">
                        <option value="piece" ${item.Unit === 'piece' ? 'selected' : ''}>${isAr ? 'حبة (Piece)' : 'Piece (حبة)'}</option>
                        <option value="carton" ${item.Unit === 'carton' ? 'selected' : ''}>${isAr ? 'كرتون (Carton)' : 'Carton (كرتون)'}</option>
                      </select>
                    </div>
                  </div>

                  <!-- 2. Quantity Information & Line Total -->
                  <div class="w-28 shrink-0 ${isAr ? 'text-right' : 'text-left'} space-y-0.5">
                    <div class="text-[9px] text-slate-500 dark:text-gray-400">
                      ${isAr ? 'سعر الوحدة:' : 'Unit Price:'} <span class="font-mono font-bold text-slate-700 dark:text-gray-200">${(item.UnitPrice).toFixed(2)}</span>
                    </div>
                    <div class="text-[10px] font-extrabold text-brand-600 dark:text-brand-400">
                      ${isAr ? 'المجموع:' : 'Total:'} <span class="font-mono text-xs">${(item.UnitPrice * item.Quantity).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
                  </div>

                  <!-- 3. Quantity Controls & Remove -->
                  <div class="flex items-center gap-2 shrink-0 ${isAr ? 'flex-row-reverse' : ''}">
                    <div class="flex items-center gap-1 bg-slate-50 dark:bg-darkbg-950 p-0.5 rounded-lg border border-gray-150 dark:border-darkbg-700/60 ${isAr ? 'flex-row-reverse' : ''}">
                      <button class="cart-qty-minus touch-btn w-6 h-6 rounded-md bg-white dark:bg-darkbg-800 hover:bg-slate-100 dark:hover:bg-darkbg-700 flex items-center justify-center font-extrabold text-slate-600 dark:text-gray-300 text-xs shadow-sm transition-all" data-idx="${idx}">-</button>
                      <span class="font-extrabold text-slate-800 dark:text-white text-[10px] w-6 text-center">${item.Quantity}</span>
                      <button class="cart-qty-plus touch-btn w-6 h-6 rounded-md bg-white dark:bg-darkbg-800 hover:bg-slate-100 dark:hover:bg-darkbg-700 flex items-center justify-center font-extrabold text-slate-600 dark:text-gray-300 text-xs shadow-sm transition-all" data-idx="${idx}">+</button>
                    </div>
                    <button class="cart-remove-item touch-btn p-1 text-slate-400 hover:text-danger hover:bg-danger/5 rounded-lg transition-all" data-idx="${idx}" title="${isAr ? 'إزالة' : 'Remove'}">
                      <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                  </div>

                </div>
              `).join("")}
            </div>
          `}
        </div>

        <!-- Checkout Summaries and Actions -->
        <div class="pt-3 space-y-3 shrink-0">
          
          <!-- Pricing grid -->
          <div class="space-y-1.5 text-xs select-none">
            <div class="flex justify-between text-slate-500 dark:text-gray-400 text-[10px]">
              <span>${isAr ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
              <span class="font-mono font-semibold">${totals.subtotal.toLocaleString()} SAR</span>
            </div>
            
            <!-- Global Discount input -->
            <div class="flex justify-between items-center text-[10px]">
              <span class="text-slate-500 dark:text-gray-400">${isAr ? 'خصم مالي / ترويجي:' : 'Discount Proposal:'}</span>
              <div class="flex items-center gap-1">
                <input 
                  id="pos-discount-input" 
                  type="number" 
                  value="${globalDiscountVal}" 
                  class="w-12 p-0.5 text-center bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700 rounded text-[9px] font-mono outline-none"
                >
                <select id="pos-discount-type" class="p-0.5 text-[9px] bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700 rounded outline-none text-slate-600 dark:text-gray-300">
                  <option value="percentage" ${globalDiscountType === 'percentage' ? 'selected' : ''}>%</option>
                  <option value="fixed" ${globalDiscountType === 'fixed' ? 'selected' : ''}>SAR</option>
                </select>
              </div>
            </div>

            <div class="flex justify-between text-slate-500 dark:text-gray-400 text-[10px]">
              <span>${isAr ? 'ضريبة القيمة المضافة (15%):' : 'VAT (15% Included):'}</span>
              <span class="font-mono font-semibold">${totals.vat.toLocaleString()} SAR</span>
            </div>
            
            <!-- Grand Net Total -->
            <div class="flex justify-between items-center pt-2 border-t border-dashed border-gray-200 dark:border-darkbg-700/80">
              <span class="font-bold text-slate-800 dark:text-gray-200 text-xs">${isAr ? 'الصافي المستحق:' : 'Net Invoice Amount:'}</span>
              <span class="text-base font-extrabold text-brand-600 dark:text-brand-400 font-mono">${totals.netTotal.toLocaleString()} SAR</span>
            </div>
          </div>

          <!-- Checkout payment methods -->
          <div class="space-y-1.5 select-none">
            <label class="text-[8px] font-bold text-slate-400 uppercase">${isAr ? 'طريقة السداد / الدفع:' : 'Select Payment Method:'}</label>
            <div class="grid grid-cols-4 gap-1">
              <button class="pay-method-btn touch-btn py-1.5 rounded-lg border text-[9px] font-bold transition-all ${selectedPaymentMethod === 'cash' ? 'bg-brand-600 border-brand-600 text-white shadow' : 'border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-50'}" data-method="cash">
                💸 ${isAr ? 'نقدي' : 'Cash'}
              </button>
              <button class="pay-method-btn touch-btn py-1.5 rounded-lg border text-[9px] font-bold transition-all ${selectedPaymentMethod === 'wallet' ? 'bg-brand-600 border-brand-600 text-white shadow' : 'border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-50'}" data-method="wallet">
                📱 ${isAr ? 'محفظة' : 'Wallet'}
              </button>
              <button class="pay-method-btn touch-btn py-1.5 rounded-lg border text-[9px] font-bold transition-all ${selectedPaymentMethod === 'bank' ? 'bg-brand-600 border-brand-600 text-white shadow' : 'border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-50'}" data-method="bank">
                🏦 ${isAr ? 'بنكي' : 'Bank'}
              </button>
              <button class="pay-method-btn touch-btn py-1.5 rounded-lg border text-[9px] font-bold transition-all ${selectedPaymentMethod === 'split' ? 'bg-brand-600 border-brand-600 text-white shadow' : 'border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-50'}" data-method="split">
                ⚖ ${isAr ? 'مجزأ' : 'Split'}
              </button>
            </div>
          </div>

          <!-- Split payment input boxes -->
          <div id="pos-split-inputs" class="hidden grid grid-cols-3 gap-2 bg-slate-50 dark:bg-darkbg-900/60 p-2 rounded-xl border border-gray-100 dark:border-darkbg-700">
            <div class="space-y-0.5">
              <label class="text-[7px] text-slate-400 font-bold block">${isAr ? 'المبلغ النقدي:' : 'Cash portion:'}</label>
              <input type="number" id="split-cash" value="${splitCashAmount}" class="w-full p-1 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700 rounded text-[10px] font-mono outline-none text-center">
            </div>
            <div class="space-y-0.5">
              <label class="text-[7px] text-slate-400 font-bold block">${isAr ? 'المبلغ البنكي:' : 'Bank portion:'}</label>
              <input type="number" id="split-bank" value="${splitBankAmount}" class="w-full p-1 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700 rounded text-[10px] font-mono outline-none text-center">
            </div>
            <div class="space-y-0.5">
              <label class="text-[7px] text-slate-400 font-bold block">${isAr ? 'المحفظة:' : 'Wallet portion:'}</label>
              <input type="number" id="split-wallet" value="${splitWalletAmount}" class="w-full p-1 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700 rounded text-[10px] font-mono outline-none text-center">
            </div>
            <div class="col-span-3 text-[8px] font-bold text-right text-slate-400 font-mono" id="split-validation-msg">
              ${isAr ? 'مجموع الدفع: 0.00 ريال' : 'Total Split: 0.00 SAR'}
            </div>
          </div>

          <!-- Trigger checkout button -->
          <button id="pos-checkout-btn" class="touch-btn w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 ${posCart.length === 0 ? 'opacity-50 pointer-events-none' : ''}">
            <i data-lucide="check-circle-2" class="w-4.5 h-4.5"></i>
            <span>${isAr ? 'تأكيد وحفظ الطلب وطباعة الفاتورة' : 'Confirm Order & Print Invoice'}</span>
          </button>
        </div>

      </div>

    </div>

    <!-- Quick Register CRM Customer Modal -->
    <div id="pos-add-customer-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl p-5 space-y-4">
        <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2">
          👤 ${isAr ? 'تسجيل مزارع عميل جديد' : 'Register New Farmer / CRM'}
        </h3>
        <div class="space-y-3">
          <div class="space-y-1">
            <label class="text-[9px] font-bold text-slate-400 block">${isAr ? 'الاسم بالكامل *' : 'Full Name *'}</label>
            <input type="text" id="new-cust-name" class="form-input text-xs" required>
          </div>
          <div class="space-y-1">
            <label class="text-[9px] font-bold text-slate-400 block">${isAr ? 'رقم الهاتف الموحد *' : 'Contact Phone *'}</label>
            <input type="tel" id="new-cust-phone" class="form-input text-xs" required>
          </div>
          <div class="space-y-1">
            <label class="text-[9px] font-bold text-slate-400 block">${isAr ? 'البريد الإلكتروني' : 'Email Address'}</label>
            <input type="email" id="new-cust-email" class="form-input text-xs">
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-darkbg-700/60 select-none">
          <button type="button" id="close-add-cust-modal" class="px-3 py-1.5 border border-gray-200 rounded-lg text-[10px] text-slate-500 hover:bg-slate-50">${isAr ? 'إلغاء' : 'Cancel'}</button>
          <button type="button" id="save-new-cust-btn" class="px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-[10px] font-bold">${isAr ? 'حفظ وتسجيل' : 'Save Customer'}</button>
        </div>
      </div>
    </div>

    <!-- Print & PDF Preview Modal overlay -->
    <div id="pos-print-preview-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col p-6 space-y-4 my-8">
        
        <!-- Modal top actions toolbar -->
        <div class="flex items-center justify-between border-b border-gray-100 dark:border-darkbg-700 pb-3 select-none">
          <div class="flex items-center gap-2">
            <button id="layout-toggle-a4" class="px-3 py-1.5 rounded-lg text-[10px] font-bold bg-brand-600 text-white shadow" data-layout="a4">
              📄 A4 Document
            </button>
            <button id="layout-toggle-thermal" class="px-3 py-1.5 rounded-lg text-[10px] font-bold border border-gray-200 dark:border-darkbg-700 text-slate-600 dark:text-gray-300 hover:bg-slate-50" data-layout="thermal">
              🔥 Thermal Ticket (80mm)
            </button>
          </div>
          
          <div class="flex items-center gap-1.5">
            <button id="pdf-export-btn" class="p-1.5 border border-brand-500/20 text-brand-600 hover:bg-brand-600/10 rounded-lg" title="${isAr ? 'حفظ كملف PDF' : 'Save PDF'}">
              <i data-lucide="download" class="w-4 h-4"></i>
            </button>
            <button id="print-dialog-btn" class="p-1.5 border border-gray-200 dark:border-darkbg-700 hover:bg-slate-50 rounded-lg text-slate-600 dark:text-gray-300" title="${isAr ? 'طباعة مباشرة' : 'Direct Print'}">
              <i data-lucide="printer" class="w-4 h-4"></i>
            </button>
            <button id="close-print-modal" class="p-1.5 border border-gray-200 dark:border-darkbg-700 hover:bg-slate-50 rounded-lg text-slate-500" title="${isAr ? 'إغلاق' : 'Close'}">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- Rendered print view container -->
        <div id="print-view-document-wrapper" class="border border-gray-200 dark:border-darkbg-700/60 p-6 bg-white dark:bg-slate-900 rounded-xl overflow-y-auto max-h-[60vh] flex justify-center">
          <div id="print-view-document" class="w-full text-slate-800 font-sans" style="font-family: 'Cairo', 'Inter', sans-serif;">
            <!-- Rendered dynamically -->
          </div>
        </div>

        <!-- Footer -->
        <div class="text-center text-[9px] text-slate-400 select-none">
          ${isAr ? 'يتوافق تخطيط الطباعة مع متطلبات هيئة الزكاة والضريبة والجمارك والربط المزدوج.' : 'Print layout is fully optimized for local standard corporate compliance.'}
        </div>
      </div>
    </div>
  `;

  // 5. Connect all interactive listeners
  const posSearchInput = document.getElementById("pos-prod-search");
  posSearchInput?.addEventListener("input", (e) => {
    posSearchQuery = e.target.value;
    renderPOSContent(container, isAr);
    // refocus search input
    document.getElementById("pos-prod-search").focus();
  });

  // Category pills selection
  container.querySelectorAll(".cat-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      posCategoryFilter = btn.getAttribute("data-cat");
      renderPOSContent(container, isAr);
    });
  });

  // Helper to add product to cart with Unit Selection and Stock validation
  const addProductToCart = (p) => {
    const exist = posCart.find(x => x.ProductId === p.ProductId);
    if (exist) {
      const factor = exist.Unit === 'carton' ? (exist.PiecesPerCarton || 10) : 1;
      const nextPieces = (exist.Quantity + 1) * factor;
      if (nextPieces > p.Quantity) {
        triggerSound('error');
        alert(isAr ? "لا يمكنك بيع كمية أكبر من المتاح بالمخزن!" : "Cannot add more than available warehouse levels!");
        return false;
      }
      exist.Quantity++;
    } else {
      posCart.push({
        ProductId: p.ProductId,
        ProductName: p.Name,
        SKU: p.SKU,
        Barcode: p.Barcode || '',
        Quantity: 1,
        Unit: 'piece',
        PiecePrice: p.PiecePrice || p.SalePrice,
        CartonPrice: p.CartonPrice || (p.SalePrice * 10),
        PiecesPerCarton: p.PiecesPerCarton || 10,
        UnitPrice: p.PiecePrice || p.SalePrice,
        CostPrice: p.PurchasePrice || (p.SalePrice * 0.7)
      });
    }
    triggerSound('success');
    return true;
  };

  // Adding product to cart
  container.querySelectorAll(".product-card-pos").forEach(card => {
    card.addEventListener("click", () => {
      const pid = card.getAttribute("data-pid");
      const p = products.find(x => x.ProductId === pid);
      if (p) {
        if (p.Quantity <= 0) {
          triggerSound('error');
          alert(isAr ? "عذراً، هذا المنتج نفد من المخزن!" : "Sorry, this product is out of stock!");
          return;
        }
        if (addProductToCart(p)) {
          renderPOSContent(container, isAr);
        }
      }
    });
  });

  // Cart quantity adjusters
  // Cart quantity adjusters
  container.querySelectorAll(".cart-qty-plus").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-idx"));
      const cartItem = posCart[idx];
      const p = products.find(x => x.ProductId === cartItem.ProductId);
      if (p) {
        const factor = cartItem.Unit === 'carton' ? (cartItem.PiecesPerCarton || 10) : 1;
        const nextPieces = (cartItem.Quantity + 1) * factor;
        if (nextPieces <= p.Quantity) {
          cartItem.Quantity++;
          renderPOSContent(container, isAr);
        } else {
          triggerSound('error');
          alert(isAr ? "وصلت للحد الأقصى المتاح بالمستودعات!" : "Cannot exceed available inventory!");
        }
      }
    });
  });

  // Cart unit selection listener
  container.querySelectorAll(".cart-unit-select").forEach(select => {
    select.addEventListener("change", (e) => {
      const idx = parseInt(select.getAttribute("data-idx"));
      const cartItem = posCart[idx];
      const p = products.find(x => x.ProductId === cartItem.ProductId);
      const newUnit = e.target.value;
      if (p) {
        const factor = newUnit === 'carton' ? (cartItem.PiecesPerCarton || 10) : 1;
        const reqPieces = cartItem.Quantity * factor;
        if (reqPieces > p.Quantity) {
          triggerSound('error');
          alert(isAr 
            ? `عذراً، المخزون المتاح لا يكفي لتغيير الوحدة إلى كرتون! المخزون المتاح: ${p.Quantity} حبة، والمطلوب: ${reqPieces} حبة.` 
            : `Sorry, available stock is insufficient to switch to Carton! Available: ${p.Quantity} units, required: ${reqPieces} units.`);
          select.value = cartItem.Unit;
          return;
        }
        cartItem.Unit = newUnit;
        cartItem.UnitPrice = newUnit === 'carton' ? cartItem.CartonPrice : cartItem.PiecePrice;
        renderPOSContent(container, isAr);
      }
    });
  });

  container.querySelectorAll(".cart-qty-minus").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-idx"));
      if (posCart[idx].Quantity > 1) {
        posCart[idx].Quantity--;
      } else {
        posCart.splice(idx, 1);
      }
      renderPOSContent(container, isAr);
    });
  });

  // Cart price edits
  container.querySelectorAll(".cart-price-input").forEach(input => {
    input.addEventListener("change", (e) => {
      const idx = parseInt(input.getAttribute("data-idx"));
      const newPrice = parseFloat(e.target.value);
      if (newPrice >= 0) {
        posCart[idx].UnitPrice = newPrice;
        renderPOSContent(container, isAr);
      }
    });
  });

  // Remove item
  container.querySelectorAll(".cart-remove-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-idx"));
      posCart.splice(idx, 1);
      renderPOSContent(container, isAr);
    });
  });

  // Global Discount inputs
  const discInput = document.getElementById("pos-discount-input");
  discInput?.addEventListener("change", (e) => {
    const val = parseFloat(e.target.value);
    if (val >= 0) {
      globalDiscountVal = val;
      renderPOSContent(container, isAr);
    }
  });

  const discType = document.getElementById("pos-discount-type");
  discType?.addEventListener("change", (e) => {
    globalDiscountType = e.target.value;
    renderPOSContent(container, isAr);
  });

  // Customer selection change
  const custSelect = document.getElementById("pos-customer-select");
  custSelect?.addEventListener("change", (e) => {
    selectedCustomerId = e.target.value;
  });

  // Document type change
  const docSelect = document.getElementById("pos-doc-type");
  docSelect?.addEventListener("change", (e) => {
    selectedDocType = e.target.value;
  });

  // Payment method selection
  container.querySelectorAll(".pay-method-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedPaymentMethod = btn.getAttribute("data-method");
      
      // Toggle inputs panel visibility
      const splitPanel = document.getElementById("pos-split-inputs");
      if (selectedPaymentMethod === 'split') {
        splitPanel?.classList.remove("hidden");
        splitCashAmount = totals.netTotal / 2;
        splitBankAmount = totals.netTotal / 2;
        splitWalletAmount = 0;
        updateSplitSummary();
      } else {
        splitPanel?.classList.add("hidden");
      }
      
      renderPOSContent(container, isAr);
    });
  });

  const updateSplitSummary = () => {
    const totalSplit = splitCashAmount + splitBankAmount + splitWalletAmount;
    const msgEl = document.getElementById("split-validation-msg");
    if (msgEl) {
      const isMatch = Math.abs(totalSplit - totals.netTotal) < 0.05;
      msgEl.innerHTML = isAr 
        ? `مجموع الدفع: ${totalSplit.toFixed(2)} ريال (${isMatch ? '<span class="text-success">متطابق ✔</span>' : '<span class="text-danger">غير متطابق ❌</span>'})`
        : `Total Split: ${totalSplit.toFixed(2)} SAR (${isMatch ? '<span class="text-success">Matched ✔</span>' : '<span class="text-danger">Mismatch ❌</span>'})`;
    }
  };

  // Bind split inputs
  if (selectedPaymentMethod === 'split') {
    const splitPanel = document.getElementById("pos-split-inputs");
    splitPanel?.classList.remove("hidden");
    updateSplitSummary();

    const inCash = document.getElementById("split-cash");
    const inBank = document.getElementById("split-bank");
    const inWallet = document.getElementById("split-wallet");

    inCash?.addEventListener("input", (e) => {
      splitCashAmount = parseFloat(e.target.value) || 0;
      updateSplitSummary();
    });
    inBank?.addEventListener("input", (e) => {
      splitBankAmount = parseFloat(e.target.value) || 0;
      updateSplitSummary();
    });
    inWallet?.addEventListener("input", (e) => {
      splitWalletAmount = parseFloat(e.target.value) || 0;
      updateSplitSummary();
    });
  }

  // QR Barcode scanning simulator click
  document.getElementById("pos-qr-scan-btn")?.addEventListener("click", () => {
    if (products.length === 0) return;
    const randIdx = Math.floor(Math.random() * products.length);
    const p = products[randIdx];
    
    // Simulate barcode entry
    posSearchQuery = p.Barcode || p.SKU || p.Name;
    triggerSound('success');
    window.showToast(
      isAr ? `مسح ضوئي محاكاة: تم التعرف على المنتج [${p.Name}]` : `Simulated Scan: Identified product [${p.Name}]`, 
      "success"
    );
    
    // Auto add to cart
    const exist = posCart.find(x => x.ProductId === p.ProductId);
    if (exist) {
      if (exist.Quantity < p.Quantity) exist.Quantity++;
    } else {
      posCart.push({
        ProductId: p.ProductId,
        ProductName: p.Name,
        SKU: p.SKU,
        Quantity: 1,
        UnitPrice: p.SalePrice,
        CostPrice: p.PurchasePrice || (p.SalePrice * 0.7)
      });
    }

    renderPOSContent(container, isAr);
  });

  // Customer fast-registration modal trigger
  document.getElementById("pos-quick-add-cust-btn")?.addEventListener("click", () => {
    document.getElementById("pos-add-customer-modal").classList.remove("hidden");
  });

  document.getElementById("close-add-cust-modal")?.addEventListener("click", () => {
    document.getElementById("pos-add-customer-modal").classList.add("hidden");
  });

  document.getElementById("save-new-cust-btn")?.addEventListener("click", () => {
    const name = document.getElementById("new-cust-name").value.trim();
    const phone = document.getElementById("new-cust-phone").value.trim();
    const email = document.getElementById("new-cust-email").value.trim();

    if (!name || !phone) {
      alert(isAr ? "يرجى تعبئة الحقول المطلوبة!" : "Please fill required fields!");
      return;
    }

    const newCust = {
      CustomerId: `cust-${customers.length + 1}`,
      Name: name,
      CustomerCode: `CUST-POS-${customers.length + 1001}`,
      Phone: phone,
      Email: email || 'farmer@agriculture.corp',
      LoyaltyPoints: 10, // Sign up points bonus
      Segment: 'General'
    };

    // Save state
    stateManager.setState({ customers: [...customers, newCust] });
    
    // Auto select
    selectedCustomerId = newCust.CustomerId;
    
    document.getElementById("pos-add-customer-modal").classList.add("hidden");
    
    // Reset inputs
    document.getElementById("new-cust-name").value = "";
    document.getElementById("new-cust-phone").value = "";
    document.getElementById("new-cust-email").value = "";

    window.showToast(
      isAr ? `تم تسجيل العميل (${name}) بنجاح!` : `New customer registered: ${name}!`, 
      "success"
    );
    
    renderPOSContent(container, isAr);
  });

  // POS Checkout Execution
  document.getElementById("pos-checkout-btn")?.addEventListener("click", () => {
    if (posCart.length === 0) return;

    // Validate Split Payment total
    if (selectedPaymentMethod === 'split') {
      const splitTotal = splitCashAmount + splitBankAmount + splitWalletAmount;
      if (Math.abs(splitTotal - totals.netTotal) > 0.05) {
        alert(isAr 
          ? `مجموع الدفع المجزأ (${splitTotal.toFixed(2)} ريال) يجب أن يطابق تماماً صافي الفاتورة (${totals.netTotal.toFixed(2)} ريال)` 
          : `Split payment total (${splitTotal.toFixed(2)} SAR) must match invoice amount (${totals.netTotal.toFixed(2)} SAR)`);
        return;
      }
    }

    // Customer reference details
    let customerName = isAr ? 'عميل نقدي عابر' : 'Walk-in Customer';
    let customerObj = null;
    if (selectedCustomerId !== 'walk-in') {
      customerObj = customers.find(x => x.CustomerId === selectedCustomerId);
      if (customerObj) {
        customerName = customerObj.Name;
      }
    }

    // Validate Wallet balance if selected
    if (selectedPaymentMethod === 'wallet' || (selectedPaymentMethod === 'split' && splitWalletAmount > 0)) {
      const requiredWalletVal = selectedPaymentMethod === 'wallet' ? totals.netTotal : splitWalletAmount;
      const walletList = state.walletBalances || [];
      const matchWallet = walletList.find(w => w.OwnerId === selectedCustomerId || (customerObj && w.OwnerName === customerObj.Name));
      if (!matchWallet || matchWallet.Balance < requiredWalletVal) {
        alert(isAr 
          ? `رصيد المحفظة غير كافٍ! الرصيد المتاح: ${(matchWallet ? matchWallet.Balance : 0).toFixed(2)} ريال. المبلغ المطلوب: ${requiredWalletVal.toFixed(2)} ريال.` 
          : `Insufficient wallet balance! Available: ${(matchWallet ? matchWallet.Balance : 0).toFixed(2)} SAR. Required: ${requiredWalletVal.toFixed(2)} SAR.`);
        return;
      }
      
      // Decrement wallet balance
      const updatedWallets = walletList.map(w => {
        if (w.WalletId === matchWallet.WalletId) {
          return { ...w, Balance: w.Balance - requiredWalletVal };
        }
        return w;
      });
      stateManager.setState({ walletBalances: updatedWallets });
    }

    // Award loyalty points to existing customer
    if (customerObj) {
      const earnedPts = Math.floor(totals.netTotal / 50); // 1 point per 50 SAR spent
      if (earnedPts > 0) {
        const updatedCusts = customers.map(c => {
          if (c.CustomerId === customerObj.CustomerId) {
            return { ...c, LoyaltyPoints: (c.LoyaltyPoints || 0) + earnedPts };
          }
          return c;
        });
        stateManager.setState({ customers: updatedCusts });
      }
    }

    // Decrement inventory warehouse levels and product catalog stock
    const inventory = state.inventory || [];
    const updatedInventory = inventory.map(item => {
      const cartMatch = posCart.find(c => c.ProductName === item.ProductName || c.SKU === item.SKU);
      if (cartMatch) {
        const factor = cartMatch.Unit === 'carton' ? (cartMatch.PiecesPerCarton || 10) : 1;
        const qtyInPieces = cartMatch.Quantity * factor;
        return { 
          ...item, 
          QuantityOnHand: Math.max(0, item.QuantityOnHand - qtyInPieces),
          QuantityAvailable: Math.max(0, item.QuantityAvailable - qtyInPieces) 
        };
      }
      return item;
    });

    const updatedProducts = products.map(p => {
      const cartMatch = posCart.find(c => c.ProductId === p.ProductId);
      if (cartMatch) {
        const factor = cartMatch.Unit === 'carton' ? (cartMatch.PiecesPerCarton || 10) : 1;
        const qtyInPieces = cartMatch.Quantity * factor;
        return {
          ...p,
          Quantity: Math.max(0, p.Quantity - qtyInPieces)
        };
      }
      return p;
    });

    // Write financial entries to double-entry general ledger with specific cash/bank/wallet accounts
    const journalEntries = state.recentJournalEntries || [];
    const newJournalLines = [];
    if (selectedPaymentMethod === 'cash') {
      newJournalLines.push({ AccountCode: "110101", AccountName: isAr ? "الصندوق والنقدية" : "Cash Box", Debit: totals.netTotal, Credit: 0 });
    } else if (selectedPaymentMethod === 'bank') {
      newJournalLines.push({ AccountCode: "110102", AccountName: isAr ? "البنك" : "Bank Account", Debit: totals.netTotal, Credit: 0 });
    } else if (selectedPaymentMethod === 'wallet') {
      newJournalLines.push({ AccountCode: "110105", AccountName: isAr ? "المحفظة الإلكترونية" : "E-Wallet Account", Debit: totals.netTotal, Credit: 0 });
    } else if (selectedPaymentMethod === 'split') {
      if (splitCashAmount > 0) {
        newJournalLines.push({ AccountCode: "110101", AccountName: isAr ? "الصندوق والنقدية" : "Cash Box", Debit: splitCashAmount, Credit: 0 });
      }
      if (splitBankAmount > 0) {
        newJournalLines.push({ AccountCode: "110102", AccountName: isAr ? "البنك" : "Bank Account", Debit: splitBankAmount, Credit: 0 });
      }
      if (splitWalletAmount > 0) {
        newJournalLines.push({ AccountCode: "110105", AccountName: isAr ? "المحفظة الإلكترونية" : "E-Wallet Account", Debit: splitWalletAmount, Credit: 0 });
      }
    }
    
    // Credit Revenue and VAT
    newJournalLines.push({ AccountCode: "410101", AccountName: isAr ? "إيرادات المبيعات الزراعية" : "Agricultural Sales Revenue", Debit: 0, Credit: totals.subtotal });
    if (totals.vat > 0) {
      newJournalLines.push({ AccountCode: "210501", AccountName: isAr ? "ضريبة القيمة المضافة المحصلة" : "VAT Collected (15%)", Debit: 0, Credit: totals.vat });
    }

    const newJournalId = `jv-2026-${1000 + journalEntries.length + 1}`;
    const newJournal = {
      JournalEntryId: newJournalId,
      EntryNumber: `JV-${newJournalId.toUpperCase()}`,
      EntryDate: new Date().toISOString().split('T')[0],
      Status: 2, // Confirmed
      Description: `قيد مبيعات نقطة البيع لـ ${customerName} - فاتورة ${selectedDocType}`,
      Lines: newJournalLines
    };

    // Save transaction records depending on selected type
    const newTxId = `TX-${Date.now().toString().slice(-6)}`;
    const invoices = state.invoices || [];
    const quotations = state.quotations || [];
    const salesOrders = state.salesOrders || [];
    
    let docObj = null;

    if (selectedDocType === 'tax-invoice' || selectedDocType === 'sales-invoice') {
      docObj = {
        InvoiceId: `inv-2026-${100 + invoices.length + 1}`,
        SalesOrderId: `so-pos-${newTxId}`,
        CustomerName: customerName,
        TotalAmount: totals.netTotal,
        TaxAmount: totals.vat,
        PaidAmount: totals.netTotal,
        Status: 2, // Paid
        Date: new Date().toISOString().split('T')[0],
        DueDate: new Date().toISOString().split('T')[0],
        Items: [...posCart],
        PaymentMethod: selectedPaymentMethod.toUpperCase(),
        InvoiceType: selectedDocType
      };
      stateManager.setState({ invoices: [docObj, ...invoices] });
    } else if (selectedDocType === 'quotation') {
      docObj = {
        QuotationId: `q-${100 + quotations.length + 1}`,
        CustomerName: customerName,
        TotalAmount: totals.netTotal,
        Status: 1, // Pending
        Date: new Date().toISOString().split('T')[0],
        Items: [...posCart]
      };
      stateManager.setState({ quotations: [docObj, ...quotations] });
    } else { // proforma
      docObj = {
        SalesOrderId: `so-pos-${newTxId}`,
        QuotationId: `q-proforma-${newTxId}`,
        CustomerName: customerName,
        TotalAmount: totals.netTotal,
        Status: 2, // Confirmed
        Date: new Date().toISOString().split('T')[0],
        Items: [...posCart]
      };
      stateManager.setState({ salesOrders: [docObj, ...salesOrders] });
    }

    // Write audit trail
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "POS",
      Action: "CREATE_SALE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `عملية بيع كاشير: توليد وثيقة (${selectedDocType}) للعميل ${customerName} بقيمة ${totals.netTotal} ريال`
    };

    stateManager.setState({
      products: updatedProducts,
      inventory: updatedInventory,
      recentJournalEntries: [newJournal, ...journalEntries],
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    triggerSound('success');

    // Trigger Print Preview dialog overlay modal
    openPrintPreviewModal(docObj, totals, isAr);

    // Clear cart state
    posCart = [];
    globalDiscountVal = 0;
    renderPOSContent(container, isAr);
  });
}

function openPrintPreviewModal(doc, totals, isAr) {
  const modal = document.getElementById("pos-print-preview-modal");
  if (!modal) return;

  modal.classList.remove("hidden");

  // Keep track of active size layout inside modal
  let activeLayout = "a4"; // a4 vs thermal

  const renderLayout = () => {
    const wrapper = document.getElementById("print-view-document");
    if (!wrapper) return;

    // Load custom invoice designer parameters if saved in localStorage
    const savedDesign = localStorage.getItem('erp_invoice_design');
    let design = {
      logoUrl: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=80",
      companyName: isAr ? "شركة الراجحي للمبيعات الزراعية" : "Al Rajhi Agricultural Corp",
      header: isAr ? "فاتورة ضريبية مبسطة" : "Simplified Tax Invoice",
      footer: isAr ? "شكراً لتسوقكم معنا! المنتجات الزراعية المباعة لا ترد ولا تستبدل بعد ٧ أيام." : "Thank you for your business! Seeds and fertilizers are non-refundable after opening.",
      watermark: "OFFICIAL ERP",
      primaryColor: "#0D522C",
      fontFamily: "Cairo",
      layout: "classic"
    };
    if (savedDesign) {
      try {
        design = { ...design, ...JSON.parse(savedDesign) };
      } catch(e) {}
    }

    const docId = doc.InvoiceId || doc.SalesOrderId || doc.QuotationId || "TX-DRAFT-1";
    const docDate = doc.Date || new Date().toISOString().split('T')[0];
    const customer = doc.CustomerName || (isAr ? "عميل نقدي" : "Walk-in Customer");
    const payMethod = doc.PaymentMethod || "CASH";

    if (activeLayout === 'thermal') {
      // 80mm thermal receipt layout
      wrapper.innerHTML = `
        <div class="p-2 border border-slate-300 rounded-lg mx-auto bg-white text-black text-xs space-y-3 relative overflow-hidden" style="max-width: 290px; font-family: '${design.fontFamily}', 'Cairo', sans-serif;">
          <!-- Simulated Watermark -->
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none text-2xl font-bold uppercase rotate-45 select-none">${design.watermark}</div>

          <!-- Ticket Header -->
          <div class="text-center space-y-1">
            <img src="${design.logoUrl}" class="w-10 h-10 object-cover mx-auto rounded-full border border-gray-100">
            <h3 class="font-extrabold text-sm" style="color: ${design.primaryColor}">${design.companyName}</h3>
            <p class="text-[9px] text-slate-500">${design.header}</p>
            <p class="text-[8px] text-slate-400 font-mono">${docId}</p>
          </div>

          <hr class="border-dashed border-slate-300">

          <!-- Meta -->
          <div class="text-[8px] space-y-0.5 text-slate-600 font-mono">
            <div class="flex justify-between"><span>${isAr ? 'التاريخ:' : 'Date:'}</span><span>${docDate}</span></div>
            <div class="flex justify-between"><span>${isAr ? 'العميل:' : 'Customer:'}</span><span class="font-bold">${customer}</span></div>
            <div class="flex justify-between"><span>${isAr ? 'طريقة الدفع:' : 'Pay Method:'}</span><span>${payMethod}</span></div>
          </div>

          <hr class="border-dashed border-slate-300">

          <!-- Items list -->
          <div class="space-y-1.5 text-[8px]">
            <div class="flex justify-between font-bold border-b pb-0.5 mb-1 text-slate-500">
              <span class="flex-1 pr-1 text-[7px]">${isAr ? 'البند / الوصف / الوحدة' : 'Item / Unit'}</span>
              <span class="w-10 text-center text-[7px]">${isAr ? 'الكمية' : 'Qty'}</span>
              <span class="w-12 text-right text-[7px]">${isAr ? 'السعر' : 'Price'}</span>
              <span class="w-16 text-right text-[7px]">${isAr ? 'الإجمالي' : 'Total'}</span>
            </div>
            ${doc.Items.map(item => `
              <div class="flex justify-between font-mono py-0.5 border-b border-gray-50">
                <div class="flex-1 pr-1">
                  <div class="font-bold">${item.ProductName}</div>
                  <div class="text-[6.5px] text-slate-400 font-normal">
                    [${item.Unit === 'carton' ? (isAr ? 'كرتون' : 'Carton') : (isAr ? 'حبة' : 'Piece')}]
                  </div>
                </div>
                <div class="w-10 text-center">x${item.Quantity}</div>
                <div class="w-12 text-right">${(item.UnitPrice).toFixed(2)}</div>
                <div class="w-16 text-right font-extrabold">${(item.UnitPrice * item.Quantity).toFixed(2)}</div>
              </div>
            `).join("")}
          </div>

          <hr class="border-dashed border-slate-300">

          <!-- Totals -->
          <div class="space-y-1 text-[9px] font-mono">
            <div class="flex justify-between"><span>Subtotal:</span><span>${totals.subtotal.toFixed(2)}</span></div>
            <div class="flex justify-between text-danger"><span>Discount:</span><span>-${totals.discount.toFixed(2)}</span></div>
            <div class="flex justify-between"><span>VAT (15%):</span><span>${totals.vat.toFixed(2)}</span></div>
            <div class="flex justify-between font-extrabold text-sm border-t border-dashed border-slate-300 pt-1">
              <span>NET TOTAL:</span>
              <span>${totals.netTotal.toFixed(2)} SAR</span>
            </div>
          </div>

          <!-- ZATCA QR Code Simulation (Standard KSA Compliance) -->
          <div class="text-center pt-3 space-y-1">
            <div class="w-20 h-20 bg-slate-100 border border-slate-200 mx-auto p-1 flex items-center justify-center rounded">
              <!-- Inline simulated tiny grid for QR code visual -->
              <div class="grid grid-cols-5 gap-0.5 w-full h-full opacity-70">
                ${Array(25).fill(0).map(() => `<div class="bg-black ${Math.random() > 0.4 ? 'opacity-100' : 'opacity-0'}"></div>`).join("")}
              </div>
            </div>
            <span class="text-[7px] text-slate-400 block font-mono">ZATCA Compliant QR</span>
          </div>

          <div class="text-center text-[7px] text-slate-500 pt-2 border-t border-dashed border-slate-200 leading-normal">
            ${design.footer}
          </div>
        </div>
      `;
    } else {
      // Standard A4 Layout
      wrapper.innerHTML = `
        <div class="p-8 border border-slate-200 rounded-xl max-w-full bg-white text-slate-800 space-y-6 relative overflow-hidden" style="width: 100%; font-family: '${design.fontFamily}', 'Cairo', sans-serif;">
          <!-- Simulated Watermark -->
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] select-none text-6xl font-bold uppercase rotate-45 select-none">${design.watermark}</div>

          <!-- Corporate Letterhead -->
          <div class="flex justify-between items-start border-b border-gray-100 pb-5">
            <div class="flex items-center gap-3">
              <img src="${design.logoUrl}" class="w-12 h-12 object-cover rounded-xl border">
              <div>
                <h2 class="text-base font-extrabold" style="color: ${design.primaryColor}">${design.companyName}</h2>
                <p class="text-[9px] text-slate-400">${isAr ? 'القصيم - فروع المبيعات الزراعية والبيطرية' : 'Al Qassim - Agriculture & Veterinary ERP Branch'}</p>
                <p class="text-[9px] text-slate-400">VAT: 300099988800003</p>
              </div>
            </div>
            <div class="text-right">
              <h1 class="text-lg font-extrabold uppercase tracking-wide" style="color: ${design.primaryColor}">${design.header}</h1>
              <span class="text-[9px] px-2 py-0.5 bg-success/10 text-success rounded-lg font-bold">${isAr ? 'رقم الفاتورة' : 'Invoice ID'}: ${docId}</span>
            </div>
          </div>

          <!-- Customer info & dates -->
          <div class="grid grid-cols-2 gap-4 text-[10px] text-slate-600 bg-slate-50 p-4 rounded-xl">
            <div class="space-y-1">
              <span class="text-[8px] font-bold text-slate-400 uppercase block">${isAr ? 'مستند العميل:' : 'Bill To:'}</span>
              <p class="font-extrabold text-slate-800 text-xs">${customer}</p>
              <p>${isAr ? 'رقم الاتصال: ' : 'Phone: '} +966505051234</p>
            </div>
            <div class="space-y-1 text-right font-mono">
              <span class="text-[8px] font-bold text-slate-400 uppercase block">${isAr ? 'تواريخ الفاتورة:' : 'Invoice Dates:'}</span>
              <p><strong>${isAr ? 'تاريخ التوليد: ' : 'Invoice Date: '}</strong> ${docDate}</p>
              <p><strong>${isAr ? 'تاريخ الاستحقاق: ' : 'Due Date: '}</strong> ${docDate}</p>
              <p><strong>${isAr ? 'طريقة الدفع: ' : 'Payment Method: '}</strong> ${payMethod}</p>
            </div>
          </div>

          <!-- Items Table -->
          <div class="overflow-x-auto pt-2">
            <table class="w-full text-left [dir='rtl']&:text-right border-collapse text-[10px]">
              <thead>
                <tr class="border-b border-slate-200 text-slate-400 font-bold uppercase text-[9px] bg-slate-50/50">
                  <th class="px-4 py-2">${isAr ? 'المنتج / الوصف' : 'Product & Description'}</th>
                  <th class="px-4 py-2 text-center">${isAr ? 'نوع الوحدة' : 'Unit Type'}</th>
                  <th class="px-4 py-2 text-center">${isAr ? 'الكمية' : 'Qty'}</th>
                  <th class="px-4 py-2 text-right">${isAr ? 'سعر الوحدة' : 'Unit Price'}</th>
                  <th class="px-4 py-2 text-right">${isAr ? 'المجموع' : 'Total'}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 font-mono text-slate-700">
                ${doc.Items.map(item => `
                  <tr>
                    <td class="px-4 py-3 font-bold text-slate-800 text-[10px]">
                      <div>${item.ProductName}</div>
                      <div class="text-[7px] text-slate-400 font-normal mt-0.5">SKU: ${item.SKU} | Barcode: ${item.Barcode || '-'}</div>
                    </td>
                    <td class="px-4 py-3 text-center">${item.Unit === 'carton' ? (isAr ? 'كرتون (Carton)' : 'Carton') : (isAr ? 'حبة (Piece)' : 'Piece')}</td>
                    <td class="px-4 py-3 text-center">${item.Quantity}</td>
                    <td class="px-4 py-3 text-right">${(item.UnitPrice).toFixed(2)}</td>
                    <td class="px-4 py-3 text-right font-bold">${(item.UnitPrice * item.Quantity).toFixed(2)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>

          <!-- Totals Box layout -->
          <div class="flex justify-between items-start pt-6 border-t border-slate-100">
            <!-- Left: compliance QR & notes -->
            <div class="flex gap-4 items-center">
              <div class="w-20 h-20 bg-white border p-1 rounded">
                <div class="grid grid-cols-5 gap-0.5 w-full h-full opacity-90">
                  ${Array(25).fill(0).map(() => `<div class="bg-black ${Math.random() > 0.4 ? 'opacity-100' : 'opacity-0'}"></div>`).join("")}
                </div>
              </div>
              <div class="text-[8px] text-slate-400 max-w-[200px] leading-relaxed">
                ${isAr ? 'هذه الفاتورة خاضعة لمعايير الفوترة الضريبية الإلكترونية المعتمدة محلياً.' : 'This document complies with local Electronic Tax Invoicing parameters and guidelines.'}
              </div>
            </div>
            
            <!-- Right: totals summaries -->
            <div class="w-64 space-y-2 text-[10px] font-mono text-right">
              <div class="flex justify-between border-b pb-1.5"><span>Subtotal:</span><span>${totals.subtotal.toFixed(2)} SAR</span></div>
              <div class="flex justify-between border-b pb-1.5 text-danger"><span>Discount:</span><span>-${totals.discount.toFixed(2)} SAR</span></div>
              <div class="flex justify-between border-b pb-1.5"><span>VAT (15%):</span><span>${totals.vat.toFixed(2)} SAR</span></div>
              <div class="flex justify-between font-extrabold text-sm text-slate-900 border-t pt-2">
                <span>NET TOTAL:</span>
                <span style="color: ${design.primaryColor}">${totals.netTotal.toFixed(2)} SAR</span>
              </div>
            </div>
          </div>

          <!-- Footer terms -->
          <div class="pt-8 border-t border-slate-100 text-center text-[8px] text-slate-400 italic leading-relaxed">
            ${design.footer}
          </div>
        </div>
      `;
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  renderLayout();

  // Attach buttons inside print modal
  const btnA4 = document.getElementById("layout-toggle-a4");
  const btnThermal = document.getElementById("layout-toggle-thermal");

  btnA4?.addEventListener("click", () => {
    activeLayout = "a4";
    btnA4.className = "px-3 py-1.5 rounded-lg text-[10px] font-bold bg-brand-600 text-white shadow";
    btnThermal.className = "px-3 py-1.5 rounded-lg text-[10px] font-bold border border-gray-200 dark:border-darkbg-700 text-slate-600 dark:text-gray-300 hover:bg-slate-50";
    renderLayout();
  });

  btnThermal?.addEventListener("click", () => {
    activeLayout = "thermal";
    btnThermal.className = "px-3 py-1.5 rounded-lg text-[10px] font-bold bg-brand-600 text-white shadow";
    btnA4.className = "px-3 py-1.5 rounded-lg text-[10px] font-bold border border-gray-200 dark:border-darkbg-700 text-slate-600 dark:text-gray-300 hover:bg-slate-50";
    renderLayout();
  });

  document.getElementById("close-print-modal")?.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  document.getElementById("print-dialog-btn")?.addEventListener("click", () => {
    window.print();
  });

  document.getElementById("pdf-export-btn")?.addEventListener("click", () => {
    alert(isAr ? "محاكاة تصدير PDF: تم تحميل ملف الفاتورة بنجاح!" : "Simulated PDF Download: Invoice downloaded successfully!");
  });
}

export function renderSalesDashboardContent(container, isAr) {
  const state = stateManager.getState();
  const invoices = state.invoices || [];
  const customers = state.customers || [];
  const products = state.products || [];

  // Calculate totals
  const todayDate = new Date().toISOString().split('T')[0];
  const todaySales = invoices
    .filter(i => i.Date === todayDate)
    .reduce((sum, i) => sum + (i.TotalAmount || 0), 0);

  const monthlySales = invoices
    .reduce((sum, i) => sum + (i.TotalAmount || 0), 0);

  // Best selling products calculation
  // Group item quantities sold
  const productsSold = {};
  invoices.forEach(inv => {
    (inv.Items || []).forEach(item => {
      productsSold[item.ProductName] = (productsSold[item.ProductName] || 0) + item.Quantity;
    });
  });

  const bestSelling = Object.keys(productsSold)
    .map(name => ({ Name: name, Qty: productsSold[name] }))
    .sort((a,b) => b.Qty - a.Qty)
    .slice(0, 3);

  // Top Customers spend calculation
  const customerSpends = {};
  invoices.forEach(inv => {
    customerSpends[inv.CustomerName] = (customerSpends[inv.CustomerName] || 0) + inv.TotalAmount;
  });

  const topCustomersList = Object.keys(customerSpends)
    .map(name => ({ Name: name, Total: customerSpends[name] }))
    .sort((a,b) => b.Total - a.Total)
    .slice(0, 3);

  container.innerHTML = `
    <!-- Top Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 select-none">
      <div class="glass-card p-4 flex flex-col justify-between h-24 bg-brand-600/5">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'مبيعات اليوم الكاشير' : 'Today\'s Sales'}</span>
        <div>
          <span class="text-xl font-extrabold text-slate-800 dark:text-gray-100">${todaySales.toLocaleString()} SAR</span>
          <span class="text-[8px] text-success font-semibold block mt-1">✔ ${isAr ? 'محدث للتو' : 'Real-time updated'}</span>
        </div>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-24">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي المبيعات الشهرية' : 'Monthly Gross Sales'}</span>
        <div>
          <span class="text-xl font-extrabold text-slate-800 dark:text-gray-100">${monthlySales.toLocaleString()} SAR</span>
          <span class="text-[8px] text-brand-600 block mt-1">📈 +12.4% ${isAr ? 'عن الشهر الماضي' : 'vs last month'}</span>
        </div>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-24">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'عدد الفواتير الصادرة' : 'Total Invoices'}</span>
        <div>
          <span class="text-xl font-extrabold text-slate-800 dark:text-gray-100">${invoices.length}</span>
          <span class="text-[8px] text-slate-400 block mt-1">${isAr ? 'تشمل فواتير ضريبية وأولية' : 'Including proforma invoices'}</span>
        </div>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-24">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي العملاء المشتركين' : 'Active CRM Farmers'}</span>
        <div>
          <span class="text-xl font-extrabold text-slate-800 dark:text-gray-100">${customers.length}</span>
          <span class="text-[8px] text-slate-400 block mt-1">${isAr ? 'عملاء مسجلين بالبرنامج الوطني' : 'Registered in loyalty scoring'}</span>
        </div>
      </div>
    </div>

    <!-- Analytics grids -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- Best Selling products list -->
      <div class="glass-card space-y-4">
        <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b pb-2 flex items-center gap-1.5">
          <i data-lucide="award" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'المنتجات الأكثر مبيعاً' : 'Best Selling Products'}</span>
        </h3>
        <div class="space-y-3.5 pt-2">
          ${bestSelling.length === 0 ? `
            <div class="text-center text-xs text-slate-400 py-6">${isAr ? 'لا تتوفر مبيعات للمقارنة' : 'No sales records yet.'}</div>
          ` : bestSelling.map((item, idx) => {
            const pct = Math.min(100, Math.max(15, (item.Qty / (bestSelling[0].Qty || 1)) * 100));
            return `
              <div class="space-y-1">
                <div class="flex justify-between text-[10px] font-bold">
                  <span class="text-slate-700 dark:text-gray-300">${item.Name}</span>
                  <span class="text-brand-600 font-mono">${item.Qty} ${isAr ? 'كيس/عبوة' : 'Units'}</span>
                </div>
                <div class="w-full bg-slate-100 dark:bg-darkbg-900 rounded-full h-1.5 overflow-hidden">
                  <div class="bg-brand-600 h-1.5 rounded-full" style="width: ${pct}%"></div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Top Customers -->
      <div class="glass-card space-y-4">
        <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b pb-2 flex items-center gap-1.5">
          <i data-lucide="users" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'العملاء الأكثر شراءً (CRM)' : 'Top Customers'}</span>
        </h3>
        <div class="space-y-3 pt-1">
          ${topCustomersList.length === 0 ? `
            <div class="text-center text-xs text-slate-400 py-6">${isAr ? 'لا تتوفر سجلات للعملاء' : 'No customer spent logs.'}</div>
          ` : topCustomersList.map((c, idx) => `
            <div class="flex items-center justify-between p-2 bg-slate-50 dark:bg-darkbg-900/40 rounded-xl">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-full bg-brand-600/10 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold text-[10px]">#${idx+1}</span>
                <span class="text-[10px] font-bold text-slate-700 dark:text-gray-300">${c.Name}</span>
              </div>
              <span class="text-[10px] font-mono font-extrabold text-slate-900 dark:text-white">${c.Total.toLocaleString()} SAR</span>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Recent invoices table -->
      <div class="glass-card col-span-full space-y-4">
        <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b pb-2 flex items-center gap-1.5">
          <i data-lucide="history" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'الفواتير الضريبية الأخيرة المكتملة' : 'Recent POS Invoices'}</span>
        </h3>
        <div class="overflow-x-auto">
          <table class="w-full text-left [dir='rtl']&amp;:text-right border-collapse text-[10px]">
            <thead>
              <tr class="border-b border-gray-100 dark:border-darkbg-700/80 text-[8px] text-slate-400 font-bold uppercase">
                <th class="px-4 py-2">${isAr ? 'رقم الفاتورة' : 'Invoice ID'}</th>
                <th class="px-4 py-2">${isAr ? 'العميل' : 'Customer'}</th>
                <th class="px-4 py-2">${isAr ? 'التاريخ' : 'Date'}</th>
                <th class="px-4 py-2">${isAr ? 'طريقة السداد' : 'Method'}</th>
                <th class="px-4 py-2">${isAr ? 'المجموع' : 'Total Amount'}</th>
                <th class="px-4 py-2">${isAr ? 'الحالة' : 'Status'}</th>
                <th class="px-4 py-2 text-right"></th>
              </tr>
            </thead>
            <tbody>
              ${invoices.slice(0, 5).map(inv => `
                <tr class="hover:bg-slate-50/80 dark:hover:bg-darkbg-700/20 text-slate-700 dark:text-gray-300">
                  <td class="px-4 py-3 font-semibold font-mono">${inv.InvoiceId}</td>
                  <td class="px-4 py-3 font-bold">${inv.CustomerName}</td>
                  <td class="px-4 py-3 font-mono text-[9px]">${inv.Date}</td>
                  <td class="px-4 py-3"><span class="px-1.5 py-0.5 bg-slate-100 dark:bg-darkbg-700 rounded text-[9px] font-bold font-mono">${inv.PaymentMethod || 'CASH'}</span></td>
                  <td class="px-4 py-3 font-mono font-bold">${inv.TotalAmount.toLocaleString()} SAR</td>
                  <td class="px-4 py-3"><span class="px-1.5 py-0.5 bg-success/10 text-success rounded text-[9px] font-bold">${isAr ? 'مدفوعة' : 'Paid'}</span></td>
                  <td class="px-4 py-3 text-right">
                    <button class="view-invoice-shortcut-btn p-1 border border-brand-500/20 text-brand-600 hover:bg-brand-500/10 rounded-lg" data-id="${inv.InvoiceId}">
                      <i data-lucide="printer" class="w-3.5 h-3.5"></i>
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `;

  // Bind view invoice shortcut buttons
  container.querySelectorAll(".view-invoice-shortcut-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const inv = invoices.find(x => x.InvoiceId === id);
      if (inv) {
        // Calculate totals for this specific invoice
        const invoiceTotals = {
          subtotal: inv.TotalAmount / 1.15,
          discount: 0,
          vat: (inv.TotalAmount / 1.15) * 0.15,
          netTotal: inv.TotalAmount
        };
        openPrintPreviewModal(inv, invoiceTotals, isAr);
      }
    });
  });
}
