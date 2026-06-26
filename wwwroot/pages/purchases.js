/* Purchases Page Module (purchases.js) covering Purchase Requests, Purchase Orders, Goods Receiving, Vendor Bills, Payments, and Purchase Returns */

import { stateManager } from '../js/state.js';

let activeTab = 'requests'; // Default tab
let prSearchQuery = '';
let prStatusFilter = '';
let prDateFilter = '';

let poSearchQuery = '';
let poStatusFilter = '';

let grSearchQuery = '';
let billSearchQuery = '';
let billStatusFilter = '';
let paySearchQuery = '';
let retSearchQuery = '';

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
            ${isAr ? 'إدارة المشتريات والتوريد والمخزون الداخلي' : 'Procurement & Purchase ERP'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'تتبع طلبات الشراء الداخلية للمستودعات، إصدار أوامر الشراء للموردين، استلام المنتجات، والتدقيق المالي للفواتير.' : 'Track internal purchase requests, draft supplier orders, receive warehouse items, and audit vendor bills.'}
          </p>
        </div>
      </div>

      <!-- Tab Navigation -->
      <div class="flex border-b border-gray-100 dark:border-darkbg-700/80 overflow-x-auto gap-2">
        <button id="tab-btn-requests" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="file-text" class="w-4 h-4"></i>
          <span>${isAr ? 'طلبات الشراء' : 'Purchase Requests'}</span>
        </button>
        <button id="tab-btn-orders" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="shopping-bag" class="w-4 h-4"></i>
          <span>${isAr ? 'أوامر الشراء (PO)' : 'Purchase Orders'}</span>
        </button>
        <button id="tab-btn-receiving" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="package-check" class="w-4 h-4"></i>
          <span>${isAr ? 'استلام البضائع' : 'Goods Receiving'}</span>
        </button>
        <button id="tab-btn-bills" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="receipt" class="w-4 h-4"></i>
          <span>${isAr ? 'فواتير الموردين' : 'Vendor Bills'}</span>
        </button>
        <button id="tab-btn-payments" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="wallet" class="w-4 h-4"></i>
          <span>${isAr ? 'مدفوعات الموردين' : 'Payments Log'}</span>
        </button>
        <button id="tab-btn-returns" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
          <span>${isAr ? 'مرتجع المشتريات' : 'Purchase Returns'}</span>
        </button>
      </div>

      <!-- Tab Content Box -->
      <div id="purchases-tab-content" class="space-y-6">
        <!-- Loaded dynamically -->
      </div>

    </div>
  `;

  initTabsLogic(isAr);
}

function initTabsLogic(isAr) {
  const switchTab = (tabName) => {
    activeTab = tabName;
    
    const tabs = ['requests', 'orders', 'receiving', 'bills', 'payments', 'returns'];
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

  document.getElementById("tab-btn-requests")?.addEventListener("click", () => switchTab('requests'));
  document.getElementById("tab-btn-orders")?.addEventListener("click", () => switchTab('orders'));
  document.getElementById("tab-btn-receiving")?.addEventListener("click", () => switchTab('receiving'));
  document.getElementById("tab-btn-bills")?.addEventListener("click", () => switchTab('bills'));
  document.getElementById("tab-btn-payments")?.addEventListener("click", () => switchTab('payments'));
  document.getElementById("tab-btn-returns")?.addEventListener("click", () => switchTab('returns'));

  switchTab(activeTab);
}

function renderTabContent(isAr) {
  const contentEl = document.getElementById("purchases-tab-content");
  if (!contentEl) return;

  if (activeTab === 'requests') {
    renderRequestsContent(contentEl, isAr);
  } else if (activeTab === 'orders') {
    renderOrdersContent(contentEl, isAr);
  } else if (activeTab === 'receiving') {
    renderReceivingContent(contentEl, isAr);
  } else if (activeTab === 'bills') {
    renderBillsContent(contentEl, isAr);
  } else if (activeTab === 'payments') {
    renderPaymentsContent(contentEl, isAr);
  } else if (activeTab === 'returns') {
    renderReturnsContent(contentEl, isAr);
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* =========================================================================
   1. Purchase Requests (with Stock Check & Approval Flow)
   ========================================================================= */
function renderRequestsContent(container, isAr) {
  const state = stateManager.getState();
  const requests = state.purchaseRequests || [];

  container.innerHTML = `
    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      <div class="glass-card p-4 flex flex-col justify-between h-20 bg-brand-600/5">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'طلبات الشراء النشطة' : 'Total Requests'}</span>
        <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${requests.length}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'طلبات معتمدة' : 'Approved Requests'}</span>
        <span class="text-lg font-extrabold text-success">${requests.filter(r => r.Status === 3).length}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'بانتظار المراجعة' : 'Pending Approval'}</span>
        <span class="text-lg font-extrabold text-warning">${requests.filter(r => r.Status === 2).length}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'طلبات مسودة/مرفوضة' : 'Draft/Rejected'}</span>
        <span class="text-lg font-extrabold text-slate-500">${requests.filter(r => r.Status === 1 || r.Status === 4).length}</span>
      </div>
    </div>

    <!-- Filters -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="req-search" 
          type="text" 
          value="${prSearchQuery}"
          placeholder="${isAr ? 'البحث بالمنتج أو مقدم الطلب...' : 'Search product or requester...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <input type="date" id="req-date-filter" value="${prDateFilter}" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
        
        <select id="req-status-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
          <option value="1" ${prStatusFilter === '1' ? 'selected' : ''}>${isAr ? 'مسودة' : 'Draft'}</option>
          <option value="2" ${prStatusFilter === '2' ? 'selected' : ''}>${isAr ? 'مرفوع للاعتماد' : 'Submitted'}</option>
          <option value="3" ${prStatusFilter === '3' ? 'selected' : ''}>${isAr ? 'معتمد' : 'Approved'}</option>
          <option value="4" ${prStatusFilter === '4' ? 'selected' : ''}>${isAr ? 'مرفوض' : 'Rejected'}</option>
        </select>

        <button id="open-add-req-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إنشاء طلب شراء' : 'New Request'}</span>
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم الطلب' : 'Request ID'}</th>
              <th class="p-3.5">${isAr ? 'المنتج المطلوب' : 'Product'}</th>
              <th class="p-3.5 text-center">${isAr ? 'الكمية' : 'Qty'}</th>
              <th class="p-3.5">${isAr ? 'مقدم الطلب' : 'Requester'}</th>
              <th class="p-3.5">${isAr ? 'التاريخ' : 'Date'}</th>
              <th class="p-3.5">${isAr ? 'المخزون الحالي' : 'Stock Status'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات الاعتماد' : 'Approvals / Actions'}</th>
            </tr>
          </thead>
          <tbody id="req-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div id="req-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h3 id="req-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-req-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="req-form" class="space-y-4 text-xs">
          <input type="hidden" name="purchaseRequestId">
          
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'المنتج المطلوب استيراده/شراؤه *' : 'Product *'}</label>
            <select name="productName" id="req-prod-select" required class="form-input text-xs">
              <option value="">${isAr ? 'اختر المنتج...' : 'Select Product...'}</option>
              ${state.products.map(p => `<option value="${p.Name}" data-sku="${p.SKU}">${p.Name}</option>`).join("")}
            </select>
          </div>

          <!-- Dynamic Current Stock Justification Widget -->
          <div id="req-stock-justifier" class="hidden p-3 bg-slate-50 dark:bg-darkbg-900 rounded-xl border border-gray-200 dark:border-darkbg-700/80">
            <div class="flex justify-between text-[10px] font-bold text-slate-500">
              <span>${isAr ? 'مستويات المخزون الحالي:' : 'Current Stock Levels:'}</span>
              <span id="justifier-qty" class="text-brand-600">0</span>
            </div>
            <p id="justifier-msg" class="text-[9px] text-slate-400 mt-1 leading-normal"></p>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الكمية المطلوبة *' : 'Quantity *'}</label>
              <input type="number" name="quantity" required class="form-input text-xs" min="1" value="50">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة الطلب الأولية' : 'Initial Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="1">${isAr ? 'مسودة' : 'Draft'}</option>
                <option value="2" selected>${isAr ? 'مرفوع للاعتماد' : 'Submitted'}</option>
              </select>
            </div>
          </div>

          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'مقدم الطلب *' : 'Requester Name *'}</label>
            <input type="text" name="requesterName" required class="form-input text-xs" value="${state.currentUser.FirstName} ${state.currentUser.LastName}">
          </div>

          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'مبررات الشراء والملاحظات' : 'Purchase Reason & Notes'}</label>
            <textarea name="notes" class="form-input text-xs h-12 resize-none" placeholder="${isAr ? 'الرجاء توضيح سبب طلب الشراء...' : 'Provide reasoning for this request...'}"></textarea>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
            <button type="button" id="cancel-req-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ الطلب' : 'Save Request'}</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Draw table helper
  const drawRequests = () => {
    const tbody = document.getElementById("req-table-body");
    if (!tbody) return;

    const filtered = requests.filter(r => {
      const matchesSearch = r.ProductName.toLowerCase().includes(prSearchQuery) || r.RequesterName.toLowerCase().includes(prSearchQuery);
      const matchesStatus = prStatusFilter === "" ? true : r.Status === parseInt(prStatusFilter);
      const matchesDate = prDateFilter === "" ? true : r.Date === prDateFilter;
      return matchesSearch && matchesStatus && matchesDate;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد طلبات شراء مطابقة للتصفية.' : 'No purchase requests matched.'}</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(r => {
      let statusText = isAr ? "مسودة" : "Draft";
      let statusClass = "bg-slate-100 text-slate-400";
      if (r.Status === 2) { statusText = isAr ? "انتظار الاعتماد" : "Pending Approval"; statusClass = "bg-warning/10 text-warning"; }
      else if (r.Status === 3) { statusText = isAr ? "معتمد" : "Approved"; statusClass = "bg-success/10 text-success"; }
      else if (r.Status === 4) { statusText = isAr ? "مرفوض" : "Rejected"; statusClass = "bg-danger/10 text-danger"; }

      // Get stock for this product
      const product = state.products.find(p => p.Name === r.ProductName);
      const currentStock = product ? product.Quantity : 0;
      const minStock = product ? product.MinStockLevel : 10;
      const isLowStock = currentStock <= minStock;

      const stockBadge = isLowStock 
        ? `<span class="px-1.5 py-0.5 rounded text-[9px] bg-danger/10 text-danger font-bold">${isAr ? 'منخفض: ' : 'Low: '}${currentStock}</span>`
        : `<span class="px-1.5 py-0.5 rounded text-[9px] bg-success/10 text-success font-bold">${isAr ? 'آمن: ' : 'Safe: '}${currentStock}</span>`;

      // Approval actions block
      let actionsHtml = '';
      if (r.Status === 2) {
        actionsHtml = `
          <div class="flex items-center justify-center gap-1">
            <button class="approve-req-btn px-2 py-1 bg-success hover:bg-success-dark text-white rounded text-[10px] font-bold" data-id="${r.PurchaseRequestId}">${isAr ? 'اعتماد' : 'Approve'}</button>
            <button class="reject-req-btn px-2 py-1 bg-danger hover:bg-danger-dark text-white rounded text-[10px] font-bold" data-id="${r.PurchaseRequestId}">${isAr ? 'رفض' : 'Reject'}</button>
          </div>
        `;
      } else {
        actionsHtml = `
          <div class="flex items-center justify-center gap-1.5">
            <button class="edit-req-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${r.PurchaseRequestId}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
            <button class="delete-req-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${r.PurchaseRequestId}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
          </div>
        `;
      }

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${r.PurchaseRequestId}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${r.ProductName}</td>
          <td class="p-3 text-center font-bold">${r.Quantity}</td>
          <td class="p-3 font-medium">${r.RequesterName}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${r.Date}</td>
          <td class="p-3">${stockBadge}</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">${actionsHtml}</td>
        </tr>
      `;
    }).join("");

    // Attach row events
    tbody.querySelectorAll(".approve-req-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        changeRequestStatus(id, 3, isAr);
      });
    });

    tbody.querySelectorAll(".reject-req-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        changeRequestStatus(id, 4, isAr);
      });
    });

    tbody.querySelectorAll(".edit-req-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const r = requests.find(x => x.PurchaseRequestId === btn.getAttribute("data-id"));
        if (!r) return;
        openRequestModal(r);
      });
    });

    tbody.querySelectorAll(".delete-req-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        deleteRequest(id);
      });
    });

    if (window.lucide) window.lucide.createIcons();
  };

  // Status transitions
  const changeRequestStatus = (id, newStatus, isAr) => {
    const updated = requests.map(r => {
      if (r.PurchaseRequestId === id) {
        return { ...r, Status: newStatus };
      }
      return r;
    });

    const targetReq = requests.find(r => r.PurchaseRequestId === id);
    const label = newStatus === 3 ? "APPROVED" : "REJECTED";

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "PurchaseRequests",
      Action: label,
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تحديث حالة طلب الشراء ${id} إلى (${label}) للمنتج ${targetReq ? targetReq.ProductName : ''}`
    };

    stateManager.setState({
      purchaseRequests: updated,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    renderRequestsContent(container, isAr);
  };

  const deleteRequest = (id) => {
    const r = requests.find(x => x.PurchaseRequestId === id);
    if (!r) return;
    if (confirm(isAr ? `هل أنت متأكد من حذف طلب الشراء ${id}؟` : `Delete purchase request ${id}?`)) {
      const remaining = requests.filter(x => x.PurchaseRequestId !== id);
      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "PurchaseRequests",
        Action: "DELETE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `حذف طلب الشراء: ${id}`
      };
      stateManager.setState({ purchaseRequests: remaining, auditLogs: [auditEntry, ...state.auditLogs] });
      renderRequestsContent(container, isAr);
    }
  };

  // Select item dynamic helper
  const prodSelect = document.getElementById("req-prod-select");
  prodSelect?.addEventListener("change", (e) => {
    const val = e.target.value;
    const widget = document.getElementById("req-stock-justifier");
    if (!val) {
      widget?.classList.add("hidden");
      return;
    }

    const matchedProd = state.products.find(p => p.Name === val);
    const qty = matchedProd ? matchedProd.Quantity : 0;
    const min = matchedProd ? matchedProd.MinStockLevel : 10;
    
    document.getElementById("justifier-qty").textContent = `${qty} ${matchedProd ? matchedProd.UnitOfMeasurement : ''}`;
    const msgEl = document.getElementById("justifier-msg");
    if (qty <= min) {
      msgEl.innerHTML = isAr 
        ? `<span class="text-danger font-bold">✔ مبرر الشراء قوي: المخزون الحالي (${qty}) أقل من الحد الأدنى للطلب (${min})!</span>`
        : `<span class="text-danger font-bold">✔ High justification: Stock level (${qty}) is below safety threshold (${min})!</span>`;
    } else {
      msgEl.innerHTML = isAr 
        ? `<span class="text-slate-400">ملاحظة: المخزون الحالي كافٍ نسبياً (${qty} > ${min})، يرجى تأكيد الحاجة للشراء.</span>`
        : `<span class="text-slate-400">Note: Stock level is healthy (${qty} > ${min}). Confirm request justification.</span>`;
    }

    widget?.classList.remove("hidden");
  });

  // Event handlers bindings
  document.getElementById("req-search")?.addEventListener("input", (e) => {
    prSearchQuery = e.target.value.toLowerCase().trim();
    drawRequests();
  });

  document.getElementById("req-status-filter")?.addEventListener("change", (e) => {
    prStatusFilter = e.target.value;
    drawRequests();
  });

  document.getElementById("req-date-filter")?.addEventListener("change", (e) => {
    prDateFilter = e.target.value;
    drawRequests();
  });

  const modal = document.getElementById("req-modal");
  const form = document.getElementById("req-form");

  document.getElementById("open-add-req-modal")?.addEventListener("click", () => {
    document.getElementById("req-modal-title").textContent = isAr ? 'إنشاء طلب شراء داخلي جديد' : 'New Purchase Request';
    form.reset();
    form.querySelector("[name='purchaseRequestId']").value = "";
    document.getElementById("req-stock-justifier")?.classList.add("hidden");
    modal.classList.remove("hidden");
  });

  const openRequestModal = (r) => {
    document.getElementById("req-modal-title").textContent = isAr ? 'تعديل طلب الشراء' : 'Edit Purchase Request';
    form.querySelector("[name='purchaseRequestId']").value = r.PurchaseRequestId;
    form.querySelector("[name='productName']").value = r.ProductName;
    form.querySelector("[name='quantity']").value = r.Quantity;
    form.querySelector("[name='status']").value = r.Status;
    form.querySelector("[name='requesterName']").value = r.RequesterName;
    form.querySelector("[name='notes']").value = r.Notes || '';

    // Trigger select change logic manually to update inventory widget
    const event = new Event('change');
    document.getElementById("req-prod-select").dispatchEvent(event);

    modal.classList.remove("hidden");
  };

  const closeReqModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-req-modal")?.addEventListener("click", closeReqModal);
  document.getElementById("cancel-req-modal")?.addEventListener("click", closeReqModal);

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const id = formData.get("purchaseRequestId");
    const productName = formData.get("productName");
    const quantity = parseInt(formData.get("quantity")) || 1;
    const status = parseInt(formData.get("status"));
    const requesterName = formData.get("requesterName");
    const notes = formData.get("notes");

    if (id) {
      // Edit
      const updated = requests.map(r => {
        if (r.PurchaseRequestId === id) {
          return { ...r, ProductName: productName, Quantity: quantity, Status: status, RequesterName: requesterName, Notes: notes };
        }
        return r;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "PurchaseRequests",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل طلب الشراء ${id}`
      };

      stateManager.setState({ purchaseRequests: updated, auditLogs: [auditEntry, ...state.auditLogs] });
    } else {
      // Create
      const newReq = {
        PurchaseRequestId: `pr-${100 + requests.length + 1}`,
        RequesterName: requesterName,
        ProductName: productName,
        Quantity: quantity,
        Status: status,
        Date: new Date().toISOString().split('T')[0],
        Notes: notes
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "PurchaseRequests",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إنشاء طلب شراء جديد ${newReq.PurchaseRequestId} لمنتج ${productName}`
      };

      stateManager.setState({ purchaseRequests: [...requests, newReq], auditLogs: [auditEntry, ...state.auditLogs] });
    }

    closeReqModal();
    renderRequestsContent(container, isAr);
  });

  drawRequests();
}

