/* Logistics Financial Tracking Page Module (logistics.js) for tracking shipment costing, driver logs, delivery charges, and order profit margins */

import { stateManager } from '../js/state.js';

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
            ${isAr ? 'إدارة النقل واللوجستيات وتكلفة الشحن' : 'Logistics Financial Tracking'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'تتبع تكاليف شحن أسمدة النخيل والبذور، رسوم التوصيل المحصلة، وصافي أرباح الخدمات اللوجستية.' : 'Track shipment costing for seed and fertilizer deliveries, charges collected, and net logistics profit.'}
          </p>
        </div>
        
        <button id="open-add-shipment-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-start sm:self-auto">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'تسجيل شحنة جديدة' : 'Register Shipment'}</span>
        </button>
      </div>

      <!-- Statistics Summary Cards Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي شحنات التوصيل' : 'Total Shipments'}</span>
          <span id="log-total" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'رسوم التوصيل المحصلة' : 'Delivery Charges'}</span>
          <span id="log-charges" class="text-lg font-extrabold text-success">0 SAR</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'تكاليف الشحن اللوجستية' : 'Logistics Costs'}</span>
          <span id="log-costs" class="text-lg font-extrabold text-danger">0 SAR</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'صافي أرباح النقل' : 'Net Logistics Profit'}</span>
          <span id="log-profit" class="text-lg font-extrabold text-brand-500">0 SAR</span>
        </div>
      </div>

      <!-- Search & Filtering Box -->
      <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <!-- Search bar -->
        <div class="relative flex-1 max-w-sm">
          <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
            <i data-lucide="search" class="w-4 h-4"></i>
          </span>
          <input 
            id="log-search" 
            type="text" 
            placeholder="${isAr ? 'البحث بالسائق أو الطلب أو الشحنة...' : 'Search driver, order or shipment ID...'}" 
            class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-colors"
          >
        </div>

        <!-- Filter dropdowns -->
        <div class="flex flex-wrap items-center gap-3">
          <select id="filter-log-status" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500">
            <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
            <option value="1">${isAr ? 'قيد التجهيز' : 'Draft / Preparing'}</option>
            <option value="2">${isAr ? 'خارج للتوصيل' : 'Out for Delivery'}</option>
            <option value="3">${isAr ? 'تم التسليم' : 'Delivered'}</option>
            <option value="4">${isAr ? 'فشل التسليم' : 'Failed'}</option>
          </select>
        </div>
      </div>

      <!-- Main Datagrid Table -->
      <div class="glass-card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
            <thead>
              <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
                <th class="p-3.5">${isAr ? 'رقم الشحنة' : 'Shipment ID'}</th>
                <th class="p-3.5">${isAr ? 'أمر المبيعات المرتبط' : 'Order ID'}</th>
                <th class="p-3.5">${isAr ? 'السائق' : 'Driver Name'}</th>
                <th class="p-3.5 text-center">${isAr ? 'رسوم التوصيل' : 'Delivery Charges'}</th>
                <th class="p-3.5 text-center">${isAr ? 'تكلفة النقل' : 'Shipment Cost'}</th>
                <th class="p-3.5 text-center">${isAr ? 'صافي الربح' : 'Net Profit'}</th>
                <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
                <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody id="log-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50">
              <!-- Rendered dynamically -->
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add/Edit Shipment Modal -->
      <div id="log-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden fade-in max-h-[90vh] flex flex-col">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 id="log-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
            <button id="close-log-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          
          <form id="log-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200 overflow-y-auto">
            <input type="hidden" name="shipmentId">

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'أمر المبيعات المرتبط *' : 'Linked Order ID *'}</label>
                <select name="orderId" required class="form-input text-xs">
                  ${state.salesOrders.map(so => `<option value="${so.SalesOrderId}">${so.SalesOrderId} (${so.CustomerName})</option>`).join("")}
                </select>
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'اسم السائق المسؤول *' : 'Driver Name *'}</label>
                <input type="text" name="driverName" required class="form-input text-xs" placeholder="${isAr ? 'مثال: خالد الحربي' : 'e.g. Khalid Al-Harbi'}">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'رسوم التوصيل المحصلة *' : 'Delivery Charges *'}</label>
                <input type="number" name="deliveryCharges" required class="form-input text-xs" min="0" placeholder="250">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'التكلفة الفعلية للنقل والشحن *' : 'Actual Shipment Cost *'}</label>
                <input type="number" name="cost" required class="form-input text-xs" min="0" placeholder="150">
              </div>
            </div>

            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة الشحنة والتوصيل' : 'Shipment Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="1">${isAr ? 'قيد التجهيز' : 'Draft / Preparing'}</option>
                <option value="2">${isAr ? 'خارج للتوصيل' : 'Out for Delivery'}</option>
                <option value="3">${isAr ? 'تم التسليم بنجاح' : 'Delivered'}</option>
                <option value="4">${isAr ? 'فشل التوصيل / مرتجع' : 'Failed'}</option>
              </select>
            </div>

            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-log-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ الشحنة' : 'Save'}</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Shipment Details Modal -->
      <div id="log-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
          <div class="flex justify-between items-start">
            <h4 id="details-log-id" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="details-log-status" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
          </div>

          <div class="space-y-2.5 text-xs text-slate-600 dark:text-gray-300">
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'أمر المبيعات المرتبط:' : 'Linked Sales Order:'}</span>
              <span id="details-log-order" class="font-semibold text-slate-700 dark:text-gray-200 font-mono"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'اسم السائق المسؤول:' : 'Driver In Charge:'}</span>
              <span id="details-log-driver" class="font-semibold text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'رسوم التوصيل المحصلة:' : 'Delivery Charges Collected:'}</span>
              <span id="details-log-charges" class="font-bold text-success"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'تكاليف الشحن والنقل:' : 'Shipment Cost:'}</span>
              <span id="details-log-cost" class="font-bold text-danger"></span>
            </div>
            <div class="flex justify-between pt-2 border-t border-brand-500/20 font-extrabold text-xs text-brand-600 dark:text-brand-400">
              <span>${isAr ? 'صافي أرباح الشحنة:' : 'Net Profit per Order:'}</span>
              <span id="details-log-profit"></span>
            </div>
          </div>
          
          <button id="close-log-details-modal" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold text-slate-700 dark:text-gray-200">${isAr ? 'إغلاق' : 'Close'}</button>
        </div>
      </div>

    </div>
  `;

  initLogisticsLogic(isAr);
}

function initLogisticsLogic(isAr) {
  renderTable();
  updateSummary();

  // Search input
  document.getElementById("log-search")?.addEventListener("input", () => renderTable());

  // Filter
  document.getElementById("filter-log-status")?.addEventListener("change", () => renderTable());

  // Modals
  const modal = document.getElementById("log-modal");
  const form = document.getElementById("log-form");

  document.getElementById("open-add-shipment-modal")?.addEventListener("click", () => {
    document.getElementById("log-modal-title").textContent = isAr ? 'تسجيل شحنة نقل لوجستية جديدة' : 'Register New Shipment';
    form.reset();
    form.querySelector("[name='shipmentId']").value = "";
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-log-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-log-modal")?.addEventListener("click", closeModal);

  // Form submit
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const state = stateManager.getState();

    const shipmentId = formData.get("shipmentId");
    const orderId = formData.get("orderId");
    const driverName = formData.get("driverName");
    const deliveryCharges = parseFloat(formData.get("deliveryCharges")) || 0;
    const cost = parseFloat(formData.get("cost")) || 0;
    const status = parseInt(formData.get("status"));
    const profit = deliveryCharges - cost;

    if (shipmentId) {
      // Edit
      const updatedList = state.shipments.map(s => {
        if (s.ShipmentId === shipmentId) {
          return {
            ...s,
            OrderId: orderId,
            DriverName: driverName,
            DeliveryCharges: deliveryCharges,
            Cost: cost,
            Status: status,
            Profit: profit
          };
        }
        return s;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Shipments",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل بيانات الشحنة رقم: ${shipmentId} للسائق ${driverName}`
      };

      stateManager.setState({
        shipments: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تحديث بيانات الشحنة بنجاح!" : "Shipment updated successfully!");
    } else {
      // Create
      const newShipment = {
        ShipmentId: `ship-${100 + state.shipments.length + 1}`,
        OrderId: orderId,
        DriverName: driverName,
        DeliveryCharges: deliveryCharges,
        Cost: cost,
        Status: status,
        Profit: profit
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Shipments",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تسجيل شحنة جديدة رقم: ${newShipment.ShipmentId} مع السائق ${driverName}`
      };

      stateManager.setState({
        shipments: [newShipment, ...state.shipments],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تسجيل الشحنة بنجاح!" : "Shipment registered successfully!");
    }

    closeModal();
    renderTable();
    updateSummary();
  });

  stateManager.subscribe('shipments', () => {
    if (document.getElementById("log-table-body")) {
      renderTable();
      updateSummary();
    }
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function updateSummary() {
  const state = stateManager.getState();
  const shipments = state.shipments || [];

  const total = shipments.length;
  const totalCharges = shipments.reduce((acc, curr) => acc + curr.DeliveryCharges, 0);
  const totalCosts = shipments.reduce((acc, curr) => acc + curr.Cost, 0);
  const totalProfit = shipments.reduce((acc, curr) => acc + curr.Profit, 0);

  document.getElementById("log-total").textContent = total;
  document.getElementById("log-charges").textContent = `${totalCharges.toLocaleString()} SAR`;
  document.getElementById("log-costs").textContent = `${totalCosts.toLocaleString()} SAR`;
  document.getElementById("log-profit").textContent = `${totalProfit.toLocaleString()} SAR`;
}

function renderTable() {
  const tableBody = document.getElementById("log-table-body");
  if (!tableBody) return;

  const state = stateManager.getState();
  const shipments = state.shipments || [];
  const isAr = state.language === 'ar';

  const searchQuery = document.getElementById("log-search")?.value.toLowerCase().trim() || "";
  const statusFilter = document.getElementById("filter-log-status")?.value || "";

  const filtered = shipments.filter(s => {
    const matchesSearch = s.ShipmentId.toLowerCase().includes(searchQuery) || 
                          s.OrderId.toLowerCase().includes(searchQuery) || 
                          s.DriverName.toLowerCase().includes(searchQuery);
    const matchesStatus = statusFilter === "" ? true : s.Status === parseInt(statusFilter);
    return matchesSearch && matchesStatus;
  });

  if (filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="8" class="p-8 text-center text-slate-400">
          ${isAr ? 'لا توجد شحنات مطابقة.' : 'No shipments found.'}
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = filtered.map(s => {
    let statusText = isAr ? "قيد التجهيز" : "Preparing";
    let statusClass = "bg-slate-100 text-slate-400";
    if (s.Status === 2) { statusText = isAr ? "خارج للتوصيل" : "Out for Delivery"; statusClass = "bg-warning/10 text-warning"; }
    else if (s.Status === 3) { statusText = isAr ? "تم التسليم" : "Delivered"; statusClass = "bg-success/10 text-success"; }
    else if (s.Status === 4) { statusText = isAr ? "فشل التوصيل" : "Failed"; statusClass = "bg-danger/10 text-danger"; }

    return `
      <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
        <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${s.ShipmentId}</td>
        <td class="p-3 font-mono text-[10px] text-slate-500">${s.OrderId}</td>
        <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${s.DriverName}</td>
        <td class="p-3 text-center font-semibold text-slate-800 dark:text-gray-200">${s.DeliveryCharges.toLocaleString()} SAR</td>
        <td class="p-3 text-center text-danger font-bold">${s.Cost.toLocaleString()} SAR</td>
        <td class="p-3 text-center text-success font-extrabold">${s.Profit.toLocaleString()} SAR</td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
        </td>
        <td class="p-3 text-center">
          <div class="flex items-center justify-center gap-1.5">
            <button class="view-log-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${s.ShipmentId}"><i data-lucide="eye" class="w-4 h-4"></i></button>
            <button class="edit-log-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${s.ShipmentId}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
            <button class="delete-log-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${s.ShipmentId}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  // Details
  tableBody.querySelectorAll(".view-log-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const s = shipments.find(x => x.ShipmentId === id);
      if (!s) return;

      document.getElementById("details-log-id").textContent = `#${s.ShipmentId}`;
      document.getElementById("details-log-order").textContent = s.OrderId;
      document.getElementById("details-log-driver").textContent = s.DriverName;
      document.getElementById("details-log-charges").textContent = `${s.DeliveryCharges.toLocaleString()} SAR`;
      document.getElementById("details-log-cost").textContent = `${s.Cost.toLocaleString()} SAR`;
      
      const profitEl = document.getElementById("details-log-profit");
      profitEl.textContent = `${s.Profit.toLocaleString()} SAR`;
      profitEl.className = s.Profit >= 0 ? "font-extrabold text-success" : "font-extrabold text-danger";

      let statusText = isAr ? "قيد التجهيز" : "Preparing";
      let statusClass = "bg-slate-100 text-slate-400";
      if (s.Status === 2) { statusText = isAr ? "خارج للتوصيل" : "Out for Delivery"; statusClass = "bg-warning/10 text-warning"; }
      else if (s.Status === 3) { statusText = isAr ? "تم التسليم" : "Delivered"; statusClass = "bg-success/10 text-success"; }
      else if (s.Status === 4) { statusText = isAr ? "فشل التوصيل" : "Failed"; statusClass = "bg-danger/10 text-danger"; }

      const statusEl = document.getElementById("details-log-status");
      statusEl.textContent = statusText;
      statusEl.className = `px-2 py-0.5 rounded text-[8px] font-bold ${statusClass}`;

      document.getElementById("log-details-modal").classList.remove("hidden");
    });
  });

  // Edit
  tableBody.querySelectorAll(".edit-log-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const s = shipments.find(x => x.ShipmentId === id);
      if (!s) return;

      const modal = document.getElementById("log-modal");
      const form = document.getElementById("log-form");
      document.getElementById("log-modal-title").textContent = isAr ? 'تعديل بيانات الشحنة' : 'Edit Shipment Details';

      form.querySelector("[name='shipmentId']").value = s.ShipmentId;
      form.querySelector("[name='orderId']").value = s.OrderId;
      form.querySelector("[name='driverName']").value = s.DriverName;
      form.querySelector("[name='deliveryCharges']").value = s.DeliveryCharges;
      form.querySelector("[name='cost']").value = s.Cost;
      form.querySelector("[name='status']").value = s.Status;

      modal.classList.remove("hidden");
    });
  });

  // Delete
  tableBody.querySelectorAll(".delete-log-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const s = shipments.find(x => x.ShipmentId === id);
      if (!s) return;

      const confirmMsg = isAr 
        ? `هل أنت متأكد من رغبتك في حذف الشحنة (${s.ShipmentId})؟` 
        : `Are you sure you want to delete shipment (${s.ShipmentId})?`;

      if (confirm(confirmMsg)) {
        const remaining = shipments.filter(x => x.ShipmentId !== id);

        const auditEntry = {
          AuditId: state.auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "Shipments",
          Action: "DELETE",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `حذف سجل الشحنة رقم: ${s.ShipmentId} للسائق ${s.DriverName}`
        };

        stateManager.setState({
          shipments: remaining,
          auditLogs: [auditEntry, ...state.auditLogs]
        });

        renderTable();
        updateSummary();
      }
    });
  });

  document.getElementById("close-log-details-modal").onclick = () => {
    document.getElementById("log-details-modal").classList.add("hidden");
  };

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
