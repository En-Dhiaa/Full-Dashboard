/* Orders Management Page Module (orders.js) */

import { stateManager } from '../js/state.js';

let activeOrderId = null;
let searchQuery = '';
let statusFilter = 'all';
let showCreateModal = false;
let showEditModal = false;
let showDeleteModal = false;
let editingOrder = null;

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  
  // Consolidate orders from state (fallback to default array if empty)
  const ordersList = state.orders || [];

  // Filter orders
  const filteredOrders = ordersList.filter(o => {
    const matchesSearch = o.OrderId.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          o.CustomerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesStatus = true;
    if (statusFilter !== 'all') {
      const orderStatus = o.Status.toString();
      matchesStatus = orderStatus === statusFilter;
    }
    return matchesSearch && matchesStatus;
  });

  // Calculate statistics
  const totalOrders = ordersList.length;
  const pendingOrders = ordersList.filter(o => o.Status === 1).length;
  const completedOrders = ordersList.filter(o => o.Status === 2).length;
  const totalAmount = ordersList.reduce((sum, o) => sum + parseFloat(o.TotalAmount || 0), 0);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat(isAr ? 'ar-SA' : 'en-US', {
      style: 'currency',
      currency: 'SAR',
      maximumFractionDigits: 0
    }).format(val);
  };

  container.innerHTML = `
    <div class="fade-in space-y-4">
      
      <!-- Top header layout -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="receipt" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'إدارة طلبات البيع وعقود العملاء' : 'Orders & Invoices Directory'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'متابعة عروض أسعار المبيعات، الفواتير الضريبية، وحالات الدفع لشركاء التوريد والمزارعين.' : 'Manage client billing records, tax compliance invoices, ZATCA configurations, and payment statuses.'}
          </p>
        </div>

        <button id="create-order-btn" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-end sm:self-auto">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إنشاء طلب بيع جديد' : 'Create Sales Order'}</span>
        </button>
      </div>

      <!-- Quick Metrics Statistics Cards Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-600">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي الطلبات' : 'Total Orders'}</span>
          <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${totalOrders}</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-warning">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'طلبات قيد المراجعة' : 'Pending Review'}</span>
          <span class="text-lg font-extrabold text-warning">${pendingOrders}</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-success">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'طلبات مكتملة ومؤكدة' : 'Completed Orders'}</span>
          <span class="text-lg font-extrabold text-success">${completedOrders}</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-info">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي قيمة المبيعات' : 'Total Volume'}</span>
          <span class="text-lg font-extrabold text-brand-600 dark:text-brand-400">${formatCurrency(totalAmount)}</span>
        </div>
      </div>

      <!-- Listing Workspace Layout -->
      <div class="bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700/80 rounded-2xl flex flex-col overflow-hidden">
        
        <!-- Controls panel: Search & Filters -->
        <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="relative max-w-xs w-full">
            <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
              <i data-lucide="search" class="w-4 h-4"></i>
            </span>
            <input 
              id="order-search-input" 
              type="text" 
              placeholder="${isAr ? 'البحث بالرمز أو اسم العميل...' : 'Search order code or name...'}" 
              class="w-full pl-3 pr-9 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
              value="${searchQuery}"
            >
          </div>

          <div class="flex items-center gap-2 text-xs">
            <label class="text-slate-400 font-semibold">${isAr ? 'حالة الطلب:' : 'Status Filter:'}</label>
            <select id="order-status-filter" class="form-input text-xs font-semibold py-1">
              <option value="all">${isAr ? 'الكل' : 'All Statuses'}</option>
              <option value="1" ${statusFilter === '1' ? 'selected' : ''}>🟢 ${isAr ? 'مسودة / معلق' : 'Draft / Pending'}</option>
              <option value="2" ${statusFilter === '2' ? 'selected' : ''}>🔵 ${isAr ? 'مكتمل ومؤكد' : 'Confirmed / Completed'}</option>
              <option value="3" ${statusFilter === '3' ? 'selected' : ''}>🔴 ${isAr ? 'ملغي' : 'Cancelled'}</option>
            </select>
          </div>
        </div>

        <!-- Orders Table Grid -->
        <div class="overflow-x-auto">
          <table class="w-full text-left [dir='rtl']&amp;:text-right border-collapse">
            <thead>
              <tr class="border-b border-gray-100 dark:border-darkbg-700/80 text-[10px] text-slate-400 font-bold uppercase bg-slate-50/50 dark:bg-darkbg-900/10">
                <th class="px-6 py-3">${isAr ? 'رقم الطلب' : 'Order ID'}</th>
                <th class="px-6 py-3">${isAr ? 'اسم المزارع / العميل' : 'Customer Name'}</th>
                <th class="px-6 py-3">${isAr ? 'تاريخ المعاملة' : 'Order Date'}</th>
                <th class="px-6 py-3">${isAr ? 'إجمالي المبلغ' : 'Total Amount'}</th>
                <th class="px-6 py-3">${isAr ? 'حالة الطلب' : 'Status'}</th>
                <th class="px-6 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50 dark:divide-darkbg-900/30 text-xs text-slate-700 dark:text-gray-300">
              ${filteredOrders.length === 0 ? `
                <tr>
                  <td colspan="6" class="px-6 py-12 text-center text-slate-400 text-xs font-medium">${isAr ? 'لا توجد طلبات مطابقة للبحث.' : 'No matching sales orders found.'}</td>
                </tr>
              ` : filteredOrders.map(o => {
                let statusBadge = '';
                if (o.Status === 1) statusBadge = `<span class="px-2 py-0.5 bg-warning/15 text-warning rounded-lg font-semibold text-[10px]">${isAr ? 'معلق' : 'Pending'}</span>`;
                else if (o.Status === 2) statusBadge = `<span class="px-2 py-0.5 bg-success/15 text-success rounded-lg font-semibold text-[10px]">${isAr ? 'مكتمل' : 'Completed'}</span>`;
                else if (o.Status === 3) statusBadge = `<span class="px-2 py-0.5 bg-danger/15 text-danger rounded-lg font-semibold text-[10px]">${isAr ? 'ملغي' : 'Cancelled'}</span>`;

                return `
                  <tr class="hover:bg-slate-50/60 dark:hover:bg-darkbg-700/20 transition-colors">
                    <td class="px-6 py-4 font-mono font-bold text-brand-600 dark:text-brand-400">#${o.OrderId}</td>
                    <td class="px-6 py-4 font-semibold">${o.CustomerName}</td>
                    <td class="px-6 py-4 font-mono text-[11px]">${o.OrderDate}</td>
                    <td class="px-6 py-4 font-bold">${formatCurrency(o.TotalAmount)}</td>
                    <td class="px-6 py-4">${statusBadge}</td>
                    <td class="px-6 py-4 text-right">
                      <div class="flex justify-end gap-1.5">
                        <button class="order-detail-btn p-1.5 border border-brand-500/20 text-brand-600 hover:bg-brand-500/10 rounded-xl" data-id="${o.OrderId}" title="${isAr ? 'عرض التفاصيل' : 'Details'}"><i data-lucide="eye" class="w-3.5 h-3.5"></i></button>
                        <button class="order-edit-btn p-1.5 border border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-100 rounded-xl" data-id="${o.OrderId}" title="${isAr ? 'تعديل' : 'Edit'}"><i data-lucide="edit-3" class="w-3.5 h-3.5"></i></button>
                        <button class="order-delete-btn p-1.5 border border-danger/20 text-danger hover:bg-danger/5 rounded-xl" data-id="${o.OrderId}" title="${isAr ? 'إلغاء الطلب' : 'Cancel Order'}"><i data-lucide="x-circle" class="w-3.5 h-3.5"></i></button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>

      </div>

      <!-- Modals Layer (Create, Edit, Delete, Details) -->
      ${renderCreateModal(isAr, state)}
      ${renderEditModal(isAr)}
      ${renderDeleteModal(isAr)}
      ${renderDetailsModal(isAr, formatCurrency, state)}

    </div>
  `;

  bindEvents(isAr, state);
}

function renderCreateModal(isAr, state) {
  if (!showCreateModal) return '';
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'إنشاء طلب بيع جديد' : 'New Sales Order'}</h3>
          <button id="close-create-modal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="create-order-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <div class="space-y-1">
            <label class="font-bold text-slate-400">${isAr ? 'رقم الكود / المعرف *' : 'Order ID *'}</label>
            <input type="text" name="OrderId" required class="form-input text-xs font-mono font-bold" value="${1000 + (stateManager.getState().orders?.length || 0) + 1}">
          </div>
          <div class="space-y-1">
            <label class="font-bold text-slate-400">${isAr ? 'اسم العميل / المزارع *' : 'Customer Name *'}</label>
            <select name="CustomerName" class="form-input text-xs font-semibold">
              ${(state.customers || []).map(c => `<option value="${c.Name}">${c.Name}</option>`).join("")}
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'المبلغ الإجمالي *' : 'Total Amount (SAR) *'}</label>
              <input type="number" name="TotalAmount" required min="1" value="1500" class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'حالة الطلب المبدئية:' : 'Initial Status:'}</label>
              <select name="Status" class="form-input text-xs font-semibold">
                <option value="1">${isAr ? 'مسودة / معلق' : 'Draft / Pending'}</option>
                <option value="2">${isAr ? 'مؤكد ومكتمل' : 'Completed'}</option>
              </select>
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700 select-none">
            <button type="button" id="cancel-create-btn" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-sm">${isAr ? 'حفظ الطلب' : 'Create Order'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function renderEditModal(isAr) {
  if (!showEditModal || !editingOrder) return '';
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'تعديل حالة طلب البيع' : 'Edit Sales Order'}</h3>
          <button id="close-edit-modal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="edit-order-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <div class="space-y-1">
            <label class="font-bold text-slate-400">${isAr ? 'اسم العميل / المزارع *' : 'Customer Name *'}</label>
            <input type="text" name="CustomerName" value="${editingOrder.CustomerName}" class="form-input text-xs font-semibold" required>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'المبلغ الإجمالي *' : 'Total Amount (SAR) *'}</label>
              <input type="number" name="TotalAmount" value="${editingOrder.TotalAmount}" required class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'حالة الطلب:' : 'Order Status:'}</label>
              <select name="Status" class="form-input text-xs font-semibold">
                <option value="1" ${editingOrder.Status === 1 ? 'selected' : ''}>${isAr ? 'معلق / مسودة' : 'Pending'}</option>
                <option value="2" ${editingOrder.Status === 2 ? 'selected' : ''}>${isAr ? 'مكتمل ومؤكد' : 'Completed'}</option>
                <option value="3" ${editingOrder.Status === 3 ? 'selected' : ''}>${isAr ? 'ملغي' : 'Cancelled'}</option>
              </select>
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700 select-none">
            <button type="button" id="cancel-edit-btn" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-sm">${isAr ? 'تحديث الطلب' : 'Update Order'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function renderDeleteModal(isAr) {
  if (!showDeleteModal || !activeOrderId) return '';
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col p-6 space-y-4">
        <div class="flex gap-3 text-xs">
          <div class="w-10 h-10 bg-danger/10 text-danger rounded-xl flex items-center justify-center flex-shrink-0"><i data-lucide="alert-triangle" class="w-5 h-5"></i></div>
          <div class="space-y-1">
            <h4 class="font-bold text-slate-800 dark:text-gray-100">${isAr ? 'هل تريد بالتأكيد إلغاء هذا الطلب؟' : 'Cancel Sales Order?'}</h4>
            <p class="text-[10px] text-slate-400 leading-normal">${isAr ? 'سيتم إدراج حالة الطلب رقم #' + activeOrderId + ' كـ "ملغي" ولا يترتب عليها فواتير تحصيل.' : 'Cancelling order #' + activeOrderId + ' will flag it inactive.'}</p>
          </div>
        </div>
        <div class="flex justify-end gap-2 select-none pt-2 border-t border-gray-100 dark:border-darkbg-700">
          <button id="cancel-delete-btn" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'No, Keep'}</button>
          <button id="confirm-delete-btn" class="px-5 py-2 bg-danger hover:bg-danger/90 text-white rounded-xl font-bold shadow-sm">${isAr ? 'نعم، قم بالإلغاء' : 'Yes, Cancel'}</button>
        </div>
      </div>
    </div>
  `;
}

