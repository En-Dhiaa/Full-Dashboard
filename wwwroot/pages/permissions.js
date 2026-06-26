/* Roles & Permissions Management Page Module (permissions.js) */

import { stateManager } from '../js/state.js';

let activeRoleId = 1; // Default to Admin
let showCreateRoleModal = false;

const erpModules = [
  { code: 'dashboard', name: 'Executive Dashboard / لوحة التحكم' },
  { code: 'products', name: 'Products Catalog / دليل المنتجات' },
  { code: 'inventory', name: 'Inventory Ledger / إدارة المخزون' },
  { code: 'warehouse', name: 'Warehouses / إدارة المستودعات' },
  { code: 'crm', name: 'CRM Customer CRM / إدارة العملاء' },
  { code: 'suppliers', name: 'Suppliers Registry / الموردين' },
  { code: 'employees', name: 'Employees Management / إدارة الموظفين' },
  { code: 'accounting', name: 'Accounting General Ledger / الحسابات' },
  { code: 'reports', name: 'Reports & Analytics / التقارير والتحليلات' },
  { code: 'settings', name: 'System Settings / إعدادات النظام' }
];

const actionTypes = [
  { code: 'view', ar: 'عرض', en: 'View' },
  { code: 'create', ar: 'إنشاء', en: 'Create' },
  { code: 'edit', ar: 'تعديل', en: 'Edit' },
  { code: 'delete', ar: 'حذف', en: 'Delete' },
  { code: 'export', ar: 'تصدير', en: 'Export' },
  { code: 'approve', ar: 'اعتماد', en: 'Approve' }
];

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  
  const roles = state.roles || [];
  const activeRole = roles.find(r => r.RoleId === activeRoleId) || roles[0];

  // Map checklist state
  // We can track assigned permissions in local settings / state policy
  // If not initialized in state, generate a default dynamic matrix simulation
  if (!state.permissionsMatrix) {
    // Generate mock permission matrix
    const matrix = {};
    roles.forEach(r => {
      matrix[r.RoleId] = {};
      erpModules.forEach(mod => {
        matrix[r.RoleId][mod.code] = {};
        actionTypes.forEach(act => {
          // Admins have all permissions, others have subset
          if (r.RoleId === 1) {
            matrix[r.RoleId][mod.code][act.code] = true;
          } else if (r.RoleId === 2) { // Vet
            matrix[r.RoleId][mod.code][act.code] = (mod.code === 'dashboard' || mod.code === 'crm' || (mod.code === 'reports' && act.code === 'view'));
          } else if (r.RoleId === 3) { // Store Supervisor
            matrix[r.RoleId][mod.code][act.code] = (mod.code === 'inventory' || mod.code === 'warehouse' || mod.code === 'products');
          } else { // Accountant
            matrix[r.RoleId][mod.code][act.code] = (mod.code === 'accounting' || mod.code === 'dashboard' || (mod.code === 'reports' && act.code === 'view'));
          }
        });
      });
    });
    // Set to state
    stateManager.setState({ permissionsMatrix: matrix });
  }

  const matrix = stateManager.getState().permissionsMatrix;

  container.innerHTML = `
    <div class="fade-in space-y-4">
      
      <!-- Top header layout -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="shield-alert" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'الصلاحيات والأدوار وهياكل الوصول' : 'Roles & Permissions Policy'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'تخصيص صلاحيات العمليات (عرض، إنشاء، حذف، اعتماد) عبر أقسام وتطبيقات النظام الزراعي الموحد.' : 'Map functional access scopes (view, edit, delete, export) across all multi-tenant ERP modules.'}
          </p>
        </div>

        <button id="create-role-btn" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-end sm:self-auto">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إضافة دور وظيفي جديد' : 'Create New Role'}</span>
        </button>
      </div>

      <!-- Main Layout matrix -->
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start h-[calc(100vh-230px)] overflow-hidden">
        
        <!-- Left: Roles selector -->
        <div class="lg:col-span-1 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700 rounded-2xl p-4 space-y-4 h-full overflow-y-auto shrink-0 select-none">
          <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700/60 pb-2">${isAr ? 'الأدوار الوظيفية الحالية:' : 'Active System Roles:'}</h4>
          
          <div class="flex flex-col gap-2">
            ${roles.map(r => {
              const isSel = r.RoleId === activeRoleId;
              return `
                <div class="role-select-item p-3 border rounded-xl cursor-pointer text-xs transition-colors
                  ${isSel ? 'border-brand-600 bg-brand-600/5 font-bold' : 'border-gray-100 dark:border-darkbg-700 hover:bg-slate-50 dark:hover:bg-darkbg-900/10'}"
                  data-id="${r.RoleId}"
                >
                  <div class="flex justify-between items-center">
                    <span>${isAr ? r.Name : r.Code}</span>
                    ${r.IsSystemRole ? `<span class="px-1 py-0.5 bg-slate-100 dark:bg-darkbg-900 text-[8px] text-slate-400 font-bold rounded">SYS</span>` : ''}
                  </div>
                  <p class="text-[9px] text-slate-400 font-normal mt-1 leading-normal">${r.Description}</p>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Right: Checkbox Matrix grid -->
        <div class="lg:col-span-3 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700 rounded-2xl flex flex-col h-full overflow-hidden">
          <!-- Matrix Title -->
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50/50 dark:bg-darkbg-900/10 select-none">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'مصفوفة التحكم بالصلاحيات (Permission Matrix)' : 'Access Policy Matrix'}</h4>
            <span class="text-[10px] text-brand-600 dark:text-brand-400 font-bold">${isAr ? 'الدور المختار: ' : 'Active: '}${isAr ? activeRole.Name : activeRole.Code}</span>
          </div>

          <!-- Matrix Table wrapper -->
          <div class="flex-1 overflow-auto">
            <table class="w-full text-left [dir='rtl']&amp;:text-right border-collapse text-xs select-none">
              <thead>
                <tr class="border-b border-gray-100 dark:border-darkbg-700/80 text-[10px] text-slate-400 font-bold uppercase sticky top-0 bg-white dark:bg-darkbg-800 z-10">
                  <th class="px-6 py-3 min-w-[200px]">${isAr ? 'القسم / الموديل الوظيفي' : 'System Module'}</th>
                  ${actionTypes.map(act => `<th class="px-4 py-3 text-center">${isAr ? act.ar : act.en}</th>`).join("")}
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50 dark:divide-darkbg-900/30 text-slate-700 dark:text-gray-300">
                ${erpModules.map(mod => {
                  return `
                    <tr class="hover:bg-slate-50/50 dark:hover:bg-darkbg-700/20 transition-colors">
                      <td class="px-6 py-3 font-semibold">${mod.name}</td>
                      ${actionTypes.map(act => {
                        const checked = matrix[activeRoleId]?.[mod.code]?.[act.code] || false;
                        return `
                          <td class="px-4 py-3 text-center">
                            <input 
                              type="checkbox" 
                              class="matrix-checkbox w-4 h-4 text-brand-600 border-gray-300 rounded focus:ring-brand-500 cursor-pointer disabled:opacity-50"
                              data-mod="${mod.code}"
                              data-act="${act.code}"
                              ${checked ? 'checked' : ''}
                              ${activeRole.RoleId === 1 ? 'disabled' : ''} 
                            >
                          </td>
                        `;
                      }).join("")}
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>

          <!-- Matrix Footer Actions -->
          <div class="p-3 border-t border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50/50 dark:bg-darkbg-900/10">
            <span class="text-[10px] text-slate-400">${isAr ? '* لا يمكن تعديل صلاحيات المدير العام للنظام.' : '* System Admin role cannot be overridden.'}</span>
            <button id="save-matrix-btn" class="px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-[10px] shadow" ${activeRole.RoleId === 1 ? 'disabled' : ''}>
              ${isAr ? 'حفظ الصلاحيات الحالية' : 'Save Access Policy'}
            </button>
          </div>

        </div>

      </div>

      <!-- Create Role Modal -->
      ${renderCreateRoleModal(isAr)}

    </div>
  `;

  bindEvents(isAr, state);
}

function renderCreateRoleModal(isAr) {
  if (!showCreateRoleModal) return '';
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'إضافة دور وظيفي مخصص جديد' : 'Create Custom Role'}</h3>
          <button id="close-role-modal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="create-role-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <div class="space-y-1">
            <label class="font-bold text-slate-400">${isAr ? 'اسم الدور الوظيفي *' : 'Role Name *'}</label>
            <input type="text" name="name" required class="form-input text-xs" placeholder="${isAr ? 'مثال: فني زراعي' : 'e.g. Field Technician'}">
          </div>
          <div class="space-y-1">
            <label class="font-bold text-slate-400">${isAr ? 'رمز الدور (Role Code) *' : 'Role Code *'}</label>
            <input type="text" name="code" required class="form-input text-xs font-mono" placeholder="e.g. TECH">
          </div>
          <div class="space-y-1">
            <label class="font-bold text-slate-400">${isAr ? 'شرح ووصف المهام:' : 'Description:'}</label>
            <textarea name="description" class="form-input text-xs h-16 resize-none" placeholder="${isAr ? 'صلاحية الإشراف على الدفيئات...' : 'Access greenhouse transfers...'}"></textarea>
          </div>
          
          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700 select-none">
            <button type="button" id="cancel-role-btn" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-sm">${isAr ? 'إنشاء الدور' : 'Create Role'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function bindEvents(isAr, state) {
  // Bind roles select click
  document.querySelectorAll(".role-select-item").forEach(item => {
    item.addEventListener("click", () => {
      activeRoleId = parseInt(item.getAttribute("data-id"));
      render();
    });
  });

  // Open Create Role modal
  document.getElementById("create-role-btn")?.addEventListener("click", () => {
    showCreateRoleModal = true;
    render();
  });

  // Close Create Role Modal
  document.getElementById("close-role-modal")?.addEventListener("click", () => {
    showCreateRoleModal = false;
    render();
  });
  document.getElementById("cancel-role-btn")?.addEventListener("click", () => {
    showCreateRoleModal = false;
    render();
  });

  // Create Role Form Submit
  document.getElementById("create-role-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const newRole = {
      RoleId: state.roles.length + 1,
      Code: fd.get("code").toUpperCase(),
      Name: fd.get("name"),
      Description: fd.get("description"),
      IsSystemRole: false
    };

    // Append to roles list
    const currentRoles = [...state.roles];
    
    // Add default empty matrix record for the new role
    const currentMatrix = { ...state.permissionsMatrix };
    currentMatrix[newRole.RoleId] = {};
    erpModules.forEach(mod => {
      currentMatrix[newRole.RoleId][mod.code] = {};
      actionTypes.forEach(act => {
        // By default view is true, others false
        currentMatrix[newRole.RoleId][mod.code][act.code] = (act.code === 'view');
      });
    });

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Roles",
      Action: "CREATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `توليد وإضافة دور وظيفي جديد بالمنصة (${newRole.Name} - ${newRole.Code})`
    };

    stateManager.setState({
      roles: [...currentRoles, newRole],
      permissionsMatrix: currentMatrix,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    showCreateRoleModal = false;
    activeRoleId = newRole.RoleId;
    render();
    window.showToast(isAr ? "تم إنشاء الدور بنجاح!" : "New custom role generated successfully!", "success");
  });

  // Save matrix permissions button
  document.getElementById("save-matrix-btn")?.addEventListener("click", () => {
    if (activeRoleId === 1) return; // Cannot edit Admin

    const currentMatrix = { ...state.permissionsMatrix };
    if (!currentMatrix[activeRoleId]) {
      currentMatrix[activeRoleId] = {};
    }

    // Read checkboxes
    document.querySelectorAll(".matrix-checkbox").forEach(chk => {
      const mod = chk.getAttribute("data-mod");
      const act = chk.getAttribute("data-act");
      if (!currentMatrix[activeRoleId][mod]) {
        currentMatrix[activeRoleId][mod] = {};
      }
      currentMatrix[activeRoleId][mod][act] = chk.checked;
    });

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Permissions",
      Action: "UPDATE_MATRIX",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `حفظ التعديلات الطارئة على مصفوفة الصلاحيات للمعرف الأدوار رقم: ${activeRoleId}`
    };

    stateManager.setState({
      permissionsMatrix: currentMatrix,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    window.showToast(isAr ? "تم حفظ مصفوفة الصلاحيات وتحديث الصلاحيات!" : "Permissions matrix security policy updated!", "success");
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
