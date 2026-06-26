/* Notification Center Page Module (notifications.js) with Rules Engine, Quiet Hours Simulator, templates manager and Delivery Logs */

import { stateManager } from '../js/state.js';

let activeTab = 'logs'; // 'logs', 'rules', 'templates', 'quiet'
let editingRuleId = null;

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
            <i data-lucide="bell-ring" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'مركز الإشعارات والربط المتعدد' : 'Notification Center & Channels Routing'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'محرك إرسال الإشعارات التلقائي عبر الرسائل القصيرة، البريد الإلكتروني، وتطبيق WhatsApp مع جدولة ساعات الهدوء والتحكم في القوالب.' : 'Automated multi-channel notifications router (SMS, Email, Push, WhatsApp) with quiet hours rules and templates builder.'}
          </p>
        </div>
        
        <div class="flex items-center gap-2.5">
          <button id="create-new-rule-btn" class="hidden px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 font-bold">
            <i data-lucide="plus-circle" class="w-4 h-4"></i>
            <span>${isAr ? 'إضافة قاعدة إرسال جديدة' : 'New Router Rule'}</span>
          </button>
        </div>
      </div>

      <!-- Tab Navigation -->
      <div class="flex border-b border-gray-100 dark:border-darkbg-700/80 overflow-x-auto gap-2">
        <button id="tab-btn-logs" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="history" class="w-4 h-4"></i>
          <span>${isAr ? 'سجل عمليات الإرسال' : 'Delivery Logs Stream'}</span>
        </button>
        <button id="tab-btn-rules" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="sliders" class="w-4 h-4"></i>
          <span>${isAr ? 'قواعد التوجيه والتشغيل' : 'Rules & Triggers Engine'}</span>
        </button>
        <button id="tab-btn-templates" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="file-text" class="w-4 h-4"></i>
          <span>${isAr ? 'قوالب الرسائل والفئات' : 'Priority & Templates'}</span>
        </button>
        <button id="tab-btn-quiet" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="moon" class="w-4 h-4"></i>
          <span>${isAr ? 'ساعات الهدوء والتحكم' : 'Quiet Hours & Simulator'}</span>
        </button>
      </div>

      <!-- Tab Content Area -->
      <div id="notifications-tab-content" class="space-y-6"></div>

      <!-- Modal for Creating/Editing Rule -->
      <div id="rule-form-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 id="rule-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
            <button id="close-rule-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          
          <form id="rule-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
            <input type="hidden" name="ruleId">
            
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'اسم الحدث / التنبيه *' : 'Event / Alert Name *'}</label>
              <input type="text" name="event" required class="form-input text-xs" placeholder="${isAr ? 'مثال: تنبيه انخفاض المخزون' : 'e.g. Low Stock Alert'}">
            </div>

            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'شرط التفعيل التلقائي (Trigger) *' : 'Trigger Condition *'}</label>
              <select name="trigger" class="form-input text-xs">
                <option value="Stock < MinLevel">${isAr ? 'كمية المخزون أقل من حد الأمان (Stock < MinLevel)' : 'Stock Level < Safety Margin (Stock < MinLevel)'}</option>
                <option value="New Invoice">${isAr ? 'إصدار فاتورة مبيعات جديدة (New Invoice)' : 'New Sales Invoice Generated (New Invoice)'}</option>
                <option value="Failed Shipment">${isAr ? 'فشل أو تأخر تسليم الشحنة (Failed Shipment)' : 'Shipment Delayed or Failed (Failed Shipment)'}</option>
                <option value="Critical Temp Anomaly">${isAr ? 'شذوذ درجة حرارة الحظيرة / المستودع' : 'Critical Barn/Warehouse Temp Anomaly'}</option>
                <option value="New Animal Case">${isAr ? 'تسجيل حالة مرضية لحيوان (New Animal Case)' : 'New Veterinary Clinical Case (New Animal Case)'}</option>
              </select>
            </div>

            <div class="space-y-1.5">
              <label class="font-medium text-slate-500">${isAr ? 'قنوات التوجيه والارسال النشطة (اختر متعدد) *' : 'Active Routing Channels (Select Multiple) *'}</label>
              <div class="grid grid-cols-2 gap-2 p-3 bg-slate-50 dark:bg-darkbg-900 rounded-xl border border-gray-100 dark:border-darkbg-700/60 font-medium text-slate-700 dark:text-gray-200">
                <label class="flex items-center gap-2 cursor-pointer py-1">
                  <input type="checkbox" name="channels" value="Email" class="rounded text-brand-600 focus:ring-brand-500 w-4 h-4">
                  <span>${isAr ? 'البريد الإلكتروني (Email)' : 'Email'}</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer py-1">
                  <input type="checkbox" name="channels" value="SMS" class="rounded text-brand-600 focus:ring-brand-500 w-4 h-4">
                  <span>${isAr ? 'رسائل قصيرة (SMS)' : 'SMS Message'}</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer py-1">
                  <input type="checkbox" name="channels" value="Push" class="rounded text-brand-600 focus:ring-brand-500 w-4 h-4">
                  <span>${isAr ? 'إشعارات المتصفح الذكية (Push)' : 'Web App Push'}</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer py-1">
                  <input type="checkbox" name="channels" value="WhatsApp" class="rounded text-brand-600 focus:ring-brand-500 w-4 h-4">
                  <span>${isAr ? 'الواتس آب للأعمال (WhatsApp)' : 'WhatsApp Business'}</span>
                </label>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'مستوى الأولوية والخطورة' : 'Priority Level'}</label>
                <select name="priority" class="form-input text-xs">
                  <option value="High">${isAr ? 'مرتفع جداً (حرج)' : 'High (Critical)'}</option>
                  <option value="Medium">${isAr ? 'متوسط الأهمية' : 'Medium Priority'}</option>
                  <option value="Low">${isAr ? 'منخفض (تنبيه عادي)' : 'Low Alert'}</option>
                </select>
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'حالة القاعدة' : 'Rule Status'}</label>
                <select name="active" class="form-input text-xs">
                  <option value="true">${isAr ? 'نشطة وتعمل' : 'Active Routing'}</option>
                  <option value="false">${isAr ? 'معطلة مؤقتاً' : 'Muted / Disabled'}</option>
                </select>
              </div>
            </div>

            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-rule-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ القاعدة' : 'Save Rule'}</button>
            </div>
          </form>
        </div>
      </div>

    </div>
  `;

  initTabsLogic(isAr);
}

function initTabsLogic(isAr) {
  const createBtn = document.getElementById("create-new-rule-btn");

  const switchTab = (tabName) => {
    activeTab = tabName;

    // Remove active styles from all tabs
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.classList.remove("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
      btn.classList.add("border-transparent", "text-slate-500", "dark:text-gray-400");
    });

    // Add active styles to clicked tab
    const activeBtn = document.getElementById(`tab-btn-${tabName}`);
    if (activeBtn) {
      activeBtn.classList.add("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
      activeBtn.classList.remove("border-transparent", "text-slate-500", "dark:text-gray-400");
    }

    // Toggle creation button visibility (only show on rules tab)
    if (activeTab === 'rules') {
      createBtn?.classList.remove("hidden");
    } else {
      createBtn?.classList.add("hidden");
    }

    // Render corresponding sub-layout
    if (activeTab === 'logs') {
      renderLogsTab(isAr);
    } else if (activeTab === 'rules') {
      renderRulesTab(isAr);
    } else if (activeTab === 'templates') {
      renderTemplatesTab(isAr);
    } else if (activeTab === 'quiet') {
      renderQuietTab(isAr);
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // Bind click events
  document.getElementById("tab-btn-logs")?.addEventListener("click", () => switchTab('logs'));
  document.getElementById("tab-btn-rules")?.addEventListener("click", () => switchTab('rules'));
  document.getElementById("tab-btn-templates")?.addEventListener("click", () => switchTab('templates'));
  document.getElementById("tab-btn-quiet")?.addEventListener("click", () => switchTab('quiet'));

  // Trigger default active tab
  switchTab(activeTab);

  // Setup Modals and general triggers
  setupRuleModal(isAr);
}

/* ==========================================
   TAB 1: DELIVERY LOGS STREAM
   ========================================== */
function renderLogsTab(isAr) {
  const contentEl = document.getElementById("notifications-tab-content");
  if (!contentEl) return;

  const state = stateManager.getState();
  const logs = state.notificationLogs || [];

  // Metrics counts
  const totalSent = logs.length;
  const delivered = logs.filter(l => l.Status === 'Delivered' || l.Status === 'Sent').length;
  const failed = logs.filter(l => l.Status === 'Failed').length;
  const rate = totalSent > 0 ? ((delivered / totalSent) * 100).toFixed(1) : "100";

  contentEl.innerHTML = `
    <!-- Top metrics scorecard -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-600">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي رسائل التوجيه' : 'Total Notifications'}</span>
        <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${totalSent}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-success">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'معدل تسليم القنوات' : 'Success Delivery Rate'}</span>
        <span class="text-lg font-extrabold text-success">${rate}%</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-danger">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'فشل تسليم SMS / بريد' : 'Failed Deliveries'}</span>
        <span class="text-lg font-extrabold text-danger">${failed}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-warning">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'رسائل ساعات الهدوء' : 'Quiet Hours Blocked'}</span>
        <span class="text-lg font-extrabold text-warning">${localStorage.getItem('quiet_blocked_count') || 0}</span>
      </div>
    </div>

    <!-- Filters & Table Panel -->
    <div class="glass-card space-y-4">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
          <i data-lucide="activity" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'مراقبة قنوات الإرسال المباشرة' : 'Live Multi-Channel Delivery Stream'}</span>
        </h4>
        
        <div class="flex flex-wrap items-center gap-2">
          <input type="text" id="log-search" class="px-3 py-1.5 text-[11px] bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium w-44" placeholder="${isAr ? 'بحث بالرسالة أو المستقبل...' : 'Search message, target...'}">
          
          <select id="log-channel-filter" class="px-2 py-1.5 text-[11px] bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium">
            <option value="">${isAr ? 'كل القنوات' : 'All Channels'}</option>
            <option value="Email">Email</option>
            <option value="SMS">SMS</option>
            <option value="Push">Push</option>
            <option value="WhatsApp">WhatsApp</option>
          </select>
          
          <select id="log-status-filter" class="px-2 py-1.5 text-[11px] bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium">
            <option value="">${isAr ? 'كل الحالات' : 'All Statuses'}</option>
            <option value="Delivered">${isAr ? 'تم التسليم' : 'Delivered'}</option>
            <option value="Sent">${isAr ? 'تم الإرسال للمزود' : 'Sent/Pending Gateway'}</option>
            <option value="Failed">${isAr ? 'فشلت العملية' : 'Failed'}</option>
          </select>
        </div>
      </div>

      <!-- Logs Table -->
      <div class="overflow-x-auto rounded-xl border border-gray-100 dark:border-darkbg-700/60">
        <table class="w-full text-left border-collapse text-xs">
          <thead>
            <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-bold uppercase border-b border-gray-100 dark:border-darkbg-700">
              <th class="p-3 text-[10px]">${isAr ? 'نوع الحدث' : 'Event'}</th>
              <th class="p-3 text-[10px]">${isAr ? 'القناة' : 'Channel'}</th>
              <th class="p-3 text-[10px]">${isAr ? 'المستلم' : 'Recipient'}</th>
              <th class="p-3 text-[10px]">${isAr ? 'محتوى التنبيه' : 'Alert Message'}</th>
              <th class="p-3 text-[10px]">${isAr ? 'التاريخ والوقت' : 'Timestamp'}</th>
              <th class="p-3 text-[10px]">${isAr ? 'حالة الإرسال' : 'Status'}</th>
              <th class="p-3 text-[10px] text-right">${isAr ? 'خيارات' : 'Action'}</th>
            </tr>
          </thead>
          <tbody id="logs-tbody">
            <!-- Loaded dynamically -->
          </tbody>
        </table>
      </div>
    </div>
  `;

  renderFilteredLogs(isAr);

  // Bind log filters
  document.getElementById("log-search")?.addEventListener("input", () => renderFilteredLogs(isAr));
  document.getElementById("log-channel-filter")?.addEventListener("change", () => renderFilteredLogs(isAr));
  document.getElementById("log-status-filter")?.addEventListener("change", () => renderFilteredLogs(isAr));
}

function renderFilteredLogs(isAr) {
  const tbody = document.getElementById("logs-tbody");
  if (!tbody) return;

  const state = stateManager.getState();
  const logs = state.notificationLogs || [];

  const query = document.getElementById("log-search")?.value.toLowerCase() || "";
  const channelFilter = document.getElementById("log-channel-filter")?.value || "";
  const statusFilter = document.getElementById("log-status-filter")?.value || "";

  const filtered = logs.filter(log => {
    const matchesQuery = log.Message.toLowerCase().includes(query) || 
                         log.Target.toLowerCase().includes(query) || 
                         log.Event.toLowerCase().includes(query);
    const matchesChannel = !channelFilter || log.Channel === channelFilter;
    const matchesStatus = !statusFilter || log.Status === statusFilter;
    return matchesQuery && matchesChannel && matchesStatus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="p-8 text-center text-slate-400">
          ${isAr ? 'لا يوجد سجلات مطابقة للبحث أو الفلترة.' : 'No notification logs match active search/filters.'}
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(log => {
    let statusClass = "bg-slate-100 text-slate-500";
    if (log.Status === 'Delivered') statusClass = "bg-success/10 text-success border-success/10";
    else if (log.Status === 'Sent') statusClass = "bg-brand-600/10 text-brand-500 border-brand-500/10";
    else if (log.Status === 'Failed') statusClass = "bg-danger/10 text-danger border-danger/10";

    let channelIcon = "mail";
    if (log.Channel === 'SMS') channelIcon = "smartphone";
    else if (log.Channel === 'Push') channelIcon = "bell";
    else if (log.Channel === 'WhatsApp') channelIcon = "message-circle";

    return `
      <tr class="border-b border-gray-100 dark:border-darkbg-700/60 hover:bg-slate-50/50 dark:hover:bg-darkbg-900/20 transition-all text-slate-700 dark:text-gray-200">
        <td class="p-3 font-semibold">${log.Event}</td>
        <td class="p-3">
          <span class="flex items-center gap-1.5 font-medium text-slate-700 dark:text-gray-300">
            <i data-lucide="${channelIcon}" class="w-3.5 h-3.5"></i>
            <span>${log.Channel}</span>
          </span>
        </td>
        <td class="p-3 font-mono font-medium text-slate-500">${log.Target}</td>
        <td class="p-3 text-slate-600 dark:text-gray-300 max-w-xs truncate" title="${log.Message}">${log.Message}</td>
        <td class="p-3 text-slate-400 font-mono text-[10px]">${log.Date}</td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded text-[9px] font-bold border ${statusClass}">${log.Status}</span>
        </td>
        <td class="p-3 text-right">
          <button class="resend-log-btn text-[10px] font-bold px-2 py-1 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 text-slate-700 dark:text-gray-200 rounded-lg shadow-sm" data-id="${log.LogId}">
            ${isAr ? 'إعادة الإرسال' : 'Retry'}
          </button>
        </td>
      </tr>
    `;
  }).join("");

  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Attach resend events
  tbody.querySelectorAll(".resend-log-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const logId = btn.getAttribute("data-id");
      const targetLog = logs.find(l => l.LogId === logId);
      if (!targetLog) return;

      // Simulate a quick api dispatch spinner
      btn.innerHTML = `<span class="inline-block animate-spin mr-1">🔄</span> ${isAr ? 'جاري...' : 'Retrying...'}`;
      btn.disabled = true;

      setTimeout(() => {
        // Success simulation
        const updatedLogs = logs.map(l => {
          if (l.LogId === logId) {
            return { ...l, Status: 'Delivered', Date: new Date().toISOString().replace('T', ' ').slice(0, 16) };
          }
          return l;
        });

        // Add audit trail entry
        const state = stateManager.getState();
        const auditEntry = {
          AuditId: state.auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "NotificationCenter",
          Action: "RETRY_DISPATCH",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `إعادة إرسال وتوجيه إشعار (${targetLog.Event}) بنجاح إلى المستلم ${targetLog.Target} عبر قناة ${targetLog.Channel}`
        };

        stateManager.setState({
          notificationLogs: updatedLogs,
          auditLogs: [auditEntry, ...state.auditLogs]
        });

        alert(isAr ? "تم إعادة إرسال التنبيه بنجاح وتحديث حالة التسليم!" : "Notification successfully resent via gateway!");
        renderLogsTab(isAr);
      }, 1000);
    });
  });
}

/* ==========================================
   TAB 2: RULES & TRIGGERS ENGINE
   ========================================== */
function renderRulesTab(isAr) {
  const contentEl = document.getElementById("notifications-tab-content");
  if (!contentEl) return;

  const state = stateManager.getState();
  const rules = state.notificationRules || [];

  if (rules.length === 0) {
    contentEl.innerHTML = `
      <div class="glass-card p-12 text-center text-slate-400 space-y-4">
        <div class="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
          <i data-lucide="sliders" class="w-6 h-6"></i>
        </div>
        <p>${isAr ? 'لا توجد قواعد إرسال مدخلة حالياً.' : 'No notification routing rules found.'}</p>
      </div>
    `;
    return;
  }

  const rulesListHtml = rules.map(rule => {
    const channelsHtml = rule.Channels.map(ch => {
      let icon = "mail";
      if (ch === 'SMS') icon = "smartphone";
      else if (ch === 'Push') icon = "bell";
      else if (ch === 'WhatsApp') icon = "message-circle";
      return `
        <span class="flex items-center gap-1 bg-slate-100 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 px-2 py-0.5 rounded text-[10px] text-slate-600 dark:text-gray-300 font-medium">
          <i data-lucide="${icon}" class="w-3 h-3 text-brand-600"></i>
          <span>${ch}</span>
        </span>
      `;
    }).join("");

    return `
      <div class="glass-card border border-gray-100 dark:border-darkbg-700/60 p-5 space-y-4 flex flex-col justify-between hover:shadow-md transition-shadow">
        <div class="space-y-2">
          <div class="flex justify-between items-start">
            <h4 class="text-sm font-bold text-slate-800 dark:text-gray-100">${rule.Event}</h4>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" class="rule-active-toggle sr-only peer" data-id="${rule.RuleId}" ${rule.Active ? 'checked' : ''}>
              <div class="w-8 h-4.5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-brand-600"></div>
            </label>
          </div>
          
          <div class="space-y-1 text-slate-500">
            <div class="flex items-center gap-1.5">
              <span class="text-[10px] font-bold text-slate-400 uppercase">${isAr ? 'الشرط المالي/المخزني:' : 'Condition Rule:'}</span>
              <span class="font-mono text-xs text-brand-500 font-bold bg-brand-600/5 px-2 py-0.5 rounded">${rule.Trigger}</span>
            </div>
            <p class="text-[11px] leading-relaxed text-slate-400">
              ${isAr ? 'يقوم المحرك بفحص التغييرات للحدث تلقائياً وتوجيه المحتوى للقنوات المحددة.' : 'Engine checks dynamic field parameters for this trigger, mapping output.'}
            </p>
          </div>
        </div>

        <div class="space-y-3 pt-3 border-t border-gray-100 dark:border-darkbg-700/30">
          <div class="flex flex-wrap gap-1.5">
            ${channelsHtml}
          </div>
          
          <div class="flex justify-between items-center text-[10px]">
            <span class="px-2 py-0.5 rounded font-bold ${rule.Active ? 'bg-success/10 text-success' : 'bg-slate-100 dark:bg-darkbg-900 text-slate-500'}">
              ${rule.Active ? (isAr ? 'نشط' : 'Active') : (isAr ? 'معطل' : 'Muted')}
            </span>
            <div class="flex gap-2">
              <button class="edit-rule-btn font-semibold text-brand-500 hover:text-brand-600" data-id="${rule.RuleId}">
                ${isAr ? 'تعديل' : 'Edit'}
              </button>
              <button class="delete-rule-btn font-semibold text-danger hover:text-red-700" data-id="${rule.RuleId}">
                ${isAr ? 'حذف' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  contentEl.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${rulesListHtml}
    </div>
  `;

  // Attach events
  contentEl.querySelectorAll(".rule-active-toggle").forEach(toggle => {
    toggle.addEventListener("change", () => {
      const ruleId = toggle.getAttribute("data-id");
      const active = toggle.checked;
      toggleRuleStatus(ruleId, active, isAr);
    });
  });

  contentEl.querySelectorAll(".edit-rule-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const ruleId = btn.getAttribute("data-id");
      openRuleModal(ruleId, isAr);
    });
  });

  contentEl.querySelectorAll(".delete-rule-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const ruleId = btn.getAttribute("data-id");
      deleteRule(ruleId, isAr);
    });
  });
}

function toggleRuleStatus(ruleId, active, isAr) {
  const state = stateManager.getState();
  const rules = state.notificationRules || [];
  
  const updated = rules.map(r => {
    if (r.RuleId === ruleId) {
      return { ...r, Active: active };
    }
    return r;
  });

  const rule = rules.find(r => r.RuleId === ruleId);
  const eventName = rule ? rule.Event : ruleId;

  const auditEntry = {
    AuditId: state.auditLogs.length + 10001,
    UserId: state.currentUser.UserId,
    EntityName: "NotificationCenter",
    Action: active ? "ACTIVATE_RULE" : "DEACTIVATE_RULE",
    IPAddress: "127.0.0.1",
    CreatedAt: new Date().toISOString(),
    Description: `تغيير حالة قاعدة الإرسال (${eventName}) إلى ${active ? 'نشطة' : 'معطلة'}`
  };

  stateManager.setState({
    notificationRules: updated,
    auditLogs: [auditEntry, ...state.auditLogs]
  });

  // Small feedback alert
  const feedbackMsg = active 
    ? (isAr ? `تم تنشيط قاعدة الإرسال: ${eventName}` : `Activated rule: ${eventName}`)
    : (isAr ? `تم تعطيل قاعدة الإرسال: ${eventName}` : `Deactivated rule: ${eventName}`);
  alert(feedbackMsg);
}

function deleteRule(ruleId, isAr) {
  if (!confirm(isAr ? "هل أنت متأكد من حذف قاعدة التوجيه هذه نهائياً؟" : "Are you sure you want to delete this routing rule?")) return;

  const state = stateManager.getState();
  const rules = state.notificationRules || [];
  const target = rules.find(r => r.RuleId === ruleId);
  const remaining = rules.filter(r => r.RuleId !== ruleId);

  const auditEntry = {
    AuditId: state.auditLogs.length + 10001,
    UserId: state.currentUser.UserId,
    EntityName: "NotificationCenter",
    Action: "DELETE_RULE",
    IPAddress: "127.0.0.1",
    CreatedAt: new Date().toISOString(),
    Description: `حذف قاعدة الإرسال والتوجيه: ${target ? target.Event : ruleId}`
  };

  stateManager.setState({
    notificationRules: remaining,
    auditLogs: [auditEntry, ...state.auditLogs]
  });

  alert(isAr ? "تم حذف قاعدة الإرسال بنجاح!" : "Routing rule successfully removed!");
  renderRulesTab(isAr);
}

/* ==========================================
   TAB 3: PRIORITY & TEMPLATES
   ========================================== */
function renderTemplatesTab(isAr) {
  const contentEl = document.getElementById("notifications-tab-content");
  if (!contentEl) return;

  // Let's load templates from localStorage or fallback defaults
  const storedTemplates = localStorage.getItem('notification_templates');
  const templates = storedTemplates ? JSON.parse(storedTemplates) : {
    lowStock: {
      category: "Warehouse",
      priority: "Critical",
      message: "⚠️ [تنبيه مخزون حرج] المنتج {product_name} انخفض عن حد الأمان. المتبقي: {qty} {unit}."
    },
    newInvoice: {
      category: "Sales",
      priority: "Medium",
      message: "📄 [فاتورة جديدة] العميل {customer_name} أصدر فاتورة بقيمة {amount} ريال. رقم: {invoice_id}."
    },
    failedDelivery: {
      category: "Logistics",
      priority: "High",
      message: "🚨 [تنبيه اللوجستيات] شحنة الطلب {order_id} تواجه تأخراً. السائق: {driver_name}."
    },
    vetAlert: {
      category: "Veterinary",
      priority: "High",
      message: "🩺 [الملف البيطري] تم تعيين زيارة عاجلة للحظيرة رقم {stall_id} لحالة {case_detail}."
    }
  };

  contentEl.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- Left side: Manage Template fields -->
      <div class="glass-card space-y-6">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
          <i data-lucide="edit-3" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'تخصيص قوالب الإرسال النصية للذكاء الاصطناعي' : 'Customize Automated Messages Templates'}</span>
        </h4>

        <form id="templates-form" class="space-y-5 text-xs text-slate-700 dark:text-gray-200">
          <!-- Low Stock template card -->
          <div class="p-4 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl space-y-3">
            <div class="flex justify-between items-center">
              <span class="font-bold text-slate-800 dark:text-gray-100">${isAr ? 'قالب تنبيهات نفاد المخزون (Warehouse)' : 'Inventory Depletion Alert'}</span>
              <span class="px-2 py-0.5 rounded text-[8px] font-bold bg-danger/10 text-danger">${isAr ? 'أولوية: حرجة' : 'Priority: Critical'}</span>
            </div>
            <textarea id="temp-lowstock" class="form-input text-xs h-16 resize-none font-sans" required>${templates.lowStock.message}</textarea>
            <div class="text-[9px] text-slate-400 font-mono flex justify-between">
              <span>${isAr ? 'المتغيرات المتاحة: {product_name}, {qty}, {unit}' : 'Variables: {product_name}, {qty}, {unit}'}</span>
              <button type="button" class="preview-btn text-brand-500 font-bold" data-key="lowStock">${isAr ? 'معاينة النموذج' : 'Test Preview'}</button>
            </div>
          </div>

          <!-- New Invoice template card -->
          <div class="p-4 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl space-y-3">
            <div class="flex justify-between items-center">
              <span class="font-bold text-slate-800 dark:text-gray-100">${isAr ? 'قالب فواتير المبيعات الضريبية (Sales)' : 'Tax Invoice Generation'}</span>
              <span class="px-2 py-0.5 rounded text-[8px] font-bold bg-brand-600/10 text-brand-500">${isAr ? 'أولوية: متوسطة' : 'Priority: Medium'}</span>
            </div>
            <textarea id="temp-newinvoice" class="form-input text-xs h-16 resize-none font-sans" required>${templates.newInvoice.message}</textarea>
            <div class="text-[9px] text-slate-400 font-mono flex justify-between">
              <span>${isAr ? 'المتغيرات المتاحة: {customer_name}, {amount}, {invoice_id}' : 'Variables: {customer_name}, {amount}, {invoice_id}'}</span>
              <button type="button" class="preview-btn text-brand-500 font-bold" data-key="newInvoice">${isAr ? 'معاينة النموذج' : 'Test Preview'}</button>
            </div>
          </div>

          <!-- Failed delivery template card -->
          <div class="p-4 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl space-y-3">
            <div class="flex justify-between items-center">
              <span class="font-bold text-slate-800 dark:text-gray-100">${isAr ? 'قالب تعثر وتأخر الشحن (Logistics)' : 'Logistics Delay Alert'}</span>
              <span class="px-2 py-0.5 rounded text-[8px] font-bold bg-warning/10 text-warning">${isAr ? 'أولوية: عالية' : 'Priority: High'}</span>
            </div>
            <textarea id="temp-delivery" class="form-input text-xs h-16 resize-none font-sans" required>${templates.failedDelivery.message}</textarea>
            <div class="text-[9px] text-slate-400 font-mono flex justify-between">
              <span>${isAr ? 'المتغيرات المتاحة: {order_id}, {driver_name}' : 'Variables: {order_id}, {driver_name}'}</span>
              <button type="button" class="preview-btn text-brand-500 font-bold" data-key="failedDelivery">${isAr ? 'معاينة النموذج' : 'Test Preview'}</button>
            </div>
          </div>

          <button type="submit" class="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md transition-all">
            ${isAr ? 'حفظ كافة التعديلات للقوالب' : 'Save Templates Structure'}
          </button>
        </form>
      </div>

      <!-- Right side: Live Preview Simulator -->
      <div class="glass-card flex flex-col justify-between">
        <div class="space-y-4">
          <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
            <i data-lucide="eye" class="w-4 h-4 text-success"></i>
            <span>${isAr ? 'شاشة معاينة محاكاة قالب الإرسال النشط' : 'Live Render Simulator'}</span>
          </h4>
          
          <div class="p-6 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-2xl min-h-[160px] flex items-center justify-center relative">
            <div id="template-preview-area" class="text-xs font-medium text-slate-700 dark:text-gray-200 text-center leading-relaxed whitespace-pre-wrap max-w-sm">
              ${isAr ? 'اضغط على زر (معاينة النموذج) لعرض محاكاة الإرسال المترجم.' : 'Select (Test Preview) from the templates panel to see simulated render.'}
            </div>
            <span class="absolute top-2 right-2 text-[8px] text-slate-400 font-mono">SIMULATION PREVIEW</span>
          </div>
        </div>

        <div class="p-4 bg-brand-600/5 dark:bg-brand-600/10 border border-brand-500/10 rounded-xl space-y-2 mt-4 text-[11px] text-slate-500 leading-relaxed">
          <span class="font-bold text-slate-700 dark:text-gray-300 block">${isAr ? 'إرشادات نظام القوالب المتعددة:' : 'Template Engine Notes:'}</span>
          <p>
            ${isAr ? 'يقوم المترجم الديناميكي باستبدال العلامات المحصورة بالأقواس المجعدة {} ببيانات قاعدة البيانات عند التشغيل لتوجيه رسائل مخصصة لكل مزارع تلقائياً.' : 'The template compiler swaps custom curly bracket placeholder tags dynamically during message generation prior to gateway delivery.'}
          </p>
        </div>
      </div>

    </div>
  `;

  // Attach submit handler
  document.getElementById("templates-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const updated = {
      lowStock: { category: "Warehouse", priority: "Critical", message: document.getElementById("temp-lowstock").value },
      newInvoice: { category: "Sales", priority: "Medium", message: document.getElementById("temp-newinvoice").value },
      failedDelivery: { category: "Logistics", priority: "High", message: document.getElementById("temp-delivery").value },
      vetAlert: templates.vetAlert // preserve unmodified vet care template
    };

    localStorage.setItem('notification_templates', JSON.stringify(updated));

    // Log audit
    const state = stateManager.getState();
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "NotificationCenter",
      Action: "UPDATE_TEMPLATES",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: "تحديث قوالب الصياغة المخصصة لإشعارات المخازن والمبيعات واللوجستيات الذكية"
    };

    stateManager.setState({
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    alert(isAr ? "تم حفظ وتحديث قوالب الرسائل المخصصة بنجاح!" : "All customized templates saved successfully!");
  });

  // Attach preview listeners
  contentEl.querySelectorAll(".preview-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-key");
      const previewArea = document.getElementById("template-preview-area");
      if (!previewArea) return;

      if (key === 'lowStock') {
        const txt = document.getElementById("temp-lowstock").value;
        previewArea.textContent = txt
          .replace("{product_name}", isAr ? "سماد مركب NPK 20-20" : "NPK 20-20 Compound Fertilizer")
          .replace("{qty}", "14")
          .replace("{unit}", isAr ? "كيس" : "Bags");
      } else if (key === 'newInvoice') {
        const txt = document.getElementById("temp-newinvoice").value;
        previewArea.textContent = txt
          .replace("{customer_name}", isAr ? "مزرعة الراجحي للتنمية" : "Al Rajhi Agricultural Dev")
          .replace("{amount}", "8,500.00")
          .replace("{invoice_id}", "inv-2026-009");
      } else if (key === 'failedDelivery') {
        const txt = document.getElementById("temp-delivery").value;
        previewArea.textContent = txt
          .replace("{order_id}", "so-1002")
          .replace("{driver_name}", isAr ? "خالد الحربي" : "Khaled Al-Harbi");
      }
    });
  });
}

