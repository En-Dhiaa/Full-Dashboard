/* API Management Center Page Module (api-center.js) for API Apps, Keys, Webhooks, Monitoring/Analytics and Swagger Docs */

import { stateManager } from '../js/state.js';

let activeTab = 'apps';
let editingAppId = null;
let editingWebhookId = null;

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
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="cpu" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'بوابة الربط والـ API والمطورين' : 'API Management & Developer Portal'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'إدارة تطبيقات الطرف الثالث، مفاتيح الربط البرمجي، مستقبلات الويب (Webhooks) ومراقبة معدل الاستهلاك والتوثيق المرجعي.' : 'Manage developer credentials, API access keys, webhook pipelines, rate limiting policies, and system specifications.'}
          </p>
        </div>
        
        <div class="flex items-center gap-2.5">
          <button id="api-primary-action-btn" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 font-bold">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span id="api-action-label">${isAr ? 'تسجيل تطبيق جديد' : 'Register App'}</span>
          </button>
        </div>
      </div>

      <!-- Tab Navigation -->
      <div class="flex border-b border-gray-100 dark:border-darkbg-700/80 overflow-x-auto gap-2">
        <button id="tab-btn-apps" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="app-window" class="w-4 h-4"></i>
          <span>${isAr ? 'التطبيقات المسجلة' : 'API Applications'}</span>
        </button>
        <button id="tab-btn-keys" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="key-round" class="w-4 h-4"></i>
          <span>${isAr ? 'مفاتيح الربط (API Keys)' : 'API Keys'}</span>
        </button>
        <button id="tab-btn-webhooks" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="webhook" class="w-4 h-4"></i>
          <span>${isAr ? 'خطوط الويب (Webhooks)' : 'Webhooks Pipeline'}</span>
        </button>
        <button id="tab-btn-monitoring" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="bar-chart-horizontal" class="w-4 h-4"></i>
          <span>${isAr ? 'المراقبة ومعدلات الاستهلاك' : 'Monitoring & Analytics'}</span>
        </button>
        <button id="tab-btn-docs" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="book-open-text" class="w-4 h-4"></i>
          <span>${isAr ? 'توثيق Swagger المرجعي' : 'Swagger API Docs'}</span>
        </button>
      </div>

      <!-- Tab Content Area -->
      <div id="api-tab-content" class="space-y-6"></div>

      <!-- Modal for Registering/Editing App -->
      <div id="app-form-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 id="app-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
            <button id="close-app-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <form id="app-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
            <input type="hidden" name="appId">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'اسم التطبيق المتصل *' : 'Application Name *'}</label>
              <input type="text" name="name" required class="form-input text-xs" placeholder="e.g. FieldSales Client">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'معرف العميل الفريد (Client ID) *' : 'Client ID *'}</label>
              <input type="text" name="clientId" required class="form-input text-xs font-mono" placeholder="cli_xxxxx">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'نطاق الصلاحية والتفويض (Scopes) *' : 'Allowed Auth Scopes *'}</label>
              <input type="text" name="scope" required class="form-input text-xs font-mono" placeholder="e.g. read_products write_orders">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة التطبيق' : 'App Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="Active">${isAr ? 'نشط ومصرح له' : 'Active Authorized'}</option>
                <option value="Suspended">${isAr ? 'موقف مؤقتاً' : 'Suspended'}</option>
              </select>
            </div>
            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-app-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ التطبيق' : 'Save App'}</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal for Creating/Editing Webhook -->
      <div id="webhook-form-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 id="webhook-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
            <button id="close-webhook-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <form id="webhook-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
            <input type="hidden" name="webhookId">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'اسم الحدث المراقب *' : 'Event Subscription *'}</label>
              <select name="event" class="form-input text-xs font-semibold">
                <option value="order.created">order.created (طلب جديد)</option>
                <option value="inventory.lowStock">inventory.lowStock (مخزون منخفض)</option>
                <option value="invoice.generated">invoice.generated (فاتورة جديدة)</option>
                <option value="delivery.failed">delivery.failed (فشل تسليم شحنة)</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'رابط الإرسال (Payload URL) *' : 'Payload URL *'}</label>
              <input type="url" name="payloadUrl" required class="form-input text-xs font-mono" placeholder="https://yourdomain.com/webhooks/listener">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'سر التوقيع البرمجي (Secret) *' : 'Signing Secret *'}</label>
              <input type="text" name="secret" required class="form-input text-xs font-mono" placeholder="whsec_xxxxx">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة التوجيه' : 'Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="Active">${isAr ? 'نشط وتوجيه مستمر' : 'Active'}</option>
                <option value="Inactive">${isAr ? 'معطل مؤقتاً' : 'Inactive'}</option>
              </select>
            </div>
            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-webhook-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ المستقبل' : 'Save Webhook'}</button>
            </div>
          </form>
        </div>
      </div>

    </div>
  `;

  initTabsLogic(isAr);
}

function initTabsLogic(isAr) {
  const actionBtn = document.getElementById("api-primary-action-btn");
  const actionLabel = document.getElementById("api-action-label");

  const switchTab = (tabName) => {
    activeTab = tabName;

    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.classList.remove("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
      btn.classList.add("border-transparent", "text-slate-500", "dark:text-gray-400");
    });

    const activeBtn = document.getElementById(`tab-btn-${tabName}`);
    if (activeBtn) {
      activeBtn.classList.add("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
      activeBtn.classList.remove("border-transparent", "text-slate-500", "dark:text-gray-400");
    }

    // Adapt primary action button
    if (activeTab === 'apps') {
      actionBtn?.classList.remove("hidden");
      actionLabel.textContent = isAr ? 'تسجيل تطبيق جديد' : 'Register App';
    } else if (activeTab === 'keys') {
      actionBtn?.classList.remove("hidden");
      actionLabel.textContent = isAr ? 'توليد مفتاح API' : 'Generate API Key';
    } else if (activeTab === 'webhooks') {
      actionBtn?.classList.remove("hidden");
      actionLabel.textContent = isAr ? 'إضافة Webhook' : 'Add Webhook';
    } else {
      actionBtn?.classList.add("hidden");
    }

    if (activeTab === 'apps') {
      renderAppsTab(isAr);
    } else if (activeTab === 'keys') {
      renderKeysTab(isAr);
    } else if (activeTab === 'webhooks') {
      renderWebhooksTab(isAr);
    } else if (activeTab === 'monitoring') {
      renderMonitoringTab(isAr);
    } else if (activeTab === 'docs') {
      renderDocsTab(isAr);
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  document.getElementById("tab-btn-apps")?.addEventListener("click", () => switchTab('apps'));
  document.getElementById("tab-btn-keys")?.addEventListener("click", () => switchTab('keys'));
  document.getElementById("tab-btn-webhooks")?.addEventListener("click", () => switchTab('webhooks'));
  document.getElementById("tab-btn-monitoring")?.addEventListener("click", () => switchTab('monitoring'));
  document.getElementById("tab-btn-docs")?.addEventListener("click", () => switchTab('docs'));

  switchTab(activeTab);

  // Global action button router
  actionBtn?.addEventListener("click", () => {
    if (activeTab === 'apps') {
      openAppModal(null, isAr);
    } else if (activeTab === 'keys') {
      generateAPIKeySimulated(isAr);
    } else if (activeTab === 'webhooks') {
      openWebhookModal(null, isAr);
    }
  });

  setupModals(isAr);
}

/* ==========================================
   TAB 1: API APPLICATIONS
   ========================================== */
function renderAppsTab(isAr) {
  const contentEl = document.getElementById("api-tab-content");
  if (!contentEl) return;

  const state = stateManager.getState();
  const apps = state.apiApps || [];

  if (apps.length === 0) {
    contentEl.innerHTML = `<div class="p-8 text-center text-slate-400">${isAr ? 'لا توجد تطبيقات مسجلة.' : 'No registered apps.'}</div>`;
    return;
  }

  contentEl.innerHTML = `
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'اسم التطبيق المتصل' : 'Client Application'}</th>
              <th class="p-3.5">${isAr ? 'معرف العميل (Client ID)' : 'Client ID'}</th>
              <th class="p-3.5">${isAr ? 'الصلاحيات والمجالات (Scopes)' : 'Scopes'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ التسجيل' : 'Registered Date'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/50 text-slate-700 dark:text-gray-200">
            ${apps.map(app => {
              const statusClass = app.Status === 'Active' ? 'bg-success/10 text-success border-success/10' : 'bg-danger/10 text-danger border-danger/10';
              return `
                <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30">
                  <td class="p-3 font-semibold">${app.Name}</td>
                  <td class="p-3 font-mono font-medium text-slate-500">${app.ClientId}</td>
                  <td class="p-3"><code class="px-2 py-0.5 bg-slate-100 dark:bg-darkbg-900 rounded font-mono text-[10px] text-slate-600 dark:text-gray-400">${app.Scope}</code></td>
                  <td class="p-3 font-mono text-[11px] text-slate-400">${app.CreatedAt}</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold border ${statusClass}">${app.Status}</span></td>
                  <td class="p-3 text-center">
                    <div class="flex justify-center gap-2">
                      <button class="edit-app-btn text-brand-500 font-semibold text-[11px]" data-id="${app.AppId}">${isAr ? 'تعديل' : 'Edit'}</button>
                      <button class="delete-app-btn text-danger font-semibold text-[11px]" data-id="${app.AppId}">${isAr ? 'حذف' : 'Delete'}</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  contentEl.querySelectorAll(".edit-app-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      openAppModal(id, isAr);
    });
  });

  contentEl.querySelectorAll(".delete-app-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      deleteApp(id, isAr);
    });
  });
}

async function deleteApp(appId, isAr) {
  const ok = await window.Dialogs.confirm(isAr ? "تأكيد إلغاء وسحب ترخيص هذا التطبيق بالكامل؟" : "Confirm terminating this third-party app license?");
  if (!ok) return;
  const state = stateManager.getState();
  const remaining = state.apiApps.filter(a => a.AppId !== appId);

  const auditEntry = {
    AuditId: state.auditLogs.length + 10001,
    UserId: state.currentUser.UserId,
    EntityName: "ApiCenter",
    Action: "DELETE_APP",
    IPAddress: "127.0.0.1",
    CreatedAt: new Date().toISOString(),
    Description: `سحب وإلغاء ترخيص التطبيق المتصل رقم ${appId}`
  };

  stateManager.setState({
    apiApps: remaining,
    auditLogs: [auditEntry, ...state.auditLogs]
  });

  window.Dialogs.alert(isAr ? "تم إزالة وإبطال صلاحية التطبيق بنجاح!" : "App integration revoked successfully!", 'success');
  renderAppsTab(isAr);
}

/* ==========================================
   TAB 2: API KEYS
   ========================================== */
function renderKeysTab(isAr) {
  const contentEl = document.getElementById("api-tab-content");
  if (!contentEl) return;

  const state = stateManager.getState();
  const keys = state.apiKeys || [];
  const apps = state.apiApps || [];

  if (keys.length === 0) {
    contentEl.innerHTML = `<div class="p-8 text-center text-slate-400">${isAr ? 'لا توجد مفاتيح وصول نشطة حالياً.' : 'No active API keys found.'}</div>`;
    return;
  }

  contentEl.innerHTML = `
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'التطبيق المرتبط' : 'Associated App'}</th>
              <th class="p-3.5">${isAr ? 'مفتاح الوصول (API Key)' : 'API Key Secret'}</th>
              <th class="p-3.5">${isAr ? 'الوصف' : 'Description'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ الانتهاء' : 'Expiry Date'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'خيارات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/50 text-slate-700 dark:text-gray-200">
            ${keys.map(key => {
              const app = apps.find(a => a.AppId === key.AppId) || { Name: 'Unknown App' };
              const statusClass = key.Status === 'Active' ? 'bg-success/10 text-success border-success/10' : 'bg-danger/10 text-danger border-danger/10';
              return `
                <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30">
                  <td class="p-3 font-semibold">${app.Name}</td>
                  <td class="p-3 font-mono text-slate-500 flex items-center gap-1.5">
                    <span>${key.KeyValue}</span>
                    <button class="copy-key-btn p-1 hover:text-brand-500 text-slate-400 rounded" data-val="${key.KeyValue}" title="${isAr ? 'نسخ المفتاح' : 'Copy Key'}">
                      <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                    </button>
                  </td>
                  <td class="p-3 text-slate-500">${key.Description}</td>
                  <td class="p-3 font-mono text-[11px] text-slate-400">${key.ExpiresAt}</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold border ${statusClass}">${key.Status}</span></td>
                  <td class="p-3 text-center">
                    <button class="delete-key-btn text-danger font-semibold text-[11px]" data-id="${key.KeyId}">${isAr ? 'إبطال المفتاح' : 'Revoke'}</button>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Bind key actions
  contentEl.querySelectorAll(".copy-key-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-val");
      await navigator.clipboard.writeText(val);
      window.Dialogs.alert(isAr ? "تم نسخ مفتاح الـ API للحافظة!" : "API key copied to clipboard!", 'info');
    });
  });

  contentEl.querySelectorAll(".delete-key-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      revokeKey(id, isAr);
    });
  });
}

async function generateAPIKeySimulated(isAr) {
  const state = stateManager.getState();
  const apps = state.apiApps || [];
  if (apps.length === 0) {
    window.Dialogs.alert(isAr ? "يرجى تسجيل تطبيق واحد على الأقل أولاً!" : "Register an API Application first!", 'warning');
    return;
  }

  const appOptions = apps.map(a => `${a.Name}`).join("\n");
  const chosenAppName = await window.Dialogs.prompt(isAr ? `اختر اسم التطبيق لإنشاء مفتاح له:\n${appOptions}` : `Enter app name to generate key for:\n${appOptions}`);
  const matchedApp = apps.find(a => a.Name === chosenAppName);

  if (!matchedApp) {
    window.Dialogs.alert(isAr ? "التطبيق غير موجود!" : "Application not found!", 'error');
    return;
  }

  const desc = await window.Dialogs.prompt(isAr ? "أدخل وصفاً للمفتاح (اختياري):" : "Enter key description:");
  
  const newKey = {
    KeyId: `key-${Date.now()}`,
    AppId: matchedApp.AppId,
    KeyValue: `ak_live_${Math.random().toString(36).substring(2, 12)}${Math.random().toString(36).substring(2, 12)}...`,
    Description: desc || (isAr ? "مفتاح API تم توليده تلقائياً" : "Auto-generated API key"),
    Status: "Active",
    ExpiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  };

  const auditEntry = {
    AuditId: state.auditLogs.length + 10001,
    UserId: state.currentUser.UserId,
    EntityName: "ApiCenter",
    Action: "CREATE_KEY",
    IPAddress: "127.0.0.1",
    CreatedAt: new Date().toISOString(),
    Description: `توليد مفتاح وصول API جديد للتطبيق: ${matchedApp.Name}`
  };

  stateManager.setState({
    apiKeys: [...state.apiKeys, newKey],
    auditLogs: [auditEntry, ...state.auditLogs]
  });

  window.Dialogs.alert(isAr ? "تم توليد مفتاح الـ API الفعال بنجاح!" : "API Key generated successfully!", 'success');
  renderKeysTab(isAr);
}

async function revokeKey(keyId, isAr) {
  const ok = await window.Dialogs.confirm(isAr ? "هل أنت متأكد من رغبتك في سحب وإلغاء مفتاح الـ API هذا؟" : "Confirm revoking this API key secret?");
  if (!ok) return;
  const state = stateManager.getState();
  const remaining = state.apiKeys.filter(k => k.KeyId !== keyId);

  const auditEntry = {
    AuditId: state.auditLogs.length + 10001,
    UserId: state.currentUser.UserId,
    EntityName: "ApiCenter",
    Action: "REVOKE_KEY",
    IPAddress: "127.0.0.1",
    CreatedAt: new Date().toISOString(),
    Description: `سحب وإبطال مفتاح وصول API ذو المعرف ${keyId}`
  };

  stateManager.setState({
    apiKeys: remaining,
    auditLogs: [auditEntry, ...state.auditLogs]
  });

  window.Dialogs.alert(isAr ? "تم إبطال مفتاح الوصول بنجاح!" : "API key revoked successfully!", 'success');
  renderKeysTab(isAr);
}

/* ==========================================
   TAB 3: WEBHOOKS
   ========================================== */
function renderWebhooksTab(isAr) {
  const contentEl = document.getElementById("api-tab-content");
  if (!contentEl) return;

  const state = stateManager.getState();
  const webhooks = state.apiWebhooks || [];

  if (webhooks.length === 0) {
    contentEl.innerHTML = `<div class="p-8 text-center text-slate-400">${isAr ? 'لا توجد قنوات Webhooks مستهدفة.' : 'No webhooks registered.'}</div>`;
    return;
  }

  contentEl.innerHTML = `
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'الحدث المشترك فيه' : 'Subscribed Event'}</th>
              <th class="p-3.5">${isAr ? 'رابط مستقبل Payload URL' : 'Payload Endpoint URL'}</th>
              <th class="p-3.5">${isAr ? 'سر التوقيع (Signing Secret)' : 'Signing Secret'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/50 text-slate-700 dark:text-gray-200">
            ${webhooks.map(wh => {
              const statusClass = wh.Status === 'Active' ? 'bg-success/10 text-success border-success/10' : 'bg-slate-100 text-slate-400 dark:bg-darkbg-900/60 dark:text-gray-400';
              return `
                <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30">
                  <td class="p-3 font-semibold text-brand-600 dark:text-brand-400">${wh.Event}</td>
                  <td class="p-3 font-mono text-[11px] text-slate-500">${wh.PayloadUrl}</td>
                  <td class="p-3 font-mono text-[11px] text-slate-400">${wh.Secret}</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold border ${statusClass}">${wh.Status}</span></td>
                  <td class="p-3 text-center">
                    <div class="flex justify-center gap-2">
                      <button class="edit-wh-btn text-brand-500 font-semibold text-[11px]" data-id="${wh.WebhookId}">${isAr ? 'تعديل' : 'Edit'}</button>
                      <button class="delete-wh-btn text-danger font-semibold text-[11px]" data-id="${wh.WebhookId}">${isAr ? 'حذف' : 'Delete'}</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  contentEl.querySelectorAll(".edit-wh-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      openWebhookModal(id, isAr);
    });
  });

  contentEl.querySelectorAll(".delete-wh-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      deleteWebhook(id, isAr);
    });
  });
}

function deleteWebhook(whId, isAr) {
  if (!confirm(isAr ? "هل أنت متأكد من حذف وإلغاء هذا الـ Webhook؟" : "Confirm deleting this webhook pipeline?")) return;
  const state = stateManager.getState();
  const remaining = state.apiWebhooks.filter(w => w.WebhookId !== whId);

  const auditEntry = {
    AuditId: state.auditLogs.length + 10001,
    UserId: state.currentUser.UserId,
    EntityName: "ApiCenter",
    Action: "DELETE_WEBHOOK",
    IPAddress: "127.0.0.1",
    CreatedAt: new Date().toISOString(),
    Description: `حذف خط Webhook ذو المعرف ${whId}`
  };

  stateManager.setState({
    apiWebhooks: remaining,
    auditLogs: [auditEntry, ...state.auditLogs]
  });

  alert(isAr ? "تم حذف الـ Webhook بنجاح!" : "Webhook deleted successfully!");
  renderWebhooksTab(isAr);
}

/* ==========================================
   TAB 4: MONITORING & ANALYTICS
   ========================================== */
function renderMonitoringTab(isAr) {
  const contentEl = document.getElementById("api-tab-content");
  if (!contentEl) return;

  const state = stateManager.getState();
  const logs = state.apiLogs || [];

  contentEl.innerHTML = `
    <!-- API Analytics metric indicators -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-600">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي الطلبات (24 ساعة)' : 'API Requests (24h)'}</span>
        <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">8,420</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-success">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'معدل النجاح' : 'Success API Rate'}</span>
        <span class="text-lg font-extrabold text-success">99.4%</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-warning">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'متوسط سرعة الاستجابة' : 'Avg Latency'}</span>
        <span class="text-lg font-extrabold text-warning">24 ms</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-danger">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'تجاوزات معدل الطلب (Rate Limit)' : 'Rate Limit Breaches'}</span>
        <span class="text-lg font-extrabold text-danger">3</span>
      </div>
    </div>

    <!-- Live Request Logs table -->
    <div class="glass-card space-y-4">
      <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
          <i data-lucide="activity" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'سجل طلبات الربط البرمجي المباشرة' : 'Live API Requests Stream'}</span>
        </h4>
        <span class="text-[9px] text-slate-400 font-mono">Real-time gateway tracking</span>
      </div>

      <div class="overflow-x-auto rounded-xl border border-gray-100 dark:border-darkbg-700/60">
        <table class="w-full text-left border-collapse text-xs">
          <thead>
            <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-bold uppercase border-b border-gray-100 dark:border-darkbg-700">
              <th class="p-3 text-[10px]">${isAr ? 'العملية (Method)' : 'Method'}</th>
              <th class="p-3 text-[10px]">${isAr ? 'المسار (Path)' : 'API Endpoint'}</th>
              <th class="p-3 text-[10px]">${isAr ? 'كود الحالة (Status)' : 'Status'}</th>
              <th class="p-3 text-[10px]">${isAr ? 'مصدر الـ IP' : 'Origin IP'}</th>
              <th class="p-3 text-[10px]">${isAr ? 'سرعة الرد' : 'Latency'}</th>
              <th class="p-3 text-[10px]">${isAr ? 'التوقيت' : 'Time'}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/50 text-slate-700 dark:text-gray-200">
            ${logs.map(log => {
              const statusColor = log.StatusCode >= 200 && log.StatusCode < 300 ? 'text-success font-bold' : log.StatusCode === 429 ? 'text-warning font-bold' : 'text-danger font-bold';
              const methodColor = log.Method === 'POST' ? 'text-brand-500' : 'text-slate-500';
              return `
                <tr class="hover:bg-slate-50/50 dark:hover:bg-darkbg-900/20">
                  <td class="p-3 font-bold ${methodColor}">${log.Method}</td>
                  <td class="p-3 font-mono font-medium text-slate-500">${log.Path}</td>
                  <td class="p-3 font-mono ${statusColor}">${log.StatusCode}</td>
                  <td class="p-3 font-mono text-slate-500">${log.ClientIp}</td>
                  <td class="p-3 font-mono text-slate-500">${log.LatencyMs} ms</td>
                  <td class="p-3 text-slate-400 font-mono text-[10px]">${log.Timestamp}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ==========================================
   TAB 5: SWAGGER API DOCS
   ========================================== */
function renderDocsTab(isAr) {
  const contentEl = document.getElementById("api-tab-content");
  if (!contentEl) return;

  contentEl.innerHTML = `
    <div class="glass-card space-y-6">
      <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
          <i data-lucide="book-open" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'دليل مطوري الربط البرمجي ومحاكي Swagger' : 'Interactive Swagger Specification & Endpoint Simulator'}</span>
        </h4>
        <span class="px-2 py-0.5 bg-brand-600/10 text-brand-600 dark:text-brand-400 rounded text-[9px] font-mono font-bold">OpenAPI 3.0</span>
      </div>

      <!-- Endpoint Expandable Cards -->
      <div class="space-y-4">
        <!-- Endpoint 1 -->
        <div class="border border-success/20 rounded-xl overflow-hidden">
          <div class="bg-success/5 p-3 flex items-center justify-between cursor-pointer endpoint-header">
            <div class="flex items-center gap-3">
              <span class="px-2 py-1 bg-success text-white text-[10px] font-bold rounded">GET</span>
              <span class="font-mono text-xs font-bold text-slate-800 dark:text-gray-200">/api/v1/products</span>
              <span class="text-[10px] text-slate-500">${isAr ? 'استرجاع قائمة كافة المنتجات والأسمدة واللقاحات المتوفرة' : 'Retrieve catalog list of seeds, fertilizers and vaccines'}</span>
            </div>
            <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400"></i>
          </div>
          <div class="p-4 bg-slate-50/50 dark:bg-darkbg-900 border-t border-success/10 hidden endpoint-details space-y-4 text-xs">
            <div class="space-y-2">
              <span class="font-bold text-slate-800 dark:text-gray-200 block">${isAr ? 'المعاملات المقبولة (Query Parameters):' : 'Query Parameters:'}</span>
              <div class="font-mono text-[10px] text-slate-500">
                <span class="font-bold">category</span> (string) - ${isAr ? 'فلترة حسب معرف الفئة' : 'Filter by category name/ID'}<br>
                <span class="font-bold">minStock</span> (boolean) - ${isAr ? 'عرض فقط البنود منخفضة المخزون' : 'Filter low stock items'}
              </div>
            </div>
            <div class="space-y-2">
              <span class="font-bold text-slate-800 dark:text-gray-200 block">${isAr ? 'استجابة النجاح (Response Sample 200 OK):' : 'Response Sample 200 OK:'}</span>
              <pre class="p-3 bg-slate-900 text-green-400 font-mono text-[10px] rounded-xl overflow-x-auto">
[
  {
    "ProductId": "p101",
    "Name": "سماد مركب NPK ذوبان سريع 20-20-20",
    "SKU": "AGRI-NPK-20-20",
    "SalePrice": 120.00,
    "Quantity": 145.0
  }
]</pre>
            </div>
          </div>
        </div>

        <!-- Endpoint 2 -->
        <div class="border border-brand-500/20 rounded-xl overflow-hidden">
          <div class="bg-brand-500/5 p-3 flex items-center justify-between cursor-pointer endpoint-header">
            <div class="flex items-center gap-3">
              <span class="px-2 py-1 bg-brand-600 text-white text-[10px] font-bold rounded">POST</span>
              <span class="font-mono text-xs font-bold text-slate-800 dark:text-gray-200">/api/v1/orders</span>
              <span class="text-[10px] text-slate-500">${isAr ? 'إنشاء طلب شراء مبيعات جديد للمزارع' : 'Create new sales/procurement order'}</span>
            </div>
            <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400"></i>
          </div>
          <div class="p-4 bg-slate-50/50 dark:bg-darkbg-900 border-t border-brand-500/10 hidden endpoint-details space-y-4 text-xs">
            <div class="space-y-2">
              <span class="font-bold text-slate-800 dark:text-gray-200 block">${isAr ? 'جسم الطلب (Request Body JSON):' : 'Request Body JSON:'}</span>
              <pre class="p-3 bg-slate-900 text-blue-400 font-mono text-[10px] rounded-xl overflow-x-auto">
{
  "CustomerName": "مزرعة الوفاء",
  "TotalAmount": 8500.00,
  "Items": [
    { "ProductName": "بذور طماطم هجين F1", "Quantity": 20 }
  ]
}</pre>
            </div>
            <div class="space-y-2">
              <span class="font-bold text-slate-800 dark:text-gray-200 block">${isAr ? 'استجابة النجاح (Response Sample 201 Created):' : 'Response Sample 201 Created:'}</span>
              <pre class="p-3 bg-slate-900 text-green-400 font-mono text-[10px] rounded-xl overflow-x-auto">
{
  "OrderId": "1005",
  "Status": "Created",
  "Message": "Order registered successfully into AgriVet ERP ledger."
}</pre>
            </div>
          </div>
        </div>

      </div>
    </div>
  `;

  // Attach Swagger accordion action
  contentEl.querySelectorAll(".endpoint-header").forEach(hdr => {
    hdr.addEventListener("click", () => {
      const details = hdr.nextElementSibling;
      details.classList.toggle("hidden");
    });
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* ==========================================
   FORM MODALS CONFIGS
   ========================================== */
function setupModals(isAr) {
  // App modal configurations
  const appModal = document.getElementById("app-form-modal");
  const appForm = document.getElementById("app-form");
  const closeAppBtn = document.getElementById("close-app-modal");
  const cancelAppBtn = document.getElementById("cancel-app-modal");

  const closeAppModal = () => {
    appModal?.classList.add("hidden");
    appForm?.reset();
    editingAppId = null;
  };

  closeAppBtn?.addEventListener("click", closeAppModal);
  cancelAppBtn?.addEventListener("click", closeAppModal);

  appForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(appForm);
    const name = formData.get("name");
    const clientId = formData.get("clientId");
    const scope = formData.get("scope");
    const status = formData.get("status");

    const state = stateManager.getState();
    const apps = [...state.apiApps];

    if (editingAppId) {
      // Edit app
      const updated = apps.map(a => {
        if (a.AppId === editingAppId) {
          return { ...a, Name: name, ClientId: clientId, Scope: scope, Status: status };
        }
        return a;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "ApiCenter",
        Action: "UPDATE_APP",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تحديث بيانات التطبيق المتصل: ${name}`
      };

      stateManager.setState({
        apiApps: updated,
        auditLogs: [auditEntry, ...state.auditLogs]
      });
      alert(isAr ? "تم تحديث بيانات التطبيق المتصل بنجاح!" : "Client application updated successfully!");
    } else {
      // Add app
      const newApp = {
        AppId: `app-${apps.length + 1}`,
        Name: name,
        ClientId: clientId,
        Scope: scope,
        Status: status,
        CreatedAt: new Date().toISOString().split('T')[0]
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "ApiCenter",
        Action: "CREATE_APP",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تسجيل وترخيص تطبيق متصل جديد: ${name}`
      };

      stateManager.setState({
        apiApps: [...apps, newApp],
        auditLogs: [auditEntry, ...state.auditLogs]
      });
      alert(isAr ? "تم تسجيل التطبيق بنجاح بالمنصة!" : "Client app registered successfully!");
    }

    closeAppModal();
    renderAppsTab(isAr);
  });

  // Webhook modal configurations
  const whModal = document.getElementById("webhook-form-modal");
  const whForm = document.getElementById("webhook-form");
  const closeWhBtn = document.getElementById("close-webhook-modal");
  const cancelWhBtn = document.getElementById("cancel-webhook-modal");

  const closeWhModal = () => {
    whModal?.classList.add("hidden");
    whForm?.reset();
    editingWebhookId = null;
  };

  closeWhBtn?.addEventListener("click", closeWhModal);
  cancelWhBtn?.addEventListener("click", closeWhModal);

  whForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(whForm);
    const event = formData.get("event");
    const payloadUrl = formData.get("payloadUrl");
    const secret = formData.get("secret");
    const status = formData.get("status");

    const state = stateManager.getState();
    const webhooks = [...state.apiWebhooks];

    if (editingWebhookId) {
      // Edit webhook
      const updated = webhooks.map(w => {
        if (w.WebhookId === editingWebhookId) {
          return { ...w, Event: event, PayloadUrl: payloadUrl, Secret: secret, Status: status };
        }
        return w;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "ApiCenter",
        Action: "UPDATE_WEBHOOK",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل رابط مستقبل Webhook للحدث: ${event}`
      };

      stateManager.setState({
        apiWebhooks: updated,
        auditLogs: [auditEntry, ...state.auditLogs]
      });
      alert(isAr ? "تم تحديث الـ Webhook بنجاح!" : "Webhook endpoint updated successfully!");
    } else {
      // Add webhook
      const newWh = {
        WebhookId: `wh-${webhooks.length + 1}`,
        Event: event,
        PayloadUrl: payloadUrl,
        Secret: secret,
        Status: status
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "ApiCenter",
        Action: "CREATE_WEBHOOK",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إنشاء خط Webhook جديد للحدث: ${event}`
      };

      stateManager.setState({
        apiWebhooks: [...webhooks, newWh],
        auditLogs: [auditEntry, ...state.auditLogs]
      });
      alert(isAr ? "تم تسجيل الـ Webhook بنجاح!" : "Webhook registered successfully!");
    }

    closeWhModal();
    renderWebhooksTab(isAr);
  });
}

function openAppModal(appId, isAr) {
  const modal = document.getElementById("app-form-modal");
  const form = document.getElementById("app-form");
  if (!modal || !form) return;

  editingAppId = appId;
  if (appId) {
    const state = stateManager.getState();
    const app = state.apiApps.find(a => a.AppId === appId);
    if (!app) return;

    document.getElementById("app-modal-title").textContent = isAr ? `تعديل التطبيق: ${app.Name}` : `Edit Client Application: ${app.Name}`;
    form.elements["appId"].value = app.AppId;
    form.elements["name"].value = app.Name;
    form.elements["clientId"].value = app.ClientId;
    form.elements["scope"].value = app.Scope;
    form.elements["status"].value = app.Status;
  } else {
    document.getElementById("app-modal-title").textContent = isAr ? 'تسجيل تطبيق خارجي جديد' : 'Register New API Client App';
    form.reset();
    form.elements["appId"].value = "";
  }

  modal.classList.remove("hidden");
}

function openWebhookModal(whId, isAr) {
  const modal = document.getElementById("webhook-form-modal");
  const form = document.getElementById("webhook-form");
  if (!modal || !form) return;

  editingWebhookId = whId;
  if (whId) {
    const state = stateManager.getState();
    const wh = state.apiWebhooks.find(w => w.WebhookId === whId);
    if (!wh) return;

    document.getElementById("webhook-modal-title").textContent = isAr ? `تعديل مستقبل Webhook: ${wh.Event}` : `Edit Webhook: ${wh.Event}`;
    form.elements["webhookId"].value = wh.WebhookId;
    form.elements["event"].value = wh.Event;
    form.elements["payloadUrl"].value = wh.PayloadUrl;
    form.elements["secret"].value = wh.Secret;
    form.elements["status"].value = wh.Status;
  } else {
    document.getElementById("webhook-modal-title").textContent = isAr ? 'إضافة رابط Webhook جديد' : 'Add Webhook Endpoint Receiver';
    form.reset();
    form.elements["webhookId"].value = "";
    form.elements["secret"].value = `whsec_${Math.random().toString(36).substring(2, 12)}`;
  }

  modal.classList.remove("hidden");
}