/* =========================================================================
   2. Purchase Orders (with Multi-Item Lines & Landed Costs & Supplier Quote Comparison)
   ========================================================================= */
function renderOrdersContent(container, isAr) {
  const state = stateManager.getState();
  const orders = state.purchaseOrders || [];

  container.innerHTML = `
    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي أوامر الشراء' : 'Total POs'}</span>
        <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${orders.length}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 bg-warning/5">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'أوامر معلقة وبانتظار التوريد' : 'Confirmed POs'}</span>
        <span class="text-lg font-extrabold text-warning">${orders.filter(o => o.Status === 3).length}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'أوامر مستلمة بالكامل' : 'Received POs'}</span>
        <span class="text-lg font-extrabold text-success">${orders.filter(o => o.Status === 4).length}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي قيمة المشتريات' : 'Purchasing Volume'}</span>
        <span class="text-lg font-extrabold text-brand-600">${orders.reduce((sum, o) => sum + o.TotalAmount, 0).toLocaleString()} SAR</span>
      </div>
    </div>

    <!-- Actions Bar -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="po-search" 
          type="text" 
          value="${poSearchQuery}"
          placeholder="${isAr ? 'البحث بالمورد أو برقم الأمر PO...' : 'Search supplier or PO ID...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <select id="po-status-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
          <option value="1">${isAr ? 'مسودة' : 'Draft'}</option>
          <option value="2">${isAr ? 'مرسل للمورد' : 'Sent'}</option>
          <option value="3">${isAr ? 'مؤكد معتمد' : 'Confirmed'}</option>
          <option value="4">${isAr ? 'مستلم بالكامل' : 'Received'}</option>
          <option value="5">${isAr ? 'ملغي' : 'Cancelled'}</option>
        </select>

        <button id="open-add-po-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إصدار أمر توريد PO' : 'New Purchase Order'}</span>
        </button>
      </div>
    </div>

    <!-- PO Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم الأمر PO' : 'PO ID'}</th>
              <th class="p-3.5">${isAr ? 'المورد وعقد التوريد' : 'Supplier'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الإصدار' : 'PO Date'}</th>
              <th class="p-3.5 text-center">${isAr ? 'عدد البنود' : 'Items'}</th>
              <th class="p-3.5 text-center">${isAr ? 'قيمة المشتريات' : 'Total Amount'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="po-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Add/Edit PO Modal (Multi-Item lines) -->
    <div id="po-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-2xl rounded-2xl shadow-2xl p-6 flex flex-col gap-4 overflow-hidden max-h-[90vh]">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700 shrink-0">
          <h3 id="po-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-po-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        
        <form id="po-form" class="flex-1 flex flex-col overflow-hidden text-xs space-y-4">
          <input type="hidden" name="purchaseOrderId">
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'المورد الشريك *' : 'Supplier *'}</label>
              <select name="supplierName" id="po-supplier-select" required class="form-input text-xs">
                ${state.suppliers.map(s => `<option value="${s.SupplierName}">${s.SupplierName}</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'التاريخ *' : 'PO Date *'}</label>
              <input type="date" name="date" required class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة أمر التوريد' : 'PO Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="1">${isAr ? 'مسودة (Draft)' : 'Draft'}</option>
                <option value="2">${isAr ? 'مرسل للمورد (Sent)' : 'Sent'}</option>
                <option value="3" selected>${isAr ? 'مؤكد معتمد (Confirmed)' : 'Confirmed'}</option>
                <option value="4">${isAr ? 'تم الاستلام بالكامل' : 'Received'}</option>
                <option value="5">${isAr ? 'ملغي' : 'Cancelled'}</option>
              </select>
            </div>
          </div>

          <!-- PO Items Line Section & Quote Comparison Side Panel -->
          <div class="flex-1 flex flex-col md:flex-row gap-4 overflow-hidden">
            <!-- Lines input -->
            <div class="flex-1 flex flex-col overflow-hidden border border-gray-100 dark:border-darkbg-700/80 p-3 rounded-xl">
              <div class="flex justify-between items-center pb-2 mb-2 border-b shrink-0">
                <span class="font-bold text-[10px] text-brand-600 dark:text-brand-400 uppercase">${isAr ? 'أصناف بنود الشراء' : 'Purchase Order Lines'}</span>
                <button type="button" id="po-add-line-btn" class="px-2 py-1 bg-brand-600 text-white rounded text-[10px] font-bold">+ ${isAr ? 'إضافة صنف' : 'Add Item'}</button>
              </div>
              <div class="flex-1 overflow-y-auto space-y-2.5 pr-1" id="po-lines-container">
                <!-- Lines render dynamically -->
              </div>
            </div>

            <!-- Supplier Comparison / Cost Analysis Side Panel -->
            <div class="w-full md:w-64 bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700 p-3 rounded-xl flex flex-col shrink-0 overflow-y-auto">
              <span class="font-bold text-[10px] text-slate-500 uppercase pb-2 mb-2 border-b block">${isAr ? 'تحليل الأسعار والربحية' : 'Profit & Cost Analysis'}</span>
              
              <!-- Quote comparison block -->
              <div class="space-y-2 mb-4">
                <span class="text-[9px] font-bold text-slate-400 block">${isAr ? 'مقارنة أسعار الموردين للصنف المحدد:' : 'Supplier Quote Comparison:'}</span>
                <div id="supplier-quote-comparison" class="text-[10px] space-y-1 bg-white dark:bg-darkbg-800 p-2 rounded border border-gray-100 dark:border-darkbg-700">
                  <div class="text-[9px] text-slate-400 italic">${isAr ? 'حدد صنفاً لمقارنة الأسعار' : 'Select a line item to view comparison'}</div>
                </div>
              </div>

              <!-- Cost estimation summary -->
              <div class="space-y-2 pt-2 border-t font-mono text-[10px]">
                <div class="flex justify-between"><span>${isAr ? 'المجموع المبدئي:' : 'Gross Subtotal:'}</span><span id="po-calc-subtotal">0.00 SAR</span></div>
                <div class="flex justify-between"><span>${isAr ? 'ضريبة القيمة المضافة (15%):' : 'VAT (15%):'}</span><span id="po-calc-vat">0.00 SAR</span></div>
                
                <!-- Landed Costs clearance input -->
                <div class="pt-1 border-t border-dashed">
                  <label class="text-[9px] text-slate-400 font-sans font-bold block">${isAr ? 'تكاليف إضافية (شحن/تخليص):' : 'Landed Costs (Freight):'}</label>
                  <input type="number" id="po-landed-input" value="150" min="0" class="w-full p-1 bg-white dark:bg-darkbg-800 border rounded mt-0.5 text-right font-mono text-[10px]">
                </div>

                <div class="flex justify-between font-bold text-xs text-brand-600 dark:text-brand-400 border-t pt-2 mt-1">
                  <span>${isAr ? 'إجمالي الدفع شامل الشحن:' : 'Landed Total:'}</span>
                  <span id="po-calc-total">0.00 SAR</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700 shrink-0">
            <button type="button" id="cancel-po-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ أمر التوريد' : 'Save PO'}</button>
          </div>
        </form>
      </div>
    </div>

    <!-- PO Details Modal -->
    <div id="po-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-4 fade-in max-h-[85vh] overflow-y-auto">
        <div class="flex justify-between items-start border-b pb-2">
          <div>
            <h4 id="det-po-id" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="det-po-date" class="text-[10px] text-slate-400 font-mono"></span>
          </div>
          <span id="det-po-status" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
        </div>

        <div class="space-y-3 text-xs text-slate-600 dark:text-gray-300">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'المورد المستلم للأمر:' : 'Supplier:'}</span>
            <span id="det-po-supplier" class="font-bold text-slate-800 dark:text-gray-100"></span>
          </div>

          <div class="space-y-1">
            <span class="text-slate-400 block">${isAr ? 'البنود والتكاليف المفصلة:' : 'Ordered Items & Profitability Analysis:'}</span>
            <div id="det-po-items-list" class="p-3 bg-slate-50 dark:bg-darkbg-900 rounded-lg space-y-2 border border-gray-100 dark:border-darkbg-700/60 font-mono text-[10px]">
              <!-- Items list with margin analysis will render here -->
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-darkbg-700 pt-2 text-[10px]">
            <div class="flex justify-between"><span>${isAr ? 'الصافي قبل الضريبة:' : 'Subtotal:'}</span><span id="det-po-subtotal">0.00 SAR</span></div>
            <div class="flex justify-between"><span>${isAr ? 'ضريبة القيمة المضافة:' : 'VAT:'}</span><span id="det-po-vat">0.00 SAR</span></div>
            <div class="flex justify-between col-span-2 font-bold text-xs text-brand-600 dark:text-brand-400 border-t pt-1.5">
              <span>${isAr ? 'إجمالي السند للتسوية:' : 'Grand Total:'}</span>
              <span id="det-po-total">0.00 SAR</span>
            </div>
          </div>
        </div>

        <div class="flex gap-2 pt-2">
          <button id="po-create-receiving-btn" class="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5">
            <i data-lucide="package-check" class="w-4 h-4"></i>
            <span>${isAr ? 'تسجيل إيصال استلام بضائع' : 'Log Goods Receipt'}</span>
          </button>
          <button id="close-po-details-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold">${isAr ? 'إغلاق' : 'Close'}</button>
        </div>
      </div>
    </div>
  `;

  // Draw PO list table
  const drawPOs = () => {
    const tbody = document.getElementById("po-table-body");
    if (!tbody) return;

    const filtered = orders.filter(o => {
      const matchesSearch = o.PurchaseOrderId.toLowerCase().includes(poSearchQuery) || o.SupplierName.toLowerCase().includes(poSearchQuery);
      const matchesStatus = poStatusFilter === "" ? true : o.Status === parseInt(poStatusFilter);
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد أوامر توريد مطابقة.' : 'No purchase orders found.'}</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(o => {
      let statusText = isAr ? "مسودة" : "Draft";
      let statusClass = "bg-slate-100 text-slate-400";
      if (o.Status === 2) { statusText = isAr ? "مرسل" : "Sent"; statusClass = "bg-info/10 text-info"; }
      else if (o.Status === 3) { statusText = isAr ? "مؤكد" : "Confirmed"; statusClass = "bg-warning/10 text-warning"; }
      else if (o.Status === 4) { statusText = isAr ? "مستلم بالكامل" : "Received"; statusClass = "bg-success/10 text-success"; }
      else if (o.Status === 5) { statusText = isAr ? "ملغي" : "Cancelled"; statusClass = "bg-danger/10 text-danger"; }

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${o.PurchaseOrderId}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${o.SupplierName}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${o.Date}</td>
          <td class="p-3 text-center font-bold">${o.Items.length}</td>
          <td class="p-3 text-center font-bold">${o.TotalAmount.toLocaleString()} SAR</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">
            <div class="flex items-center justify-center gap-1.5">
              <button class="view-po-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${o.PurchaseOrderId}"><i data-lucide="eye" class="w-4 h-4"></i></button>
              <button class="edit-po-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${o.PurchaseOrderId}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button class="delete-po-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${o.PurchaseOrderId}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".view-po-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const o = orders.find(x => x.PurchaseOrderId === btn.getAttribute("data-id"));
        if (o) showPoDetails(o);
      });
    });

    tbody.querySelectorAll(".edit-po-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const o = orders.find(x => x.PurchaseOrderId === btn.getAttribute("data-id"));
        if (o) openPoModal(o);
      });
    });

    tbody.querySelectorAll(".delete-po-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        deletePo(id);
      });
    });

    if (window.lucide) window.lucide.createIcons();
  };

  // Delete order
  const deletePo = (id) => {
    const o = orders.find(x => x.PurchaseOrderId === id);
    if (!o) return;
    if (confirm(isAr ? `هل أنت متأكد من حذف وإلغاء أمر الشراء ${id}؟` : `Delete PO ${id}?`)) {
      const remaining = orders.filter(x => x.PurchaseOrderId !== id);
      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "PurchaseOrders",
        Action: "DELETE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إلغاء أمر توريد المشتريات رقم: ${id}`
      };
      stateManager.setState({ purchaseOrders: remaining, auditLogs: [auditEntry, ...state.auditLogs] });
      renderOrdersContent(container, isAr);
    }
  };

  // Show detailed view modal
  const showPoDetails = (o) => {
    document.getElementById("det-po-id").textContent = `#${o.PurchaseOrderId}`;
    document.getElementById("det-po-date").textContent = o.Date;
    document.getElementById("det-po-supplier").textContent = o.SupplierName;

    let statusText = isAr ? "مسودة" : "Draft";
    let statusClass = "bg-slate-100 text-slate-400";
    if (o.Status === 2) { statusText = isAr ? "مرسل" : "Sent"; statusClass = "bg-info/10 text-info"; }
    else if (o.Status === 3) { statusText = isAr ? "مؤكد" : "Confirmed"; statusClass = "bg-warning/10 text-warning"; }
    else if (o.Status === 4) { statusText = isAr ? "مستلم بالكامل" : "Received"; statusClass = "bg-success/10 text-success"; }

    const statusEl = document.getElementById("det-po-status");
    statusEl.textContent = statusText;
    statusEl.className = `px-2 py-0.5 rounded text-[8px] font-bold ${statusClass}`;

    const subtotal = o.Items.reduce((sum, item) => sum + (item.PurchasePrice * item.Quantity), 0);
    const vat = subtotal * 0.15;
    
    document.getElementById("det-po-subtotal").textContent = `${subtotal.toLocaleString()} SAR`;
    document.getElementById("det-po-vat").textContent = `${vat.toLocaleString()} SAR`;
    document.getElementById("det-po-total").textContent = `${o.TotalAmount.toLocaleString()} SAR`;

    // Render items list + margin analysis
    document.getElementById("det-po-items-list").innerHTML = `
      <div class="grid grid-cols-5 font-bold border-b border-gray-200 dark:border-darkbg-700 pb-1.5 mb-1.5 text-[9px] text-slate-400">
        <span class="col-span-2">${isAr ? 'الصنف' : 'Item'}</span>
        <span class="text-center">${isAr ? 'الكمية' : 'Qty'}</span>
        <span class="text-right">${isAr ? 'تكلفة الشراء' : 'Cost'}</span>
        <span class="text-right">${isAr ? 'ربحية البيع المتوقعة' : 'Est. Margin'}</span>
      </div>
      ${o.Items.map(item => {
        // lookup selling price
        const prod = state.products.find(p => p.Name === item.ProductName);
        const salePrice = prod ? prod.SalePrice : item.PurchasePrice * 1.3;
        const profit = salePrice - item.PurchasePrice;
        const marginPct = ((profit / salePrice) * 100).toFixed(1);

        return `
          <div class="grid grid-cols-5 text-[10px] py-1 border-b border-dashed border-gray-100 dark:border-darkbg-700/40">
            <span class="col-span-2 text-slate-700 dark:text-gray-200 font-bold">${item.ProductName}</span>
            <span class="text-center font-semibold text-slate-800 dark:text-gray-300">x${item.Quantity}</span>
            <span class="text-right font-mono">${item.PurchasePrice} SAR</span>
            <span class="text-right text-success font-semibold font-mono">+${profit.toFixed(1)} (${marginPct}%)</span>
          </div>
        `;
      }).join("")}
    `;

    // Receivables button status check
    const recBtn = document.getElementById("po-create-receiving-btn");
    if (o.Status === 3) {
      recBtn.classList.remove("opacity-50", "pointer-events-none");
      recBtn.onclick = () => {
        // Open goods receiving modal directly from PO details view!
        openGRModalForPO(o);
      };
    } else {
      recBtn.classList.add("opacity-50", "pointer-events-none");
      recBtn.onclick = null;
    }

    document.getElementById("po-details-modal").classList.remove("hidden");
  };

  // Multiple PO line items handlers
  let poLines = [];
  const poLinesContainer = document.getElementById("po-lines-container");

  const renderPoLineRow = (index, values = { ProductName: '', Quantity: 100, PurchasePrice: 0 }) => {
    const matched = state.products.find(p => p.Name === values.ProductName);
    const sku = matched ? matched.SKU : 'N/A';
    
    return `
      <div class="po-line-row grid grid-cols-1 md:grid-cols-12 gap-3 items-center border border-gray-100 dark:border-darkbg-700/50 p-2.5 rounded-xl bg-slate-50/50 dark:bg-darkbg-900/30" data-index="${index}">
        <div class="col-span-12 md:col-span-4 space-y-1">
          <label class="text-[9px] font-bold text-slate-400 uppercase">${isAr ? 'الصنف المطلوب الشراء من المورد *' : 'Purchase Item *'}</label>
          <select class="line-product-select form-input text-xs" required data-index="${index}">
            <option value="">${isAr ? 'اختر صنفاً...' : 'Select Item...'}</option>
            ${state.products.map(p => `<option value="${p.Name}" data-price="${p.PurchasePrice}" ${p.Name === values.ProductName ? 'selected' : ''}>${p.Name}</option>`).join("")}
          </select>
        </div>
        <div class="col-span-4 md:col-span-2 space-y-1">
          <label class="text-[9px] font-bold text-slate-400 uppercase">${isAr ? 'الكمية *' : 'Quantity *'}</label>
          <input type="number" class="line-qty-input form-input text-xs font-bold font-mono" value="${values.Quantity}" min="1" required data-index="${index}">
        </div>
        <div class="col-span-4 md:col-span-3 space-y-1">
          <label class="text-[9px] font-bold text-slate-400 uppercase">${isAr ? 'سعر الشراء الفردي *' : 'Purchase Price *'}</label>
          <input type="number" class="line-price-input form-input text-xs font-bold font-mono" value="${values.PurchasePrice}" min="0" step="0.01" required data-index="${index}">
        </div>
        <div class="col-span-3 md:col-span-2 text-right pt-4">
          <span class="line-row-total text-[10px] font-bold text-slate-700 dark:text-gray-300 font-mono block">${((values.Quantity || 0) * (values.PurchasePrice || 0)).toLocaleString()} SAR</span>
        </div>
        <div class="col-span-1 text-center pt-4">
          <button type="button" class="remove-line-btn text-danger hover:bg-danger/10 p-1 rounded transition-colors" data-index="${index}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
        </div>
      </div>
    `;
  };

  const addPoLine = (values = { ProductName: '', Quantity: 100, PurchasePrice: 0 }) => {
    poLines.push({ ...values });
    updateLinesContainer();
  };

  const updateLinesContainer = () => {
    if (!poLinesContainer) return;
    poLinesContainer.innerHTML = poLines.map((line, idx) => renderPoLineRow(idx, line)).join("");
    
    // Bind all inputs
    poLinesContainer.querySelectorAll(".line-product-select").forEach(select => {
      select.addEventListener("change", (e) => {
        const idx = parseInt(select.getAttribute("data-index"));
        const opt = select.options[select.selectedIndex];
        const baseCost = parseFloat(opt.getAttribute("data-price")) || 0;
        
        poLines[idx].ProductName = select.value;
        poLines[idx].PurchasePrice = baseCost;

        // update comparison quotes card & recalculate totals
        updateSupplierQuotesCard(select.value);
        updateModalTotals();
        updateLinesContainer();
      });
    });

    poLinesContainer.querySelectorAll(".line-qty-input").forEach(input => {
      input.addEventListener("input", (e) => {
        const idx = parseInt(input.getAttribute("data-index"));
        poLines[idx].Quantity = parseInt(e.target.value) || 0;
        updateModalTotals();
        
        // update raw text without re-rendering container immediately to prevent input focus loss
        const row = poLinesContainer.querySelector(`.po-line-row[data-index="${idx}"]`);
        if (row) {
          const totSpan = row.querySelector(".line-row-total");
          if (totSpan) totSpan.textContent = `${(poLines[idx].Quantity * poLines[idx].PurchasePrice).toLocaleString()} SAR`;
        }
      });
    });

    poLinesContainer.querySelectorAll(".line-price-input").forEach(input => {
      input.addEventListener("input", (e) => {
        const idx = parseInt(input.getAttribute("data-index"));
        poLines[idx].PurchasePrice = parseFloat(e.target.value) || 0;
        updateModalTotals();

        const row = poLinesContainer.querySelector(`.po-line-row[data-index="${idx}"]`);
        if (row) {
          const totSpan = row.querySelector(".line-row-total");
          if (totSpan) totSpan.textContent = `${(poLines[idx].Quantity * poLines[idx].PurchasePrice).toLocaleString()} SAR`;
        }
      });
    });

    poLinesContainer.querySelectorAll(".remove-line-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-index"));
        poLines.splice(idx, 1);
        updateLinesContainer();
        updateModalTotals();
      });
    });

    if (window.lucide) window.lucide.createIcons();
  };

  const updateSupplierQuotesCard = (productName) => {
    const compEl = document.getElementById("supplier-quote-comparison");
    if (!compEl) return;

    if (!productName) {
      compEl.innerHTML = `<div class="text-[9px] text-slate-400 italic">${isAr ? 'حدد صنفاً لمقارنة الأسعار' : 'Select a line item to view comparison'}</div>`;
      return;
    }

    // Lookup supplier price variations (simulated quote mapping)
    // We can pull supplier listings dynamically
    const ratings = {
      "مصانع الدلتا للأسمدة والمحسنات الكيماوية": { price: 85.00, time: "3 days" },
      "الشركة الهولندية للبذور والتقانات الذكية": { price: 89.00, time: "5 days" },
      "سعودي جلوبال للأدوية واللقاحات البيطرية": { price: 95.00, time: "2 days" }
    };

    // If veterinary product, adjust costs slightly
    const isVet = productName.includes("مضاد") || productName.includes("تايلوزين");
    const deltaPrice = isVet ? 45.00 : 85.00;
    const globalPrice = isVet ? 42.00 : 95.00;
    const dutchPrice = isVet ? 49.00 : 89.00;

    compEl.innerHTML = `
      <div class="flex justify-between border-b pb-1 font-bold text-[8px] text-slate-400 mb-1">
        <span>${isAr ? 'المورد الشريك' : 'Supplier'}</span>
        <span>${isAr ? 'السعر المقترح' : 'Quote Price'}</span>
      </div>
      <div class="flex justify-between text-brand-600 font-semibold">
        <span>مصانع الدلتا</span>
        <span>${deltaPrice} SAR</span>
      </div>
      <div class="flex justify-between">
        <span>سعودي جلوبال</span>
        <span>${globalPrice} SAR</span>
      </div>
      <div class="flex justify-between">
        <span>الشركة الهولندية</span>
        <span>${dutchPrice} SAR</span>
      </div>
      <span class="text-[8px] text-slate-400 block pt-1 border-t border-dashed mt-1 leading-normal italic text-center">
        ${isAr ? 'أفضل خيار: سعودي جلوبال بيطري / الدلتا أسمدة' : 'Optimal Choice: Saudi Global Vet / Delta Agri'}
      </span>
    `;
  };

  const updateModalTotals = () => {
    const grossSubtotal = poLines.reduce((sum, item) => sum + ((item.Quantity || 0) * (item.PurchasePrice || 0)), 0);
    const vat = grossSubtotal * 0.15;
    const extraLanded = parseFloat(document.getElementById("po-landed-input")?.value) || 0;
    const total = grossSubtotal + vat + extraLanded;

    document.getElementById("po-calc-subtotal").textContent = `${grossSubtotal.toLocaleString(undefined, {minimumFractionDigits: 2})} SAR`;
    document.getElementById("po-calc-vat").textContent = `${vat.toLocaleString(undefined, {minimumFractionDigits: 2})} SAR`;
    document.getElementById("po-calc-total").textContent = `${total.toLocaleString(undefined, {minimumFractionDigits: 2})} SAR`;
  };

  document.getElementById("po-add-line-btn")?.addEventListener("click", () => {
    addPoLine({ ProductName: '', Quantity: 100, PurchasePrice: 0 });
  });

  document.getElementById("po-landed-input")?.addEventListener("input", updateModalTotals);

  // Open modal for editing
  const openPoModal = (o) => {
    document.getElementById("po-modal-title").textContent = isAr ? 'تعديل أمر الشراء PO' : 'Edit Purchase Order';
    form.querySelector("[name='purchaseOrderId']").value = o.PurchaseOrderId;
    form.querySelector("[name='supplierName']").value = o.SupplierName;
    form.querySelector("[name='date']").value = o.Date;
    form.querySelector("[name='status']").value = o.Status;

    poLines = o.Items.map(i => ({ ProductName: i.ProductName, Quantity: i.Quantity, PurchasePrice: i.PurchasePrice }));
    updateLinesContainer();
    updateModalTotals();
    
    document.getElementById("supplier-quote-comparison").innerHTML = `<div class="text-[9px] text-slate-400 italic">${isAr ? 'حدد صنفاً لمقارنة الأسعار' : 'Select a line item to view comparison'}</div>`;
    modal.classList.remove("hidden");
  };

  const openAddPoModal = () => {
    document.getElementById("po-modal-title").textContent = isAr ? 'إصدار أمر توريد بضائع جديد PO' : 'Draft New Purchase Order';
    form.reset();
    form.querySelector("[name='purchaseOrderId']").value = "";
    form.querySelector("[name='date']").value = new Date().toISOString().split('T')[0];
    
    // Start with 1 empty line
    poLines = [{ ProductName: '', Quantity: 100, PurchasePrice: 0 }];
    updateLinesContainer();
    updateModalTotals();

    document.getElementById("supplier-quote-comparison").innerHTML = `<div class="text-[9px] text-slate-400 italic">${isAr ? 'حدد صنفاً لمقارنة الأسعار' : 'Select a line item to view comparison'}</div>`;
    modal.classList.remove("hidden");
  };

  document.getElementById("open-add-po-modal")?.addEventListener("click", openAddPoModal);

  const closePoModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-po-modal")?.addEventListener("click", closePoModal);
  document.getElementById("cancel-po-modal")?.addEventListener("click", closePoModal);
  document.getElementById("close-po-details-modal")?.addEventListener("click", () => {
    document.getElementById("po-details-modal").classList.add("hidden");
  });

  // Submit form handler
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (poLines.length === 0) {
      alert(isAr ? "يجب إضافة بند واحد على الأقل لأمر الشراء!" : "You must add at least one line item!");
      return;
    }

    const formData = new FormData(form);
    const id = formData.get("purchaseOrderId");
    const supplierName = formData.get("supplierName");
    const date = formData.get("date");
    const status = parseInt(formData.get("status"));
    
    const grossSubtotal = poLines.reduce((sum, item) => sum + (item.Quantity * item.PurchasePrice), 0);
    const vat = grossSubtotal * 0.15;
    const extraLanded = parseFloat(document.getElementById("po-landed-input").value) || 0;
    const grandTotal = grossSubtotal + vat + extraLanded;

    if (id) {
      // Edit
      const updated = orders.map(o => {
        if (o.PurchaseOrderId === id) {
          return {
            ...o,
            SupplierName: supplierName,
            Date: date,
            Status: status,
            TotalAmount: grandTotal,
            Items: poLines.map(i => ({ ProductName: i.ProductName, Quantity: i.Quantity, PurchasePrice: i.PurchasePrice, TaxRate: 0.15 }))
          };
        }
        return o;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "PurchaseOrders",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل أمر الشراء PO: ${id}`
      };

      stateManager.setState({ purchaseOrders: updated, auditLogs: [auditEntry, ...state.auditLogs] });
      alert(isAr ? "تم تحديث أمر التوريد بنجاح!" : "PO updated successfully!");
    } else {
      // Create
      const newPO = {
        PurchaseOrderId: `po-${5000 + orders.length + 1}`,
        SupplierName: supplierName,
        TotalAmount: grandTotal,
        Status: status,
        Date: date,
        Items: poLines.map(i => ({ ProductName: i.ProductName, Quantity: i.Quantity, PurchasePrice: i.PurchasePrice, TaxRate: 0.15 }))
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "PurchaseOrders",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إصدار أمر توريد مشتريات جديد رقم: ${newPO.PurchaseOrderId} بقيمة ${grandTotal} ريال`
      };

      stateManager.setState({ purchaseOrders: [...orders, newPO], auditLogs: [auditEntry, ...state.auditLogs] });
      alert(isAr ? "تم إصدار أمر الشراء بنجاح المورد!" : "New PO drafted successfully!");
    }

    closePoModal();
    renderOrdersContent(container, isAr);
  });

  // Attach filters logic
  document.getElementById("po-search")?.addEventListener("input", (e) => {
    poSearchQuery = e.target.value.toLowerCase().trim();
    drawPOs();
  });
  document.getElementById("po-status-filter")?.addEventListener("change", (e) => {
    poStatusFilter = e.target.value;
    drawPOs();
  });

  drawPOs();
}