/* ==========================================
   TAB 4: QUIET HOURS & SIMULATOR
   ========================================== */
function renderQuietTab(isAr) {
  const contentEl = document.getElementById("notifications-tab-content");
  if (!contentEl) return;

  // Retrieve Quiet hours configuration
  const quietEnabled = localStorage.getItem('quiet_enabled') !== 'false';
  const startTime = localStorage.getItem('quiet_start') || '22:00';
  const endTime = localStorage.getItem('quiet_end') || '07:00';
  const timezone = localStorage.getItem('quiet_tz') || 'Asia/Riyadh';
  
  // Channels to mute during quiet hours
  const mutedChannels = JSON.parse(localStorage.getItem('quiet_muted_channels') || '["SMS", "WhatsApp"]');

  contentEl.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- Left side: Quiet Hours configs -->
      <div class="glass-card space-y-6">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
          <i data-lucide="settings" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'إعدادات معايير ساعات الهدوء والراحة' : 'Quiet Hours Routing Rules'}</span>
        </h4>

        <form id="quiet-form" class="space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <div class="flex justify-between items-center p-3 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl">
            <span class="font-bold">${isAr ? 'تفعيل ساعات الهدوء كقاعدة توجيه' : 'Enable System Quiet Hours Mute'}</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" id="quiet-toggle" class="sr-only peer" ${quietEnabled ? 'checked' : ''}>
              <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
            </label>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تبدأ من الساعة (مساءً) *' : 'Mute Start Time *'}</label>
              <input type="time" id="quiet-start-time" class="form-input text-xs font-mono" value="${startTime}">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تنتهي في الساعة (صباحاً) *' : 'Mute End Time *'}</label>
              <input type="time" id="quiet-end-time" class="form-input text-xs font-mono" value="${endTime}">
            </div>
          </div>

          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'النطاق الزمني والمنطقة (Timezone) *' : 'Active Corporation Timezone *'}</label>
            <select id="quiet-timezone" class="form-input text-xs font-semibold">
              <option value="Asia/Riyadh" ${timezone === 'Asia/Riyadh' ? 'selected' : ''}>Asia/Riyadh (GMT+3) - الرياض</option>
              <option value="Asia/Dubai" ${timezone === 'Asia/Dubai' ? 'selected' : ''}>Asia/Dubai (GMT+4) - دبي</option>
              <option value="Europe/Amsterdam" ${timezone === 'Europe/Amsterdam' ? 'selected' : ''}>Europe/Amsterdam (GMT+2) - أمستردام</option>
            </select>
          </div>

          <div class="space-y-2">
            <label class="font-medium text-slate-500 block">${isAr ? 'القنوات المراد كتمها خلال ساعات الهدوء:' : 'Select Channels to Mute During Quiet Hours:'}</label>
            <div class="flex flex-wrap gap-4 p-3 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl text-slate-700 dark:text-gray-200">
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="quiet-mute-ch" value="SMS" class="rounded text-brand-600 focus:ring-brand-500" ${mutedChannels.includes("SMS") ? 'checked' : ''}>
                <span>SMS</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="quiet-mute-ch" value="WhatsApp" class="rounded text-brand-600 focus:ring-brand-500" ${mutedChannels.includes("WhatsApp") ? 'checked' : ''}>
                <span>WhatsApp</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="quiet-mute-ch" value="Email" class="rounded text-brand-600 focus:ring-brand-500" ${mutedChannels.includes("Email") ? 'checked' : ''}>
                <span>Email</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="quiet-mute-ch" value="Push" class="rounded text-brand-600 focus:ring-brand-500" ${mutedChannels.includes("Push") ? 'checked' : ''}>
                <span>Push (Web alerts)</span>
              </label>
            </div>
            <p class="text-[9px] text-slate-400">
              ${isAr ? '* تنبيه: الإشعارات ذات الخطورة العالية (High / Critical) تتجاوز الكتم التلقائي لضمان سلامة المواشي والمخازن.' : '* Warning: Critical/High alerts bypass quiet hours automatically to guarantee farm/inventory safety.'}
            </p>
          </div>

          <button type="submit" class="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-md transition-all">
            ${isAr ? 'حفظ إعدادات ساعات الهدوء' : 'Save Quiet Rule Parameters'}
          </button>
        </form>
      </div>

      <!-- Right side: Simulator Interactive console -->
      <div class="glass-card space-y-4">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
          <i data-lucide="play-circle" class="w-4 h-4 text-warning"></i>
          <span>${isAr ? 'وحدة اختبار وتوجيه الإشعارات (Simulator)' : 'Quiet Hours Notification Dispatch Simulator'}</span>
        </h4>

        <div class="space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'اختر التنبيه المراد اختباره:' : 'Choose Event to Trigger:'}</label>
            <select id="sim-event" class="form-input text-xs font-semibold">
              <option value="lowStock">${isAr ? 'تنبيه انخفاض المخزون (أولوية: Critical)' : 'Low Stock Warning (Priority: Critical)'}</option>
              <option value="deliveryDelayed">${isAr ? 'تأخر الشحنة اللوجستية (أولوية: High)' : 'Logistics Delayed (Priority: High)'}</option>
              <option value="newPromo">${isAr ? 'كود تسويقي ترويجي عادي (أولوية: Low)' : 'New Sales Coupon Alert (Priority: Low)'}</option>
            </select>
          </div>

          <div class="p-4 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl space-y-2.5">
            <span class="font-bold block">${isAr ? 'تحديد حالة الساعة المحاكاة:' : 'Simulated Time Override:'}</span>
            <div class="grid grid-cols-2 gap-4">
              <label class="flex items-center gap-2 cursor-pointer p-2 bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700/60 rounded-lg">
                <input type="radio" name="sim-time-override" value="day" checked class="text-brand-600 focus:ring-brand-500">
                <span>☀️ ${isAr ? 'منتصف النهار (12:00)' : 'Midday (12:00 PM)'}</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer p-2 bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700/60 rounded-lg">
                <input type="radio" name="sim-time-override" value="night" class="text-brand-600 focus:ring-brand-500">
                <span>🌙 ${isAr ? 'منتصف الليل (23:30)' : 'Midnight (11:30 PM)'}</span>
              </label>
            </div>
          </div>

          <button id="run-simulator-btn" class="w-full py-2 bg-warning hover:bg-amber-600 text-slate-900 rounded-xl font-bold shadow-md transition-all flex items-center justify-center gap-1.5">
            <i data-lucide="zap" class="w-4 h-4"></i>
            <span>${isAr ? 'تشغيل محاكاة التوجيه' : 'Run Routing Simulation'}</span>
          </button>

          <!-- Simulated outputs output logs -->
          <div class="space-y-2">
            <span class="font-bold block">${isAr ? 'سجل تتبع المخرجات المحاكاة:' : 'Simulation Execution Tracer:'}</span>
            <div id="sim-trace-log" class="p-3 bg-slate-900 text-slate-300 font-mono text-[10px] rounded-xl border border-gray-800 min-h-[120px] max-h-[160px] overflow-y-auto space-y-1">
              <span class="text-slate-500">// Ready to trigger simulation trace...</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  `;

  // Attach submit handler for quiet hours configs
  document.getElementById("quiet-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const enabled = document.getElementById("quiet-toggle").checked;
    const startVal = document.getElementById("quiet-start-time").value;
    const endVal = document.getElementById("quiet-end-time").value;
    const tzVal = document.getElementById("quiet-timezone").value;

    const muteCh = Array.from(document.querySelectorAll("input[name='quiet-mute-ch']:checked")).map(el => el.value);

    localStorage.setItem('quiet_enabled', enabled);
    localStorage.setItem('quiet_start', startVal);
    localStorage.setItem('quiet_end', endVal);
    localStorage.setItem('quiet_tz', tzVal);
    localStorage.setItem('quiet_muted_channels', JSON.stringify(muteCh));

    // Audit logs entry
    const state = stateManager.getState();
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "NotificationCenter",
      Action: "UPDATE_QUIET_HOURS",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تحديث قواعد وتوقيتات ساعات الهدوء لتبدأ من ${startVal} إلى ${endVal} بالنطاق ${tzVal}`
    };

    stateManager.setState({
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    alert(isAr ? "تم حفظ إعدادات ساعات الهدوء بنجاح!" : "Quiet hours configurations updated!");
  });

  // Attach simulator run listener
  document.getElementById("run-simulator-btn")?.addEventListener("click", () => {
    const traceLog = document.getElementById("sim-trace-log");
    if (!traceLog) return;

    const simEvent = document.getElementById("sim-event").value;
    const timeOverride = document.querySelector("input[name='sim-time-override']:checked").value;
    
    // Retrieve configs
    const qEnabled = localStorage.getItem('quiet_enabled') !== 'false';
    const qStart = localStorage.getItem('quiet_start') || '22:00';
    const qEnd = localStorage.getItem('quiet_end') || '07:00';
    const qMutedCh = JSON.parse(localStorage.getItem('quiet_muted_channels') || '["SMS", "WhatsApp"]');

    traceLog.innerHTML = `<span class="text-yellow-400">// Starting Notification Routing Simulator...</span>`;
    
    setTimeout(() => {
      let logsHtml = `<span class="text-slate-500">[TRACE] Event triggered: ${simEvent}</span><br>`;
      
      let priority = "Low";
      let msg = "";
      let target = "";
      let channels = [];

      if (simEvent === 'lowStock') {
        priority = "Critical";
        msg = isAr 
          ? "⚠️ [تنبيه مخزون حرج] المنتج سماد مركب NPK انخفض عن حد الأمان. المتبقي: 14 كيس." 
          : "⚠️ [Critical Inventory] NPK 20-20 has fallen below safety levels. 14 items left.";
        target = "WH-RYD-01 / Supervisor";
        channels = ["SMS", "Push", "Email"];
      } else if (simEvent === 'deliveryDelayed') {
        priority = "High";
        msg = isAr 
          ? "🚨 [تنبيه اللوجستيات] شحنة الطلب so-1002 تواجه تعثراً. السائق: سعيد القحطاني." 
          : "🚨 [Logistics Alert] Delivery for order so-1002 is delayed. Driver: Saeed.";
        target = "+966505051234 / Admin";
        channels = ["SMS", "WhatsApp"];
      } else {
        priority = "Low";
        msg = isAr
          ? "🏷️ [عروض الماركت] تم تفعيل كوبون خصم جديد HARVEST20 لجميع عملاء VIP."
          : "🏷️ [Marketing] Coupon HARVEST20 activated for VIP customers.";
        target = "All VIP Customers";
        channels = ["Push", "WhatsApp"];
      }

      logsHtml += `<span class="text-slate-500">[TRACE] Priority Level detected: ${priority}</span><br>`;
      
      let isQuietTime = false;
      if (qEnabled) {
        if (timeOverride === 'night') {
          isQuietTime = true;
          logsHtml += `<span class="text-warning">[QUIET HOURS] Night mode simulated (23:30). Quiet hours constraints ACTIVE (${qStart} - ${qEnd}).</span><br>`;
        } else {
          logsHtml += `<span class="text-success">[QUIET HOURS] Daytime simulated (12:00 PM). Normal dispatch protocols.</span><br>`;
        }
      } else {
        logsHtml += `<span class="text-slate-500">[QUIET HOURS] Quiet hours routing rule is currently disabled.</span><br>`;
      }

      // Check channels routing
      const state = stateManager.getState();
      const currentLogs = [...state.notificationLogs];
      let blockedCount = parseInt(localStorage.getItem('quiet_blocked_count') || 0);

      channels.forEach(ch => {
        let status = "Delivered";
        
        if (isQuietTime && qMutedCh.includes(ch)) {
          // Check priority bypass
          if (priority === 'Critical' || priority === 'High') {
            logsHtml += `<span class="text-success">[ROUTING] Channel [${ch}] is muted, but BYPASSED due to ${priority} priority level!</span><br>`;
            status = "Delivered";
          } else {
            logsHtml += `<span class="text-danger">[ROUTING] Channel [${ch}] MUTED and queued due to quiet hours rules.</span><br>`;
            status = "Failed"; // Muted/queued
            blockedCount++;
            localStorage.setItem('quiet_blocked_count', blockedCount);
          }
        } else {
          logsHtml += `<span class="text-success">[ROUTING] Message routed successfully through gateway [${ch}].</span><br>`;
        }

        // Add log entry if dispatched
        currentLogs.unshift({
          LogId: `nlog-${Date.now()}-${ch}`,
          Event: simEvent === 'lowStock' ? 'انخفاض المخزون' : (simEvent === 'deliveryDelayed' ? 'تأخير شحنة' : 'حملة تسويقية'),
          Channel: ch,
          Target: target,
          Message: msg,
          Date: new Date().toISOString().replace('T', ' ').slice(0, 16),
          Status: status
        });
      });

      stateManager.setState({
        notificationLogs: currentLogs
      });

      logsHtml += `<span class="text-green-400">// Simulation process completed successfully.</span>`;
      traceLog.innerHTML = logsHtml;
      traceLog.scrollTop = traceLog.scrollHeight;
    }, 1200);
  });
}