function renderDetailsModal(isAr, formatCurrency, state) {
  if (!activeOrderId || showEditModal || showDeleteModal) return '';
  const order = (state.orders || []).find(o => o.OrderId === activeOrderId);
  if (!order) return '';

  return `
    <div id="order-details-modal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'تفاصيل فاتورة البيع والطلب' : 'Sales Order Details'}</h3>
          <button id="close-detail-modal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-900 pb-2">
            <span class="text-slate-400 font-medium">${isAr ? 'رمز الطلب:' : 'Order ID:'}</span>
            <span class="font-mono font-bold text-brand-600">#${order.OrderId}</span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-900 pb-2">
            <span class="text-slate-400 font-medium">${isAr ? 'اسم العميل / المزارع:' : 'Customer Name:'}</span>
            <span class="font-bold">${order.CustomerName}</span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-900 pb-2">
            <span class="text-slate-400 font-medium">${isAr ? 'تاريخ الإنشاء:' : 'Created Date:'}</span>
            <span class="font-mono">${order.OrderDate}</span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-900 pb-2">
            <span class="text-slate-400 font-medium">${isAr ? 'إجمالي قيمة الطلب:' : 'Total Amount:'}</span>
            <span class="font-bold text-success">${formatCurrency(order.TotalAmount)}</span>
          </div>
          <div class="flex justify-between pb-1">
            <span class="text-slate-400 font-medium">${isAr ? 'حالة الدفع والتأكيد:' : 'Order Status:'}</span>
            <span class="font-bold">${order.Status === 1 ? (isAr ? 'معلق' : 'Pending') : order.Status === 2 ? (isAr ? 'مكتمل' : 'Completed') : (isAr ? 'ملغي' : 'Cancelled')}</span>
          </div>
          
          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700 select-none">
            <button id="close-detail-modal-btn" class="px-5 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-bold">${isAr ? 'إغلاق النافذة' : 'Close'}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindEvents(isAr, state) {
  // Search input
  document.getElementById("order-search-input")?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    render();
  });

  // Status Filter
  document.getElementById("order-status-filter")?.addEventListener("change", (e) => {
    statusFilter = e.target.value;
    render();
  });

  // Open Create Modal
  document.getElementById("create-order-btn")?.addEventListener("click", () => {
    showCreateModal = true;
    render();
  });

  // Close Create Modal
  document.getElementById("close-create-modal")?.addEventListener("click", () => {
    showCreateModal = false;
    render();
  });
  document.getElementById("cancel-create-btn")?.addEventListener("click", () => {
    showCreateModal = false;
    render();
  });

  // Create Form Submit
  document.getElementById("create-order-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const newOrder = {
      OrderId: fd.get("OrderId"),
      CustomerName: fd.get("CustomerName"),
      TotalAmount: parseFloat(fd.get("TotalAmount")),
      Status: parseInt(fd.get("Status")),
      OrderDate: new Date().toISOString().split('T')[0]
    };

    const current = [...(state.orders || [])];
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Orders",
      Action: "CREATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `إنشاء طلب بيع جديد رقم (#${newOrder.OrderId}) للعميل: ${newOrder.CustomerName}`
    };

    stateManager.setState({
      orders: [newOrder, ...current],
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    showCreateModal = false;
    render();
    window.showToast(isAr ? "تم إنشاء طلب البيع بنجاح!" : "Sales order created successfully!", "success");
  });

  // Open Details Modal
  document.querySelectorAll(".order-detail-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeOrderId = btn.getAttribute("data-id");
      render();
    });
  });

  // Close Details Modal
  document.getElementById("close-detail-modal")?.addEventListener("click", () => {
    activeOrderId = null;
    render();
  });
  document.getElementById("close-detail-modal-btn")?.addEventListener("click", () => {
    activeOrderId = null;
    render();
  });

  // Open Edit Modal
  document.querySelectorAll(".order-edit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const list = state.orders || [];
      editingOrder = list.find(o => o.OrderId === id);
      showEditModal = true;
      render();
    });
  });

  // Close Edit Modal
  document.getElementById("close-edit-modal")?.addEventListener("click", () => {
    showEditModal = false;
    editingOrder = null;
    render();
  });
  document.getElementById("cancel-edit-btn")?.addEventListener("click", () => {
    showEditModal = false;
    editingOrder = null;
    render();
  });

  // Edit Form Submit
  document.getElementById("edit-order-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const updated = {
      ...editingOrder,
      CustomerName: fd.get("CustomerName"),
      TotalAmount: parseFloat(fd.get("TotalAmount")),
      Status: parseInt(fd.get("Status"))
    };

    const list = [...(state.orders || [])].map(o => o.OrderId === editingOrder.OrderId ? updated : o);
    
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Orders",
      Action: "UPDATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تحديث بيانات وحالة طلب بيع رقم (#${updated.OrderId}) للعميل: ${updated.CustomerName}`
    };

    stateManager.setState({
      orders: list,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    showEditModal = false;
    editingOrder = null;
    render();
    window.showToast(isAr ? "تم تحديث الطلب بنجاح!" : "Sales order updated successfully!", "success");
  });

  // Open Delete/Cancel Confirmation Modal
  document.querySelectorAll(".order-delete-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeOrderId = btn.getAttribute("data-id");
      showDeleteModal = true;
      render();
    });
  });

  // Close Delete Modal
  document.getElementById("cancel-delete-btn")?.addEventListener("click", () => {
    showDeleteModal = false;
    activeOrderId = null;
    render();
  });

  // Confirm Delete
  document.getElementById("confirm-delete-btn")?.addEventListener("click", () => {
    const list = [...(state.orders || [])].map(o => {
      if (o.OrderId === activeOrderId) {
        return { ...o, Status: 3 }; // Cancelled
      }
      return o;
    });

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Orders",
      Action: "CANCEL",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `إلغاء تنشيط وتعديل حالة طلب البيع (#${activeOrderId}) إلى ملغي`
    };

    stateManager.setState({
      orders: list,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    showDeleteModal = false;
    activeOrderId = null;
    render();
    window.showToast(isAr ? "تم إلغاء طلب البيع بنجاح." : "Sales order has been cancelled.", "warning");
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
