/* PWA Management Center Page Module (pwa-center.js) for Offline capabilities, Cache registries, background sync queue and installation settings */

import { stateManager } from '../js/state.js';

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  const pwa = state.pwaStats || { offlineCachedFiles: 140, serviceWorkerStatus: "Running", installState: "Installed", backgroundSyncQueue: [] };

  container.innerHTML = `
    <div class="fade-in space-y-6">
      
      <!-- Top header area -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="smartphone" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'مركز إدارة التطبيقات المتنقلة PWA والعمل دون اتصال' : 'PWA Portal & Offline Engine'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'التحكم في التخزين المؤقت المحلي للمتصفح، طوابير المزامنة عند انقطاع الاتصال (Background Sync)، وحالة تثبيت التطبيق.' : 'Manage offline asset cache pools, background synchronization queues, and application installation parameters.'}
          </p>
        </div>
      </div>

      <!-- Quick status grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-success">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'حالة الخدمة (Service Worker)' : 'Service Worker Status'}</span>
          <span class="text-lg font-extrabold text-success flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 bg-success rounded-full animate-ping"></span>
            <span>${pwa.serviceWorkerStatus}</span>
          </span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-600">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'أصول الويب المخزنة مؤقتاً' : 'Cached Static Assets'}</span>
          <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${pwa.offlineCachedFiles} files</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-600">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'حالة التثبيت على الهاتف/الحاسب' : 'Device Install State'}</span>
          <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${pwa.installState}</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-warning">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'عمليات مزامنة معلقة' : 'Background Sync Queue'}</span>
          <span class="text-lg font-extrabold text-warning" id="pwa-pending-sync-count">${pwa.backgroundSyncQueue.filter(s => s.Status === 'Pending').length}</span>
        </div>
      </div>

      <!-- Left / Right Panel -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left: Cache management and simulation (1 Col) -->
        <div class="space-y-6">
          
          <!-- Cache Management -->
          <div class="glass-card space-y-4 text-xs">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <i data-lucide="folder-sync" class="w-4 h-4 text-brand-600"></i>
              <span>${isAr ? 'إدارة الذاكرة المؤقتة (Cache Storage)' : 'Cache Storage Management'}</span>
            </h4>

            <div class="space-y-2.5 text-slate-500">
              <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
                <span>Tailwind CSS Local Asset:</span>
                <span class="font-mono text-[10px]">tailwind.min.css (2.4MB)</span>
              </div>
              <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
                <span>Lucide Icons Local Asset:</span>
                <span class="font-mono text-[10px]">lucide.min.js (420KB)</span>
              </div>
              <div class="flex justify-between pb-1.5">
                <span>IndexedDB Client Table:</span>
                <span class="font-mono text-[10px]">erp_offline_v1 (1.8MB)</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 dark:border-darkbg-700/40">
              <button id="pwa-clear-cache-btn" class="py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-bold shadow-sm transition-colors text-slate-700 dark:text-gray-200">
                ${isAr ? 'تطهير الذاكرة المؤقتة' : 'Clear Browser Cache'}
              </button>
              <button id="pwa-force-update-btn" class="py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-sm transition-colors">
                ${isAr ? 'تحديث ملفات التشغيل' : 'Check SW Update'}
              </button>
            </div>
          </div>

          <!-- Offline Simulation Mode -->
          <div class="glass-card space-y-4 text-xs">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <i data-lucide="wifi-off" class="w-4 h-4 text-warning"></i>
              <span>${isAr ? 'محاكي انقطاع شبكة الإنترنت' : 'Offline State Simulation'}</span>
            </h4>

            <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700 rounded-xl flex items-center justify-between">
              <div class="space-y-0.5">
                <span class="font-bold text-slate-800 dark:text-gray-200 block">${isAr ? 'محاكاة وضع دون اتصال' : 'Simulate Offline State'}</span>
                <span class="text-[10px] text-slate-400 block">${isAr ? 'يقوم بفصل الاتصال مع الخادم وتفعيل التخزين المحلي' : 'Locks outbound API requests to local cache'}</span>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="offline-sim-toggle" class="sr-only peer">
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-warning"></div>
              </label>
            </div>
          </div>

        </div>

        <!-- Right: Background Sync Queue & Synchronization ledger (2 Cols) -->
        <div class="lg:col-span-2 space-y-6">
          <div class="glass-card space-y-4">
            <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
                <i data-lucide="refresh-cw" class="w-4 h-4 text-brand-600"></i>
                <span>${isAr ? 'طابور مزامنة البيانات عند عودة الاتصال' : 'Background Synchronization Ledger'}</span>
              </h4>
              <button id="pwa-force-sync-btn" class="text-[10px] font-bold px-2 py-1 bg-brand-600/10 hover:bg-brand-600 hover:text-white text-brand-600 rounded-lg shadow-sm transition-all">
                ${isAr ? 'مزامنة الطابور الآن' : 'Force Queue Sync'}
              </button>
            </div>

            <div class="overflow-x-auto rounded-xl border border-gray-100 dark:border-darkbg-700/60 text-xs">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-bold uppercase border-b border-gray-100 dark:border-darkbg-700">
                    <th class="p-3 text-[10px]">${isAr ? 'رقم العملية' : 'Sync ID'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'الوحدة البرمجية' : 'ERP Component'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'البيانات المسجلة مؤقتاً' : 'Queued Payload'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'تاريخ الإدراج' : 'Timestamp'}</th>
                    <th class="p-3 text-[10px] text-right">${isAr ? 'الحالة' : 'Status'}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/50 text-slate-700 dark:text-gray-200" id="pwa-sync-tbody">
                  <!-- Loaded dynamically -->
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

    </div>
  `;

  renderSyncTable(isAr);

  // Clear cache action
  document.getElementById("pwa-clear-cache-btn")?.addEventListener("click", () => {
    alert(isAr ? "تم إخلاء وتطهير ذاكرة التخزين المؤقت للمتصفح بنجاح!" : "Browser local cache storage cleared!");
  });

  // Force SW update check
  document.getElementById("pwa-force-update-btn")?.addEventListener("click", () => {
    alert(isAr 
      ? "ملفات التشغيل المحلية مطابقة لآخر إصدار على الخادم!" 
      : "Service Worker check complete: local assets are up-to-date!");
  });

  // Offline simulator trigger
  document.getElementById("offline-sim-toggle")?.addEventListener("change", (e) => {
    const isOffline = e.target.checked;
    
    // Add pending sync jobs to demonstrate queue behavior if set offline
    if (isOffline) {
      const offlineJobs = [
        { SyncId: `sync-${Date.now()}-1`, Module: "Sales Order", Payload: "Order for farm - SAR 3,420.00", Status: "Pending", Date: new Date().toISOString().replace('T', ' ').slice(0, 16) },
        { SyncId: `sync-${Date.now()}-2`, Module: "Suppliers Update", Payload: "Supplier Delta tax details rewrite", Status: "Pending", Date: new Date().toISOString().replace('T', ' ').slice(0, 16) }
      ];

      stateManager.setState({
        pwaStats: {
          ...state.pwaStats,
          backgroundSyncQueue: [...offlineJobs, ...pwa.backgroundSyncQueue]
        }
      });

      alert(isAr 
        ? "تنبيه: تم فصل الاتصال محاكاةً! تم حفظ العمليات الجديدة محلياً ووضعها في طابور المزامنة الخلفية." 
        : "Simulation Mode: Offline! Outbound transactions are queued in local Background Sync Registry.");
    } else {
      alert(isAr 
        ? "تمت العودة للوضع المتصل! يرجى الضغط على زر (مزامنة الطابور) لدفع العمليات المتراكمة." 
        : "Online state restored. Press (Force Queue Sync) to execute deferred transactions.");
    }
    render();
  });

  // Force Sync Queue action
  document.getElementById("pwa-force-sync-btn")?.addEventListener("click", () => {
    const queue = stateManager.getState().pwaStats.backgroundSyncQueue;
    const pending = queue.filter(q => q.Status === 'Pending');
    
    if (pending.length === 0) {
      alert(isAr ? "طابور المزامنة الخلفية فارغ ومستقر!" : "Background Sync queue is clean!");
      return;
    }

    const updatedQueue = queue.map(q => {
      if (q.Status === 'Pending') {
        return { ...q, Status: 'Synced' };
      }
      return q;
    });

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "PwaCenter",
      Action: "FORCE_SYNC_QUEUE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `دفع وتطهير طابور المزامنة الخلفية لعدد ${pending.length} معاملات مسجلة دون اتصال`
    };

    stateManager.setState({
      pwaStats: {
        ...state.pwaStats,
        backgroundSyncQueue: updatedQueue
      },
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    alert(isAr ? `تمت مزامنة عدد (${pending.length}) معاملات مع قاعدة البيانات المركزية بنجاح!` : `Synced (${pending.length}) offline transactions with primary SQL tables!`);
    render();
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderSyncTable(isAr) {
  const tbody = document.getElementById("pwa-sync-tbody");
  if (!tbody) return;

  const state = stateManager.getState();
  const queue = state.pwaStats?.backgroundSyncQueue || [];

  if (queue.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="p-6 text-center text-slate-400">${isAr ? 'طابور المزامنة فارغ حالياً.' : 'Background Sync queue is empty.'}</td></tr>`;
    return;
  }

  tbody.innerHTML = queue.map(q => {
    const statusClass = q.Status === 'Synced' ? 'bg-success/10 text-success border-success/20' : 'bg-warning/10 text-warning border-warning/20';
    return `
      <tr class="hover:bg-slate-50/50 dark:hover:bg-darkbg-900/20">
        <td class="p-3 font-mono text-[10px] font-bold">${q.SyncId}</td>
        <td class="p-3 font-semibold text-slate-800 dark:text-gray-200">${q.Module}</td>
        <td class="p-3 text-slate-500 font-mono text-[10px]">${q.Payload}</td>
        <td class="p-3 font-mono text-[10px] text-slate-400">${q.Date}</td>
        <td class="p-3 text-right"><span class="px-2 py-0.5 rounded text-[9px] font-bold border ${statusClass}">${q.Status}</span></td>
      </tr>
    `;
  }).join("");
}