// Global modal builder helper for Goods Receiving with batch/expiry setup
function openGRModalForPO(order) {
  const isAr = stateManager.getState().language === 'ar';
  
  // Create dialog overlay if not existing
  let grModal = document.getElementById("log-gr-modal");
  if (!grModal) {
    grModal = document.createElement("div");
    grModal.id = "log-gr-modal";
    grModal.className = "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4";
    document.body.appendChild(grModal);
  }

  grModal.innerHTML = `
    <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-xl rounded-2xl shadow-2xl p-6 flex flex-col gap-4 overflow-hidden max-h-[85vh] fade-in">
      <div class="flex justify-between items-center pb-2 border-b shrink-0">
        <div>
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'تسجيل استلام بضائع وتعبئة الدفعات' : 'Goods Receipt & Batch Execution'}</h3>
          <span class="text-[9px] text-slate-400 font-mono">Reference PO: #${order.PurchaseOrderId}</span>
        </div>
        <button id="close-gr-modal-btn" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>

      <form id="gr-log-form" class="flex-1 flex flex-col overflow-hidden text-xs space-y-4">
        <div class="flex-1 overflow-y-auto space-y-3.5 pr-1">
          <div class="grid grid-cols-2 gap-4 shrink-0">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تاريخ الاستلام الفعلي *' : 'Received Date *'}</label>
              <input type="date" id="gr-log-date" required class="form-input text-xs" value="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'المستودع المستلم *' : 'Target Warehouse *'}</label>
              <select id="gr-log-warehouse" required class="form-input text-xs">
                ${stateManager.getState().warehouses.map(w => `<option value="${w.Code}">${w.Name} (${w.Code})</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="space-y-2 pt-2 border-t">
            <span class="font-bold text-[10px] text-slate-500 uppercase block">${isAr ? 'البنود المستلمة ومطابقة الدفعة:' : 'Verify Items & Stock Batches:'}</span>
            <div class="space-y-3" id="gr-items-inputs-wrapper">
              ${order.Items.map((item, idx) => `
                <div class="gr-item-row p-3 bg-slate-50 dark:bg-darkbg-900 border rounded-xl space-y-2" data-product="${item.ProductName}" data-ordered="${item.Quantity}">
                  <div class="flex justify-between items-center font-bold text-[10px]">
                    <span class="text-slate-700 dark:text-gray-200">${item.ProductName}</span>
                    <span class="text-slate-400">${isAr ? 'الكمية المطلوبة: ' : 'Ordered: '} ${item.Quantity}</span>
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-4 gap-3 pt-1">
                    <div class="space-y-1">
                      <label class="text-[9px] text-slate-500 block font-bold">${isAr ? 'الكمية المستلمة *' : 'Received Qty *'}</label>
                      <input type="number" class="gr-item-recv-qty form-input text-xs font-mono font-bold" value="${item.Quantity}" max="${item.Quantity}" min="0" required>
                    </div>
                    <div class="space-y-1">
                      <label class="text-[9px] text-slate-500 block">${isAr ? 'رقم التشغيلة/الدفعة *' : 'Batch / Lot No *'}</label>
                      <input type="text" class="gr-item-batch-no form-input text-xs font-mono" value="BAT-${Date.now().toString().slice(-4)}-${idx+1}" required>
                    </div>
                    <div class="space-y-1">
                      <label class="text-[9px] text-slate-500 block">${isAr ? 'تاريخ الإنتاج *' : 'Production Date *'}</label>
                      <input type="date" class="gr-item-prod-date form-input text-xs" value="${new Date().toISOString().split('T')[0]}" required>
                    </div>
                    <div class="space-y-1">
                      <label class="text-[9px] text-slate-500 block">${isAr ? 'تاريخ الانتهاء *' : 'Expiry Date *'}</label>
                      <input type="date" class="gr-item-exp-date form-input text-xs" value="${new Date(Date.now() + 365*2*24*60*60*1000).toISOString().split('T')[0]}" required>
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-4 border-t shrink-0">
          <button type="button" id="cancel-gr-modal-btn" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
          <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ وإدخال المخزن' : 'Post Goods Receipt'}</button>
        </div>
      </form>
    </div>
  `;

  grModal.classList.remove("hidden");
  if (window.lucide) window.lucide.createIcons();

  const closeGR = () => {
    grModal.classList.add("hidden");
  };

  document.getElementById("close-gr-modal-btn")?.addEventListener("click", closeGR);
  document.getElementById("cancel-gr-modal-btn")?.addEventListener("click", closeGR);

  // Submit Goods Receipt
  document.getElementById("gr-log-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const state = stateManager.getState();
    const goods = state.goodsReceiving || [];
    const dateVal = document.getElementById("gr-log-date").value;
    const warehouseCode = document.getElementById("gr-log-warehouse").value;

    const receiptItems = [];
    let isPartial = false;
    let totalReceivedValue = 0;

    const rows = grModal.querySelectorAll(".gr-item-row");
    rows.forEach(row => {
      const prodName = row.getAttribute("data-product");
      const orderedQty = parseInt(row.getAttribute("data-ordered")) || 0;
      
      const recvQty = parseInt(row.querySelector(".gr-item-recv-qty").value) || 0;
      const batchNo = row.querySelector(".gr-item-batch-no").value.trim();
      const prodDate = row.querySelector(".gr-item-prod-date").value;
      const expDate = row.querySelector(".gr-item-exp-date").value;

      if (recvQty < orderedQty) {
        isPartial = true;
      }

      receiptItems.push({
        ProductName: prodName,
        QuantityReceived: recvQty,
        BatchNo: batchNo,
        ProductionDate: prodDate,
        ExpiryDate: expDate,
        Status: "Good"
      });

      // Calculate cost value for accounting
      const originalItem = order.Items.find(i => i.ProductName === prodName);
      const cost = originalItem ? originalItem.PurchasePrice : 50;
      totalReceivedValue += recvQty * cost;

      // Dynamic inventory update for the target warehouse
      const currentInventory = [...state.inventory];
      const invItem = currentInventory.find(inv => inv.WarehouseId === warehouseCode && inv.ProductName === prodName);
      if (invItem) {
        invItem.QuantityOnHand += recvQty;
        invItem.QuantityAvailable += recvQty;
      } else {
        currentInventory.push({
          InventoryId: currentInventory.length + 1,
          WarehouseId: warehouseCode,
          ProductName: prodName,
          QuantityOnHand: recvQty,
          QuantityReserved: 0,
          QuantityAvailable: recvQty
        });
      }
      stateManager.setState({ inventory: currentInventory });
    });

    const newReceipt = {
      ReceivingId: `gr-${100 + goods.length + 1}`,
      PurchaseOrderId: order.PurchaseOrderId,
      SupplierName: order.SupplierName,
      ReceivedDate: dateVal,
      WarehouseCode: warehouseCode,
      Status: 3, // Complete
      Items: receiptItems
    };

    // PO Status update: Partially Received (3.5) vs Fully Received (4)
    const updatedPOs = state.purchaseOrders.map(po => {
      if (po.PurchaseOrderId === order.PurchaseOrderId) {
        return { ...po, Status: isPartial ? 3 : 4 };
      }
      return po;
    });

    // Auto-create Vendor Bill for the received items!
    const bills = state.vendorBills || [];
    const tax = totalReceivedValue * 0.15;
    const newBill = {
      BillId: `bil-${8000 + bills.length + 1}`,
      PurchaseOrderId: order.PurchaseOrderId,
      SupplierName: order.SupplierName,
      TotalAmount: totalReceivedValue + tax,
      TaxAmount: tax,
      PaidAmount: 0,
      Status: 1, // Unpaid
      Date: dateVal,
      DueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };

    // Linked double-entry accounting post for the Vendor Bill
    const journalEntries = state.recentJournalEntries || [];
    const newJournalId = `jv-bill-${1000 + journalEntries.length + 1}`;
    const newJournal = {
      JournalEntryId: newJournalId,
      EntryNumber: `JV-${newJournalId.toUpperCase()}`,
      EntryDate: dateVal,
      Status: 2, // Posted / Confirmed
      Description: `قيد استحقاق فاتورة توريد مشتريات للمورد ${order.SupplierName} - فاتورة ${newBill.BillId}`,
      Lines: [
        { AccountCode: "110103", AccountName: "حساب مخزون البضائع (المنتجات)", Debit: totalReceivedValue, Credit: 0 },
        { AccountCode: "2105", AccountName: "ضريبة المدخلات", Debit: tax, Credit: 0 },
        { AccountCode: "210101", AccountName: "حساب الموردين الدائنين", Debit: 0, Credit: totalReceivedValue + tax }
      ]
    };

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "GoodsReceiving",
      Action: "CREATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تسجيل استلام البضائع ${newReceipt.ReceivingId} للأمر ${order.PurchaseOrderId} وتوليد الفاتورة ${newBill.BillId}`
    };

    stateManager.setState({
      goodsReceiving: [newReceipt, ...goods],
      vendorBills: [newBill, ...bills],
      purchaseOrders: updatedPOs,
      recentJournalEntries: [newJournal, ...journalEntries],
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    closeGR();
    document.getElementById("po-details-modal")?.classList.add("hidden");
    alert(isAr 
      ? `تم تسجيل الاستلام وتخزين المنتجات بنجاح، وتوليد فاتورة المورد بالرقم: ${newBill.BillId}` 
      : `Goods receipt recorded. Stock replenished. Supplier Bill ${newBill.BillId} generated!`);
    
    // Refresh parent tab
    render();
  });
}

/* =========================================================================
   3. Goods Receiving List (View Only)
   ========================================================================= */
function renderReceivingContent(container, isAr) {
  const state = stateManager.getState();
  const goods = state.goodsReceiving || [];

  container.innerHTML = `
    <!-- Header/Search -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="gr-search" 
          type="text" 
          value="${grSearchQuery}"
          placeholder="${isAr ? 'البحث بالمورد أو بإيصال الاستلام...' : 'Search supplier or receipt ID...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>
    </div>

    <!-- Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم إيصال الاستلام' : 'Receipt ID'}</th>
              <th class="p-3.5">${isAr ? 'أمر الشراء المرتبط' : 'PO Reference'}</th>
              <th class="p-3.5">${isAr ? 'اسم المورد' : 'Supplier Name'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الاستلام الفعلي' : 'Received Date'}</th>
              <th class="p-3.5 text-center">${isAr ? 'مستودع الاستلام' : 'Warehouse'}</th>
              <th class="p-3.5 text-center">${isAr ? 'الأصناف والتنبيهات' : 'Items Received'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
            </tr>
          </thead>
          <tbody id="gr-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>
  `;

  const drawGRTable = () => {
    const tableBody = document.getElementById("gr-table-body");
    if (!tableBody) return;

    const filtered = goods.filter(g => g.ReceivingId.toLowerCase().includes(grSearchQuery) || g.SupplierName.toLowerCase().includes(grSearchQuery));

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد إيصالات استلام بضائع.' : 'No goods receipts matched.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(g => {
      let statusText = isAr ? "مكتمل ومخزن" : "Received & Stocked";
      let statusClass = "bg-success/10 text-success";

      const itemsSummary = g.Items.map(item => `${item.ProductName} (x${item.QuantityReceived}) [Batch: ${item.BatchNo}]`).join(", ");

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${g.ReceivingId}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${g.PurchaseOrderId}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${g.SupplierName}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${g.ReceivedDate}</td>
          <td class="p-3 text-center font-bold font-mono text-slate-600 dark:text-slate-400">${g.WarehouseCode || 'WH-RYD-01'}</td>
          <td class="p-3 max-w-xs truncate" title="${itemsSummary}">${itemsSummary}</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
        </tr>
      `;
    }).join("");
  };

  document.getElementById("gr-search")?.addEventListener("input", (e) => {
    grSearchQuery = e.target.value.toLowerCase().trim();
    drawGRTable();
  });

  drawGRTable();
}

/* =========================================================================
   4. Vendor Bills Sub-Module (with Linked Double-Entry Journal Postings)
   ========================================================================= */
function renderBillsContent(container, isAr) {
  const state = stateManager.getState();
  const bills = state.vendorBills || [];

  container.innerHTML = `
    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي الفواتير' : 'Total Bills'}</span>
        <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${bills.length}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'المسدد للموردين' : 'Paid amount'}</span>
        <span class="text-lg font-extrabold text-success">${bills.reduce((sum, b) => sum + b.PaidAmount, 0).toLocaleString()} SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 bg-danger/5">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'المبالغ غير المسددة' : 'Unpaid Balance'}</span>
        <span class="text-lg font-extrabold text-danger">${bills.reduce((sum, b) => sum + (b.TotalAmount - b.PaidAmount), 0).toLocaleString()} SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'فواتير مستحقة اليوم' : 'Due this month'}</span>
        <span class="text-lg font-extrabold text-warning">${bills.filter(b => b.Status === 1).length}</span>
      </div>
    </div>

    <!-- Actions Bar -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="bil-search" 
          type="text" 
          value="${billSearchQuery}"
          placeholder="${isAr ? 'البحث بالمورد أو برقم الفاتورة...' : 'Search supplier or bill ID...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <select id="bil-status-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
          <option value="1" ${billStatusFilter === '1' ? 'selected' : ''}>${isAr ? 'مستحقة غير مدفوعة' : 'Unpaid'}</option>
          <option value="2" ${billStatusFilter === '2' ? 'selected' : ''}>${isAr ? 'مسددة بالكامل' : 'Paid'}</option>
        </select>
      </div>
    </div>

    <!-- Bills Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم الفاتورة' : 'Bill ID'}</th>
              <th class="p-3.5">${isAr ? 'اسم المورد' : 'Supplier'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الإصدار' : 'Bill Date'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الاستحقاق' : 'Due Date'}</th>
              <th class="p-3.5 text-center">${isAr ? 'قيمة الضريبة (15%)' : 'VAT (15%)'}</th>
              <th class="p-3.5 text-center">${isAr ? 'الإجمالي بالضريبة' : 'Total Amount'}</th>
              <th class="p-3.5 text-center">${isAr ? 'المسدد' : 'Paid'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات السداد' : 'Payment Actions'}</th>
            </tr>
          </thead>
          <tbody id="bil-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Bill Pay Modal -->
    <div id="pay-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'تسجيل دفعة سداد لمورد' : 'Register Supplier Payment'}</h3>
          <button id="close-pay-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="pay-form" class="space-y-4 text-xs">
          <input type="hidden" name="billId">
          <input type="hidden" name="supplierName">
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'المبلغ المستحق سداده بالكامل' : 'Outstanding Amount'}</label>
            <input type="number" id="pay-amount" readonly class="form-input text-xs font-bold bg-slate-50 dark:bg-darkbg-900">
          </div>
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'طريقة السداد المالي *' : 'Payment Method *'}</label>
            <select name="paymentMethod" required class="form-input text-xs">
              <option value="Bank">${isAr ? 'تحويل بنكي / حساب جاري' : 'Bank Transfer'}</option>
              <option value="Cash">${isAr ? 'صندوق النقدية / كاش' : 'Cash Box'}</option>
              <option value="Wallet">${isAr ? 'محفظة الشركة الزراعية الإلكترونية' : 'ERP Electronic Wallet'}</option>
            </select>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
            <button type="button" id="cancel-pay-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'تأكيد السداد المالي' : 'Confirm Payment'}</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const drawBills = () => {
    const tbody = document.getElementById("bil-table-body");
    if (!tbody) return;

    const filtered = bills.filter(b => {
      const matchesSearch = b.BillId.toLowerCase().includes(billSearchQuery) || b.SupplierName.toLowerCase().includes(billSearchQuery);
      const matchesStatus = billStatusFilter === "" ? true : b.Status === parseInt(billStatusFilter);
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد فواتير موردين تطابق التصفية.' : 'No vendor bills matched.'}</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(b => {
      let statusText = isAr ? "مستحقة" : "Unpaid";
      let statusClass = "bg-slate-100 text-slate-400";
      if (b.Status === 2) { statusText = isAr ? "مسددة" : "Paid"; statusClass = "bg-success/10 text-success"; }

      const isUnpaid = b.PaidAmount < b.TotalAmount;

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${b.BillId}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${b.SupplierName}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${b.Date}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${b.DueDate}</td>
          <td class="p-3 text-center font-mono text-[10px] text-slate-400">${b.TaxAmount.toLocaleString()} SAR</td>
          <td class="p-3 text-center font-bold">${b.TotalAmount.toLocaleString()} SAR</td>
          <td class="p-3 text-center font-bold text-success">${b.PaidAmount.toLocaleString()} SAR</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">
            ${isUnpaid 
              ? `<button class="pay-bill-btn px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-[10px] font-bold shadow-sm transition-colors" data-id="${b.BillId}" data-supplier="${b.SupplierName}" data-amount="${b.TotalAmount - b.PaidAmount}">${isAr ? 'سداد الفاتورة' : 'Pay Bill'}</button>`
              : `<span class="text-[10px] text-success font-semibold">${isAr ? 'مسددة بالكامل' : 'Fully Settled'}</span>`
            }
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".pay-bill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById("pay-modal");
        const form = document.getElementById("pay-form");
        
        form.querySelector("[name='billId']").value = btn.getAttribute("data-id");
        form.querySelector("[name='supplierName']").value = btn.getAttribute("data-supplier");
        
        const rawAmount = parseFloat(btn.getAttribute("data-amount"));
        document.getElementById("pay-amount").value = rawAmount;

        modal.classList.remove("hidden");
      });
    });
  };

  const modal = document.getElementById("pay-modal");
  const form = document.getElementById("pay-form");

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-pay-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-pay-modal")?.addEventListener("click", closeModal);

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const state = stateManager.getState();
    const formData = new FormData(form);

    const billId = formData.get("billId");
    const supplierName = formData.get("supplierName");
    const method = formData.get("paymentMethod");
    const rawAmt = parseFloat(document.getElementById("pay-amount").value);

    // Save payment
    const payments = state.supplierPayments || [];
    const newPayment = {
      PaymentId: `sp-${9000 + payments.length + 1}`,
      BillId: billId,
      SupplierName: supplierName,
      Amount: rawAmt,
      PaymentMethod: method,
      PaymentDate: new Date().toISOString().split('T')[0]
    };

    // Update bill
    const updatedBills = state.vendorBills.map(b => {
      if (b.BillId === billId) {
        return {
          ...b,
          PaidAmount: b.PaidAmount + rawAmt,
          Status: 2 // Paid
        };
      }
      return b;
    });

    // Write cash transactions
    let updatedCashTx = [...state.cashTransactions];
    let updatedBankTx = [...state.bankTransactions];

    if (method === 'Cash') {
      updatedCashTx.push({
        TransactionId: `tx-cash-${100 + updatedCashTx.length + 1}`,
        Type: "Outflow",
        Amount: rawAmt,
        Description: `سداد فاتورة مشتريات رقم ${billId} للمورد ${supplierName}`,
        Date: new Date().toISOString().split('T')[0],
        CashBoxName: "الخزينة الرئيسية - فرع الرياض"
      });
    } else if (method === 'Bank') {
      updatedBankTx.push({
        TransactionId: `tx-bank-${100 + updatedBankTx.length + 1}`,
        Type: "Withdrawal",
        Amount: rawAmt,
        BankName: "بنك الراجحي",
        AccountNumber: "SA8020000001234567890",
        Date: new Date().toISOString().split('T')[0],
        Status: "Cleared"
      });
    }

    // Double-entry general ledger posting for supplier payment
    const journalEntries = state.recentJournalEntries || [];
    const newJournalId = `jv-spay-${1000 + journalEntries.length + 1}`;
    const creditAccountCode = method === 'Bank' ? "110102" : "110101";
    const creditAccountName = method === 'Bank' ? "بنك الراجحي - الحساب الجاري" : "صندوق النقدية الرئيسي";

    const newJournal = {
      JournalEntryId: newJournalId,
      EntryNumber: `JV-${newJournalId.toUpperCase()}`,
      EntryDate: new Date().toISOString().split('T')[0],
      Status: 2, // Confirmed
      Description: `إثبات سداد دفعة فاتورة المورد ${supplierName} - سند سداد ${newPayment.PaymentId}`,
      Lines: [
        { AccountCode: "210101", AccountName: "حساب الموردين الدائنين", Debit: rawAmt, Credit: 0 },
        { AccountCode: creditAccountCode, AccountName: creditAccountName, Debit: 0, Credit: rawAmt }
      ]
    };

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "SupplierPayments",
      Action: "CREATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `سداد دفعة للمورد بقيمة ${rawAmt} ريال للفاتورة ${billId} عبر ${method}`
    };

    stateManager.setState({
      supplierPayments: [newPayment, ...payments],
      vendorBills: updatedBills,
      cashTransactions: updatedCashTx,
      bankTransactions: updatedBankTx,
      recentJournalEntries: [newJournal, ...journalEntries],
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    closeModal();
    renderBillsContent(container, isAr);
    alert(isAr ? "تم تسجيل سداد الفاتورة للدفاتر بنجاح!" : "Supplier payment confirmed and posted to GL!");
  });

  document.getElementById("bil-search")?.addEventListener("input", (e) => {
    billSearchQuery = e.target.value.toLowerCase().trim();
    drawBills();
  });
  document.getElementById("bil-status-filter")?.addEventListener("change", (e) => {
    billStatusFilter = e.target.value;
    drawBills();
  });

  drawBills();
}

