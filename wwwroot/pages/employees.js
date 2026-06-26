/* Employee Management Page Module (employees.js) */

import { stateManager } from '../js/state.js';

let searchQuery = '';
let departmentFilter = 'all';
let showCreateModal = false;
let showEditModal = false;
let editingEmployee = null;

const mockDepartments = [
  { code: 'ADM', name: 'Administration / الإدارة العامة' },
  { code: 'VET', name: 'Veterinary Clinic / العيادات البيطرية' },
  { code: 'LOG', name: 'Logistics & Shipping / الخدمات اللوجستية' },
  { code: 'ACC', name: 'Accounting & Finance / الحسابات والمالية' }
];

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  
  // Consolidate employees list from state (users list acts as employees)
  const employees = state.users || [];

  // Filter
  const filtered = employees.filter(emp => {
    const nameStr = `${emp.FirstName} ${emp.LastName}`.toLowerCase();
    const matchesSearch = nameStr.includes(searchQuery.toLowerCase()) || 
                          (emp.Email && emp.Email.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (emp.Phone && emp.Phone.includes(searchQuery));
                          
    let matchesDept = true;
    if (departmentFilter !== 'all') {
      matchesDept = emp.RoleCode === departmentFilter;
    }

    return matchesSearch && matchesDept;
  });

  container.innerHTML = `
    <div class="fade-in space-y-4">
      
      <!-- Top header layout -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="contact-2" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'إدارة الموظفين وهيكل العمل' : 'Employee Directory'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'عرض ملفات موظفي الفروع، تعيين الأدوار والصلاحيات، ومتابعة الحضور والأنشطة.' : 'Configure administrative access tokens, role permissions, and branch staff details.'}
          </p>
        </div>

        <button id="create-employee-btn" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-end sm:self-auto">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إضافة موظف جديد' : 'Add Employee'}</span>
        </button>
      </div>

      <!-- Controls Panel -->
      <div class="bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700/80 rounded-2xl flex flex-col overflow-hidden">
        <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="relative max-w-xs w-full">
            <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
              <i data-lucide="search" class="w-4 h-4"></i>
            </span>
            <input 
              id="emp-search-input" 
              type="text" 
              placeholder="${isAr ? 'البحث بالاسم، البريد أو الهاتف...' : 'Search name, email or phone...'}" 
              class="w-full pl-3 pr-9 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
              value="${searchQuery}"
            >
          </div>

          <div class="flex items-center gap-2 text-xs">
            <label class="text-slate-400 font-semibold">${isAr ? 'القسم / الدور:' : 'Role Filter:'}</label>
            <select id="emp-dept-filter" class="form-input text-xs font-semibold py-1">
              <option value="all">${isAr ? 'كل الأقسام' : 'All Roles'}</option>
              <option value="ADM" ${departmentFilter === 'ADM' ? 'selected' : ''}>ADM - ${isAr ? 'مدير نظام' : 'Admin'}</option>
              <option value="VET" ${departmentFilter === 'VET' ? 'selected' : ''}>VET - ${isAr ? 'طبيب بيطري' : 'Veterinary'}</option>
              <option value="SUP" ${departmentFilter === 'SUP' ? 'selected' : ''}>SUP - ${isAr ? 'مشرف مستودع' : 'Supervisor'}</option>
              <option value="ACC" ${departmentFilter === 'ACC' ? 'selected' : ''}>ACC - ${isAr ? 'محاسب مالي' : 'Accountant'}</option>
            </select>
          </div>
        </div>

        <!-- Roster list table -->
        <div class="overflow-x-auto">
          <table class="w-full text-left [dir='rtl']&amp;:text-right border-collapse">
            <thead>
              <tr class="border-b border-gray-100 dark:border-darkbg-700/80 text-[10px] text-slate-400 font-bold uppercase bg-slate-50/50 dark:bg-darkbg-900/10">
                <th class="px-6 py-3">${isAr ? 'الموظف' : 'Employee'}</th>
                <th class="px-6 py-3">${isAr ? 'الاتصال' : 'Contact'}</th>
                <th class="px-6 py-3">${isAr ? 'الدور الوظيفي' : 'Role'}</th>
                <th class="px-6 py-3">${isAr ? 'الحالة' : 'Status'}</th>
                <th class="px-6 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50 dark:divide-darkbg-900/30 text-xs text-slate-700 dark:text-gray-300">
              ${filtered.map(emp => {
                const statusBadge = emp.Status === 2 
                  ? `<span class="px-2 py-0.5 bg-success/15 text-success rounded-lg font-semibold text-[10px]">${isAr ? 'نشط' : 'Active'}</span>`
                  : `<span class="px-2 py-0.5 bg-danger/15 text-danger rounded-lg font-semibold text-[10px]">${isAr ? 'معطل' : 'Suspended'}</span>`;

                return `
                  <tr class="hover:bg-slate-50/60 dark:hover:bg-darkbg-700/20 transition-colors">
                    <td class="px-6 py-4">
                      <div class="flex items-center gap-3">
                        <img class="w-9 h-9 rounded-xl object-cover" src="${emp.ProfileImageUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}" alt="">
                        <div>
                          <span class="font-bold block text-slate-800 dark:text-gray-100">${emp.FirstName} ${emp.LastName}</span>
                          <span class="text-[9px] text-slate-400 block mt-0.5">${emp.Role}</span>
                        </div>
                      </div>
                    </td>
                    <td class="px-6 py-4">
                      <span class="font-semibold block">${emp.Email}</span>
                      <span class="text-[10px] text-slate-400 font-mono block mt-0.5">${emp.Phone}</span>
                    </td>
                    <td class="px-6 py-4 font-mono font-bold text-brand-600 dark:text-brand-400">${emp.RoleCode}</td>
                    <td class="px-6 py-4">${statusBadge}</td>
                    <td class="px-6 py-4 text-right">
                      <div class="flex justify-end gap-1.5">
                        <button class="emp-edit-btn p-1.5 border border-gray-200 dark:border-darkbg-700 text-slate-500 hover:bg-slate-100 rounded-xl" data-id="${emp.UserId}" title="${isAr ? 'تعديل' : 'Edit'}"><i data-lucide="edit-3" class="w-3.5 h-3.5"></i></button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Create / Edit Employee Modals -->
      ${renderCreateModal(isAr)}
      ${renderEditModal(isAr)}

    </div>
  `;

  bindEvents(isAr);
}

function renderCreateModal(isAr) {
  if (!showCreateModal) return '';
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'إضافة موظف جديد للمنشأة' : 'Add New Employee'}</h3>
          <button id="close-create-modal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="create-emp-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'الاسم الأول *' : 'First Name *'}</label>
              <input type="text" name="FirstName" required class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'الاسم الأخير *' : 'Last Name *'}</label>
              <input type="text" name="LastName" required class="form-input text-xs">
            </div>
          </div>
          <div class="space-y-1">
            <label class="font-bold text-slate-400">${isAr ? 'البريد الإلكتروني *' : 'Email Address *'}</label>
            <input type="email" name="Email" required class="form-input text-xs font-mono">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'رقم الهاتف *' : 'Phone Number *'}</label>
              <input type="tel" name="Phone" required class="form-input text-xs font-mono" value="+9665">
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'الدور / الصلاحية الموكلة:' : 'Assigned Role:'}</label>
              <select name="Role" class="form-input text-xs font-semibold">
                <option value="Admin|ADM">${isAr ? 'مدير نظام (ADM)' : 'Admin (ADM)'}</option>
                <option value="Veterinary Doctor|VET">${isAr ? 'طبيب بيطري (VET)' : 'Veterinary Doctor (VET)'}</option>
                <option value="Store Supervisor|SUP">${isAr ? 'مشرف مستودع (SUP)' : 'Store Supervisor (SUP)'}</option>
                <option value="Accountant|ACC">${isAr ? 'محاسب مالي (ACC)' : 'Accountant (ACC)'}</option>
              </select>
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700 select-none">
            <button type="button" id="cancel-create-btn" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-sm">${isAr ? 'حفظ البيانات' : 'Save Employee'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function renderEditModal(isAr) {
  if (!showEditModal || !editingEmployee) return '';
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'تعديل ملف وبيانات الموظف' : 'Edit Employee Details'}</h3>
          <button id="close-edit-modal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="edit-emp-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'الاسم الأول *' : 'First Name *'}</label>
              <input type="text" name="FirstName" value="${editingEmployee.FirstName}" required class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'الاسم الأخير *' : 'Last Name *'}</label>
              <input type="text" name="LastName" value="${editingEmployee.LastName}" required class="form-input text-xs">
            </div>
          </div>
          <div class="space-y-1">
            <label class="font-bold text-slate-400">${isAr ? 'البريد الإلكتروني *' : 'Email Address *'}</label>
            <input type="email" name="Email" value="${editingEmployee.Email}" required class="form-input text-xs font-mono">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'رقم الهاتف *' : 'Phone Number *'}</label>
              <input type="tel" name="Phone" value="${editingEmployee.Phone}" required class="form-input text-xs font-mono">
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'حالة الموظف:' : 'Employee Status:'}</label>
              <select name="Status" class="form-input text-xs font-semibold">
                <option value="2" ${editingEmployee.Status === 2 ? 'selected' : ''}>${isAr ? 'نشط ومصرح' : 'Active / Authorized'}</option>
                <option value="3" ${editingEmployee.Status === 3 ? 'selected' : ''}>${isAr ? 'معطل وموقوف' : 'Suspended'}</option>
              </select>
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700 select-none">
            <button type="button" id="cancel-edit-btn" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-sm">${isAr ? 'تحديث البيانات' : 'Update Details'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function bindEvents(isAr) {
  const state = stateManager.getState();

  // Search input
  document.getElementById("emp-search-input")?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    render();
  });

  // Department Filter
  document.getElementById("emp-dept-filter")?.addEventListener("change", (e) => {
    departmentFilter = e.target.value;
    render();
  });

  // Open Create modal
  document.getElementById("create-employee-btn")?.addEventListener("click", () => {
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
  document.getElementById("create-emp-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    
    // Parse role/code combo
    const roleParts = fd.get("Role").split("|");
    const roleName = roleParts[0];
    const roleCode = roleParts[1];

    const newEmp = {
      UserId: `emp-${100 + state.users.length + 1}`,
      FirstName: fd.get("FirstName"),
      LastName: fd.get("LastName"),
      Email: fd.get("Email"),
      Phone: fd.get("Phone"),
      Role: roleName,
      RoleCode: roleCode,
      Status: 2, // Active
      ProfileImageUrl: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100`
    };

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Users",
      Action: "CREATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تسجيل ملف موظف جديد بالمنصة (${newEmp.FirstName} ${newEmp.LastName}) بدور: ${newEmp.Role}`
    };

    stateManager.setState({
      users: [newEmp, ...state.users],
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    showCreateModal = false;
    render();
    window.showToast(isAr ? "تم تسجيل الموظف بنجاح!" : "Employee directory record created!", "success");
  });

  // Open Edit Modal
  document.querySelectorAll(".emp-edit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      editingEmployee = state.users.find(u => u.UserId === id);
      showEditModal = true;
      render();
    });
  });

  // Close Edit Modal
  document.getElementById("close-edit-modal")?.addEventListener("click", () => {
    showEditModal = false;
    editingEmployee = null;
    render();
  });
  document.getElementById("cancel-edit-btn")?.addEventListener("click", () => {
    showEditModal = false;
    editingEmployee = null;
    render();
  });

  // Edit Form Submit
  document.getElementById("edit-emp-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);

    const updated = {
      ...editingEmployee,
      FirstName: fd.get("FirstName"),
      LastName: fd.get("LastName"),
      Email: fd.get("Email"),
      Phone: fd.get("Phone"),
      Status: parseInt(fd.get("Status"))
    };

    const list = state.users.map(u => u.UserId === editingEmployee.UserId ? updated : u);

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Users",
      Action: "UPDATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تحديث بيانات الموظف (${updated.FirstName} ${updated.LastName}) وتعديل الحالة`
    };

    stateManager.setState({
      users: list,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    showEditModal = false;
    editingEmployee = null;
    render();
    window.showToast(isAr ? "تم تحديث بيانات ملف الموظف!" : "Employee record details updated!", "success");
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
