/* Stores Page Module (stores.js) for managing stores, owners, commissions, branches, and statuses */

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
            ${isAr ? 'إدارة المتاجر والشركاء الزراعيين' : 'Stores & Agricultural Partners'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'إدارة المتاجر الزراعية وعيادات البيطرة المسجلة كبائعين أو فروع في المنصة.' : 'Manage agricultural shops and veterinary clinics registered as vendors or branches.'}
          </p>
        </div>
        
        <button id="open-add-store-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-start sm:self-auto">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إضافة متجر بائع جديد' : 'Register New Store'}</span>
        </button>
      </div>

      <!-- Statistics Summary Cards Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي المتاجر الشريكة' : 'Total Partner Stores'}</span>
          <span id="summary-total-stores" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'المتاجر الموثقة' : 'Verified Stores'}</span>
          <span id="summary-verified-stores" class="text-lg font-extrabold text-success">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي الفروع النشطة' : 'Total Active Branches'}</span>
          <span id="summary-total-branches" class="text-lg font-extrabold text-brand-500">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'معدل العمولات المحصلة' : 'Avg Commission Rate'}</span>
          <span id="summary-avg-commission" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0%</span>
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
            id="stores-search-input" 
            type="text" 
            placeholder="${isAr ? 'البحث بالاسم، المالك، أو السجل...' : 'Search by name, owner or CR...'}" 
            class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-colors"
          >
        </div>

        <!-- Filter dropdowns -->
        <div class="flex flex-wrap items-center gap-3">
          <select id="filter-store-status" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500">
            <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
            <option value="1">${isAr ? 'نشط' : 'Active'}</option>
            <option value="0">${isAr ? 'معلق / مغلق' : 'Suspended / Closed'}</option>
          </select>

          <select id="filter-store-verified" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500">
            <option value="">${isAr ? 'كافة حالات التوثيق' : 'All Verification States'}</option>
            <option value="true">${isAr ? 'موثق' : 'Verified'}</option>
            <option value="false">${isAr ? 'غير موثق' : 'Unverified'}</option>
          </select>
        </div>
      </div>

      <!-- Main Stores Table Grid -->
      <div class="glass-card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
            <thead>
              <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
                <th class="p-3.5">${isAr ? 'اسم المتجر الشريك' : 'Store Name'}</th>
                <th class="p-3.5">${isAr ? 'المالك والمشرف' : 'Owner'}</th>
                <th class="p-3.5 text-center">${isAr ? 'السجل التجاري' : 'CR Number'}</th>
                <th class="p-3.5 text-center">${isAr ? 'الرقم الضريبي' : 'Tax Number'}</th>
                <th class="p-3.5 text-center">${isAr ? 'نسبة العمولة' : 'Commission Rate'}</th>
                <th class="p-3.5 text-center">${isAr ? 'الفروع' : 'Branches'}</th>
                <th class="p-3.5 text-center">${isAr ? 'تقييم المتجر' : 'Rating'}</th>
                <th class="p-3.5">${isAr ? 'حالة التوثيق' : 'Verification'}</th>
                <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
                <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody id="stores-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50">
              <!-- Rendered dynamically -->
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add Store Modal -->
      <div id="add-store-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden fade-in max-h-[90vh] flex flex-col">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">
              ${isAr ? 'تسجيل متجر شريك جديد بالمنصة' : 'Register New Partner Store'}
            </h3>
            <button id="close-store-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          
          <form id="add-store-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200 overflow-y-auto">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'اسم المتجر الزراعي / البيطري بالكامل *' : 'Store Name *'}</label>
              <input type="text" name="storeName" required class="form-input text-xs" placeholder="${isAr ? 'مثال: شركة بذور الخليج المحدودة' : 'e.g. Gulf Seeds Company'}">
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'المالك (اسم المسؤول) *' : 'Owner / Contact *'}</label>
                <input type="text" name="ownerName" required class="form-input text-xs" placeholder="${isAr ? 'مثال: م. فهد القرني' : 'e.g. Fahad Al-Qarni'}">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'المعرف الفريد للمالك (UUID)' : 'Owner User ID'}</label>
                <input type="text" name="ownerUserId" class="form-input text-xs font-mono" placeholder="Default Admin UUID" value="${state.currentUser.UserId}">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'السجل التجاري *' : 'Commercial Register (CR) *'}</label>
                <input type="text" name="commercialRegister" required class="form-input text-xs" placeholder="e.g. 1010349882">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'الرقم الضريبي (15 رقم) *' : 'Tax Number *'}</label>
                <input type="text" name="taxNumber" required class="form-input text-xs" placeholder="e.g. 300098765400003">
              </div>
            </div>

            <div class="grid grid-cols-3 gap-4">
              <div class="space-y-1 col-span-2">
                <label class="font-medium text-slate-500">${isAr ? 'نسبة عمولة المنصة (بين 0.00 إلى 0.30) *' : 'Commission Rate *'}</label>
                <input type="number" step="0.01" min="0" max="0.3" name="commissionRate" required class="form-input text-xs" placeholder="0.05">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'عدد الفروع الابتدائية' : 'Initial Branches'}</label>
                <input type="number" name="branchesCount" class="form-input text-xs" placeholder="1" value="1">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'حالة المتجر' : 'Store Status'}</label>
                <select name="status" class="form-input text-xs">
                  <option value="1">${isAr ? 'نشط متوفر' : 'Active Available'}</option>
                  <option value="0">${isAr ? 'مغلق / معلق' : 'Closed / Suspended'}</option>
                </select>
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'حالة التوثيق من الإدارة' : 'Verification'}</label>
                <select name="isVerified" class="form-input text-xs">
                  <option value="true">${isAr ? 'موثق ومعتمد' : 'Verified & Approved'}</option>
                  <option value="false">${isAr ? 'غير موثق' : 'Unverified'}</option>
                </select>
              </div>
            </div>

            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-store-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'تسجيل المتجر' : 'Register'}</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Store Details Modal -->
      <div id="store-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
          <div class="flex justify-between items-start">
            <h4 id="details-store-name" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="details-store-verified" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
          </div>
          
          <div class="space-y-2.5 text-xs text-slate-600 dark:text-gray-300">
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'المالك والمشرف المسؤول:' : 'Owner / Manager:'}</span>
              <span id="details-store-owner" class="font-semibold text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'نسبة عمولة المنصة:' : 'Commission Rate:'}</span>
              <span id="details-store-commission" class="font-semibold text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'السجل التجاري (CR):' : 'CR Registration:'}</span>
              <span id="details-store-cr" class="font-mono text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'الرقم الضريبي (VAT ID):' : 'VAT Number:'}</span>
              <span id="details-store-tax" class="font-mono text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'التقييم العام للعملاء:' : 'Store Rating:'}</span>
              <span id="details-store-rating" class="font-bold text-slate-700 dark:text-gray-200 flex items-center gap-1"></span>
            </div>
            <div class="flex justify-between pb-1">
              <span class="text-slate-400">${isAr ? 'فروع المتجر النشطة:' : 'Active Outlets:'}</span>
              <span id="details-store-branches" class="font-semibold text-brand-600 dark:text-brand-400"></span>
            </div>
          </div>
          
          <button id="close-store-details-modal" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold text-slate-700 dark:text-gray-200">${isAr ? 'إغلاق' : 'Close'}</button>
        </div>
      </div>

    </div>
  `;

  initStoresLogic(isAr);
}

function initStoresLogic(isAr) {
  renderTable();
  updateSummary();

  // Search input event
  document.getElementById("stores-search-input")?.addEventListener("input", () => renderTable());

  // Filter changes
  document.getElementById("filter-store-status")?.addEventListener("change", () => renderTable());
  document.getElementById("filter-store-verified")?.addEventListener("change", () => renderTable());

  // Modal handlers
  const modal = document.getElementById("add-store-modal");
  document.getElementById("open-add-store-modal")?.addEventListener("click", () => {
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    document.getElementById("add-store-form")?.reset();
  };

  document.getElementById("close-store-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-store-modal")?.addEventListener("click", closeModal);

  // Form submit callback
  const form = document.getElementById("add-store-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const state = stateManager.getState();

    const storeName = formData.get("storeName");
    const ownerName = formData.get("ownerName");
    const ownerUserId = formData.get("ownerUserId");
    const commercialRegister = formData.get("commercialRegister");
    const taxNumber = formData.get("taxNumber");
    const commissionRate = parseFloat(formData.get("commissionRate")) || 0.05;
    const branchesCount = parseInt(formData.get("branchesCount")) || 1;
    const status = parseInt(formData.get("status"));
    const isVerified = formData.get("isVerified") === 'true';

    const newStore = {
      StoreId: crypto.randomUUID(),
      StoreName: storeName,
      StoreSlug: storeName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      OwnerUserId: ownerUserId,
      OwnerName: ownerName,
      CommercialRegister: commercialRegister,
      TaxNumber: taxNumber,
      CommissionRate: commissionRate,
      Rating: 5.0,
      Status: status,
      IsVerified: isVerified,
      BranchesCount: branchesCount
    };

    const updatedStores = [newStore, ...state.stores];
    
    // Add audit log
    const updatedAudit = [
      {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Stores",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تسجيل متجر جديد: ${storeName}`
      },
      ...state.auditLogs
    ];

    stateManager.setState({ 
      stores: updatedStores,
      auditLogs: updatedAudit
    });

    closeModal();
    renderTable();
    updateSummary();

    alert(isAr ? "تم تسجيل المتجر الزراعي وتوثيقه بنجاح!" : "Store registered and verified successfully!");
  });

  // Subscribe to updates to keep views synchronized
  stateManager.subscribe('stores', () => {
    if (document.getElementById("stores-table-body")) {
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
  const stores = state.stores;

  const total = stores.length;
  const verified = stores.filter(s => s.IsVerified).length;
  const totalBranches = stores.reduce((acc, curr) => acc + (curr.BranchesCount || 0), 0);
  
  // Calculate average commission rate
  const totalComm = stores.reduce((acc, curr) => acc + curr.CommissionRate, 0);
  const avgComm = total > 0 ? (totalComm / total) * 100 : 0;

  document.getElementById("summary-total-stores").textContent = total;
  document.getElementById("summary-verified-stores").textContent = verified;
  document.getElementById("summary-total-branches").textContent = totalBranches;
  document.getElementById("summary-avg-commission").textContent = `${avgComm.toFixed(1)}%`;
}

function renderTable() {
  const tableBody = document.getElementById("stores-table-body");
  if (!tableBody) return;

  const state = stateManager.getState();
  const stores = state.stores;
  const isAr = state.language === 'ar';

  const searchQuery = document.getElementById("stores-search-input")?.value.toLowerCase().trim() || "";
  const statusFilter = document.getElementById("filter-store-status")?.value || "";
  const verifiedFilter = document.getElementById("filter-store-verified")?.value || "";

  // Filtering logic
  const filtered = stores.filter(s => {
    const matchesSearch = s.StoreName.toLowerCase().includes(searchQuery) || s.OwnerName.toLowerCase().includes(searchQuery) || s.CommercialRegister.includes(searchQuery);
    const matchesStatus = statusFilter === "" ? true : s.Status === parseInt(statusFilter);
    const matchesVerified = verifiedFilter === "" ? true : String(s.IsVerified) === verifiedFilter;
    return matchesSearch && matchesStatus && matchesVerified;
  });

  if (filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="10" class="p-8 text-center text-slate-400">
          ${isAr ? 'لا توجد متاجر تطابق خيارات التصفية.' : 'No partner stores match selected filters.'}
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = filtered.map(s => {
    const statusText = s.Status === 1 ? (isAr ? "نشط" : "Active") : (isAr ? "مغلق / معلق" : "Suspended / Closed");
    const statusClass = s.Status === 1 ? "bg-success/10 text-success" : "bg-danger/10 text-danger";
    
    const verifiedText = s.IsVerified ? (isAr ? "موثق" : "Verified") : (isAr ? "مسودة غير موثق" : "Unverified");
    const verifiedClass = s.IsVerified ? "bg-brand-500/10 text-brand-600 dark:text-brand-400" : "bg-slate-100 text-slate-400 dark:bg-darkbg-700/50";

    return `
      <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
        <td class="p-3 font-semibold text-slate-800 dark:text-gray-100 max-w-[150px] truncate" title="${s.StoreName}">
          ${s.StoreName}
          <span class="block text-[9px] text-slate-400 font-normal">slug: ${s.StoreSlug}</span>
        </td>
        <td class="p-3 font-medium">${s.OwnerName}</td>
        <td class="p-3 text-center font-mono text-[10px]">${s.CommercialRegister}</td>
        <td class="p-3 text-center font-mono text-[10px]">${s.TaxNumber}</td>
        <td class="p-3 text-center font-bold">${(s.CommissionRate * 100).toFixed(0)}%</td>
        <td class="p-3 text-center font-bold">${s.BranchesCount || 1}</td>
        <td class="p-3 text-center font-extrabold text-slate-800 dark:text-gray-100 flex items-center justify-center gap-0.5 mt-2">
          <i data-lucide="star" class="w-3.5 h-3.5 fill-warning text-warning"></i>
          <span>${s.Rating.toFixed(1)}</span>
        </td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${verifiedClass}">${verifiedText}</span>
        </td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
        </td>
        <td class="p-3 text-center">
          <div class="flex items-center justify-center gap-1.5">
            <button class="view-store-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${s.StoreId}" title="${isAr ? 'عرض التفاصيل' : 'View Details'}">
              <i data-lucide="eye" class="w-4 h-4"></i>
            </button>
            <button class="edit-store-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${s.StoreId}" title="${isAr ? 'تعديل المتجر' : 'Edit Store'}">
              <i data-lucide="pencil" class="w-4 h-4"></i>
            </button>
            <button class="delete-store-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${s.StoreId}" title="${isAr ? 'حذف المتجر' : 'Delete Store'}">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  // Attach Detail Actions
  tableBody.querySelectorAll(".view-store-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const store = stores.find(s => s.StoreId === id);
      if (store) {
        showStoreDetails(store, isAr);
      }
    });
  });

  // Attach Edit actions
  tableBody.querySelectorAll(".edit-store-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const store = stores.find(s => s.StoreId === id);
      if (store) {
        const modal = document.getElementById("add-store-modal");
        modal.classList.remove("hidden");
        const form = document.getElementById("add-store-form");

        form.querySelector("[name='storeName']").value = store.StoreName;
        form.querySelector("[name='ownerName']").value = store.OwnerName;
        form.querySelector("[name='ownerUserId']").value = store.OwnerUserId;
        form.querySelector("[name='commercialRegister']").value = store.CommercialRegister;
        form.querySelector("[name='taxNumber']").value = store.TaxNumber;
        form.querySelector("[name='commissionRate']").value = store.CommissionRate;
        form.querySelector("[name='branchesCount']").value = store.BranchesCount || 1;
        form.querySelector("[name='status']").value = store.Status;
        form.querySelector("[name='isVerified']").value = String(store.IsVerified);

        form.onsubmit = (e) => {
          e.preventDefault();
          const formData = new FormData(form);

          const updated = {
            ...store,
            StoreName: formData.get("storeName"),
            StoreSlug: formData.get("storeName").toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            OwnerUserId: formData.get("ownerUserId"),
            OwnerName: formData.get("ownerName"),
            CommercialRegister: formData.get("commercialRegister"),
            TaxNumber: formData.get("taxNumber"),
            CommissionRate: parseFloat(formData.get("commissionRate")) || 0.05,
            BranchesCount: parseInt(formData.get("branchesCount")) || 1,
            Status: parseInt(formData.get("status")),
            IsVerified: formData.get("isVerified") === 'true'
          };

          const newStores = stores.map(s => s.StoreId === id ? updated : s);
          
          const updatedAudit = [
            {
              AuditId: state.auditLogs.length + 10001,
              UserId: state.currentUser.UserId,
              EntityName: "Stores",
              Action: "UPDATE",
              IPAddress: "127.0.0.1",
              CreatedAt: new Date().toISOString(),
              Description: `تعديل بيانات المتجر: ${updated.StoreName}`
            },
            ...state.auditLogs
          ];

          stateManager.setState({ 
            stores: newStores,
            auditLogs: updatedAudit
          });

          modal.classList.add("hidden");
          form.reset();
          form.onsubmit = null;
          initStoresLogic(isAr);
        };
      }
    });
  });

  // Attach Delete Actions
  tableBody.querySelectorAll(".delete-store-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const store = stores.find(s => s.StoreId === id);
      if (!store) return;
      
      const confirmMsg = isAr 
        ? `هل أنت متأكد من رغبتك في حذف شريك المتاجر (${store.StoreName})؟ سيؤدي ذلك لفك ارتباط الفروع بالمنصة.` 
        : `Are you sure you want to delete the partner store (${store.StoreName})? This will disconnect all of its branches.`;
      
      if (confirm(confirmMsg)) {
        const remaining = stores.filter(s => s.StoreId !== id);
        
        const updatedAudit = [
          {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "Stores",
            Action: "DELETE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `حذف المتجر الشريك: ${store.StoreName}`
          },
          ...state.auditLogs
        ];

        stateManager.setState({ 
          stores: remaining,
          auditLogs: updatedAudit
        });
        
        renderTable();
        updateSummary();
      }
    });
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function showStoreDetails(store, isAr) {
  const modal = document.getElementById("store-details-modal");
  const name = document.getElementById("details-store-name");
  const verified = document.getElementById("details-store-verified");
  const owner = document.getElementById("details-store-owner");
  const comm = document.getElementById("details-store-commission");
  const cr = document.getElementById("details-store-cr");
  const tax = document.getElementById("details-store-tax");
  const rating = document.getElementById("details-store-rating");
  const branches = document.getElementById("details-store-branches");

  name.textContent = store.StoreName;
  
  verified.textContent = store.IsVerified ? (isAr ? "موثق معتمد" : "Verified") : (isAr ? "غير موثق" : "Unverified");
  verified.className = `px-2 py-0.5 rounded text-[8px] font-bold ${store.IsVerified ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400' : 'bg-slate-100 text-slate-400'}`;

  owner.textContent = store.OwnerName;
  comm.textContent = `${(store.CommissionRate * 100).toFixed(0)}%`;
  cr.textContent = store.CommercialRegister;
  tax.textContent = store.TaxNumber;
  rating.innerHTML = `<i data-lucide="star" class="w-3 h-3 fill-warning text-warning"></i><span>${store.Rating.toFixed(1)} / 5.0</span>`;
  branches.textContent = `${store.BranchesCount || 1} ${isAr ? 'فروع نشطة بالمنصة' : 'Active Outlets'}`;

  modal.classList.remove("hidden");

  document.getElementById("close-store-details-modal").onclick = () => {
    modal.classList.add("hidden");
  };

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
