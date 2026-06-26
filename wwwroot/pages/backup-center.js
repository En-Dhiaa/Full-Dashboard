/* Backup & Recovery Center Page Module (backup-center.js) for Backup jobs execution, restore operations and backups history */

import { stateManager } from '../js/state.js';

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  const history = state.backupHistory || [];

  container.innerHTML = `
    <div class="fade-in space-y-6">
      
      <!-- Top header area -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="hard-drive" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'مركز النسخ الاحتياطي واستعادة البيانات' : 'Backup & Data Recovery Center'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'إنشاء نسخ احتياطية كاملة وتراكمية لقاعدة البيانات والملفات، جدولة عمليات الأتمتة واستعادة النظام لنقاط تاريخية.' : 'Perform manual full or incremental backups, configure cloud snapshots storage, and execute system recovery points.'}
          </p>
        </div>
      </div>

      <!-- Quick stats grids -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-600">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'حجم النسخ الإجمالي (MB)' : 'Total Backup Storage'}</span>
          <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">1,905 MB</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-success">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'آخر فحص وسلامة للنسخ' : 'Backup Health Scan'}</span>
          <span class="text-lg font-extrabold text-success flex items-center gap-1">
            <i data-lucide="shield-check" class="w-5 h-5"></i>
            <span>Validated</span>
          </span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-600">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'النسخ النشطة المجدولة' : 'Active Schedules'}</span>
          <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">3</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-warning">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'تاريخ آخر نسخة ناجحة' : 'Last Backup Execution'}</span>
          <span class="text-[11px] font-extrabold text-warning mt-1.5 font-mono">Today, 02:00 AM</span>
        </div>
      </div>

      <!-- Left / Right Panel -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left: Backup Actions Form & Schedules (1 Col) -->
        <div class="space-y-6">
          
          <!-- Launch Backup Form -->
          <div class="glass-card space-y-4">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <i data-lucide="play" class="w-4 h-4 text-brand-600"></i>
              <span>${isAr ? 'تشغيل عملية نسخ احتياطي فوري' : 'Launch Immediate Backup'}</span>
            </h4>

            <form id="backup-form" class="space-y-4 text-xs text-slate-700 dark:text-gray-200">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'نوع النسخة الاحتياطية:' : 'Backup Level / Type:'}</label>
                <select id="backup-type" class="form-input text-xs font-semibold">
                  <option value="Full">${isAr ? 'كامل لقاعدة البيانات (Full DB Backup)' : 'Full DB Backup (Full)'}</option>
                  <option value="Incremental">${isAr ? 'تراكمي التغييرات (Incremental)' : 'Changes Only (Incremental)'}</option>
                  <option value="File Storage">${isAr ? 'ملفات الفواتير والمرفقات (File backup)' : 'Invoices & Media Files (File backup)'}</option>
                </select>
              </div>

              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'مستودع وموقع الحفظ المستهدف:' : 'Destination Target Repository:'}</label>
                <select id="backup-target" class="form-input text-xs font-semibold">
                  <option value="AWS S3 Cloud">AWS S3 Cloud Storage (الرياض)</option>
                  <option value="Local SAN Server">SAN Local Server (محلي)</option>
                  <option value="Google Cloud Bucket">Google Cloud Storage (جدة)</option>
                </select>
              </div>

              <button type="submit" id="trigger-backup-btn" class="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-md transition-all flex items-center justify-center gap-1.5">
                <i data-lucide="database" class="w-4 h-4"></i>
                <span>${isAr ? 'بدء تشغيل النسخ الاحتياطي' : 'Start Backup Task'}</span>
              </button>
            </form>
          </div>

          <!-- Active Schedules -->
          <div class="glass-card space-y-4">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <i data-lucide="clock" class="w-4 h-4 text-brand-600"></i>
              <span>${isAr ? 'جدولة النسخ الاحتياطي المؤتمتة' : 'Automated Backup Schedules'}</span>
            </h4>

            <div class="space-y-2.5 text-xs">
              <div class="p-2.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl space-y-1">
                <div class="flex justify-between font-bold">
                  <span>${isAr ? 'نسخة قاعدة بيانات يومية كاملة' : 'Daily Full DB Backup'}</span>
                  <span class="text-success font-semibold">Active</span>
                </div>
                <div class="text-[10px] text-slate-400 font-mono">${isAr ? 'توقيت: 02:00 AM | المسار: AWS S3' : 'Time: 02:00 AM | Target: AWS S3'}</div>
              </div>

              <div class="p-2.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl space-y-1">
                <div class="flex justify-between font-bold">
                  <span>${isAr ? 'نسخة المرفقات أسبوعية' : 'Weekly Files Snapshot'}</span>
                  <span class="text-success font-semibold">Active</span>
                </div>
                <div class="text-[10px] text-slate-400 font-mono">${isAr ? 'توقيت: كل جمعة | المسار: SAN Server' : 'Time: Every Friday | Target: SAN Server'}</div>
              </div>
            </div>
          </div>

        </div>

        <!-- Right: Backup History Ledger & Restore Trigger (2 Cols) -->
        <div class="lg:col-span-2 space-y-6">
          <div class="glass-card space-y-4">
            <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
                <i data-lucide="history" class="w-4 h-4 text-brand-600"></i>
                <span>${isAr ? 'سجل النسخ الاحتياطية ونقاط الاستعادة' : 'Backup Snapshots Ledger & Recovery points'}</span>
              </h4>
              <button id="validate-backups-btn" class="text-[10px] font-bold text-brand-600 hover:text-brand-700 transition-colors">
                ${isAr ? 'فحص سلامة الملفات' : 'Validate Snapshots'}
              </button>
            </div>

            <div class="overflow-x-auto rounded-xl border border-gray-100 dark:border-darkbg-700/60 text-xs">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 dark:bg-darkbg-900/60 text-slate-400 font-bold uppercase border-b border-gray-100 dark:border-darkbg-700">
                    <th class="p-3 text-[10px]">${isAr ? 'رقم النسخة' : 'Backup Code'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'نوع النسخة' : 'Type'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'الموقع المستهدف' : 'Location'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'الحجم' : 'File Size'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'تاريخ الحفظ' : 'Saved Date'}</th>
                    <th class="p-3 text-[10px]">${isAr ? 'حالة الفحص' : 'Verification'}</th>
                    <th class="p-3 text-[10px] text-right">${isAr ? 'إجراءات' : 'Restore'}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-darkbg-700/50 text-slate-700 dark:text-gray-200">
                  ${history.map(job => {
                    const statusClass = job.Status === 'Validated' ? 'bg-success/10 text-success border-success/20' : 'bg-slate-100 text-slate-400 dark:bg-darkbg-900/60';
                    return `
                      <tr class="hover:bg-slate-50/50 dark:hover:bg-darkbg-900/20">
                        <td class="p-3 font-mono text-[10px] font-bold">${job.Code || job.BackupId}</td>
                        <td class="p-3 font-semibold text-slate-800 dark:text-gray-200">${job.Type}</td>
                        <td class="p-3 text-slate-500 font-mono text-[10px]">${job.Target}</td>
                        <td class="p-3 font-mono font-medium text-slate-600 dark:text-gray-400">${job.SizeMB} MB</td>
                        <td class="p-3 font-mono text-[10px] text-slate-400">${job.Date}</td>
                        <td class="p-3"><span class="px-2 py-0.5 rounded text-[9px] font-bold border ${statusClass}">${job.Status}</span></td>
                        <td class="p-3 text-right">
                          <button class="restore-backup-btn text-[10px] font-bold px-2 py-1 bg-warning hover:bg-amber-600 text-slate-900 rounded-lg shadow-sm transition-colors" data-id="${job.BackupId}">
                            ${isAr ? 'استعادة' : 'Restore'}
                          </button>
                        </td>
                      </tr>
                    `;
                  }).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

    </div>
  `;

  // Attach manual backup execution listener
  document.getElementById("backup-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = document.getElementById("backup-type").value;
    const target = document.getElementById("backup-target").value;
    const btn = document.getElementById("trigger-backup-btn");

    btn.disabled = true;
    btn.innerHTML = `<span class="inline-block animate-spin mr-1">🔄</span> ${isAr ? 'جاري النسخ الاحتياطي...' : 'Executing Backup...'}`;

    setTimeout(() => {
      const codeAcronym = type === 'Full' ? 'FBK' : type === 'Incremental' ? 'IBK' : 'FLB';
      const newJob = {
        BackupId: `bak-${Date.now()}`,
        Type: type,
        Source: type === 'File Storage' ? 'Invoice Receipts PDF' : 'Database (AgriVetDB)',
        Target: target,
        SizeMB: type === 'Full' ? 1250 : type === 'Incremental' ? 120 : 350,
        Date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        Status: "Validated",
        Code: `${codeAcronym}-${new Date().toISOString().replace(/[-:T]/g, '').slice(0, 8)}`
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "BackupCenter",
        Action: "CREATE_BACKUP",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `توليد نسخة احتياطية جديدة (${newJob.Code}) من نوع ${type} وحفظها في مستودع ${target}`
      };

      stateManager.setState({
        backupHistory: [newJob, ...state.backupHistory],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr 
        ? `تم إنشاء النسخة الاحتياطية (${newJob.Code}) بنجاح والتحقق من سلامتها!` 
        : `Backup task completed successfully! Snapshot verified: ${newJob.Code}`);
      render();
    }, 1500);
  });

  // Attach restore button listener
  container.querySelectorAll(".restore-backup-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const job = history.find(j => j.BackupId === id);
      if (!job) return;

      const confirmMsg = isAr 
        ? `🚨 تحذير: استعادة النظام للنسخة الاحتياطية (${job.Code}) سيعيد تهيئة قاعدة البيانات بالكامل للتاريخ المذكور. هل تريد المتابعة؟` 
        : `🚨 WARNING: Restoring the system to snapshot (${job.Code}) will overwrite active database records. Do you wish to proceed?`;

      if (confirm(confirmMsg)) {
        btn.disabled = true;
        btn.innerHTML = `<span class="inline-block animate-spin mr-1">🔄</span> ${isAr ? 'جاري الاستعادة...' : 'Restoring System...'}`;

        setTimeout(() => {
          const auditEntry = {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "BackupCenter",
            Action: "RESTORE_BACKUP",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `استعادة قاعدة البيانات والنظام بالكامل لنقطة النسخة الاحتياطية: ${job.Code}`
          };

          stateManager.setState({
            auditLogs: [auditEntry, ...state.auditLogs]
          });

          alert(isAr ? "تم استعادة النظام وقاعدة البيانات بنجاح لنسخة تاريخ الحفظ!" : "System recovery point successfully applied!");
          render();
        }, 2000);
      }
    });
  });

  // Attach validation button listener
  document.getElementById("validate-backups-btn")?.addEventListener("click", () => {
    alert(isAr 
      ? "بدء فحص ومطابقة سلامة ملفات النسخ الاحتياطي... جميع النقاط والملفات مطابقة وتعمل بنسبة 100%!" 
      : "Performing hash validation on snapshot files... All storage pools are certified!");
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
