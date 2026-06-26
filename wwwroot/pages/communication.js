/* Communication Center Page Module (communication.js) with WhatsApp, Messenger, and Instagram Unified Meta Inbox */

import { stateManager } from '../js/state.js';

let activeView = 'inbox'; // 'inbox', 'analytics', 'settings'
let activeThreadId = 'th-01'; // Default active thread
let channelFilter = 'all';
let statusFilter = 'all';
let priorityFilter = 'all';
let assignmentFilter = 'all';
let searchQuery = '';

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';

  container.innerHTML = `
    <div class="fade-in space-y-4">
      
      <!-- Top header area -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="message-square-more" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'مركز الاتصالات الموحد (Meta Hub)' : 'Meta Communication Hub'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'إدارة المراسلات عبر القنوات الموحدة، مراجعة دورة حياة العميل، وتوليد الفواتير والطلبات مباشرة من المحادثة.' : 'Consolidated unified communication pipeline. Create ERP orders and invoices directly from customer conversations.'}
          </p>
        </div>

        <!-- View Tabs switching -->
        <div class="flex bg-slate-100 dark:bg-darkbg-900/40 p-1 rounded-xl self-end sm:self-auto text-xs border border-gray-100 dark:border-darkbg-700/60 font-semibold">
          <button id="view-btn-inbox" class="px-3 py-1.5 rounded-lg transition-all ${activeView === 'inbox' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400' : 'text-slate-500 dark:text-gray-400 hover:text-slate-800'}">${isAr ? 'صندوق الوارد' : 'Unified Inbox'}</button>
          <button id="view-btn-analytics" class="px-3 py-1.5 rounded-lg transition-all ${activeView === 'analytics' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400' : 'text-slate-500 dark:text-gray-400 hover:text-slate-800'}">${isAr ? 'تحليلات المراسلات' : 'Chat Analytics'}</button>
          <button id="view-btn-settings" class="px-3 py-1.5 rounded-lg transition-all ${activeView === 'settings' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400' : 'text-slate-500 dark:text-gray-400 hover:text-slate-800'}">${isAr ? 'إعدادات المنصة' : 'Settings'}</button>
        </div>
      </div>

      <!-- Main Content Dynamic Box -->
      <div id="comm-main-view" class="h-[calc(100vh-160px)]"></div>

      <!-- Create Order Modal -->
      <div id="chat-order-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'إنشاء طلب بيع مباشر' : 'Create Sales Order'}</h3>
            <button id="close-chat-order" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <form id="chat-order-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'اسم المنتج المطلوب *' : 'Select Product *'}</label>
              <select name="productName" class="form-input text-xs font-semibold">
                ${state.products.map(p => `<option value="${p.Name}" data-price="${p.SalePrice}">${p.Name} (${p.SalePrice} SAR)</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الكمية المطلوبة *' : 'Quantity *'}</label>
              <input type="number" name="qty" required min="1" value="1" class="form-input text-xs">
            </div>
            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-chat-order" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'توليد الطلب' : 'Generate Order'}</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Create Invoice Modal -->
      <div id="chat-invoice-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'تصدير فاتورة مبيعات مباشرة' : 'Issue Direct Tax Invoice'}</h3>
            <button id="close-chat-invoice" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <form id="chat-invoice-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'المنتج للفوترة *' : 'Product *'}</label>
              <select name="productName" class="form-input text-xs font-semibold">
                ${state.products.map(p => `<option value="${p.Name}" data-price="${p.SalePrice}">${p.Name} (${p.SalePrice} SAR)</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الكمية المباعة *' : 'Quantity *'}</label>
              <input type="number" name="qty" required min="1" value="1" class="form-input text-xs">
            </div>
            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-chat-invoice" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'إصدار الفاتورة' : 'Issue Invoice'}</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Create Ticket Modal -->
      <div id="chat-ticket-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'إنشاء تذكرة دعم فني / زيارة بيطرية' : 'Create Support Ticket'}</h3>
            <button id="close-chat-ticket" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <form id="chat-ticket-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'عنوان المشكلة / الطلب *' : 'Ticket Subject *'}</label>
              <input type="text" name="title" required class="form-input text-xs" placeholder="${isAr ? 'مثال: فحص رطوبة المحاصيل في حقل القصيم' : 'e.g. Inquire about NPK dosage'}">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تعيين الموظف المسؤول *' : 'Assign to Agent *'}</label>
              <select name="assignee" class="form-input text-xs font-semibold">
                ${state.users.map(u => `<option value="${u.FirstName} ${u.LastName}">${u.FirstName} ${u.LastName} (${u.Role})</option>`).join("")}
              </select>
            </div>
            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-chat-ticket" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'إنشاء التذكرة' : 'Open Ticket'}</button>
            </div>
          </form>
        </div>
      </div>

    </div>
  `;

  // Bind view tabs
  document.getElementById("view-btn-inbox")?.addEventListener("click", () => switchView('inbox'));
  document.getElementById("view-btn-analytics")?.addEventListener("click", () => switchView('analytics'));
  document.getElementById("view-btn-settings")?.addEventListener("click", () => switchView('settings'));

  switchView(activeView);
  setupModals(isAr);
}

function switchView(viewName) {
  activeView = viewName;
  const state = stateManager.getState();
  const isAr = state.language === 'ar';

  const inboxBtn = document.getElementById("view-btn-inbox");
  const analyticsBtn = document.getElementById("view-btn-analytics");
  const settingsBtn = document.getElementById("view-btn-settings");

  [inboxBtn, analyticsBtn, settingsBtn].forEach(b => {
    b?.classList.remove("bg-white", "dark:bg-darkbg-800", "shadow-sm", "text-brand-600", "dark:text-brand-400");
    b?.classList.add("text-slate-500", "dark:text-gray-400");
  });

  const activeBtn = document.getElementById(`view-btn-${viewName}`);
  activeBtn?.classList.add("bg-white", "dark:bg-darkbg-800", "shadow-sm", "text-brand-600", "dark:text-brand-400");
  activeBtn?.classList.remove("text-slate-500", "dark:text-gray-400");

  const viewContainer = document.getElementById("comm-main-view");
  if (!viewContainer) return;

  if (activeView === 'inbox') {
    renderInboxView(viewContainer, isAr);
  } else if (activeView === 'analytics') {
    renderAnalyticsView(viewContainer, isAr);
  } else if (activeView === 'settings') {
    renderSettingsView(viewContainer, isAr);
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* =========================================================================
   VIEW 1: UNIFIED INBOX PANEL
   ========================================================================= */
function renderInboxView(container, isAr) {
  container.className = "h-full flex flex-col lg:flex-row gap-4 overflow-hidden";
  container.innerHTML = `
    <!-- Left: Threads Directory (1 Col) -->
    <div class="w-full lg:w-80 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700/80 rounded-2xl flex flex-col overflow-hidden h-full">
      <!-- Search & Filters -->
      <div class="p-3 border-b border-gray-100 dark:border-darkbg-700/60 bg-slate-50/50 dark:bg-darkbg-900/10 space-y-3">
        <input 
          id="chat-search" 
          type="text" 
          placeholder="${isAr ? 'البحث في المحادثات...' : 'Search chat content...'}" 
          class="w-full px-3 py-1.5 text-[11px] bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
          value="${searchQuery}"
        >

        <!-- Filters grid -->
        <div class="grid grid-cols-3 gap-1.5 text-[10px]">
          <select id="chat-channel-filter" class="form-input text-[10px] py-1 px-1 rounded-lg">
            <option value="all">${isAr ? 'كل القنوات' : 'All channels'}</option>
            <option value="WhatsApp" ${channelFilter === 'WhatsApp' ? 'selected' : ''}>WhatsApp</option>
            <option value="Messenger" ${channelFilter === 'Messenger' ? 'selected' : ''}>Messenger</option>
            <option value="Instagram" ${channelFilter === 'Instagram' ? 'selected' : ''}>Instagram</option>
          </select>
          <select id="chat-status-filter" class="form-input text-[10px] py-1 px-1 rounded-lg">
            <option value="all">${isAr ? 'كل الحالات' : 'All statuses'}</option>
            <option value="Open" ${statusFilter === 'Open' ? 'selected' : ''}>Open</option>
            <option value="Snoozed" ${statusFilter === 'Snoozed' ? 'selected' : ''}>Snoozed</option>
            <option value="Closed" ${statusFilter === 'Closed' ? 'selected' : ''}>Closed</option>
          </select>
          <select id="chat-priority-filter" class="form-input text-[10px] py-1 px-1 rounded-lg">
            <option value="all">${isAr ? 'كل الأولويات' : 'All priorities'}</option>
            <option value="High" ${priorityFilter === 'High' ? 'selected' : ''}>High</option>
            <option value="Medium" ${priorityFilter === 'Medium' ? 'selected' : ''}>Medium</option>
            <option value="Low" ${priorityFilter === 'Low' ? 'selected' : ''}>Low</option>
          </select>
        </div>
      </div>

      <!-- Scrollable Threads list -->
      <div id="inbox-threads-list" class="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-darkbg-700/40">
        <!-- Loaded dynamically -->
      </div>
    </div>

    <!-- Center: Chat Panel (1 Col) -->
    <div id="inbox-chat-viewer" class="flex-1 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700/80 rounded-2xl flex flex-col overflow-hidden h-full">
      <!-- Active chat conversation -->
    </div>

    <!-- Right: Customer CRM & Interaction Timeline (1 Col) -->
    <div id="inbox-crm-sidebar" class="w-full lg:w-72 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700/80 rounded-2xl flex flex-col overflow-hidden h-full p-4 space-y-4">
      <!-- CRM details + Customer Timeline -->
    </div>
  `;

  renderInboxThreads(isAr);
  renderActiveChat(isAr);
  renderCrmSidebar(isAr);

  // Attach search and filter listeners
  document.getElementById("chat-search")?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderInboxThreads(isAr);
  });
  document.getElementById("chat-channel-filter")?.addEventListener("change", (e) => {
    channelFilter = e.target.value;
    renderInboxThreads(isAr);
  });
  document.getElementById("chat-status-filter")?.addEventListener("change", (e) => {
    statusFilter = e.target.value;
    renderInboxThreads(isAr);
  });
  document.getElementById("chat-priority-filter")?.addEventListener("change", (e) => {
    priorityFilter = e.target.value;
    renderInboxThreads(isAr);
  });
}

function renderInboxThreads(isAr) {
  const container = document.getElementById("inbox-threads-list");
  if (!container) return;

  const state = stateManager.getState();
  const threads = state.communicationThreads || [];

  const filtered = threads.filter(t => {
    const matchesQuery = t.SenderName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         t.LastMessage.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesChannel = channelFilter === 'all' || t.Platform === channelFilter;
    
    // Simulate Status & Priority filtering (fallback to defaults if undefined in thread)
    const threadStatus = t.Status || "Open";
    const threadPriority = t.Priority || "Medium";
    
    const matchesStatus = statusFilter === 'all' || threadStatus === statusFilter;
    const matchesPriority = priorityFilter === 'all' || threadPriority === priorityFilter;

    return matchesQuery && matchesChannel && matchesStatus && matchesPriority;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="p-8 text-center text-slate-400 text-xs">${isAr ? 'لا توجد محادثات مطابقة.' : 'No matching conversations.'}</div>`;
    return;
  }

  container.innerHTML = filtered.map(t => {
    const isActive = t.ThreadId === activeThreadId;
    const isUnread = t.Unread;
    const platformIcon = getPlatformIcon(t.Platform);

    // Badge styling for priority
    const priorityColor = (t.Priority || "Medium") === 'High' ? 'bg-danger' : (t.Priority === 'Medium' ? 'bg-warning' : 'bg-success');
    const statusText = t.Status || "Open";
    const assignedAgent = t.AssignedTo ? t.AssignedTo.split(' ').map(n => n[0]).join('') : '?';

    return `
      <div 
        class="thread-item p-3.5 flex items-start gap-3 cursor-pointer transition-colors relative text-xs
          ${isActive ? 'bg-brand-600/5 dark:bg-brand-500/5 border-l-4 border-brand-600 dark:border-brand-500' : 'hover:bg-slate-50 dark:hover:bg-darkbg-700/20'}
        "
        data-id="${t.ThreadId}"
      >
        <!-- Platform logo badge -->
        <span class="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${getPlatformColor(t.Platform)}">
          <i data-lucide="${platformIcon}" class="w-4 h-4"></i>
        </span>

        <div class="flex-1 min-w-0">
          <div class="flex justify-between items-baseline mb-1">
            <h4 class="font-bold text-slate-800 dark:text-gray-200 truncate pr-2 flex items-center gap-1.5">
              <span>${t.SenderName}</span>
              <span class="w-1.5 h-1.5 rounded-full ${priorityColor}" title="Priority"></span>
            </h4>
            <span class="text-[8px] text-slate-400 font-mono flex-shrink-0">${t.Time}</span>
          </div>
          <p class="text-slate-500 dark:text-gray-400 truncate ${isUnread ? 'font-bold text-slate-800 dark:text-gray-100' : ''}">${t.LastMessage}</p>
          
          <div class="flex items-center justify-between mt-2 text-[9px] text-slate-400">
            <span class="px-1.5 py-0.5 bg-slate-100 dark:bg-darkbg-900 rounded font-semibold text-[8px] text-slate-500">${statusText}</span>
            <span class="flex items-center gap-1">
              <i data-lucide="user" class="w-2.5 h-2.5"></i>
              <span class="font-bold">${t.AssignedTo || (isAr ? 'غير معين' : 'Unassigned')}</span>
            </span>
          </div>
        </div>

        ${isUnread ? '<span class="absolute top-4 right-2 w-2 h-2 bg-brand-500 rounded-full"></span>' : ''}
      </div>
    `;
  }).join("");

  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Bind selection click
  container.querySelectorAll(".thread-item").forEach(item => {
    item.addEventListener("click", () => {
      activeThreadId = item.getAttribute("data-id");
      
      // Mark read
      const state = stateManager.getState();
      const updated = state.communicationThreads.map(t => {
        if (t.ThreadId === activeThreadId) {
          return { ...t, Unread: false };
        }
        return t;
      });

      stateManager.setState({ communicationThreads: updated });
      renderInboxThreads(isAr);
      renderActiveChat(isAr);
      renderCrmSidebar(isAr);
    });
  });
}

function renderActiveChat(isAr) {
  const container = document.getElementById("inbox-chat-viewer");
  if (!container) return;

  const state = stateManager.getState();
  const thread = state.communicationThreads.find(t => t.ThreadId === activeThreadId);

  if (!thread) {
    container.innerHTML = `
      <div class="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center text-xs">
        <i data-lucide="message-square" class="w-12 h-12 text-slate-300 dark:text-slate-700 mb-2"></i>
        <span>${isAr ? 'يرجى اختيار محادثة' : 'Select a conversation'}</span>
      </div>
    `;
    return;
  }

  const messagesHtml = thread.Messages.map(msg => {
    const isOut = msg.Direction === 'out';
    const isNote = msg.Direction === 'note';

    let bubbleClass = "bg-slate-100 dark:bg-darkbg-900/60 text-slate-800 dark:text-gray-200 rounded-tl-none self-start mr-12";
    if (isOut) {
      bubbleClass = "bg-brand-600 text-white rounded-tr-none self-end ml-12";
    } else if (isNote) {
      bubbleClass = "bg-amber-50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 text-amber-800 dark:text-amber-300 rounded-xl self-center mx-4 max-w-md w-full";
    }

    return `
      <div class="flex flex-col ${isOut ? 'items-end' : isNote ? 'items-center' : 'items-start'} space-y-1">
        ${isNote ? `<span class="text-[9px] text-amber-500 font-bold block mb-1 uppercase tracking-wider">${isAr ? 'ملاحظة داخلية للمشرفين' : 'Staff Internal Note'}</span>` : ''}
        <div class="p-3 rounded-2xl text-xs leading-relaxed max-w-[85%] ${bubbleClass}">
          <p class="whitespace-pre-line">${msg.Content}</p>
          <span class="text-[8px] mt-1.5 block text-right font-mono ${isOut ? 'text-white/60' : 'text-slate-400'}">${msg.Time}</span>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <!-- Header with controls: Status, Priority, Employee Assignment -->
    <div class="p-4 border-b border-gray-100 dark:border-darkbg-700/60 bg-slate-50/50 dark:bg-darkbg-900/10 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
      <div class="flex items-center gap-3">
        <span class="w-9 h-9 rounded-xl flex items-center justify-center ${getPlatformColor(thread.Platform)}">
          <i data-lucide="${getPlatformIcon(thread.Platform)}" class="w-5 h-5"></i>
        </span>
        <div>
          <h4 class="font-bold text-slate-800 dark:text-gray-100">${thread.SenderName}</h4>
          <span class="text-[10px] text-slate-400 font-mono block mt-0.5">${thread.SenderPhone}</span>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <!-- Status Switcher -->
        <select id="chat-assign-status" class="px-2 py-1 text-[10px] bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl focus:outline-none">
          <option value="Open" ${(thread.Status || "Open") === 'Open' ? 'selected' : ''}>🟢 Open</option>
          <option value="Snoozed" ${(thread.Status || "Open") === 'Snoozed' ? 'selected' : ''}>🟡 Snoozed</option>
          <option value="Closed" ${(thread.Status || "Open") === 'Closed' ? 'selected' : ''}>🔴 Closed</option>
        </select>

        <!-- Priority Selector -->
        <select id="chat-assign-priority" class="px-2 py-1 text-[10px] bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl focus:outline-none">
          <option value="High" ${(thread.Priority || "Medium") === 'High' ? 'selected' : ''}>🔴 High</option>
          <option value="Medium" ${(thread.Priority || "Medium") === 'Medium' ? 'selected' : ''}>🟡 Medium</option>
          <option value="Low" ${(thread.Priority || "Medium") === 'Low' ? 'selected' : ''}>🟢 Low</option>
        </select>

        <!-- Assign to employee -->
        <select id="chat-assign-agent" class="px-2 py-1 text-[10px] bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl focus:outline-none font-semibold text-brand-600 dark:text-brand-400">
          <option value="">${isAr ? 'تعيين لموظف...' : 'Assign Agent...'}</option>
          ${state.users.map(u => `<option value="${u.FirstName} ${u.LastName}" ${thread.AssignedTo === `${u.FirstName} ${u.LastName}` ? 'selected' : ''}>👤 ${u.FirstName}</option>`).join("")}
        </select>
      </div>
    </div>

    <!-- Active Messages -->
    <div id="messages-container" class="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/40 dark:bg-darkbg-900/10">
      ${messagesHtml}
    </div>

    <!-- Canned quick replies panel -->
    <div class="px-4 py-2 border-t border-gray-100 dark:border-darkbg-700/30 flex gap-2 overflow-x-auto text-[10px] text-slate-500 font-semibold whitespace-nowrap scrollbar-hide">
      <button class="quick-reply-btn px-2.5 py-1 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-lg hover:bg-slate-100" data-text="${isAr ? 'أهلاً بك، تم استلام استفسارك وسيتم الرد قريباً.' : 'Hello, we have received your inquiry and will respond shortly.'}">${isAr ? 'تحية ترحيب' : 'Greeting'}</button>
      <button class="quick-reply-btn px-2.5 py-1 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-lg hover:bg-slate-100" data-text="${isAr ? 'هل يمكنك تزويدنا برقم السجل التجاري أو الهوية؟' : 'Could you please provide your Commercial Register or ID?'}">${isAr ? 'طلب هوية' : 'Request ID'}</button>
      <button class="quick-reply-btn px-2.5 py-1 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-lg hover:bg-slate-100" data-text="${isAr ? 'نشكرك على تواصلك معنا، تم إغلاق التذكرة بنجاح.' : 'Thank you for reaching out, this request is now marked resolved.'}">${isAr ? 'إنهاء الطلب' : 'Close Ticket'}</button>
    </div>

    <!-- Chat inputs -->
    <form id="chat-input-form" class="p-4 border-t border-gray-100 dark:border-darkbg-700/60 bg-white dark:bg-darkbg-800 space-y-3">
      <div class="flex gap-2 items-center text-xs">
        <select id="msg-templates" class="form-input text-xs max-w-xs">
          <option value="">${isAr ? 'اختر قالب رسالة Meta جاهز...' : 'Select Meta Template...'}</option>
          <option value="welcome">${isAr ? 'ترحيب المطورين' : 'Developer Welcome'}</option>
          <option value="delivery">${isAr ? 'تحديث موقع سيارة الشحن' : 'Logistics Delivery Update'}</option>
          <option value="promo">${isAr ? 'حملة العروض والكوبونات' : 'Sales Promo Campaign'}</option>
        </select>
        
        <button type="button" id="attach-file-btn" class="p-2 border border-gray-200 dark:border-darkbg-700 hover:bg-slate-50 rounded-xl text-slate-400" title="${isAr ? 'إرفاق ملف' : 'Attach File'}">
          <i data-lucide="paperclip" class="w-4.5 h-4.5"></i>
        </button>
      </div>

      <div class="flex gap-2 text-xs">
        <textarea 
          id="chat-message-input" 
          rows="1" 
          placeholder="${isAr ? 'اكتب ردك هنا...' : 'Type response...'}" 
          class="flex-1 p-2 border border-gray-200 dark:border-darkbg-700 rounded-xl bg-slate-50 dark:bg-darkbg-900 focus:outline-none focus:border-brand-500"
        ></textarea>
        
        <div class="flex flex-col sm:flex-row gap-1.5 justify-end">
          <button type="submit" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-sm flex items-center justify-center gap-1">
            <i data-lucide="send" class="w-3.5 h-3.5"></i>
            <span>${isAr ? 'إرسال' : 'Send'}</span>
          </button>
          <button type="button" id="add-internal-note-btn" class="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold shadow-sm flex items-center justify-center gap-1">
            <i data-lucide="sticky-note" class="w-3.5 h-3.5"></i>
            <span>${isAr ? 'ملاحظة' : 'Note'}</span>
          </button>
        </div>
      </div>
    </form>
  `;

  // Scroll bottom
  const msgContainer = document.getElementById("messages-container");
  if (msgContainer) msgContainer.scrollTop = msgContainer.scrollHeight;

  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Status/Priority/Agent Change handlers
  document.getElementById("chat-assign-status")?.addEventListener("change", (e) => {
    const val = e.target.value;
    updateThreadField('Status', val, isAr);
  });
  document.getElementById("chat-assign-priority")?.addEventListener("change", (e) => {
    const val = e.target.value;
    updateThreadField('Priority', val, isAr);
  });
  document.getElementById("chat-assign-agent")?.addEventListener("change", (e) => {
    const val = e.target.value;
    updateThreadField('AssignedTo', val, isAr);
  });

  // Quick reply buttons
  container.querySelectorAll(".quick-reply-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const txt = btn.getAttribute("data-text");
      const input = document.getElementById("chat-message-input");
      if (input) {
        input.value = txt;
        input.focus();
      }
    });
  });

  // Templates selector change
  const templateSelect = document.getElementById("msg-templates");
  templateSelect?.addEventListener("change", (e) => {
    const val = e.target.value;
    const input = document.getElementById("chat-message-input");
    if (!input) return;

    if (val === 'welcome') {
      input.value = isAr 
        ? "مرحباً بك، أهلاً بك في منصتنا لخدمات الثروة الحيوانية والزراعية. كيف يمكننا مساعدتك اليوم؟" 
        : "Hello! Welcome to our AgriVet platform. How can we support your farming business today?";
    } else if (val === 'delivery') {
      input.value = isAr 
        ? "مرحبًا، شحنتك المشتملة على الأسمدة في طريقها إليك الآن. رقم التتبع: RYD-9988." 
        : "Hi, your fertilizer shipment is out for delivery. Tracking number: RYD-9988.";
    } else if (val === 'promo') {
      input.value = isAr 
        ? "أهلاً بك، يسعدنا تزويدك بكوبون خصم 10% لشحنة الأسمدة القادمة: NPKDISC10." 
        : "Hi, here is a 10% coupon code for your next order: NPKDISC10.";
    }
  });

  // Attachment mock
  document.getElementById("attach-file-btn")?.addEventListener("click", () => {
    const attachUrl = prompt(isAr ? "أدخل رابط ملف صورة/مرفق:" : "Enter attachment URL:", "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=200");
    if (attachUrl) {
      const input = document.getElementById("chat-message-input");
      input.value += `\n[Attached File: ${attachUrl}]`;
    }
  });

  // Submits
  document.getElementById("chat-input-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    submitChatText('out', isAr);
  });

  document.getElementById("add-internal-note-btn")?.addEventListener("click", () => {
    submitChatText('note', isAr);
  });
}

function updateThreadField(field, value, isAr) {
  const state = stateManager.getState();
  const threads = state.communicationThreads || [];
  const target = threads.find(t => t.ThreadId === activeThreadId);
  if (!target) return;

  const updated = threads.map(t => {
    if (t.ThreadId === activeThreadId) {
      return { ...t, [field]: value };
    }
    return t;
  });

  const auditEntry = {
    AuditId: state.auditLogs.length + 10001,
    UserId: state.currentUser.UserId,
    EntityName: "CommunicationCenter",
    Action: "UPDATE_THREAD",
    IPAddress: "127.0.0.1",
    CreatedAt: new Date().toISOString(),
    Description: `تعديل حقل (${field}) للمحادثة (${target.SenderName}) إلى القيمة: ${value}`
  };

  stateManager.setState({
    communicationThreads: updated,
    auditLogs: [auditEntry, ...state.auditLogs]
  });

  renderInboxThreads(isAr);
  renderActiveChat(isAr);
}

function renderCrmSidebar(isAr) {
  const container = document.getElementById("inbox-crm-sidebar");
  if (!container) return;

  const state = stateManager.getState();
  const thread = state.communicationThreads.find(t => t.ThreadId === activeThreadId);

  if (!thread) {
    container.innerHTML = `<div class="p-4 text-center text-slate-400 text-[10px]">${isAr ? 'لا توجد بيانات متاحة.' : 'No data.'}</div>`;
    return;
  }

  // Find customer CRM
  const customer = state.customers.find(c => c.Name === thread.SenderName || c.Phone === thread.SenderPhone);

  let detailsHtml = `
    <div class="p-3 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl text-center text-[10px] space-y-2">
      <p class="text-slate-400">${isAr ? 'جهة الاتصال غير مربوطة بملف CRM للعملاء' : 'Contact is not linked to CRM Profile'}</p>
      <button id="sidebar-link-crm-btn" class="w-full py-1 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg text-[9px] transition-colors">${isAr ? 'ربط جهة اتصال' : 'Link CRM Profile'}</button>
    </div>
  `;

  let timelineHtml = `
    <div class="text-[9px] text-slate-400 text-center py-4">
      ${isAr ? 'لا يوجد تفاعلات تاريخية مسجلة.' : 'No interaction history.'}
    </div>
  `;

  if (customer) {
    detailsHtml = `
      <div class="p-3 bg-brand-600/5 border border-brand-500/10 rounded-xl text-[10px] space-y-2 text-slate-600 dark:text-gray-300">
        <div class="flex justify-between items-center border-b border-brand-500/10 pb-1.5 font-bold text-slate-800 dark:text-gray-100">
          <span>${customer.Name}</span>
          <span class="text-brand-600 font-mono text-[9px]">${customer.CustomerCode}</span>
        </div>
        <div class="flex justify-between">
          <span>${isAr ? 'فئة الولاء:' : 'Loyalty tier:'}</span>
          <span class="font-bold text-success">${customer.LoyaltyTier}</span>
        </div>
        <div class="flex justify-between">
          <span>${isAr ? 'إجمالي المبيعات:' : 'Total Spent:'}</span>
          <span class="font-semibold text-slate-800 dark:text-gray-100">${customer.TotalSpent.toLocaleString()} SAR</span>
        </div>
        <div class="flex justify-between">
          <span>${isAr ? 'مرحلة الدورة:' : 'Lifecycle stage:'}</span>
          <span class="font-semibold text-brand-600">${customer.LifecycleStage}</span>
        </div>
      </div>
    `;

    // Customer timeline events
    timelineHtml = `
      <div class="space-y-3 pl-2 max-h-[160px] overflow-y-auto">
        <div class="relative border-l border-slate-200 dark:border-darkbg-700 pl-4 pb-1">
          <span class="absolute -left-1 top-1.5 w-2.5 h-2.5 rounded-full bg-brand-500"></span>
          <span class="text-[8px] text-slate-400 font-mono block">2026-06-12</span>
          <p class="text-[9px] font-semibold text-slate-700 dark:text-gray-300 leading-normal">${isAr ? 'تقديم طلب مبيعات so-1001' : 'Placed sales order so-1001'}</p>
        </div>
        <div class="relative border-l border-slate-200 dark:border-darkbg-700 pl-4 pb-1">
          <span class="absolute -left-1 top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-darkbg-700"></span>
          <span class="text-[8px] text-slate-400 font-mono block">2026-06-05</span>
          <p class="text-[9px] font-semibold text-slate-700 dark:text-gray-300 leading-normal">${isAr ? 'إصدار فاتورة ضريبية' : 'Tax invoice generated'}</p>
        </div>
        <div class="relative pl-4 pb-1">
          <span class="absolute -left-1 top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-darkbg-700"></span>
          <span class="text-[8px] text-slate-400 font-mono block">2026-05-18</span>
          <p class="text-[9px] font-semibold text-slate-700 dark:text-gray-300 leading-normal">${isAr ? 'أول تسجيل بالمنصة' : 'First platform check-in'}</p>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <!-- CRM Profile card -->
    <div class="space-y-3">
      <span class="font-bold text-slate-400 text-[10px] uppercase block">${isAr ? 'الملف الشخصي CRM' : 'CRM Customer Profile'}</span>
      ${detailsHtml}
    </div>

    <!-- Customer Timeline -->
    <div class="space-y-3">
      <span class="font-bold text-slate-400 text-[10px] uppercase block">${isAr ? 'الجدول الزمني للعميل (Timeline)' : 'Customer Timeline'}</span>
      ${timelineHtml}
    </div>

    <!-- ERP Action Buttons -->
    <div class="space-y-2 pt-2 border-t border-gray-100 dark:border-darkbg-700/40 text-[10px]">
      <span class="font-bold text-slate-400 uppercase block">${isAr ? 'عمليات تخطيط الموارد ERP:' : 'ERP Integration operations:'}</span>
      
      <button id="sidebar-order-btn" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 text-slate-700 dark:text-gray-200 font-bold rounded-xl flex items-center justify-center gap-1">
        <i data-lucide="shopping-cart" class="w-3.5 h-3.5 text-brand-600"></i>
        <span>${isAr ? 'إنشاء طلب بيع جديد' : 'Create Sales Order'}</span>
      </button>

      <button id="sidebar-invoice-btn" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 text-slate-700 dark:text-gray-200 font-bold rounded-xl flex items-center justify-center gap-1">
        <i data-lucide="receipt" class="w-3.5 h-3.5 text-brand-600"></i>
        <span>${isAr ? 'إصدار فاتورة مبيعات' : 'Issue Tax Invoice'}</span>
      </button>

      <button id="sidebar-ticket-btn" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 text-slate-700 dark:text-gray-200 font-bold rounded-xl flex items-center justify-center gap-1">
        <i data-lucide="check-square" class="w-3.5 h-3.5 text-brand-600"></i>
        <span>${isAr ? 'فتح تذكرة دعم للمزارع' : 'Create Support Ticket'}</span>
      </button>
    </div>
  `;

  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Link crm trigger
  document.getElementById("sidebar-link-crm-btn")?.addEventListener("click", () => {
    const code = prompt(isAr ? "أدخل كود العميل (e.g. CUST-0091):" : "Enter customer code (e.g. CUST-0091):");
    if (code) {
      const match = state.customers.find(c => c.CustomerCode === code);
      if (match) {
        const updated = state.communicationThreads.map(t => {
          if (t.ThreadId === thread.ThreadId) {
            return { ...t, SenderName: match.Name };
          }
          return t;
        });
        stateManager.setState({ communicationThreads: updated });
        alert(isAr ? "تم ربط العميل بـ CRM!" : "Linked to CRM successfully!");
        renderInboxView(document.getElementById("comm-main-view"), isAr);
      }
    }
  });

  // ERP Action click binding triggers modals
  document.getElementById("sidebar-order-btn")?.addEventListener("click", () => {
    document.getElementById("chat-order-modal").classList.remove("hidden");
  });
  document.getElementById("sidebar-invoice-btn")?.addEventListener("click", () => {
    document.getElementById("chat-invoice-modal").classList.remove("hidden");
  });
  document.getElementById("sidebar-ticket-btn")?.addEventListener("click", () => {
    document.getElementById("chat-ticket-modal").classList.remove("hidden");
  });
}

/* =========================================================================
   VIEW 2: CONVERSATION ANALYTICS DASHBOARD
   ========================================================================= */
function renderAnalyticsView(container, isAr) {
  container.className = "h-full overflow-y-auto space-y-6 text-xs text-slate-700 dark:text-gray-200 pr-1";
  container.innerHTML = `
    <!-- Top metrics summary cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-600">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي المحادثات اليوم' : 'Total Active Chats'}</span>
        <span class="text-lg font-extrabold">142</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-success">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'معدل الرد وحل الطلب' : 'Resolution Rate'}</span>
        <span class="text-lg font-extrabold text-success">92.4%</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-warning">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'سرعة الرد الأولي (SLA)' : 'Avg Response Time'}</span>
        <span class="text-lg font-extrabold text-warning">4m 12s</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-500">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'رسائل الوكيل الذكي (Chatbot)' : 'Bot Automation Rate'}</span>
        <span class="text-lg font-extrabold">64%</span>
      </div>
    </div>

    <!-- Charts area layout -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- Graph 1: Platform distribution -->
      <div class="glass-card space-y-4">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
          <i data-lucide="bar-chart-2" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'توزيع المحادثات حسب القناة' : 'Conversations Volume by Social Channel'}</span>
        </h4>
        
        <div class="relative w-full h-48 bg-slate-50 dark:bg-darkbg-900/40 rounded-xl border border-gray-100 dark:border-darkbg-700/40 p-4">
          <svg viewBox="0 0 400 140" class="w-full h-full text-slate-300 dark:text-slate-700">
            <!-- Grid lines -->
            <line x1="40" y1="20" x2="360" y2="20" stroke="currentColor" stroke-dasharray="3,3" stroke-width="0.5"/>
            <line x1="40" y1="60" x2="360" y2="60" stroke="currentColor" stroke-dasharray="3,3" stroke-width="0.5"/>
            <line x1="40" y1="100" x2="360" y2="100" stroke="currentColor" stroke-dasharray="3,3" stroke-width="0.5"/>
            
            <!-- Bars (WhatsApp, Messenger, Instagram) -->
            <!-- WhatsApp (80) -->
            <rect x="80" y="40" width="35" height="70" class="text-success fill-current" rx="4"></rect>
            <!-- Messenger (50) -->
            <rect x="180" y="70" width="35" height="40" class="text-info fill-current" rx="4"></rect>
            <!-- Instagram (30) -->
            <rect x="280" y="85" width="35" height="25" class="text-pink-500 fill-current" rx="4"></rect>
          </svg>
          <div class="absolute left-10 right-10 bottom-1.5 flex justify-between text-[8px] text-slate-400 font-bold font-mono">
            <span>WhatsApp (80)</span>
            <span>Messenger (50)</span>
            <span>Instagram (30)</span>
          </div>
        </div>
      </div>

      <!-- Graph 2: Resolution time trends -->
      <div class="glass-card space-y-4">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
          <i data-lucide="trending-up" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'معدل الالتزام باتفاقية الخدمة SLA' : 'SLA Compliance Trend (Resolution rates %)'}</span>
        </h4>
        
        <div class="relative w-full h-48 bg-slate-50 dark:bg-darkbg-900/40 rounded-xl border border-gray-100 dark:border-darkbg-700/40 p-4">
          <svg viewBox="0 0 400 140" class="w-full h-full text-slate-300 dark:text-slate-700">
            <line x1="40" y1="20" x2="360" y2="20" stroke="currentColor" stroke-dasharray="3,3" stroke-width="0.5"/>
            <line x1="40" y1="60" x2="360" y2="60" stroke="currentColor" stroke-dasharray="3,3" stroke-width="0.5"/>
            <line x1="40" y1="100" x2="360" y2="100" stroke="currentColor" stroke-dasharray="3,3" stroke-width="0.5"/>

            <path d="M 40 80 Q 100 60 160 50 T 280 30 T 360 20" fill="none" stroke="#16a34a" stroke-width="2.5"/>
            <circle cx="40" cy="80" r="3.5" class="text-success fill-current"/>
            <circle cx="160" cy="50" r="3.5" class="text-success fill-current"/>
            <circle cx="280" cy="30" r="3.5" class="text-success fill-current"/>
            <circle cx="360" cy="20" r="3.5" class="text-success fill-current"/>
          </svg>
          <div class="absolute left-10 right-10 bottom-1.5 flex justify-between text-[8px] text-slate-400 font-bold font-mono">
            <span>Sat (80%)</span>
            <span>Mon (91%)</span>
            <span>Wed (95%)</span>
            <span>Fri (98%)</span>
          </div>
        </div>
      </div>

    </div>
  `;
}

/* =========================================================================
   VIEW 3: CHAT SETTINGS TAB
   ========================================================================= */
function renderSettingsView(container, isAr) {
  const greeting = localStorage.getItem('chat_auto_reply_greeting') || (isAr ? 'مرحبًا بك في دعم AgriVet! المهندس الزراعي سيجيبك في ثوانٍ.' : 'Hello and welcome to AgriVet! An agent will be with you shortly.');
  const slaMinutes = localStorage.getItem('chat_sla_limit') || '15';

  container.className = "h-full overflow-y-auto space-y-6 text-xs text-slate-700 dark:text-gray-200 pr-1";
  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- Auto Replies settings -->
      <div class="glass-card space-y-6">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
          <i data-lucide="bot" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'إعدادات وكيل الذكاء الاصطناعي والرد الآلي' : 'AI Agent & Canned Auto-Replies'}</span>
        </h4>

        <form id="chat-settings-form" class="space-y-4 text-xs">
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'رسالة الترحيب الآلية الافتراضية:' : 'Default Chatbot Welcome Greeting:'}</label>
            <textarea id="set-auto-greeting" class="form-input text-xs h-20 resize-none font-sans" required>${greeting}</textarea>
          </div>

          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'زمن التنبيه بخرق اتفاقية الخدمة SLA (دقائق):' : 'SLA Breach Threshold warning (Minutes):'}</label>
            <input type="number" id="set-sla-limit" class="form-input text-xs font-mono" value="${slaMinutes}" min="1" max="120">
          </div>

          <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl flex items-center justify-between">
            <div class="space-y-0.5">
              <span class="font-bold text-slate-800 dark:text-gray-200 block">${isAr ? 'تشغيل الرد التلقائي للذكاء الاصطناعي' : 'Activate AI Chatbot auto-replies'}</span>
              <span class="text-[10px] text-slate-400 block">${isAr ? 'يقوم البوت بالإجابة المبدئية عند استلام أي رسائل جديدة' : 'Triggers bot welcome messages automatically'}</span>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" id="set-chatbot-toggle" checked class="sr-only peer">
              <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
            </label>
          </div>

          <button type="submit" class="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-md transition-all">
            ${isAr ? 'حفظ معايير الاتصالات' : 'Save Communication Configurations'}
          </button>
        </form>
      </div>

      <!-- Channel Webhook endpoints details -->
      <div class="glass-card space-y-4 text-slate-500 leading-relaxed">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
          <i data-lucide="link" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'معلومات تكامل قنوات Meta API' : 'Meta API Connection Parameters'}</span>
        </h4>
        
        <p>
          ${isAr ? 'تحتوي لوحة التحكم هذه على إعدادات توجيه خطوط الواتساب للشركات ورسائل الفيسبوك والإنستغرام التابعة لشركة Meta.' : 'This interface displays routing structures for corporate Meta WhatsApp Business, Facebook, and Instagram pipelines.'}
        </p>
        
        <div class="p-3 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl space-y-2 font-mono text-[9px]">
          <div>WhatsApp Callback Webhook:<br><span class="text-brand-500">https://agrivet.corp/api/meta/whatsapp</span></div>
          <div>Messenger Webhook:<br><span class="text-brand-500">https://agrivet.corp/api/meta/messenger</span></div>
          <div>Instagram Webhook:<br><span class="text-brand-500">https://agrivet.corp/api/meta/instagram</span></div>
        </div>
      </div>

    </div>
  `;

  // Attach submit listener
  document.getElementById("chat-settings-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const greet = document.getElementById("set-auto-greeting").value;
    const sla = document.getElementById("set-sla-limit").value;

    localStorage.setItem('chat_auto_reply_greeting', greet);
    localStorage.setItem('chat_sla_limit', sla);

    // Write audit trail
    const state = stateManager.getState();
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "CommunicationCenter",
      Action: "UPDATE_SETTINGS",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تحديث إعدادات ورسائل الرد الآلي للواتساب (SLA: ${sla} دقائق)`
    };

    stateManager.setState({
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    alert(isAr ? "تم حفظ إعدادات الاتصالات بنجاح!" : "Communication settings updated!");
  });
}

/* ==========================================
   FORM MODALS SUBMITS: ORDER, INVOICE, TICKET
   ========================================== */
function setupModals(isAr) {
  // Order Modal
  const orderModal = document.getElementById("chat-order-modal");
  const orderForm = document.getElementById("chat-order-form");
  const closeOrder = document.getElementById("close-chat-order");
  const cancelOrder = document.getElementById("cancel-chat-order");

  const closeOrderModal = () => {
    orderModal?.classList.add("hidden");
    orderForm?.reset();
  };

  closeOrder?.addEventListener("click", closeOrderModal);
  cancelOrder?.addEventListener("click", closeOrderModal);

  orderForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const productName = orderForm.elements["productName"].value;
    const qty = parseInt(orderForm.elements["qty"].value);
    const selectedOpt = orderForm.elements["productName"].options[orderForm.elements["productName"].selectedIndex];
    const price = parseFloat(selectedOpt.getAttribute("data-price"));

    const state = stateManager.getState();
    const currentOrders = [...state.orders];
    const thread = state.communicationThreads.find(t => t.ThreadId === activeThreadId);

    const newOrder = {
      OrderId: `${1000 + currentOrders.length + 1}`,
      CustomerName: thread ? thread.SenderName : "Marketplace Customer",
      TotalAmount: qty * price,
      Status: 1, // Pending
      OrderDate: new Date().toISOString().split('T')[0]
    };

    // Append a system chat message confirming the order
    const updatedThreads = state.communicationThreads.map(t => {
      if (t.ThreadId === activeThreadId) {
        return {
          ...t,
          LastMessage: isAr 
            ? `🛍️ تم إنشاء مسودة طلب مبيعات جديد رقم ${newOrder.OrderId} بقيمة ${newOrder.TotalAmount} ريال` 
            : `🛍️ Draft sales order #${newOrder.OrderId} generated (Total: ${newOrder.TotalAmount} SAR)`,
          Messages: [
            ...t.Messages,
            { 
              Direction: 'out', 
              Content: isAr 
                ? `🛍️ [تأكيد مبيعات ERP] تم تسجيل مسودة طلب بيع بالمنصة بنجاح:\nرقم الطلب: ${newOrder.OrderId}\nالمنتج: ${productName} (الكمية: ${qty})\nالإجمالي: ${newOrder.TotalAmount} ريال سعودي.` 
                : `🛍️ [ERP Order Generated]\nOrder ID: ${newOrder.OrderId}\nProduct: ${productName} (Qty: ${qty})\nTotal Amount: ${newOrder.TotalAmount} SAR.`, 
              Time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) 
            }
          ]
        };
      }
      return t;
    });

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Orders",
      Action: "CREATE_FROM_CHAT",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `توليد طلب مبيعات جديد (#${newOrder.OrderId}) مباشرة من محادثة العميل ${newOrder.CustomerName}`
    };

    stateManager.setState({
      orders: [newOrder, ...currentOrders],
      communicationThreads: updatedThreads,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    closeOrderModal();
    alert(isAr ? `تم إنشاء الطلب رقم #${newOrder.OrderId} وتأكيده في الشات!` : `Order #${newOrder.OrderId} generated successfully!`);
    switchView('inbox');
  });

  // Invoice Modal
  const invModal = document.getElementById("chat-invoice-modal");
  const invForm = document.getElementById("chat-invoice-form");
  const closeInv = document.getElementById("close-chat-invoice");
  const cancelInv = document.getElementById("cancel-chat-invoice");

  const closeInvModal = () => {
    invModal?.classList.add("hidden");
    invForm?.reset();
  };

  closeInv?.addEventListener("click", closeInvModal);
  cancelInv?.addEventListener("click", closeInvModal);

  invForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const productName = invForm.elements["productName"].value;
    const qty = parseInt(invForm.elements["qty"].value);
    const selectedOpt = invForm.elements["productName"].options[invForm.elements["productName"].selectedIndex];
    const price = parseFloat(selectedOpt.getAttribute("data-price"));

    const state = stateManager.getState();
    const currentInvoices = [...state.invoices];
    const thread = state.communicationThreads.find(t => t.ThreadId === activeThreadId);

    const baseAmount = qty * price;
    const taxAmount = baseAmount * 0.15;
    const totalAmount = baseAmount + taxAmount;

    const newInvoice = {
      InvoiceId: `inv-2026-${100 + currentInvoices.length + 1}`,
      SalesOrderId: "",
      CustomerName: thread ? thread.SenderName : "Marketplace Partner",
      TotalAmount: totalAmount,
      TaxAmount: taxAmount,
      PaidAmount: 0.00,
      Status: 1, // Unpaid
      Date: new Date().toISOString().split('T')[0],
      DueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      Items: [{ ProductName: productName, Quantity: qty, UnitPrice: price, TaxRate: 0.15 }]
    };

    // Append chat confirmation
    const updatedThreads = state.communicationThreads.map(t => {
      if (t.ThreadId === activeThreadId) {
        return {
          ...t,
          LastMessage: isAr 
            ? `📄 تم إصدار فاتورة ضريبية رقم ${newInvoice.InvoiceId} بقيمة ${newInvoice.TotalAmount} ريال` 
            : `📄 Tax Invoice ${newInvoice.InvoiceId} generated (Total: ${newInvoice.TotalAmount} SAR)`,
          Messages: [
            ...t.Messages,
            { 
              Direction: 'out', 
              Content: isAr 
                ? `📄 [فاتورة ضريبية ZATCA] تم إصدار الفاتورة الفورية بنجاح:\nرقم الفاتورة: ${newInvoice.InvoiceId}\nالإجمالي شامل الضريبة 15%: ${newInvoice.TotalAmount} ريال سعودي.\nيرجى السداد عبر المحفظة أو التحويل البنكي.` 
                : `📄 [ZATCA Tax Invoice Issued]\nInvoice ID: ${newInvoice.InvoiceId}\nTotal (Inc. VAT 15%): ${newInvoice.TotalAmount} SAR.\nPlease complete payment.`, 
              Time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) 
            }
          ]
        };
      }
      return t;
    });

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Invoices",
      Action: "CREATE_FROM_CHAT",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `إصدار فاتورة ضريبية فورية (${newInvoice.InvoiceId}) مباشرة من محادثة العميل ${newInvoice.CustomerName}`
    };

    stateManager.setState({
      invoices: [newInvoice, ...currentInvoices],
      communicationThreads: updatedThreads,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    closeInvModal();
    alert(isAr ? `تم تصدير الفاتورة ${newInvoice.InvoiceId} بنجاح!` : `Invoice ${newInvoice.InvoiceId} issued successfully!`);
    switchView('inbox');
  });

  // Ticket Modal
  const ticketModal = document.getElementById("chat-ticket-modal");
  const ticketForm = document.getElementById("chat-ticket-form");
  const closeTicket = document.getElementById("close-chat-ticket");
  const cancelTicket = document.getElementById("cancel-chat-ticket");

  const closeTicketModal = () => {
    ticketModal?.classList.add("hidden");
    ticketForm?.reset();
  };

  closeTicket?.addEventListener("click", closeTicketModal);
  cancelTicket?.addEventListener("click", closeTicketModal);

  ticketForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = ticketForm.elements["title"].value;
    const assignee = ticketForm.elements["assignee"].value;

    const state = stateManager.getState();
    const currentTasks = [...state.tasks];
    const thread = state.communicationThreads.find(t => t.ThreadId === activeThreadId);

    const newTicket = {
      TaskId: `t-${100 + currentTasks.length + 1}`,
      Title: title,
      ProjectName: isAr ? "دعم علاقات العملاء (CRM Support)" : "CRM Support",
      AssignedTo: assignee,
      Status: 1 // Pending
    };

    // Append chat confirmation
    const updatedThreads = state.communicationThreads.map(t => {
      if (t.ThreadId === activeThreadId) {
        return {
          ...t,
          LastMessage: isAr 
            ? `🛠️ تم فتح تذكرة دعم فني جديدة رقم ${newTicket.TaskId}` 
            : `🛠️ Support ticket ${newTicket.TaskId} opened`,
          Messages: [
            ...t.Messages,
            { 
              Direction: 'out', 
              Content: isAr 
                ? `🛠️ [تذكرة دعم فني] تم تسجيل البلاغ بنجاح:\nرقم التذكرة: ${newTicket.TaskId}\nالعنوان: ${title}\nالمسؤول المعين: ${assignee}. سيقوم الفني بالتواصل معك قريباً.` 
                : `🛠️ [Support Ticket Opened]\nTicket ID: ${newTicket.TaskId}\nSubject: ${title}\nAssigned Staff: ${assignee}.`, 
              Time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) 
            }
          ]
        };
      }
      return t;
    });

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Tasks",
      Action: "CREATE_FROM_CHAT",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `فتح تذكرة دعم فني للعميل مباشرة من الشات: ${title}`
    };

    stateManager.setState({
      tasks: [newTicket, ...currentTasks],
      communicationThreads: updatedThreads,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    closeTicketModal();
    alert(isAr ? `تم فتح التذكرة بنجاح بدور #${newTicket.TaskId}!` : `Support ticket #${newTicket.TaskId} opened successfully!`);
    switchView('inbox');
  });
}

