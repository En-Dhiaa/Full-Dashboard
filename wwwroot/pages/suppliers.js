/* Suppliers Page Module (suppliers.js) for managing suppliers, descriptions, tax registrations, ratings, and active statuses */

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
            ${isAr ? 'إدارة الموردين وعقود التوريد' : 'Suppliers & Supply Contracts'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'إدارة جهات التوريد الخارجية للحبوب والأسمدة والأدوية البيطرية وتقييماتهم.' : 'Manage external supply sources for grain, fertilizers, veterinary drugs, and their ratings.'}
          </p>
        </div>
        
        <button id="open-add-supplier-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-start sm:self-auto">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'تسجيل مورد جديد' : 'Register New Supplier'}</span>
        </button>
      </div>

      <!-- Statistics Summary Cards Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي الموردين' : 'Total Suppliers'}</span>
          <span id="summary-total-suppliers" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'الموردين المعتمدين' : 'Verified Suppliers'}</span>
          <span id="summary-verified-suppliers" class="text-lg font-extrabold text-success">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'متوسط تقييم الموردين' : 'Average Rating'}</span>
          <span id="summary-avg-rating" class="text-lg font-extrabold text-brand-500 flex items-center gap-1">0 <i data-lucide="star" class="w-4 h-4 fill-brand-500 text-brand-500 inline"></i></span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'موردين نشطين حالياً' : 'Active Suppliers'}</span>
          <span id="summary-active-suppliers" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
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
            id="suppliers-search-input" 
            type="text" 
            placeholder="${isAr ? 'البحث بالاسم، السجل، البريد أو الهاتف...' : 'Search by name, CR, email or phone...'}" 
            class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-colors"
          >
        </div>

        <!-- Filter dropdowns -->
        <div class="flex flex-wrap items-center gap-3">
          <select id="filter-supplier-status" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500">
            <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
            <option value="1">${isAr ? 'نشط' : 'Active'}</option>
            <option value="0">${isAr ? 'غير نشط' : 'Inactive / Draft'}</option>
          </select>

          <select id="filter-supplier-verified" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500">
            <option value="">${isAr ? 'كافة حالات التوثيق' : 'All Verification'}</option>
            <option value="true">${isAr ? 'موثق' : 'Verified'}</option>
            <option value="false">${isAr ? 'غير موثق' : 'Unverified'}</option>
          </select>
        </div>
      </div>

      <!-- Main Suppliers Table Grid -->
      <div class="glass-card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
            <thead>
              <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
                <th class="p-3.5">${isAr ? 'اسم جهة التوريد' : 'Supplier Name'}</th>
                <th class="p-3.5">${isAr ? 'البريد الإلكتروني' : 'Email Address'}</th>
                <th class="p-3.5 text-center">${isAr ? 'الهاتف' : 'Phone'}</th>
                <th class="p-3.5 text-center">${isAr ? 'السجل التجاري' : 'CR Number'}</th>
                <th class="p-3.5 text-center">${isAr ? 'الرقم الضريبي' : 'Tax Number'}</th>
                <th class="p-3.5 text-center">${isAr ? 'التقييم' : 'Rating'}</th>
                <th class="p-3.5">${isAr ? 'التوثيق' : 'Verification'}</th>
                <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
                <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody id="suppliers-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50">
              <!-- Rendered dynamically -->
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add/Edit Supplier Modal -->
      <div id="supplier-form-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden fade-in max-h-[90vh] flex flex-col">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 id="supplier-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100">
              ${isAr ? 'تسجيل مورد تجاري جديد' : 'Register New Commercial Supplier'}
            </h3>
            <button id="close-supplier-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          
          <form id="supplier-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200 overflow-y-auto">
            <input type="hidden" name="supplierId">

            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'اسم جهة التوريد بالكامل *' : 'Supplier Name *'}</label>
              <input type="text" name="supplierName" required class="form-input text-xs" placeholder="${isAr ? 'مثال: شركة سابك للمواد الزراعية' : 'e.g. SABIC Agricultural Materials'}">
            </div>

            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الوصف والتخصص *' : 'Description & Specialization *'}</label>
              <textarea name="description" required rows="2" class="form-input text-xs" placeholder="${isAr ? 'وصف للمواد الموردة والخدمات...' : 'Details about supplied materials...' }"></textarea>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'البريد الإلكتروني *' : 'Email Address *'}</label>
                <input type="email" name="email" required class="form-input text-xs" placeholder="email@supplier.com">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'رقم الهاتف للتواصل *' : 'Contact Phone *'}</label>
                <input type="text" name="phone" required class="form-input text-xs" placeholder="+96611223344">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'السجل التجاري *' : 'Commercial Register (CR) *'}</label>
                <input type="text" name="commercialRegister" required class="form-input text-xs" placeholder="1010XXXXXX">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'الرقم الضريبي (15 رقم) *' : 'Tax Number *'}</label>
                <input type="text" name="taxNumber" required class="form-input text-xs" placeholder="3000XXXXXX00003">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'رابط الموقع الإلكتروني' : 'Website URL'}</label>
                <input type="url" name="websiteUrl" class="form-input text-xs" placeholder="https://example.com">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'المشرف المسؤول (المستخدم الممثل)' : 'Associated User ID'}</label>
                <input type="text" name="userId" class="form-input text-xs font-mono" placeholder="Owner User UUID" value="${state.currentUser.UserId}">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'الحالة التشغيلية' : 'Operating Status'}</label>
                <select name="status" class="form-input text-xs">
                  <option value="1">${isAr ? 'نشط متوفر' : 'Active / Approved'}</option>
                  <option value="0">${isAr ? 'غير نشط / مسودة' : 'Inactive / Draft'}</option>
                </select>
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'حالة التوثيق الضريبي والأمني' : 'Tax & Security Audit'}</label>
                <select name="isVerified" class="form-input text-xs">
                  <option value="true">${isAr ? 'موثق ومعتمد' : 'Verified Partner'}</option>
                  <option value="false">${isAr ? 'غير موثق قيد التدقيق' : 'Unverified / Auditing'}</option>
                </select>
              </div>
            </div>

            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-supplier-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ البيانات' : 'Save Supplier'}</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Supplier Details Modal -->
      <div id="supplier-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
          <div class="flex justify-between items-start">
            <h4 id="details-supplier-name" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="details-supplier-verified" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
          </div>

          <p id="details-supplier-desc" class="text-xs text-slate-500 dark:text-gray-400 leading-relaxed"></p>
          
          <div class="space-y-2.5 text-xs text-slate-600 dark:text-gray-300">
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'البريد الإلكتروني للتواصل:' : 'Contact Email:'}</span>
              <span id="details-supplier-email" class="font-semibold text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'الهاتف المباشر:' : 'Phone Contact:'}</span>
              <span id="details-supplier-phone" class="font-semibold text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'السجل التجاري (CR):' : 'CR Registration:'}</span>
              <span id="details-supplier-cr" class="font-mono text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'الرقم الضريبي (VAT ID):' : 'VAT Number:'}</span>
              <span id="details-supplier-tax" class="font-mono text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'الموقع الإلكتروني:' : 'Website Link:'}</span>
              <a id="details-supplier-web" href="#" target="_blank" class="font-semibold text-brand-600 dark:text-brand-400 hover:underline"></a>
            </div>
            <div class="flex justify-between pb-1">
              <span class="text-slate-400">${isAr ? 'تقييم كفاءة التوريد:' : 'Supply Rating:'}</span>
              <span id="details-supplier-rating" class="font-extrabold text-slate-700 dark:text-gray-200 flex items-center gap-1"></span>
            </div>
          </div>
          
          <button id="close-supplier-details-modal" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold text-slate-700 dark:text-gray-200">${isAr ? 'إغلاق' : 'Close'}</button>
        </div>
      </div>

    </div>
  `;

  initSuppliersLogic(isAr);
}

function initSuppliersLogic(isAr) {
  renderTable();
  updateSummary();

  // Search input
  document.getElementById("suppliers-search-input")?.addEventListener("input", () => renderTable());

  // Filter dropdowns
  document.getElementById("filter-supplier-status")?.addEventListener("change", () => renderTable());
  document.getElementById("filter-supplier-verified")?.addEventListener("change", () => renderTable());

  // Modal handlers
  const modal = document.getElementById("supplier-form-modal");
  const form = document.getElementById("supplier-form");

  document.getElementById("open-add-supplier-modal")?.addEventListener("click", () => {
    document.getElementById("supplier-modal-title").textContent = isAr ? 'تسجيل مورد تجاري جديد' : 'Register New Commercial Supplier';
    form.reset();
    form.querySelector("[name='supplierId']").value = "";
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-supplier-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-supplier-modal")?.addEventListener("click", closeModal);

  // Form submit
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const state = stateManager.getState();

    const supplierId = formData.get("supplierId");
    const supplierName = formData.get("supplierName");
    const description = formData.get("description");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const commercialRegister = formData.get("commercialRegister");
    const taxNumber = formData.get("taxNumber");
    const websiteUrl = formData.get("websiteUrl");
    const userId = formData.get("userId");
    const status = parseInt(formData.get("status"));
    const isVerified = formData.get("isVerified") === 'true';

    if (supplierId) {
      // Edit mode
      const updatedList = state.suppliers.map(s => {
        if (s.SupplierId === supplierId) {
          return {
            ...s,
            SupplierName: supplierName,
            Description: description,
            Email: email,
            Phone: phone,
            CommercialRegister: commercialRegister,
            TaxNumber: taxNumber,
            WebsiteUrl: websiteUrl,
            UserId: userId,
            Status: status,
            IsVerified: isVerified
          };
        }
        return s;
      });

      // Audit entry
      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Suppliers",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل بيانات المورد: ${supplierName}`
      };

      stateManager.setState({ 
        suppliers: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تحديث بيانات المورد بنجاح!" : "Supplier updated successfully!");
    } else {
      // Create mode
      const newSupplier = {
        SupplierId: crypto.randomUUID(),
        UserId: userId || state.currentUser.UserId,
        SupplierName: supplierName,
        Description: description,
        CommercialRegister: commercialRegister,
        TaxNumber: taxNumber,
        Phone: phone,
        Email: email,
        WebsiteUrl: websiteUrl,
        Rating: 5.0,
        Status: status,
        IsVerified: isVerified
      };

      // Audit entry
      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Suppliers",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إضافة مورد جديد: ${supplierName}`
      };

      stateManager.setState({ 
        suppliers: [newSupplier, ...state.suppliers],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تسجيل المورد بنجاح!" : "Supplier registered successfully!");
    }

    closeModal();
    renderTable();
    updateSummary();
  });

  // Subscribe
  stateManager.subscribe('suppliers', () => {
    if (document.getElementById("suppliers-table-body")) {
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
  const suppliers = state.suppliers;

  const total = suppliers.length;
  const verified = suppliers.filter(s => s.IsVerified).length;
  const active = suppliers.filter(s => s.Status === 1).length;
  
  const totalRating = suppliers.reduce((acc, curr) => acc + parseFloat(curr.Rating || 0), 0);
  const avgRating = total > 0 ? (totalRating / total) : 0;

  document.getElementById("summary-total-suppliers").textContent = total;
  document.getElementById("summary-verified-suppliers").textContent = verified;
  document.getElementById("summary-active-suppliers").textContent = active;
  document.getElementById("summary-avg-rating").innerHTML = `${avgRating.toFixed(1)} <i data-lucide="star" class="w-4 h-4 fill-brand-500 text-brand-500 inline"></i>`;
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderTable() {
  const tableBody = document.getElementById("suppliers-table-body");
  if (!tableBody) return;

  const state = stateManager.getState();
  const suppliers = state.suppliers;
  const isAr = state.language === 'ar';

  const searchQuery = document.getElementById("suppliers-search-input")?.value.toLowerCase().trim() || "";
  const statusFilter = document.getElementById("filter-supplier-status")?.value || "";
  const verifiedFilter = document.getElementById("filter-supplier-verified")?.value || "";

  const filtered = suppliers.filter(s => {
    const matchesSearch = s.SupplierName.toLowerCase().includes(searchQuery) || 
                          s.Email.toLowerCase().includes(searchQuery) || 
                          s.Phone.includes(searchQuery) ||
                          s.CommercialRegister.includes(searchQuery);
    const matchesStatus = statusFilter === "" ? true : s.Status === parseInt(statusFilter);
    const matchesVerified = verifiedFilter === "" ? true : String(s.IsVerified) === verifiedFilter;
    return matchesSearch && matchesStatus && matchesVerified;
  });

  if (filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="9" class="p-8 text-center text-slate-400">
          ${isAr ? 'لا توجد بيانات موردين تطابق خيارات البحث.' : 'No suppliers match selected filters.'}
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = filtered.map(s => {
    const statusText = s.Status === 1 ? (isAr ? "نشط" : "Active") : (isAr ? "غير نشط / مسودة" : "Inactive / Draft");
    const statusClass = s.Status === 1 ? "bg-success/10 text-success" : "bg-danger/10 text-danger";
    
    const verifiedText = s.IsVerified ? (isAr ? "موثق" : "Verified") : (isAr ? "قيد المراجعة" : "Auditing");
    const verifiedClass = s.IsVerified ? "bg-brand-500/10 text-brand-600 dark:text-brand-400" : "bg-slate-100 text-slate-400 dark:bg-darkbg-700/50";

    return `
      <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
        <td class="p-3 font-semibold text-slate-800 dark:text-gray-100 max-w-[150px] truncate" title="${s.SupplierName}">
          ${s.SupplierName}
        </td>
        <td class="p-3 font-medium text-slate-600 dark:text-gray-400">${s.Email}</td>
        <td class="p-3 text-center font-mono text-[10px]">${s.Phone}</td>
        <td class="p-3 text-center font-mono text-[10px]">${s.CommercialRegister}</td>
        <td class="p-3 text-center font-mono text-[10px]">${s.TaxNumber}</td>
        <td class="p-3 text-center font-bold text-slate-800 dark:text-gray-100">
          <div class="flex items-center justify-center gap-0.5">
            <i data-lucide="star" class="w-3.5 h-3.5 fill-warning text-warning"></i>
            <span>${parseFloat(s.Rating || 0).toFixed(1)}</span>
          </div>
        </td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${verifiedClass}">${verifiedText}</span>
        </td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
        </td>
        <td class="p-3 text-center">
          <div class="flex items-center justify-center gap-1.5">
            <button class="view-supplier-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${s.SupplierId}" title="${isAr ? 'عرض التفاصيل' : 'View Details'}">
              <i data-lucide="eye" class="w-4 h-4"></i>
            </button>
            <button class="edit-supplier-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${s.SupplierId}" title="${isAr ? 'تعديل البيانات' : 'Edit Supplier'}">
              <i data-lucide="pencil" class="w-4 h-4"></i>
            </button>
            <button class="delete-supplier-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${s.SupplierId}" title="${isAr ? 'حذف المورد' : 'Delete Supplier'}">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  // Attach Detail Actions
  tableBody.querySelectorAll(".view-supplier-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const supplier = suppliers.find(s => s.SupplierId === id);
      if (supplier) {
        showSupplierDetails(supplier, isAr);
      }
    });
  });

  // Attach Edit actions
  tableBody.querySelectorAll(".edit-supplier-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const supplier = suppliers.find(s => s.SupplierId === id);
      if (supplier) {
        const modal = document.getElementById("supplier-form-modal");
        const form = document.getElementById("supplier-form");
        document.getElementById("supplier-modal-title").textContent = isAr ? 'تعديل بيانات المورد' : 'Edit Supplier Details';

        form.querySelector("[name='supplierId']").value = supplier.SupplierId;
        form.querySelector("[name='supplierName']").value = supplier.SupplierName;
        form.querySelector("[name='description']").value = supplier.Description;
        form.querySelector("[name='email']").value = supplier.Email;
        form.querySelector("[name='phone']").value = supplier.Phone;
        form.querySelector("[name='commercialRegister']").value = supplier.CommercialRegister;
        form.querySelector("[name='taxNumber']").value = supplier.TaxNumber;
        form.querySelector("[name='websiteUrl']").value = supplier.WebsiteUrl || "";
        form.querySelector("[name='userId']").value = supplier.UserId;
        form.querySelector("[name='status']").value = supplier.Status;
        form.querySelector("[name='isVerified']").value = String(supplier.IsVerified);

        modal.classList.remove("hidden");
      }
    });
  });

  // Attach Delete Actions
  tableBody.querySelectorAll(".delete-supplier-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const supplier = suppliers.find(s => s.SupplierId === id);
      if (!supplier) return;
      
      const confirmMsg = isAr 
        ? `هل أنت متأكد من رغبتك في حذف المورد (${supplier.SupplierName})؟` 
        : `Are you sure you want to delete the supplier (${supplier.SupplierName})?`;
      
      if (confirm(confirmMsg)) {
        const remaining = suppliers.filter(s => s.SupplierId !== id);
        
        const auditEntry = {
          AuditId: state.auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "Suppliers",
          Action: "DELETE",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `حذف المورد: ${supplier.SupplierName}`
        };

        stateManager.setState({ 
          suppliers: remaining,
          auditLogs: [auditEntry, ...state.auditLogs]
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

function showSupplierDetails(supplier, isAr) {
  const modal = document.getElementById("supplier-details-modal");
  const name = document.getElementById("details-supplier-name");
  const verified = document.getElementById("details-supplier-verified");
  const desc = document.getElementById("details-supplier-desc");
  const email = document.getElementById("details-supplier-email");
  const phone = document.getElementById("details-supplier-phone");
  const cr = document.getElementById("details-supplier-cr");
  const tax = document.getElementById("details-supplier-tax");
  const rating = document.getElementById("details-supplier-rating");
  const web = document.getElementById("details-supplier-web");

  name.textContent = supplier.SupplierName;
  
  verified.textContent = supplier.IsVerified ? (isAr ? "موثق معتمد" : "Verified Partner") : (isAr ? "تحت التدقيق" : "Auditing");
  verified.className = `px-2 py-0.5 rounded text-[8px] font-bold ${supplier.IsVerified ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400' : 'bg-slate-100 text-slate-400'}`;

  desc.textContent = supplier.Description || "";
  email.textContent = supplier.Email;
  phone.textContent = supplier.Phone;
  cr.textContent = supplier.CommercialRegister;
  tax.textContent = supplier.TaxNumber;
  
  if (supplier.WebsiteUrl) {
    web.textContent = supplier.WebsiteUrl;
    web.href = supplier.WebsiteUrl;
    web.parentElement.classList.remove("hidden");
  } else {
    web.parentElement.classList.add("hidden");
  }

  rating.innerHTML = `<i data-lucide="star" class="w-3 h-3 fill-warning text-warning"></i><span>${parseFloat(supplier.Rating || 0).toFixed(1)} / 5.0</span>`;

  modal.classList.remove("hidden");

  document.getElementById("close-supplier-details-modal").onclick = () => {
    modal.classList.add("hidden");
  };

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
