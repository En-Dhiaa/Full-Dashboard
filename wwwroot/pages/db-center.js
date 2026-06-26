/* SQL Server Management Center Page Module (db-center.js) for DB Health, Connections, Slow Queries, Index Monitoring and Performance metrics */

import { stateManager } from '../js/state.js';

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  const metrics = state.sqlServerMetrics || { healthStatus: "Healthy", dbSizeGB: 120.0, activeConnections: 10, slowQueries: [], indexPerformance: [] };

  container.innerHTML = `
    <div class="fade-in space-y-6">
      
      <!-- Top header area -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="database" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'مركز إدارة قواعد البيانات SQL Server' : 'SQL Server Database Admin Center'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'مراقبة أداء محرك قاعدة البيانات، الجداول الفعالة، الاستعلامات البطيئة ومعدلات تشتت الفهارس والاتصالات المفتوحة.' : 'Monitor SQL database execution health, active database connections, table indexes fragmentation, and slow query logs.'}
          </p>
        </div>

        <div class="flex gap-2">
          <button id="run-db-healthcheck-btn" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 font-bold">
            <i data-lucide="refresh-cw" class="w-4 h-4"></i>
            <span>${isAr ? 'فحص صحة القاعدة' : 'Run Diagnostics'}</span>
          </button>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-success">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'حالة التشغيل العامة' : 'DB Engine Status'}</span>
          <span class="text-lg font-extrabold text-success flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 bg-success rounded-full animate-ping"></span>
            <span>${metrics.healthStatus}</span>
          </span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-600">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'حجم البيانات (GB)' : 'Database Size'}</span>
          <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${metrics.dbSizeGB} GB</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-warning">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'الاتصالات النشطة' : 'Active Connections'}</span>
          <span class="text-lg font-extrabold text-warning">${metrics.activeConnections}</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-danger">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'تعارضات الخيوط (Deadlocks)' : 'Deadlocks (24h)'}</span>
          <span class="text-lg font-extrabold text-danger">${metrics.deadlocksDetected}</span>
        </div>
      </div>

      <!-- Left / Right Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left 2 Cols: Index & Slow queries -->
        <div class="lg:col-span-2 space-y-6">
          
          <!-- Slow Queries Panel -->
          <div class="glass-card space-y-4">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <i data-lucide="clock" class="w-4 h-4 text-warning"></i>
              <span>${isAr ? 'سجل الاستعلامات بطيئة التنفيذ' : 'Slow Queries Execution Log'}</span>
            </h4>
            
            <div class="overflow-x-auto rounded-xl border border-gray-100 dark:border-darkbg-700/60 text-xs">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-bold uppercase border-b border-gray-100 dark:border-darkbg-700">
                    <th class="p-3 text-[10px]">${isAr ? 'الاستعلام SQL Query' : 'SQL Statement'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'زمن التنفيذ' : 'Duration'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'الصفوف المتأثرة' : 'Rows Read'}</th>
                    <th class="p-3 text-[10px] text-right">${isAr ? 'تعديل' : 'Optimize'}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/50 text-slate-700 dark:text-gray-200">
                  ${metrics.slowQueries.map(q => `
                    <tr class="hover:bg-slate-50/50 dark:hover:bg-darkbg-900/20">
                      <td class="p-3 font-mono text-[9px] max-w-sm truncate" title="${q.QueryText}">${q.QueryText}</td>
                      <td class="p-3 font-mono text-danger font-bold">${q.ExecutionTimeMs} ms</td>
                      <td class="p-3 font-mono text-slate-500">${q.AffectedRows.toLocaleString()}</td>
                      <td class="p-3 text-right">
                        <button class="tune-query-btn text-[10px] font-bold px-2.5 py-1 bg-brand-600/10 text-brand-600 rounded-lg hover:bg-brand-600 hover:text-white transition-all" data-id="${q.QueryId}">
                          ${isAr ? 'ضبط الفهرسة' : 'Tune Index'}
                        </button>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Indexes Performance -->
          <div class="glass-card space-y-4">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <i data-lucide="layers" class="w-4 h-4 text-brand-600"></i>
              <span>${isAr ? 'حالة تشتت فهارس الجداول (Index Fragmentation)' : 'Table Index Fragmentation Metrics'}</span>
            </h4>
            
            <div class="overflow-x-auto rounded-xl border border-gray-100 dark:border-darkbg-700/60 text-xs">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-bold uppercase border-b border-gray-100 dark:border-darkbg-700">
                    <th class="p-3 text-[10px]">${isAr ? 'الجدول (Table)' : 'Table Name'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'اسم الفهرس (Index)' : 'Index Identifier'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'نسبة التشتت' : 'Fragmentation'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'الإجراء المقترح' : 'Recommendation'}</th>
                    <th class="p-3 text-[10px] text-right">${isAr ? 'تنفيذ' : 'Action'}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/50 text-slate-700 dark:text-gray-200">
                  ${metrics.indexPerformance.map(idx => {
                    const fragColor = idx.FragmentationPct > 30 ? 'text-danger' : idx.FragmentationPct > 10 ? 'text-warning' : 'text-success';
                    return `
                      <tr class="hover:bg-slate-50/50 dark:hover:bg-darkbg-900/20">
                        <td class="p-3 font-semibold">${idx.TableName}</td>
                        <td class="p-3 font-mono text-[10px] text-slate-500">${idx.IndexName}</td>
                        <td class="p-3 font-mono font-bold ${fragColor}">${idx.FragmentationPct}%</td>
                        <td class="p-3 font-semibold text-slate-600 dark:text-gray-300">${idx.ActionNeeded}</td>
                        <td class="p-3 text-right">
                          ${idx.ActionNeeded !== 'None' 
                            ? `<button class="rebuild-index-btn text-[10px] font-bold px-2 py-1 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-lg shadow-sm" data-table="${idx.TableName}" data-index="${idx.IndexName}">
                                 ${isAr ? 'إعادة بناء' : 'Rebuild'}
                               </button>`
                            : `<span class="text-[10px] text-slate-400 font-bold">Optimal</span>`
                          }
                        </td>
                      </tr>
                    `;
                  }).join("")}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        <!-- Right 1 Col: Performance Metrics & Locks -->
        <div class="space-y-6">
          <div class="glass-card space-y-4">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <i data-lucide="gauge" class="w-4 h-4 text-brand-600"></i>
              <span>${isAr ? 'موارد خادم قاعدة البيانات' : 'Engine Performance & Resources'}</span>
            </h4>
            
            <div class="space-y-4 text-xs">
              <!-- Buffer Cache Hit Ratio -->
              <div class="space-y-1">
                <div class="flex justify-between text-slate-500 font-semibold text-[10px]">
                  <span>Buffer Cache Hit Ratio:</span>
                  <span class="text-success font-bold">99.8%</span>
                </div>
                <div class="w-full h-1.5 bg-slate-100 dark:bg-darkbg-800 rounded-full overflow-hidden">
                  <div class="h-full bg-success rounded-full" style="width: 99.8%"></div>
                </div>
              </div>

              <!-- Storage utilization -->
              <div class="space-y-1">
                <div class="flex justify-between text-slate-500 font-semibold text-[10px]">
                  <span>Disk Space Used (AWS SAN):</span>
                  <span class="text-slate-700 dark:text-gray-300 font-bold">71.3%</span>
                </div>
                <div class="w-full h-1.5 bg-slate-100 dark:bg-darkbg-800 rounded-full overflow-hidden">
                  <div class="h-full bg-brand-600 rounded-full" style="width: 71.3%"></div>
                </div>
              </div>

              <!-- CPU Usage -->
              <div class="space-y-1">
                <div class="flex justify-between text-slate-500 font-semibold text-[10px]">
                  <span>SQL Service CPU Usage:</span>
                  <span class="text-slate-700 dark:text-gray-300 font-bold">14.5%</span>
                </div>
                <div class="w-full h-1.5 bg-slate-100 dark:bg-darkbg-800 rounded-full overflow-hidden">
                  <div class="h-full bg-success rounded-full" style="width: 14.5%"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Active Lock Blocks -->
          <div class="glass-card space-y-3 text-xs">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <i data-lucide="lock" class="w-4 h-4 text-brand-600"></i>
              <span>${isAr ? 'تأمين الجداول والأقفال' : 'Active Lock Pools'}</span>
            </h4>
            <div class="space-y-2 text-slate-500">
              <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
                <span>Shared Locks (S):</span>
                <span class="font-mono font-bold">142</span>
              </div>
              <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
                <span>Exclusive Locks (X):</span>
                <span class="font-mono font-bold">2</span>
              </div>
              <div class="flex justify-between pb-1.5">
                <span>Uptime:</span>
                <span class="font-mono font-bold text-brand-600">${metrics.uptime}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  `;

  // Attach diagnostic run listener
  document.getElementById("run-db-healthcheck-btn")?.addEventListener("click", () => {
    alert(isAr 
      ? "بدء تشغيل تشخيصات محرك SQL Server... جميع اتصالات ومستودعات البيانات مطابقة للمواصفات وآمنة!" 
      : "Running full SQL Server Diagnostics... Database engine connection parameters are nominal!");
  });

  // Rebuild index action handler
  container.querySelectorAll(".rebuild-index-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tbl = btn.getAttribute("data-table");
      const idx = btn.getAttribute("data-index");
      btn.innerHTML = `<span class="inline-block animate-spin mr-1">🔄</span> ${isAr ? 'إعادة...' : 'Rebuilding...'}`;
      btn.disabled = true;

      setTimeout(() => {
        const currentMetrics = { ...state.sqlServerMetrics };
        const updatedIdx = currentMetrics.indexPerformance.map(i => {
          if (i.IndexName === idx) {
            return { ...i, FragmentationPct: 0.8, ActionNeeded: "None" };
          }
          return i;
        });

        const auditEntry = {
          AuditId: state.auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "SqlDatabase",
          Action: "REBUILD_INDEX",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `تنفيذ أمر صيانة وإعادة بناء الفهرس (${idx}) على الجدول ${tbl} لتقليل التشتت`
        };

        stateManager.setState({
          sqlServerMetrics: { ...currentMetrics, indexPerformance: updatedIdx },
          auditLogs: [auditEntry, ...state.auditLogs]
        });

        alert(isAr ? "تم إعادة بناء الفهرس بنجاح وخفض التشتت إلى 0.8%!" : "Index rebuild command completed successfully!");
        render();
      }, 1200);
    });
  });

  // Tune query handler
  container.querySelectorAll(".tune-query-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const qid = btn.getAttribute("data-id");
      const query = metrics.slowQueries.find(q => q.QueryId === qid);
      if (!query) return;

      btn.disabled = true;
      btn.innerHTML = `<span class="inline-block animate-spin mr-1">🔄</span> ${isAr ? 'ضبط...' : 'Tuning...'}`;

      setTimeout(() => {
        // Remove from slow queries list as tuned
        const remainingQueries = metrics.slowQueries.filter(q => q.QueryId !== qid);
        const auditEntry = {
          AuditId: state.auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "SqlDatabase",
          Action: "TUNE_QUERY",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `ضبط وضبط خطة الاستعلام البطيء: ${query.QueryText.slice(0, 50)}... بإضافة فهرس تغطية جديد`
        };

        stateManager.setState({
          sqlServerMetrics: {
            ...state.sqlServerMetrics,
            slowQueries: remainingQueries
          },
          auditLogs: [auditEntry, ...state.auditLogs]
        });

        alert(isAr ? "تم ضبط وتحسين الاستعلام وإضافته لخطة الفهرسة!" : "Query tuned successfully!");
        render();
      }, 1000);
    });
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
