/* Security Center Page Module (security.js) covering Employee Management, Roles & Permissions, User Sessions, and Audit Logs */

import { stateManager } from '../js/state.js';

let activeTab = 'employees'; // Default tab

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
            ${isAr ? 'مركز الأمن والرقابة والأمان' : 'Security Center & Audit Log'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'إدارة الموظفين والصلاحيات وتتبع جلسات الدخول وسجلات التغيير والرقابة الميدانية.' : 'Manage employees, permission matrices, session logs, and comprehensive audit trails.'}
          </p>
        </div>
      </div>

      <!-- Module Sub-Tabs Navigation -->
      <div class="flex border-b border-gray-100 dark:border-darkbg-700/80 overflow-x-auto gap-2">
        <button id="tab-btn-employees" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="users" class="w-4 h-4"></i>
          <span>${isAr ? 'إدارة الموظفين' : 'Employees'}</span>
        </button>
        <button id="tab-btn-roles" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="key" class="w-4 h-4"></i>
          <span>${isAr ? 'الأدوار والصلاحيات' : 'Roles & Permissions'}</span>
        </button>
        <button id="tab-btn-sessions" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="monitor" class="w-4 h-4"></i>
          <span>${isAr ? 'جلسات المستخدمين' : 'User Sessions'}</span>
        </button>
        <button id="tab-btn-audit" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="shield" class="w-4 h-4"></i>
          <span>${isAr ? 'سجل الرقابة (Audit)' : 'Audit Logs'}</span>
        </button>
        <button id="tab-btn-mfa" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="lock" class="w-4 h-4"></i>
          <span>${isAr ? 'المصادقة والسياسات (MFA)' : 'MFA & Policies'}</span>
        </button>
        <button id="tab-btn-threats" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="shield-alert" class="w-4 h-4"></i>
          <span>${isAr ? 'التهديدات ومراقبة الـ IP' : 'Threats & IP Monitoring'}</span>
        </button>
        <button id="tab-btn-reviews" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="clipboard-check" class="w-4 h-4"></i>
          <span>${isAr ? 'مراجعة وتدقيق الوصول' : 'Access Reviews'}</span>
        </button>
      </div>

      <!-- Tab Content Area -->
      <div id="security-tab-content" class="space-y-6">
        <!-- Dynamic content goes here -->
      </div>

    </div>
  `;

  initTabsLogic(isAr);
}

function initTabsLogic(isAr) {
  const switchTab = (tabName) => {
    activeTab = tabName;
    
    // Style active buttons
    const tabs = ['employees', 'roles', 'sessions', 'audit', 'mfa', 'threats', 'reviews'];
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

  // Attach click listeners to tabs
  document.getElementById("tab-btn-employees")?.addEventListener("click", () => switchTab('employees'));
  document.getElementById("tab-btn-roles")?.addEventListener("click", () => switchTab('roles'));
  document.getElementById("tab-btn-sessions")?.addEventListener("click", () => switchTab('sessions'));
  document.getElementById("tab-btn-audit")?.addEventListener("click", () => switchTab('audit'));
  document.getElementById("tab-btn-mfa")?.addEventListener("click", () => switchTab('mfa'));
  document.getElementById("tab-btn-threats")?.addEventListener("click", () => switchTab('threats'));
  document.getElementById("tab-btn-reviews")?.addEventListener("click", () => switchTab('reviews'));

  // Initial tab render
  switchTab(activeTab);

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderTabContent(isAr) {
  const contentEl = document.getElementById("security-tab-content");
  if (!contentEl) return;

  if (activeTab === 'employees') {
    renderEmployeesContent(contentEl, isAr);
  } else if (activeTab === 'roles') {
    renderRolesContent(contentEl, isAr);
  } else if (activeTab === 'sessions') {
    renderSessionsContent(contentEl, isAr);
  } else if (activeTab === 'audit') {
    renderAuditContent(contentEl, isAr);
  } else if (activeTab === 'mfa') {
    renderMfaContent(contentEl, isAr);
  } else if (activeTab === 'threats') {
    renderThreatsContent(contentEl, isAr);
  } else if (activeTab === 'reviews') {
    renderReviewsContent(contentEl, isAr);
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* =========================================================================
   1. Employee Management Module UI
   ========================================================================= */
function renderEmployeesContent(container, isAr) {
  const state = stateManager.getState();
  const users = state.users;

  container.innerHTML = `
    <!-- Statistics Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي الموظفين' : 'Total Employees'}</span>
        <span id="emp-total" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'الموظفين النشطين' : 'Active Employees'}</span>
        <span id="emp-active" class="text-lg font-extrabold text-success">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'الحسابات الموقوفة' : 'Suspended Accounts'}</span>
        <span id="emp-suspended" class="text-lg font-extrabold text-danger">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'توثيق الجوال' : 'Phone Verified'}</span>
        <span id="emp-verified" class="text-lg font-extrabold text-brand-500">0</span>
      </div>
    </div>

    <!-- Search / Filter / Add Area -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="emp-search" 
          type="text" 
          placeholder="${isAr ? 'البحث بالاسم، البريد أو الهاتف...' : 'Search by name, email or phone...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500 transition-colors"
        >
      </div>

      <div class="flex items-center gap-3">
        <select id="emp-status-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
          <option value="2">${isAr ? 'نشط' : 'Active'}</option>
          <option value="3">${isAr ? 'موقوف' : 'Suspended'}</option>
        </select>

        <button id="open-add-emp-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="user-plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إضافة موظف' : 'Add Employee'}</span>
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'الموظف' : 'Employee'}</th>
              <th class="p-3.5">${isAr ? 'البريد الإلكتروني' : 'Email'}</th>
              <th class="p-3.5 text-center">${isAr ? 'الجوال' : 'Phone'}</th>
              <th class="p-3.5">${isAr ? 'الدور الوظيفي' : 'Role'}</th>
              <th class="p-3.5 text-center">${isAr ? 'توثيق البريد' : 'Email Ver.'}</th>
              <th class="p-3.5 text-center">${isAr ? 'توثيق الجوال' : 'Phone Ver.'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="emp-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Add/Edit Employee Modal -->
    <div id="emp-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden fade-in">
        <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
          <h3 id="emp-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-emp-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="emp-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <input type="hidden" name="userId">
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الاسم الأول *' : 'First Name *'}</label>
              <input type="text" name="firstName" required class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'العائلة *' : 'Last Name *'}</label>
              <input type="text" name="lastName" required class="form-input text-xs">
            </div>
          </div>
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'البريد الوظيفي *' : 'Work Email *'}</label>
            <input type="email" name="email" required class="form-input text-xs">
          </div>
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'رقم الجوال *' : 'Mobile *'}</label>
            <input type="text" name="phone" required class="form-input text-xs">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الدور الوظيفي' : 'Role'}</label>
              <select name="role" class="form-input text-xs">
                ${state.roles.map(r => `<option value="${r.Name}">${r.Name}</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة الحساب' : 'Account Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="2">${isAr ? 'نشط' : 'Active'}</option>
                <option value="3">${isAr ? 'موقوف مؤقتاً' : 'Suspended'}</option>
              </select>
            </div>
          </div>
          <div class="flex items-center gap-6 py-2">
            <label class="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" name="emailVerified" class="rounded text-brand-600 focus:ring-brand-500">
              <span>${isAr ? 'البريد موثق' : 'Email Verified'}</span>
            </label>
            <label class="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" name="phoneVerified" class="rounded text-brand-600 focus:ring-brand-500">
              <span>${isAr ? 'الهاتف موثق' : 'Phone Verified'}</span>
            </label>
          </div>
          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
            <button type="button" id="cancel-emp-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ البيانات' : 'Save Employee'}</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Employee Details Modal -->
    <div id="emp-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex items-center gap-4">
          <img id="details-emp-avatar" class="w-14 h-14 rounded-full object-cover border-2 border-brand-500" src="" alt="Avatar">
          <div>
            <h4 id="details-emp-name" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="details-emp-role" class="text-[10px] text-brand-600 dark:text-brand-400 font-semibold uppercase"></span>
          </div>
        </div>
        <div class="space-y-2.5 text-xs text-slate-600 dark:text-gray-300">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'البريد الإلكتروني:' : 'Email:'}</span>
            <span id="details-emp-email" class="font-semibold"></span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'الجوال المباشر:' : 'Mobile Contact:'}</span>
            <span id="details-emp-phone" class="font-mono"></span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'حالة الحساب:' : 'Account Status:'}</span>
            <span id="details-emp-status" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
          </div>
          <div class="flex justify-between pb-1">
            <span class="text-slate-400">${isAr ? 'التحقق الأمني من البيانات:' : 'Security Verification:'}</span>
            <span id="details-emp-verified" class="font-bold text-slate-700 dark:text-gray-200"></span>
          </div>
        </div>
        <button id="close-emp-details-modal" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold">${isAr ? 'إغلاق' : 'Close'}</button>
      </div>
    </div>
  `;

  // Statistics calculation
  const total = users.length;
  const active = users.filter(u => u.Status === 2).length;
  const suspended = users.filter(u => u.Status === 3).length;
  const verified = users.filter(u => u.PhoneVerified).length;

  document.getElementById("emp-total").textContent = total;
  document.getElementById("emp-active").textContent = active;
  document.getElementById("emp-suspended").textContent = suspended;
  document.getElementById("emp-verified").textContent = verified;

  // Render Table rows
  const renderEmpTable = () => {
    const tableBody = document.getElementById("emp-table-body");
    if (!tableBody) return;

    const query = document.getElementById("emp-search")?.value.toLowerCase().trim() || "";
    const filterStatus = document.getElementById("emp-status-filter")?.value || "";

    const filtered = users.filter(u => {
      const matchesSearch = `${u.FirstName} ${u.LastName}`.toLowerCase().includes(query) || 
                            u.Email.toLowerCase().includes(query) || 
                            u.Phone.includes(query);
      const matchesStatus = filterStatus === "" ? true : u.Status === parseInt(filterStatus);
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-slate-400">${isAr ? 'لا يوجد موظفين يطابقون البحث.' : 'No employees matched.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(u => {
      const statusText = u.Status === 2 ? (isAr ? "نشط" : "Active") : (isAr ? "موقوف" : "Suspended");
      const statusClass = u.Status === 2 ? "bg-success/10 text-success" : "bg-danger/10 text-danger";
      
      const emailIcon = u.EmailVerified ? 'check-circle-2 text-success' : 'x-circle text-slate-300';
      const phoneIcon = u.PhoneVerified ? 'check-circle-2 text-success' : 'x-circle text-slate-300';

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <img class="w-8 h-8 rounded-full object-cover" src="${u.ProfileImageUrl}" alt="Avatar">
            <span>${u.FirstName} ${u.LastName}</span>
          </td>
          <td class="p-3 font-medium text-slate-600 dark:text-gray-400">${u.Email}</td>
          <td class="p-3 text-center font-mono text-[10px]">${u.Phone}</td>
          <td class="p-3 font-medium text-brand-600 dark:text-brand-400">${u.Role}</td>
          <td class="p-3 text-center"><i data-lucide="${emailIcon}" class="w-4 h-4 mx-auto"></i></td>
          <td class="p-3 text-center"><i data-lucide="${phoneIcon}" class="w-4 h-4 mx-auto"></i></td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">
            <div class="flex items-center justify-center gap-1.5">
              <button class="view-emp-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${u.UserId}" title="${isAr ? 'عرض التفاصيل' : 'View Details'}"><i data-lucide="eye" class="w-4 h-4"></i></button>
              <button class="edit-emp-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${u.UserId}" title="${isAr ? 'تعديل الموظف' : 'Edit Employee'}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button class="delete-emp-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${u.UserId}" title="${isAr ? 'حذف الموظف' : 'Delete Employee'}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Attach row events
    tableBody.querySelectorAll(".view-emp-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const u = users.find(x => x.UserId === btn.getAttribute("data-id"));
        if (!u) return;
        document.getElementById("details-emp-avatar").src = u.ProfileImageUrl;
        document.getElementById("details-emp-name").textContent = `${u.FirstName} ${u.LastName}`;
        document.getElementById("details-emp-role").textContent = u.Role;
        document.getElementById("details-emp-email").textContent = u.Email;
        document.getElementById("details-emp-phone").textContent = u.Phone;
        
        const statusEl = document.getElementById("details-emp-status");
        statusEl.textContent = u.Status === 2 ? (isAr ? "نشط" : "Active") : (isAr ? "موقوف" : "Suspended");
        statusEl.className = `px-2 py-0.5 rounded text-[8px] font-bold ${u.Status === 2 ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`;

        document.getElementById("details-emp-verified").textContent = `${isAr ? 'البريد:' : 'Email:'} ${u.EmailVerified ? '✅' : '❌'} | ${isAr ? 'الهاتف:' : 'Phone:'} ${u.PhoneVerified ? '✅' : '❌'}`;

        document.getElementById("emp-details-modal").classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".edit-emp-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const u = users.find(x => x.UserId === btn.getAttribute("data-id"));
        if (!u) return;
        const modal = document.getElementById("emp-modal");
        const form = document.getElementById("emp-form");
        document.getElementById("emp-modal-title").textContent = isAr ? 'تعديل بيانات موظف' : 'Edit Employee Details';

        form.querySelector("[name='userId']").value = u.UserId;
        form.querySelector("[name='firstName']").value = u.FirstName;
        form.querySelector("[name='lastName']").value = u.LastName;
        form.querySelector("[name='email']").value = u.Email;
        form.querySelector("[name='phone']").value = u.Phone;
        form.querySelector("[name='role']").value = u.Role;
        form.querySelector("[name='status']").value = u.Status;
        form.querySelector("[name='emailVerified']").checked = u.EmailVerified;
        form.querySelector("[name='phoneVerified']").checked = u.PhoneVerified;

        modal.classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".delete-emp-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const u = users.find(x => x.UserId === id);
        if (!u) return;

        if (u.UserId === state.currentUser.UserId) {
          alert(isAr ? "عذراً! لا يمكنك حذف الحساب النشط الحالي الذي قمت بتسجيل الدخول به." : "Error! You cannot delete the currently logged in account.");
          return;
        }

        const confirmMsg = isAr 
          ? `هل أنت متأكد من رغبتك في حذف الموظف (${u.FirstName} ${u.LastName})؟` 
          : `Are you sure you want to delete employee (${u.FirstName} ${u.LastName})?`;

        if (confirm(confirmMsg)) {
          const remaining = users.filter(x => x.UserId !== id);

          const auditEntry = {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "Users",
            Action: "DELETE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `حذف حساب الموظف: ${u.FirstName} ${u.LastName}`
          };

          stateManager.setState({
            users: remaining,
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
  document.getElementById("emp-search")?.addEventListener("input", renderEmpTable);
  document.getElementById("emp-status-filter")?.addEventListener("change", renderEmpTable);

  // Modal events
  const modal = document.getElementById("emp-modal");
  const form = document.getElementById("emp-form");

  document.getElementById("open-add-emp-modal")?.addEventListener("click", () => {
    document.getElementById("emp-modal-title").textContent = isAr ? 'تسجيل موظف جديد بالمنصة' : 'Register New Employee';
    form.reset();
    form.querySelector("[name='userId']").value = "";
    form.querySelector("[name='emailVerified']").checked = false;
    form.querySelector("[name='phoneVerified']").checked = false;
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-emp-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-emp-modal")?.addEventListener("click", closeModal);
  document.getElementById("close-emp-details-modal")?.addEventListener("click", () => {
    document.getElementById("emp-details-modal").classList.add("hidden");
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const userId = formData.get("userId");
    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const roleName = formData.get("role");
    const roleObj = state.roles.find(r => r.Name === roleName) || { Code: 'USR' };
    const status = parseInt(formData.get("status"));
    const emailVerified = form.querySelector("[name='emailVerified']").checked;
    const phoneVerified = form.querySelector("[name='phoneVerified']").checked;

    if (userId) {
      // Edit
      const updatedList = users.map(u => {
        if (u.UserId === userId) {
          return {
            ...u,
            FirstName: firstName,
            LastName: lastName,
            Email: email,
            Phone: phone,
            Role: roleName,
            RoleCode: roleObj.Code,
            Status: status,
            EmailVerified: emailVerified,
            PhoneVerified: phoneVerified
          };
        }
        return u;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Users",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل بيانات حساب الموظف: ${firstName} ${lastName}`
      };

      stateManager.setState({
        users: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تحديث بيانات الموظف بنجاح!" : "Employee profile updated successfully!");
    } else {
      // Create
      const newUser = {
        UserId: crypto.randomUUID(),
        Email: email,
        Phone: phone,
        FirstName: firstName,
        LastName: lastName,
        ProfileImageUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
        Status: status,
        EmailVerified: emailVerified,
        PhoneVerified: phoneVerified,
        Role: roleName,
        RoleCode: roleObj.Code
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Users",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إضافة موظف جديد: ${firstName} ${lastName} بدور ${roleName}`
      };

      stateManager.setState({
        users: [...users, newUser],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تسجيل الموظف الجديد بنجاح بالمنصة!" : "New employee registered successfully!");
    }

    closeModal();
    renderTabContent(isAr);
  });

  renderEmpTable();
}

/* =========================================================================
   2. Roles & Permissions Module UI
   ========================================================================= */
function renderRolesContent(container, isAr) {
  const state = stateManager.getState();
  const roles = state.roles;
  const permissions = state.permissions;
  const rolePermissions = state.rolePermissions;

  // Selected role state
  let selectedRoleId = roles[0]?.RoleId || 1;

  const drawRoleContent = () => {
    const currentRole = roles.find(r => r.RoleId === selectedRoleId) || roles[0];
    if (!currentRole) return;

    // Get current role's permissions
    const activePermIds = rolePermissions.filter(rp => rp.RoleId === currentRole.RoleId).map(rp => rp.PermissionId);

    // Group permissions by Module
    const grouped = {};
    permissions.forEach(p => {
      if (!grouped[p.Module]) {
        grouped[p.Module] = [];
      }
      grouped[p.Module].push(p);
    });

    // Generate groups HTML
    const groupsHtml = Object.keys(grouped).map(moduleName => {
      const perms = grouped[moduleName];
      const checkItems = perms.map(p => {
        const isChecked = activePermIds.includes(p.PermissionId);
        return `
          <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-gray-100 dark:border-darkbg-700/60 hover:bg-slate-50 dark:hover:bg-darkbg-900/30 transition-colors cursor-pointer text-xs">
            <input 
              type="checkbox" 
              class="perm-checkbox rounded text-brand-600 focus:ring-brand-500 mt-0.5" 
              data-permission-id="${p.PermissionId}"
              ${isChecked ? 'checked' : ''}
            >
            <div class="flex-1">
              <span class="font-bold text-slate-800 dark:text-gray-200 block">${p.Name}</span>
              <span class="text-[9px] text-slate-400 font-mono block mt-0.5">code: ${p.Code}</span>
            </div>
          </label>
        `;
      }).join("");

      return `
        <div class="space-y-2.5">
          <h5 class="text-xs font-bold text-slate-400 border-r-2 border-brand-500 pr-2 uppercase tracking-wide flex items-center gap-1.5">
            <i data-lucide="tag" class="w-3.5 h-3.5 text-brand-600 dark:text-brand-400"></i>
            <span>${moduleName}</span>
          </h5>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
            ${checkItems}
          </div>
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        <!-- Left: Roles list -->
        <div class="lg:col-span-1 space-y-4">
          <div class="glass-card p-4 space-y-3">
            <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
              <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'الأدوار الوظيفية المتاحة' : 'Role Directory'}</h4>
              <button id="open-add-role-modal" class="p-1 text-brand-600 hover:text-brand-700 rounded transition-colors" title="${isAr ? 'إضافة دور' : 'Add Role'}">
                <i data-lucide="plus-circle" class="w-4 h-4"></i>
              </button>
            </div>
            
            <div class="space-y-1.5" id="roles-list-container">
              ${roles.map(r => `
                <div 
                  class="role-item p-3 rounded-xl cursor-pointer transition-all flex flex-col justify-between border
                    ${r.RoleId === selectedRoleId 
                      ? 'bg-brand-600/10 border-brand-600 text-brand-600 dark:text-brand-400' 
                      : 'border-transparent hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300'
                    }" 
                  data-role-id="${r.RoleId}"
                >
                  <div class="flex justify-between items-center">
                    <span class="font-bold text-xs">${r.Name}</span>
                    <span class="text-[9px] font-mono font-bold bg-slate-100 dark:bg-darkbg-900/60 px-1.5 py-0.5 rounded text-slate-400">${r.Code}</span>
                  </div>
                  <p class="text-[10px] text-slate-400 mt-1.5 leading-normal line-clamp-2">${r.Description}</p>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <!-- Right: Matrix Checklist -->
        <div class="lg:col-span-3 space-y-4">
          <div class="glass-card p-5 space-y-4 flex flex-col justify-between">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-gray-100 dark:border-darkbg-700">
              <div>
                <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">
                  ${isAr ? `تعديل صلاحيات الدور: ${currentRole.Name}` : `Configure Permissions for: ${currentRole.Name}`}
                </h4>
                <p class="text-[10px] text-slate-400 mt-1">${currentRole.Description}</p>
              </div>
              <button id="save-permissions-btn" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-end sm:self-auto">
                <i data-lucide="check-circle" class="w-4 h-4"></i>
                <span>${isAr ? 'حفظ الصلاحيات' : 'Save Changes'}</span>
              </button>
            </div>

            <!-- Scrollable Permissions Matrix -->
            <div class="space-y-6 pt-2">
              ${groupsHtml}
            </div>
          </div>
        </div>

      </div>

      <!-- Add Role Modal -->
      <div id="role-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden fade-in">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'إضافة دور وظيفي جديد' : 'Create New System Role'}</h3>
            <button id="close-role-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <form id="role-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'اسم الدور الوظيفي بالعربية *' : 'Role Name *'}</label>
              <input type="text" name="roleName" required class="form-input text-xs" placeholder="${isAr ? 'مثال: مدقق جودة بذور' : 'e.g. Seed Quality Auditor'}">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'رمز الكود البرمجي (Code) *' : 'Role Code (Capital Letter acronym) *'}</label>
              <input type="text" name="roleCode" required class="form-input text-xs uppercase" placeholder="e.g. AUD">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الوصف والنطاق *' : 'Scope / Description *'}</label>
              <textarea name="roleDesc" required rows="2" class="form-input text-xs"></textarea>
            </div>
            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-role-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'إضافة الدور' : 'Create Role'}</button>
            </div>
          </form>
        </div>
      </div>
    `;

    // Attach Role Selection Click
    document.querySelectorAll(".role-item").forEach(item => {
      item.addEventListener("click", () => {
        selectedRoleId = parseInt(item.getAttribute("data-role-id"));
        drawRoleContent();
      });
    });

    // Save Permissions Handler
    document.getElementById("save-permissions-btn")?.addEventListener("click", () => {
      const checkedBoxes = document.querySelectorAll(".perm-checkbox:checked");
      const chosenPermIds = Array.from(checkedBoxes).map(cb => parseInt(cb.getAttribute("data-permission-id")));

      // Remove current role mapping
      const otherRolesPerms = rolePermissions.filter(rp => rp.RoleId !== currentRole.RoleId);

      // Map new ones
      const newRolePerms = chosenPermIds.map(pid => ({ RoleId: currentRole.RoleId, PermissionId: pid }));

      const finalMapping = [...otherRolesPerms, ...newRolePerms];

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "RolePermissions",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تحديث مصفوفة صلاحيات الدور: ${currentRole.Name}`
      };

      stateManager.setState({
        rolePermissions: finalMapping,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم حفظ مصفوفة الصلاحيات المحدثة وتطبيقها بنجاح!" : "Role permissions saved and synchronized!");
      drawRoleContent();
    });

    // Role Modal triggers
    const roleModal = document.getElementById("role-modal");
    const roleForm = document.getElementById("role-form");

    document.getElementById("open-add-role-modal")?.addEventListener("click", () => {
      roleForm.reset();
      roleModal.classList.remove("hidden");
    });

    document.getElementById("close-role-modal")?.addEventListener("click", () => roleModal.classList.add("hidden"));
    document.getElementById("cancel-role-modal")?.addEventListener("click", () => roleModal.classList.add("hidden"));

    roleForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const rName = roleForm.querySelector("[name='roleName']").value;
      const rCode = roleForm.querySelector("[name='roleCode']").value.toUpperCase();
      const rDesc = roleForm.querySelector("[name='roleDesc']").value;

      const newRoleObj = {
        RoleId: roles.length + 1,
        Code: rCode,
        Name: rName,
        Description: rDesc,
        IsSystemRole: false
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Roles",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إضافة دور صلاحيات جديد: ${rName}`
      };

      stateManager.setState({
        roles: [...roles, newRoleObj],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      roleModal.classList.add("hidden");
      selectedRoleId = newRoleObj.RoleId;
      drawRoleContent();

      alert(isAr ? "تم إنشاء الدور بنجاح!" : "Role created successfully!");
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  drawRoleContent();
}

/* =========================================================================
   3. User Sessions Module UI
   ========================================================================= */
function renderSessionsContent(container, isAr) {
  const state = stateManager.getState();
  const sessions = state.userSessions;
  const users = state.users;

  container.innerHTML = `
    <!-- Session Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'جلسات نشطة حالياً' : 'Active Sessions'}</span>
        <span id="session-active-cnt" class="text-lg font-extrabold text-success">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'جلسات ملغية' : 'Revoked Sessions'}</span>
        <span id="session-revoked-cnt" class="text-lg font-extrabold text-slate-400">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'استخدام الهواتف' : 'Mobile Sessions'}</span>
        <span id="session-mobile-cnt" class="text-lg font-extrabold text-brand-500">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'استخدام الحواسب' : 'Desktop Sessions'}</span>
        <span id="session-desktop-cnt" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
      </div>
    </div>

    <!-- Session Search -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="session-search" 
          type="text" 
          placeholder="${isAr ? 'البحث بالجهاز، الـ IP، أو البريد الإلكتروني...' : 'Search device, IP or email...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500 transition-colors"
        >
      </div>
    </div>

    <!-- Sessions Grid/Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'المستخدم' : 'User Account'}</th>
              <th class="p-3.5">${isAr ? 'اسم الجهاز' : 'Device / Browser'}</th>
              <th class="p-3.5 text-center">${isAr ? 'النوع' : 'Type'}</th>
              <th class="p-3.5 text-center">${isAr ? 'عنوان IP' : 'IP Address'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الدخول' : 'Logged At'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ انتهاء الصلاحية' : 'Expires At'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="sessions-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>
  `;

  // Sessions calculation
  const totalActive = sessions.filter(s => !s.RevokedAt).length;
  const totalRevoked = sessions.filter(s => s.RevokedAt).length;
  const totalMobile = sessions.filter(s => s.DeviceType === 'Mobile').length;
  const totalDesktop = sessions.filter(s => s.DeviceType === 'Desktop').length;

  document.getElementById("session-active-cnt").textContent = totalActive;
  document.getElementById("session-revoked-cnt").textContent = totalRevoked;
  document.getElementById("session-mobile-cnt").textContent = totalMobile;
  document.getElementById("session-desktop-cnt").textContent = totalDesktop;

  // Search & Filter
  const drawSessionsTable = () => {
    const tableBody = document.getElementById("sessions-table-body");
    if (!tableBody) return;

    const query = document.getElementById("session-search")?.value.toLowerCase().trim() || "";

    const filtered = sessions.filter(s => {
      const u = users.find(x => x.UserId === s.UserId) || {};
      const fullName = `${u.FirstName || ''} ${u.LastName || ''}`.toLowerCase();
      const matchesSearch = fullName.includes(query) || 
                            s.DeviceName.toLowerCase().includes(query) || 
                            s.IPAddress.includes(query) || 
                            (u.Email && u.Email.toLowerCase().includes(query));
      return matchesSearch;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد جلسات تطابق خيارات التصفية.' : 'No sessions matching.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(s => {
      const u = users.find(x => x.UserId === s.UserId) || { FirstName: (isAr ? 'مجهول' : 'Unknown'), LastName: '', Email: 'n/a' };
      const isActive = !s.RevokedAt;
      const statusText = isActive ? (isAr ? "نشطة" : "Active") : (isAr ? "ملغية" : "Revoked");
      const statusClass = isActive ? "bg-success/10 text-success" : "bg-slate-100 text-slate-400 dark:bg-darkbg-700/40";

      const deviceIcon = s.DeviceType === 'Mobile' ? 'smartphone' : s.DeviceType === 'Tablet' ? 'tablet' : 'monitor';

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">
            <div>${u.FirstName} ${u.LastName}</div>
            <div class="text-[9px] text-slate-400 font-normal font-mono">${u.Email}</div>
          </td>
          <td class="p-3 font-medium text-slate-600 dark:text-gray-400">
            <span class="flex items-center gap-1.5">
              <i data-lucide="${deviceIcon}" class="w-4 h-4 text-slate-400"></i>
              <span>${s.DeviceName}</span>
            </span>
          </td>
          <td class="p-3 text-center font-bold text-slate-500">${s.Platform || 'n/a'}</td>
          <td class="p-3 text-center font-mono text-[10px]">${s.IPAddress}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${new Date(s.CreatedAt).toLocaleString()}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${new Date(s.ExpiresAt).toLocaleString()}</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">
            ${isActive 
              ? `<button class="revoke-session-btn px-2.5 py-1 bg-danger hover:bg-danger-hover text-white rounded-lg text-[10px] font-bold shadow-sm transition-colors" data-id="${s.SessionId}">${isAr ? 'إنهاء الجلسة' : 'Revoke Session'}</button>`
              : `<span class="text-[10px] text-slate-400 font-semibold">${isAr ? 'تم سحبها' : 'Revoked'}</span>`
            }
          </td>
        </tr>
      `;
    }).join("");

    // Revocation Event Click
    tableBody.querySelectorAll(".revoke-session-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-id");
        const session = sessions.find(s => s.SessionId === sid);
        if (!session) return;
        const u = users.find(x => x.UserId === session.UserId) || { FirstName: '' };

        if (confirm(isAr ? `هل أنت متأكد من إنهاء جلسة الدخول للجهاز (${session.DeviceName})؟` : `Are you sure you want to terminate login session for (${session.DeviceName})?`)) {
          const updatedSessions = sessions.map(s => {
            if (s.SessionId === sid) {
              return { ...s, RevokedAt: new Date().toISOString() };
            }
            return s;
          });

          const auditEntry = {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "UserSessions",
            Action: "REVOKE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `إنهاء وإبطال جلسة مستخدم: ${u.FirstName} من جهاز ${session.DeviceName}`
          };

          stateManager.setState({
            userSessions: updatedSessions,
            auditLogs: [auditEntry, ...state.auditLogs]
          });

          renderTabContent(isAr);
          alert(isAr ? "تم سحب جلسة الدخول بنجاح!" : "Login session has been terminated!");
        }
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  document.getElementById("session-search")?.addEventListener("input", drawSessionsTable);
  drawSessionsTable();
}

/* =========================================================================
   4. Audit Logs Module UI
   ========================================================================= */
function renderAuditContent(container, isAr) {
  const state = stateManager.getState();
  const logs = state.auditLogs;
  const users = state.users;

  container.innerHTML = `
    <!-- Stats Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي السجلات المسجلة' : 'Total Audit Events'}</span>
        <span id="audit-cnt-total" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'سجلات الإضافة (CREATE)' : 'Create Events'}</span>
        <span id="audit-cnt-create" class="text-lg font-extrabold text-success">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'سجلات التعديل (UPDATE)' : 'Update Events'}</span>
        <span id="audit-cnt-update" class="text-lg font-extrabold text-brand-500">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'سجلات الحذف (DELETE)' : 'Delete Events'}</span>
        <span id="audit-cnt-delete" class="text-lg font-extrabold text-danger">0</span>
      </div>
    </div>

    <!-- Search/Filters Box -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="audit-search" 
          type="text" 
          placeholder="${isAr ? 'البحث بالحدث، الكيان، الوصف أو الـ IP...' : 'Search action, entity, description or IP...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500 transition-colors"
        >
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <select id="audit-action-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة العمليات' : 'All Actions'}</option>
          <option value="CREATE">CREATE</option>
          <option value="UPDATE">UPDATE</option>
          <option value="DELETE">DELETE</option>
          <option value="LOGIN">LOGIN</option>
          <option value="REVOKE">REVOKE</option>
        </select>
      </div>
    </div>

    <!-- Audit Table List -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5 text-center">${isAr ? 'الرقم' : 'Audit ID'}</th>
              <th class="p-3.5">${isAr ? 'المستخدم' : 'Responsible User'}</th>
              <th class="p-3.5">${isAr ? 'الكيان المتأثر' : 'Affected Entity'}</th>
              <th class="p-3.5 text-center">${isAr ? 'العملية' : 'Action'}</th>
              <th class="p-3.5 text-center">${isAr ? 'عنوان IP' : 'IP Address'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ العملية' : 'Logged At'}</th>
              <th class="p-3.5">${isAr ? 'تفاصيل التغيير' : 'Change Description'}</th>
              <th class="p-3.5 text-center">${isAr ? 'عرض' : 'View'}</th>
            </tr>
          </thead>
          <tbody id="audit-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Audit Details Modal -->
    <div id="audit-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-start">
          <h4 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'تفاصيل السجل الرقابي للأحداث' : 'Audit Entry Log Inspection'}</h4>
          <span id="details-audit-action" class="px-2 py-0.5 rounded text-[8px] font-bold uppercase"></span>
        </div>

        <div class="space-y-2.5 text-xs text-slate-600 dark:text-gray-300">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'رقم السجل (ID):' : 'Audit ID:'}</span>
            <span id="details-audit-id" class="font-bold"></span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'المسؤول:' : 'Performed By:'}</span>
            <span id="details-audit-user" class="font-semibold"></span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'الكيان (Entity):' : 'Entity Component:'}</span>
            <span id="details-audit-entity" class="font-mono text-brand-600 dark:text-brand-400"></span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'العنوان الرقمي IP:' : 'IP Origin:'}</span>
            <span id="details-audit-ip" class="font-mono"></span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'تاريخ التوقيت بالمنصة:' : 'Time stamp:'}</span>
            <span id="details-audit-time" class="font-mono"></span>
          </div>
          <div class="flex pb-1 flex-col">
            <span class="text-slate-400 mb-1">${isAr ? 'البيان والتفاصيل:' : 'Detailed Description:'}</span>
            <span id="details-audit-desc" class="font-medium text-slate-800 dark:text-gray-200 leading-normal p-2 bg-slate-50 dark:bg-darkbg-900 rounded-lg border border-gray-100 dark:border-darkbg-700/60"></span>
          </div>
        </div>
        <button id="close-audit-details-modal" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold">${isAr ? 'إغلاق' : 'Close'}</button>
      </div>
    </div>
  `;

  // Stats
  document.getElementById("audit-cnt-total").textContent = logs.length;
  document.getElementById("audit-cnt-create").textContent = logs.filter(l => l.Action === 'CREATE').length;
  document.getElementById("audit-cnt-update").textContent = logs.filter(l => l.Action === 'UPDATE').length;
  document.getElementById("audit-cnt-delete").textContent = logs.filter(l => l.Action === 'DELETE').length;

  const drawAuditTable = () => {
    const tableBody = document.getElementById("audit-table-body");
    if (!tableBody) return;

    const query = document.getElementById("audit-search")?.value.toLowerCase().trim() || "";
    const filterAction = document.getElementById("audit-action-filter")?.value || "";

    const filtered = logs.filter(l => {
      const u = users.find(x => x.UserId === l.UserId) || {};
      const fullName = `${u.FirstName || ''} ${u.LastName || ''}`.toLowerCase();
      const matchesSearch = l.Description.toLowerCase().includes(query) || 
                            l.EntityName.toLowerCase().includes(query) || 
                            l.IPAddress.includes(query) ||
                            fullName.includes(query);
      const matchesAction = filterAction === "" ? true : l.Action === filterAction;
      return matchesSearch && matchesAction;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد سجلات تطابق خيارات التصفية.' : 'No audit records matching.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(l => {
      const u = users.find(x => x.UserId === l.UserId) || { FirstName: (isAr ? 'نظام زراعي تلقائي' : 'Auto System'), LastName: '' };
      
      let actionClass = "bg-slate-100 text-slate-400 dark:bg-darkbg-700/40";
      if (l.Action === 'CREATE') actionClass = "bg-success/10 text-success";
      else if (l.Action === 'UPDATE') actionClass = "bg-brand-500/10 text-brand-600 dark:text-brand-400";
      else if (l.Action === 'DELETE') actionClass = "bg-danger/10 text-danger";
      else if (l.Action === 'LOGIN') actionClass = "bg-brand-500/20 text-brand-700 dark:text-brand-300";

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 text-center font-mono text-[10px] text-slate-400 font-bold">#${l.AuditId}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${u.FirstName} ${u.LastName}</td>
          <td class="p-3 font-mono font-bold text-slate-500">${l.EntityName}</td>
          <td class="p-3 text-center">
            <span class="px-2 py-0.5 rounded text-[9px] font-bold ${actionClass}">${l.Action}</span>
          </td>
          <td class="p-3 text-center font-mono text-[10px] text-slate-500">${l.IPAddress}</td>
          <td class="p-3 font-mono text-[10px] text-slate-400">${new Date(l.CreatedAt).toLocaleString()}</td>
          <td class="p-3 text-slate-600 dark:text-gray-300 max-w-[220px] truncate" title="${l.Description}">${l.Description}</td>
          <td class="p-3 text-center">
            <button class="view-audit-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${l.AuditId}"><i data-lucide="eye" class="w-4 h-4"></i></button>
          </td>
        </tr>
      `;
    }).join("");

    // Attach View Details Click
    tableBody.querySelectorAll(".view-audit-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const aid = parseInt(btn.getAttribute("data-id"));
        const l = logs.find(x => x.AuditId === aid);
        if (!l) return;
        const u = users.find(x => x.UserId === l.UserId) || { FirstName: (isAr ? 'نظام زراعي تلقائي' : 'Auto System'), LastName: '' };

        document.getElementById("details-audit-id").textContent = `#${l.AuditId}`;
        document.getElementById("details-audit-user").textContent = `${u.FirstName} ${u.LastName}`;
        document.getElementById("details-audit-entity").textContent = l.EntityName;
        document.getElementById("details-audit-ip").textContent = l.IPAddress;
        document.getElementById("details-audit-time").textContent = new Date(l.CreatedAt).toLocaleString();
        document.getElementById("details-audit-desc").textContent = l.Description;

        const actionEl = document.getElementById("details-audit-action");
        actionEl.textContent = l.Action;
        let actionClass = "bg-slate-100 text-slate-400";
        if (l.Action === 'CREATE') actionClass = "bg-success/10 text-success";
        else if (l.Action === 'UPDATE') actionClass = "bg-brand-500/10 text-brand-600 dark:text-brand-400";
        else if (l.Action === 'DELETE') actionClass = "bg-danger/10 text-danger";
        actionEl.className = `px-2 py-0.5 rounded text-[8px] font-bold uppercase ${actionClass}`;

        document.getElementById("audit-details-modal").classList.remove("hidden");
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  document.getElementById("close-audit-details-modal")?.addEventListener("click", () => {
    document.getElementById("audit-details-modal").classList.add("hidden");
  });

  document.getElementById("audit-search")?.addEventListener("input", drawAuditTable);
  document.getElementById("audit-action-filter")?.addEventListener("change", drawAuditTable);

  drawAuditTable();
}

/* =========================================================================
   5. MFA & Password Policies Module UI
   ========================================================================= */
function renderMfaContent(container, isAr) {
  const state = stateManager.getState();
  const settings = state.securitySettings || { mfaEnabled: true, passwordPolicy: { minLength: 8 } };

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- MFA Config -->
      <div class="glass-card space-y-6">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
          <i data-lucide="shield-check" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'إعدادات المصادقة ثنائية العامل (MFA)' : 'MFA Settings'}</span>
        </h4>
        
        <form id="mfa-form" class="space-y-4 text-xs">
          <div class="flex justify-between items-center p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl">
            <div class="space-y-0.5">
              <span class="font-bold text-slate-800 dark:text-gray-200 block">${isAr ? 'فرض التحقق بخطوتين لجميع الموظفين' : 'Enforce MFA for all staff'}</span>
              <span class="text-[10px] text-slate-400 block">${isAr ? 'يطالب المستخدم برمز OTP عند الدخول من جهاز جديد' : 'Prompts for OTP when logging in from new devices'}</span>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" id="mfa-toggle" class="sr-only peer" ${settings.mfaEnabled ? 'checked' : ''}>
              <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
            </label>
          </div>
          
          <div class="space-y-2.5 p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl text-slate-600 dark:text-gray-300">
            <span class="font-bold text-slate-800 dark:text-gray-100 block">${isAr ? 'قنوات التحقق المفعلة:' : 'Allowed Verification Channels:'}</span>
            <div class="flex gap-4">
              <label class="flex items-center gap-2">
                <input type="checkbox" checked disabled class="rounded text-brand-600">
                <span>SMS OTP</span>
              </label>
              <label class="flex items-center gap-2">
                <input type="checkbox" checked disabled class="rounded text-brand-600">
                <span>Email OTP</span>
              </label>
              <label class="flex items-center gap-2">
                <input type="checkbox" checked class="rounded text-brand-600">
                <span>Authenticator Apps (Google/Microsoft)</span>
              </label>
            </div>
          </div>

          <button type="submit" class="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-md transition-all">
            ${isAr ? 'حفظ إعدادات المصادقة' : 'Save MFA Configuration'}
          </button>
        </form>
      </div>

      <!-- Password Policies -->
      <div class="glass-card space-y-6">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
          <i data-lucide="key-round" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'سياسات وقواعد كلمات المرور' : 'Password Complexity Policies'}</span>
        </h4>

        <form id="pass-policy-form" class="space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الحد الأدنى للطول *' : 'Minimum Length *'}</label>
              <input type="number" id="policy-min-len" class="form-input text-xs font-mono" value="${settings.passwordPolicy.minLength || 8}">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'صلاحية كلمة المرور (أيام)' : 'Password Max Age (Days)'}</label>
              <input type="number" id="policy-max-age" class="form-input text-xs font-mono" value="90">
            </div>
          </div>

          <div class="space-y-2 p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl">
            <span class="font-bold text-slate-800 dark:text-gray-200 block mb-2">${isAr ? 'شروط تعقيد كلمة المرور:' : 'Password Complexity Checkboxes:'}</span>
            <div class="space-y-2">
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" id="policy-upper" checked class="rounded text-brand-600">
                <span>${isAr ? 'تطلب حرفاً كبيراً واحداً على الأقل (A-Z)' : 'Require at least one uppercase letter (A-Z)'}</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" id="policy-lower" checked class="rounded text-brand-600">
                <span>${isAr ? 'تطلب حرفاً صغيراً واحداً على الأقل (a-z)' : 'Require at least one lowercase letter (a-z)'}</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" id="policy-nums" checked class="rounded text-brand-600">
                <span>${isAr ? 'تطلب رقماً واحداً على الأقل (0-9)' : 'Require at least one number (0-9)'}</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" id="policy-special" checked class="rounded text-brand-600">
                <span>${isAr ? 'تطلب رمزاً خاصاً واحداً على الأقل (@#$%)' : 'Require at least one special symbol (@#$%)'}</span>
              </label>
            </div>
          </div>

          <button type="submit" class="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-md transition-all">
            ${isAr ? 'حفظ سياسة كلمات المرور' : 'Save Password Policy'}
          </button>
        </form>
      </div>

    </div>
  `;

  // Attach submit listeners
  document.getElementById("mfa-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const mfa = document.getElementById("mfa-toggle").checked;
    
    // Update state
    const updatedSettings = { ...settings, mfaEnabled: mfa };
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "SecurityCenter",
      Action: "UPDATE_MFA",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تحديث حالة فرض التحقق الثنائي MFA إلى: ${mfa ? 'نشط فرضاً' : 'غير نشط'}`
    };

    stateManager.setState({
      securitySettings: updatedSettings,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    alert(isAr ? "تم حفظ إعدادات التحقق الثنائي MFA بنجاح!" : "MFA settings saved successfully!");
  });

  document.getElementById("pass-policy-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const minLen = parseInt(document.getElementById("policy-min-len").value);
    
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "SecurityCenter",
      Action: "UPDATE_PASSWORD_POLICY",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تعديل سياسة تعقيد كلمات المرور للمنصة (الحد الأدنى: ${minLen} أحرف)`
    };

    stateManager.setState({
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    alert(isAr ? "تم حفظ سياسة كلمات المرور الجديدة بنجاح!" : "Password complexity policy updated!");
  });
}

/* =========================================================================
   6. Threats & IP Monitoring Module UI
   ========================================================================= */
function renderThreatsContent(container, isAr) {
  const state = stateManager.getState();
  const secSettings = state.securitySettings || { threatDetection: [], loginAttempts: [] };

  const threats = secSettings.threatDetection || [];
  const attempts = secSettings.loginAttempts || [];

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Threats List (Left/Span 2) -->
      <div class="lg:col-span-2 space-y-6">
        <div class="glass-card space-y-4">
          <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
            <i data-lucide="shield-alert" class="w-4 h-4 text-danger"></i>
            <span>${isAr ? 'سجل أحداث التهديدات الأمنية والـ IP' : 'Intrusion & Threat Detection Log'}</span>
          </h4>

          <div class="space-y-3">
            ${threats.length === 0 ? `
              <div class="p-8 text-center text-slate-400">${isAr ? 'لم يتم رصد أي تهديدات نشطة.' : 'No active threats detected.'}</div>
            ` : threats.map(t => {
              const severityClass = t.Severity === 'High' ? 'bg-danger/10 text-danger border-danger/20' : 'bg-warning/10 text-warning border-warning/20';
              return `
                <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl flex items-center justify-between gap-3 text-xs">
                  <div class="space-y-1">
                    <div class="flex items-center gap-2">
                      <span class="px-2 py-0.5 rounded text-[8px] font-bold border ${severityClass}">${t.Severity}</span>
                      <span class="text-[9px] text-slate-400 font-mono">${t.Date}</span>
                    </div>
                    <p class="font-semibold text-slate-800 dark:text-gray-200">${t.Event}</p>
                    <p class="text-[10px] text-slate-400">${isAr ? 'المصدر:' : 'Source:'} <code class="font-mono">${t.SourceIp}</code> (${t.Location})</p>
                  </div>
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-success/10 text-success border border-success/20">${t.Status}</span>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>

      <!-- Login Attempts List (Right/Span 1) -->
      <div class="glass-card space-y-4">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
          <i data-lucide="history" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'سجل محاولات تسجيل الدخول' : 'Recent Login Attempts'}</span>
        </h4>
        
        <div class="space-y-3 max-h-[360px] overflow-y-auto pr-1">
          ${attempts.map(att => {
            const statusClass = att.Status === 'Success' ? 'text-success' : 'text-danger';
            return `
              <div class="p-3 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl space-y-1 text-xs">
                <div class="flex justify-between items-start">
                  <span class="font-bold text-slate-700 dark:text-gray-300 truncate max-w-[150px]">${att.Username}</span>
                  <span class="font-bold text-[9px] ${statusClass}">${att.Status}</span>
                </div>
                <div class="flex justify-between text-[9px] text-slate-400 font-mono">
                  <span>${att.IPAddress}</span>
                  <span>${att.Timestamp}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

    </div>
  `;
}

/* =========================================================================
   7. Access Reviews Module UI
   ========================================================================= */
function renderReviewsContent(container, isAr) {
  const state = stateManager.getState();
  const users = state.users || [];

  container.innerHTML = `
    <div class="glass-card space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
        <div>
          <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
            <i data-lucide="clipboard-check" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'تدقيق ومراجعة صلاحيات الوصول الحالية' : 'Access Control Compliance Review'}</span>
          </h4>
          <p class="text-[10px] text-slate-400 mt-1">
            ${isAr ? 'قم بمراجعة وتأكيد أحقية صلاحيات الموظفين بالمنصة كل 90 يوماً للمطابقة الأمنية.' : 'Perform validation audit checks on active employee scopes every 90 days.'}
          </p>
        </div>

        <button id="approve-review-btn" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 whitespace-nowrap self-end sm:self-auto font-bold">
          <i data-lucide="check-circle" class="w-4 h-4"></i>
          <span>${isAr ? 'اعتماد وموافقة تدقيق الوصول' : 'Approve & Certify Review'}</span>
        </button>
      </div>

      <div class="space-y-4">
        ${users.map(u => `
          <div class="p-4 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
            <div class="flex items-center gap-3">
              <img class="w-9 h-9 rounded-full object-cover" src="${u.ProfileImageUrl}" alt="Avatar">
              <div>
                <span class="font-bold text-slate-800 dark:text-gray-200 block">${u.FirstName} ${u.LastName}</span>
                <span class="text-[10px] text-slate-400 block">${u.Email}</span>
              </div>
            </div>
            
            <div class="flex items-center gap-6">
              <div>
                <span class="text-slate-400 text-[9px] block uppercase font-bold">${isAr ? 'الدور الوظيفي:' : 'Role:'}</span>
                <span class="font-bold text-brand-600 dark:text-brand-400">${u.Role}</span>
              </div>
              <div>
                <span class="text-slate-400 text-[9px] block uppercase font-bold">${isAr ? 'رمز الصلاحيات:' : 'Policy Code:'}</span>
                <span class="font-mono text-slate-600 dark:text-gray-300 font-semibold">${u.RoleCode}</span>
              </div>
            </div>

            <div class="text-[10px] text-slate-400">
              ${isAr ? 'آخر فحص أمني: قبل 12 يوماً' : 'Last compliance scan: 12 days ago'}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  // Attach approval trigger
  document.getElementById("approve-review-btn")?.addEventListener("click", () => {
    if (confirm(isAr ? "هل تؤكد موافقتك واعتمادك لتدقيق صلاحيات الوصول الحالية لجميع المستخدمين؟" : "Confirm approving the active user access control review?")) {
      const state = stateManager.getState();
      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "SecurityCenter",
        Action: "ACCESS_REVIEW_APPROVE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: "اعتماد وتصديق مراجعة صلاحيات الموظفين الدورية (Access Compliance Certification)"
      };

      stateManager.setState({
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم توثيق واعتماد فحص الوصول بنجاح في سجل التدقيق!" : "Access review audit successfully certified!");
    }
  });
}