function getPlatformIcon(platform) {
  if (platform === 'WhatsApp') return 'message-square';
  if (platform === 'Messenger') return 'facebook';
  if (platform === 'Instagram') return 'instagram';
  return 'message-circle';
}

function getPlatformColor(platform) {
  if (platform === 'WhatsApp') return 'bg-success/15 text-success';
  if (platform === 'Messenger') return 'bg-info/15 text-info';
  if (platform === 'Instagram') return 'bg-pink-500/10 text-pink-500';
  return 'bg-slate-100 text-slate-600';
}

function submitChatText(direction, isAr) {
  const input = document.getElementById("chat-message-input");
  if (!input) return;
  const content = input.value.trim();
  if (!content) return;

  const state = stateManager.getState();
  const threads = state.communicationThreads || [];
  const thread = threads.find(t => t.ThreadId === activeThreadId);
  if (!thread) return;

  const newMessage = {
    Direction: direction,
    Content: content,
    Time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  };

  const updatedThreads = threads.map(t => {
    if (t.ThreadId === activeThreadId) {
      return {
        ...t,
        LastMessage: direction === 'note' ? `📝 Note: ${content}` : content,
        Messages: [...t.Messages, newMessage],
        Unread: false
      };
    }
    return t;
  });

  const auditEntry = {
    AuditId: state.auditLogs.length + 10001,
    UserId: state.currentUser.UserId,
    EntityName: "CommunicationCenter",
    Action: direction === 'note' ? "CREATE_NOTE" : "SEND_MESSAGE",
    IPAddress: "127.0.0.1",
    CreatedAt: new Date().toISOString(),
    Description: direction === 'note' 
      ? `إضافة ملاحظة داخلية في محادثة العميل (${thread.SenderName})`
      : `إرسال رسالة رد للعميل (${thread.SenderName}): ${content.substring(0, 50)}...`
  };

  stateManager.setState({
    communicationThreads: updatedThreads,
    auditLogs: [auditEntry, ...state.auditLogs]
  });

  input.value = "";
  renderInboxThreads(isAr);
  renderActiveChat(isAr);
}