/* ==========================================
   FORM MODAL LOGIC FOR NEW RULES
   ========================================== */
function setupRuleModal(isAr) {
  const modal = document.getElementById("rule-form-modal");
  const form = document.getElementById("rule-form");
  const closeBtn = document.getElementById("close-rule-modal");
  const cancelBtn = document.getElementById("cancel-rule-modal");
  const openBtn = document.getElementById("create-new-rule-btn");

  const closeModal = () => {
    modal?.classList.add("hidden");
    form?.reset();
    editingRuleId = null;
  };

  openBtn?.addEventListener("click", () => {
    document.getElementById("rule-modal-title").textContent = isAr ? 'إضافة قاعدة إرسال وتوجيه جديدة' : 'Add New Routing Rule';
    editingRuleId = null;
    modal?.classList.remove("hidden");
  });

  closeBtn?.addEventListener("click", closeModal);
  cancelBtn?.addEventListener("click", closeModal);

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const event = formData.get("event");
    const trigger = formData.get("trigger");
    const priority = formData.get("priority");
    const active = formData.get("active") === 'true';
    
    // Channels checkboxes
    const channels = Array.from(form.querySelectorAll("input[name='channels']:checked")).map(el => el.value);

    if (channels.length === 0) {
      alert(isAr ? "يرجى تحديد قناة إرسال واحدة على الأقل!" : "Please select at least one active routing channel!");
      return;
    }

    const state = stateManager.getState();
    const rules = [...state.notificationRules];

    if (editingRuleId) {
      // Edit mode
      const updated = rules.map(r => {
        if (r.RuleId === editingRuleId) {
          return { ...r, Event: event, Trigger: trigger, Priority: priority, Active: active, Channels: channels };
        }
        return r;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "NotificationCenter",
        Action: "UPDATE_RULE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل معايير وقنوات توجيه القاعدة (${event})`
      };

      stateManager.setState({
        notificationRules: updated,
        auditLogs: [auditEntry, ...state.auditLogs]
      });
      alert(isAr ? "تم تعديل قاعدة الإرسال بنجاح!" : "Routing rule updated successfully!");
    } else {
      // Create mode
      const newRule = {
        RuleId: `rule-${rules.length + 1}`,
        Event: event,
        Trigger: trigger,
        Priority: priority,
        Active: active,
        Channels: channels
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "NotificationCenter",
        Action: "CREATE_RULE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إنشاء قاعدة إرسال وتوجيه جديدة (${event}) وتعيين قنوات التوجيه`
      };

      stateManager.setState({
        notificationRules: [...rules, newRule],
        auditLogs: [auditEntry, ...state.auditLogs]
      });
      alert(isAr ? "تم تسجيل قاعدة الإرسال والتوجيه بنجاح!" : "New routing rule registered successfully!");
    }

    closeModal();
    renderRulesTab(isAr);
  });
}

function openRuleModal(ruleId, isAr) {
  const modal = document.getElementById("rule-form-modal");
  const form = document.getElementById("rule-form");
  if (!modal || !form) return;

  const state = stateManager.getState();
  const rule = state.notificationRules.find(r => r.RuleId === ruleId);
  if (!rule) return;

  editingRuleId = ruleId;
  document.getElementById("rule-modal-title").textContent = isAr ? `تعديل قاعدة الإرسال: ${rule.Event}` : `Edit Rule: ${rule.Event}`;

  form.elements["ruleId"].value = rule.RuleId;
  form.elements["event"].value = rule.Event;
  form.elements["trigger"].value = rule.Trigger;
  form.elements["priority"].value = rule.Priority || "Medium";
  form.elements["active"].value = String(rule.Active);

  // Check the channels checkboxes
  form.querySelectorAll("input[name='channels']").forEach(cb => {
    cb.checked = rule.Channels.includes(cb.value);
  });

  modal.classList.remove("hidden");
}