/* =========================================================================
   5. Supplier Payments Log (View Only)
   ========================================================================= */
function renderPaymentsContent(container, isAr) {
  const state = stateManager.getState();
  const payments = state.supplierPayments || [];

  container.innerHTML = `
    <!-- Actions / Search -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="sp-search" 
          type="text" 
          value="${paySearchQuery}"
          placeholder="${isAr ? 'البحث باسم المورد أو برقم الدفعة...' : 'Search supplier name or payment ID...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>
    </div>

    <!-- Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم الدفعة' : 'Payment ID'}</th>
              <th class="p-3.5">${isAr ? 'الفاتورة المستهدفة' : 'Vendor Bill Ref'}</th>
              <th class="p-3.5">${isAr ? 'اسم المورد' : 'Supplier Name'}</th>
              <th class="p-3.5">${isAr ? 'طريقة السداد المالي' : 'Payment Method'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ السداد' : 'Payment Date'}</th>
              <th class="p-3.5 text-center">${isAr ? 'القيمة المسددة' : 'Amount Paid'}</th>
            </tr>
          </thead>
          <tbody id="sp-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>
  `;

  const drawPaymentsTable = () => {
    const tableBody = document.getElementById("sp-table-body");
    if (!tableBody) return;

    const filtered = payments.filter(p => p.PaymentId.toLowerCase().includes(paySearchQuery) || p.SupplierName.toLowerCase().includes(paySearchQuery));

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد دفعات مسجلة للموردين.' : 'No supplier payments found.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(p => {
      let methodText = p.PaymentMethod === 'Bank' ? (isAr ? "تحويل بنكي" : "Bank Transfer") : p.PaymentMethod === 'Cash' ? (isAr ? "نقدية" : "Cash") : (isAr ? "محفظة رقمية" : "Wallet");

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${p.PaymentId}</td>
          <td class="p-3 font-mono text-[10px] text-slate-400">${p.BillId}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${p.SupplierName}</td>
          <td class="p-3 font-medium text-slate-600 dark:text-gray-400">${methodText}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${p.PaymentDate}</td>
          <td class="p-3 text-center font-bold text-success">${p.Amount.toLocaleString()} SAR</td>
        </tr>
      `;
    }).join("");
  };

  document.getElementById("sp-search")?.addEventListener("input", (e) => {
    paySearchQuery = e.target.value.toLowerCase().trim();
    drawPaymentsTable();
  });

  drawPaymentsTable();
}

/* =========================================================================
   6. Purchase Returns Sub-Module (New Tab)
   ========================================================================= */
function renderReturnsContent(container, isAr) {
  const state = stateManager.getState();
  const returns = state.purchaseReturns || [];

  container.innerHTML = `
    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      <div class="glass-card p-4 flex flex-col justify-between h-20 bg-danger/5">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي مرتجعات الشراء' : 'Total Returns'}</span>
        <span class="text-lg font-extrabold text-danger">${returns.length}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'المبالغ المستردة' : 'Refunded Amount'}</span>
        <span class="text-lg font-extrabold text-success">${returns.reduce((sum, r) => sum + r.ReturnAmount, 0).toLocaleString()} SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'ضريبة مرتجعات المشتريات' : 'Returned VAT'}</span>
        <span class="text-lg font-extrabold text-slate-600">${returns.reduce((sum, r) => sum + (r.TaxAmount || 0), 0).toLocaleString()} SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجراءات مستكملة' : 'Completed Returns'}</span>
        <span class="text-lg font-extrabold text-success">${returns.filter(r => r.Status === 3).length}</span>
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
          value="${retSearchQuery}"
          placeholder="${isAr ? 'البحث باسم المورد أو رقم المرتجع...' : 'Search supplier or Return ID...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <button id="open-add-ret-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
        <i data-lucide="plus" class="w-4 h-4"></i>
        <span>${isAr ? 'تسجيل مرتجع شراء جديد' : 'New Purchase Return'}</span>
      </button>
    </div>

    <!-- Returns Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم المرتجع' : 'Return ID'}</th>
              <th class="p-3.5">${isAr ? 'الفاتورة المرتبطة' : 'Bill Reference'}</th>
              <th class="p-3.5">${isAr ? 'اسم المورد' : 'Supplier'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الارتجاع' : 'Return Date'}</th>
              <th class="p-3.5 text-center">${isAr ? 'الصافي المرتجع' : 'Return Amount'}</th>
              <th class="p-3.5 text-center">${isAr ? 'قيمة الضريبة المرتجعة' : 'VAT Refund'}</th>
              <th class="p-3.5">${isAr ? 'حالة الارتجاع' : 'Status'}</th>
            </tr>
          </thead>
          <tbody id="ret-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Return Create Modal -->
    <div id="ret-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-lg rounded-2xl shadow-2xl p-6 flex flex-col gap-4 overflow-hidden max-h-[85vh] fade-in">
        <div class="flex justify-between items-center pb-2 border-b shrink-0">
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'تسجيل مرتجع مشتريات جديد' : 'New Purchase Return'}</h3>
          <button id="close-ret-modal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        
        <form id="ret-form" class="flex-1 flex flex-col overflow-hidden text-xs space-y-4">
          <div class="grid grid-cols-2 gap-4 shrink-0">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'اختر فاتورة المورد *' : 'Select Vendor Bill *'}</label>
              <select id="ret-bill-select" required class="form-input text-xs">
                <option value="">${isAr ? 'اختر فاتورة...' : 'Select Bill...'}</option>
                ${state.vendorBills.map(b => `<option value="${b.BillId}" data-supplier="${b.SupplierName}" data-amount="${b.TotalAmount}">${b.BillId} - ${b.SupplierName} (${b.TotalAmount} SAR)</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'وجهة رد الأموال *' : 'Refund Destination *'}</label>
              <select id="ret-refund-dest" required class="form-input text-xs">
                <option value="Cash">${isAr ? 'صندوق النقدية / كاش' : 'Cash Box'}</option>
                <option value="Bank">${isAr ? 'تحويل بنكي جاري' : 'Bank Account'}</option>
              </select>
            </div>
          </div>

          <!-- Items list container to select which to return -->
          <div class="flex-1 overflow-y-auto border border-gray-100 dark:border-darkbg-700/80 p-3 rounded-xl">
            <span class="font-bold text-[10px] text-brand-600 dark:text-brand-400 block pb-2 mb-2 border-b uppercase">${isAr ? 'أصناف الفاتورة المراد إرجاعها للمورد' : 'Select Items to Return'}</span>
            <div id="ret-items-lines-wrapper" class="space-y-3">
              <div class="text-[10px] text-slate-400 italic text-center py-6">${isAr ? 'الرجاء اختيار فاتورة المورد أولاً' : 'Please select a vendor bill first'}</div>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t shrink-0">
            <button type="button" id="cancel-ret-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ وتأكيد المرتجع' : 'Confirm Return'}</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Draw returns list helper
  const drawReturns = () => {
    const tbody = document.getElementById("ret-table-body");
    if (!tbody) return;

    const filtered = returns.filter(r => r.ReturnId.toLowerCase().includes(retSearchQuery) || r.SupplierName.toLowerCase().includes(retSearchQuery));

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد مرتجعات مشتريات.' : 'No purchase returns matched.'}</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(r => {
      let statusText = isAr ? "مرتجع مقبول" : "Completed";
      let statusClass = "bg-success/10 text-success";

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${r.ReturnId}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${r.BillId}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${r.SupplierName}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${r.Date}</td>
          <td class="p-3 text-center font-bold text-danger">${r.ReturnAmount.toLocaleString()} SAR</td>
          <td class="p-3 text-center font-mono text-[10px] text-slate-400">${(r.TaxAmount || 0).toLocaleString()} SAR</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
        </tr>
      `;
    }).join("");
  };

  // Select Bill event listener inside Return Modal
  const billSelect = document.getElementById("ret-bill-select");
  billSelect?.addEventListener("change", (e) => {
    const val = e.target.value;
    const wrapper = document.getElementById("ret-items-lines-wrapper");
    if (!wrapper) return;

    if (!val) {
      wrapper.innerHTML = `<div class="text-[10px] text-slate-400 italic text-center py-6">${isAr ? 'الرجاء اختيار فاتورة المورد أولاً' : 'Please select a vendor bill first'}</div>`;
      return;
    }

    // Lookup corresponding items from PO of that bill
    const bill = state.vendorBills.find(b => b.BillId === val);
    if (!bill) return;

    const po = state.purchaseOrders.find(p => p.PurchaseOrderId === bill.PurchaseOrderId);
    const items = po ? po.Items : [{ ProductName: 'سماد مركب NPK ذوبان سريع 20-20-20', Quantity: 10, PurchasePrice: 120.00 }];

    wrapper.innerHTML = items.map((item, idx) => `
      <div class="ret-item-row p-3 bg-slate-50 dark:bg-darkbg-900 border rounded-xl flex items-center justify-between" data-product="${item.ProductName}" data-price="${item.PurchasePrice}">
        <div class="flex-1 pr-2">
          <span class="font-bold text-[10px] text-slate-700 dark:text-gray-200 block">${item.ProductName}</span>
          <span class="text-[9px] text-slate-400 block">${isAr ? 'الكمية المستلمة: ' : 'Quantity: '}${item.Quantity} | ${isAr ? 'سعر الشراء: ' : 'Cost: '}${item.PurchasePrice} SAR</span>
        </div>
        <div class="w-24 space-y-1">
          <label class="text-[9px] text-slate-400 block">${isAr ? 'كمية الارتجاع:' : 'Return Qty:'}</label>
          <input type="number" class="ret-qty-input form-input text-xs font-mono font-bold" value="0" max="${item.Quantity}" min="0">
        </div>
      </div>
    `).join("");
  });

  const modal = document.getElementById("ret-modal");
  const form = document.getElementById("ret-form");

  document.getElementById("open-add-ret-modal")?.addEventListener("click", () => {
    form.reset();
    document.getElementById("ret-items-lines-wrapper").innerHTML = `<div class="text-[10px] text-slate-400 italic text-center py-6">${isAr ? 'الرجاء اختيار فاتورة المورد أولاً' : 'Please select a vendor bill first'}</div>`;
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-ret-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-ret-modal")?.addEventListener("click", closeModal);

  // Submit purchase return
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const billId = billSelect.value;
    const dest = document.getElementById("ret-refund-dest").value;
    const selectedBill = state.vendorBills.find(b => b.BillId === billId);
    if (!selectedBill) return;

    let subtotalRefund = 0;
    const returnItems = [];

    const rows = modal.querySelectorAll(".ret-item-row");
    rows.forEach(row => {
      const prodName = row.getAttribute("data-product");
      const price = parseFloat(row.getAttribute("data-price")) || 0;
      const qty = parseInt(row.querySelector(".ret-qty-input").value) || 0;

      if (qty > 0) {
        subtotalRefund += qty * price;
        returnItems.push({ ProductName: prodName, Quantity: qty, PurchasePrice: price });

        // Decrement inventory quantity for returned item!
        const currentInventory = [...state.inventory];
        const invItem = currentInventory.find(inv => inv.ProductName === prodName);
        if (invItem) {
          invItem.QuantityOnHand = Math.max(0, invItem.QuantityOnHand - qty);
          invItem.QuantityAvailable = Math.max(0, invItem.QuantityAvailable - qty);
          stateManager.setState({ inventory: currentInventory });
        }
      }
    });

    if (returnItems.length === 0) {
      alert(isAr ? "الرجاء اختيار صنف واحد على الأقل لإرجاعه وبكمية أكبر من صفر!" : "Select at least one item to return with Qty > 0!");
      return;
    }

    const taxRefund = subtotalRefund * 0.15;
    const totalRefund = subtotalRefund + taxRefund;

    const newReturn = {
      ReturnId: `prt-00${returns.length + 2}`,
      BillId: billId,
      SupplierName: selectedBill.SupplierName,
      ReturnAmount: totalRefund,
      TaxAmount: taxRefund,
      Status: 3, // Completed
      Date: new Date().toISOString().split('T')[0],
      Items: returnItems
    };

    // Linked double-entry accounting post for Purchase Return
    const journalEntries = state.recentJournalEntries || [];
    const newJournalId = `jv-ret-${1000 + journalEntries.length + 1}`;
    const debitAccountCode = dest === 'Bank' ? "110102" : "110101";
    const debitAccountName = dest === 'Bank' ? "بنك الراجحي - الحساب الجاري" : "صندوق النقدية الرئيسي";

    const newJournal = {
      JournalEntryId: newJournalId,
      EntryNumber: `JV-${newJournalId.toUpperCase()}`,
      EntryDate: new Date().toISOString().split('T')[0],
      Status: 2, // Confirmed
      Description: `إثبات سند مرتجع مشتريات للمورد ${selectedBill.SupplierName} - مرتجع ${newReturn.ReturnId}`,
      Lines: [
        { AccountCode: debitAccountCode, AccountName: debitAccountName, Debit: totalRefund, Credit: 0 },
        { AccountCode: "110103", AccountName: "حساب مخزون البضائع (المنتجات)", Debit: 0, Credit: subtotalRefund },
        { AccountCode: "2105", AccountName: "ضريبة المدخلات", Debit: 0, Credit: taxRefund }
      ]
    };

    // Audit logs entry
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "PurchaseReturns",
      Action: "CREATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تسجيل مرتجع مشتريات جديد رقم ${newReturn.ReturnId} للمورد ${selectedBill.SupplierName} بقيمة ${totalRefund} ريال`
    };

    stateManager.setState({
      purchaseReturns: [newReturn, ...returns],
      recentJournalEntries: [newJournal, ...journalEntries],
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    closeModal();
    renderReturnsContent(container, isAr);
    alert(isAr ? "تم تسجيل مرتجع الشراء وتحديث الحسابات والمخزون بنجاح!" : "Purchase return posted. Inventory and GL adjusted!");
  });

  document.getElementById("ret-search")?.addEventListener("input", (e) => {
    retSearchQuery = e.target.value.toLowerCase().trim();
    drawReturns();
  });

  drawReturns();
}
