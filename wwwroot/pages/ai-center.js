/* AI Center Page Module (ai-center.js) for Demand Forecasting, Inventory Prediction, Smart Reorders, and Anomaly Detection */

import { stateManager } from '../js/state.js';

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  const aiData = state.aiCenter || { demandForecast: [], inventoryPredictions: [], anomalies: [] };

  container.innerHTML = `
    <div class="fade-in space-y-6">
      
      <!-- Top header area -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="brain" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'مركز الذكاء الاصطناعي والتنبؤات الزراعية' : 'AI Analytics & Prediction Center'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'محرك التنبؤ بالطلب على البذور والأسمدة، التنبؤ بجدولة المخزون، اقتراح أوامر التوريد ورصد الشذوذ المالي.' : 'AI Demand forecasting, inventory depletion predictions, smart reorders suggestion engine, and financial anomaly detector.'}
          </p>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-danger">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'شذوذ مالي مكتشف (خطر)' : 'AI Anomalies Detected'}</span>
          <span id="ai-anom-count" class="text-lg font-extrabold text-danger">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-warning">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'منتجات مهددة بنفاد المخزون' : 'Critical Stockouts (7 Days)'}</span>
          <span id="ai-critical-count" class="text-lg font-extrabold text-warning">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-success">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'نسبة ثقة تنبؤات المبيعات' : 'Forecast Confidence'}</span>
          <span class="text-lg font-extrabold text-success">94.8%</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20 border-l-4 border-l-brand-600">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'معدل الطلب المتوقع (الشهر القادم)' : 'Expected Sales Growth'}</span>
          <span class="text-lg font-extrabold text-brand-500">+18.2%</span>
        </div>
      </div>

      <!-- Main Layout Panels Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left: Forecasting Graphic & Anomalies -->
        <div class="lg:col-span-2 space-y-6">
          
          <!-- Demand Forecast Chart Widget -->
          <div class="glass-card space-y-4">
            <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
                <i data-lucide="trending-up" class="w-4 h-4 text-brand-600"></i>
                <span>${isAr ? 'منحنى التنبؤ بالطلب الزراعي (المبيعات الحقيقية مقابل الذكاء الاصطناعي)' : 'Seed & Fertilizer Demand Forecast (Actual vs AI)'}</span>
              </h4>
            </div>

            <!-- SVG Graph Container -->
            <div class="relative w-full h-60 bg-slate-50 dark:bg-darkbg-900/40 rounded-2xl border border-gray-100 dark:border-darkbg-700/40 p-4">
              <!-- Y-Axis Labels -->
              <div class="absolute left-2 top-4 bottom-8 flex flex-col justify-between text-[8px] text-slate-400 font-mono">
                <span>160K</span>
                <span>120K</span>
                <span>80K</span>
                <span>40K</span>
                <span>0K</span>
              </div>
              
              <!-- Drawing Line Charts in Pure SVG -->
              <svg viewBox="0 0 500 180" class="w-full h-full text-slate-300 dark:text-slate-700">
                <!-- Grid lines -->
                <line x1="40" y1="20" x2="480" y2="20" stroke="currentColor" stroke-dasharray="3,3" stroke-width="0.5"/>
                <line x1="40" y1="55" x2="480" y2="55" stroke="currentColor" stroke-dasharray="3,3" stroke-width="0.5"/>
                <line x1="40" y1="90" x2="480" y2="90" stroke="currentColor" stroke-dasharray="3,3" stroke-width="0.5"/>
                <line x1="40" y1="125" x2="480" y2="125" stroke="currentColor" stroke-dasharray="3,3" stroke-width="0.5"/>
                
                <!-- X-Axis line -->
                <line x1="40" y1="150" x2="480" y2="150" stroke="#94a3b8" stroke-width="1"/>

                <!-- Curve 1: Actual Sales (Green) -->
                <!-- Points: Jan(40,120) Feb(100,113) Mar(160,95) Apr(220,105) May(280,83) Jun(340,71) -->
                <path d="M 40 120 Q 70 122 100 113 T 160 95 T 220 105 T 280 83 T 340 71" fill="none" stroke="#16a34a" stroke-width="2.5"/>
                <circle cx="40" cy="120" r="3.5" class="text-success fill-current"/>
                <circle cx="100" cy="113" r="3.5" class="text-success fill-current"/>
                <circle cx="160" cy="95" r="3.5" class="text-success fill-current"/>
                <circle cx="220" cy="105" r="3.5" class="text-success fill-current"/>
                <circle cx="280" cy="83" r="3.5" class="text-success fill-current"/>
                <circle cx="340" cy="71" r="3.5" class="text-success fill-current"/>

                <!-- Curve 2: AI Forecasted Trend (Blue/Dashed after June) -->
                <!-- Points: Jan(40,122) Feb(100,115) Mar(160,99) Apr(220,102) May(280,89) Jun(340,77) Jul(400,60) Aug(460,49) -->
                <path d="M 40 122 Q 70 125 100 115 T 160 99 T 220 102 T 280 89 T 340 77" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="2,2"/>
                <path d="M 340 77 Q 370 68 400 60 T 460 49" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
                <circle cx="400" cy="60" r="3.5" class="text-brand-600 fill-current"/>
                <circle cx="460" cy="49" r="3.5" class="text-brand-600 fill-current"/>
              </svg>

              <!-- Month Labels -->
              <div class="absolute left-10 right-4 bottom-2 flex justify-between text-[8px] text-slate-400 font-bold uppercase">
                <span>يناير</span>
                <span>فبراير</span>
                <span>مارس</span>
                <span>أبريل</span>
                <span>مايو</span>
                <span>يونيو</span>
                <span>يوليو (متوقع)</span>
                <span>أغسطس (متوقع)</span>
              </div>
            </div>
            
            <div class="flex justify-between items-center text-[10px] text-slate-400">
              <div class="flex gap-4">
                <span class="flex items-center gap-1"><span class="w-3 h-3 bg-success rounded-full"></span>${isAr ? 'المبيعات الفعلية' : 'Actual Sales'}</span>
                <span class="flex items-center gap-1"><span class="w-3 h-3 bg-brand-500 rounded-full"></span>${isAr ? 'تنبؤات الذكاء الاصطناعي' : 'AI Predicted'}</span>
              </div>
              <span class="font-mono text-[9px]">${isAr ? 'تحديث تلقائي كل 24 ساعة' : 'Refreshed every 24h'}</span>
            </div>
          </div>

          <!-- Anomalies List Widget -->
          <div class="glass-card space-y-4">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5 pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
              <i data-lucide="shield-alert" class="w-4 h-4 text-danger"></i>
              <span>${isAr ? 'رصد الشذوذ المالي والمخزني النشط' : 'AI Anomaly & Fraud Detection Stream'}</span>
            </h4>
            
            <div id="anomaly-list" class="space-y-3">
              <!-- Rendered dynamically -->
            </div>
          </div>

        </div>

        <!-- Right: Inventory Depletion & Smart Reorder triggers -->
        <div class="glass-card space-y-4">
          <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700/60">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
              <i data-lucide="package" class="w-4 h-4 text-warning"></i>
              <span>${isAr ? 'التنبؤ بنفاد المخزون وإعادة الطلب الذكي' : 'Depletion Alerts & Smart Reorders'}</span>
            </h4>
          </div>

          <div class="space-y-4">
            <!-- Smart Order Action -->
            <button id="trigger-smart-orders" class="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5">
              <i data-lucide="zap" class="w-4 h-4"></i>
              <span>${isAr ? 'توليد أوامر شراء ذكية مقترحة' : 'Trigger AI Auto-Replenish'}</span>
            </button>

            <div id="depletion-list" class="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              <!-- Rendered dynamically -->
            </div>
          </div>
        </div>

      </div>

    </div>
  `;

  initAILogic(isAr);
}

function initAILogic(isAr) {
  renderAnomalies(isAr);
  renderDepletionList(isAr);

  // Set initial metrics count
  const state = stateManager.getState();
  const aiData = state.aiCenter || { demandForecast: [], inventoryPredictions: [], anomalies: [] };

  document.getElementById("ai-anom-count").textContent = aiData.anomalies.length;
  document.getElementById("ai-critical-count").textContent = aiData.inventoryPredictions.filter(p => p.DaysToStockout <= 10).length;

  // Smart Orders Click Handler
  document.getElementById("trigger-smart-orders")?.addEventListener("click", () => {
    // Generate suggested POs for items with Priority: Critical or Medium
    const criticalItems = aiData.inventoryPredictions.filter(p => p.Priority === 'Critical' || p.Priority === 'Medium');
    if (criticalItems.length === 0) {
      alert(isAr ? "جميع مستويات المخزون الزراعي والبيطري آمنة ومستقرة!" : "All inventory levels are secure!");
      return;
    }

    const currentPOs = [...state.purchaseOrders];
    const currentBills = [...state.vendorBills];
    const currentLogs = [...state.notifications];
    let createdCount = 0;

    criticalItems.forEach(item => {
      // Create new Purchase Order suggestion
      const newPO = {
        PurchaseOrderId: `po-${5000 + currentPOs.length + 1}`,
        SupplierName: "مصانع الدلتا للأسمدة والمحسنات الكيماوية", // Fallback main supplier
        TotalAmount: item.SmartReorderQty * 75, // average purchase cost
        Status: 1, // Draft PO
        Date: new Date().toISOString().split('T')[0],
        Items: [{ ProductName: item.Name, Quantity: item.SmartReorderQty, PurchasePrice: 75.00, TaxRate: 0.15 }]
      };

      currentPOs.push(newPO);
      createdCount++;

      // Log notification
      currentLogs.push({
        id: Date.now() + createdCount,
        type: "info",
        message: isAr 
          ? `اقتراح ذكاء اصطناعي: تم توليد مسودة أمر شراء (${newPO.PurchaseOrderId}) لإعادة ملء مخزون ${item.Name}` 
          : `AI Suggestion: Draft PO (${newPO.PurchaseOrderId}) generated to replenish stock of ${item.Name}`,
        read: false,
        time: "الآن"
      });
    });

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "AIEngine",
      Action: "AUTO_REORDER",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تأكيد تشغيل نظام ملء المخازن الذكي وتوليد عدد ${createdCount} مسودات أوامر توريد الموردين`
    };

    // Update state
    stateManager.setState({
      purchaseOrders: currentPOs,
      notifications: currentLogs,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    alert(isAr 
      ? `تم توليد عدد (${createdCount}) مسودات أوامر شراء بنجاح بناءً على تنبؤات الطلب للذكاء الاصطناعي!` 
      : `AI generated (${createdCount}) draft purchase orders based on depletion forecasts!`);
    
    // Clear list priority or extend stockout days
    const updatedPredictions = aiData.inventoryPredictions.map(p => {
      if (p.Priority === 'Critical' || p.Priority === 'Medium') {
        return { ...p, DaysToStockout: p.DaysToStockout + 60, Priority: 'Low' }; // reset depletion simulation
      }
      return p;
    });

    stateManager.setState({
      aiCenter: {
        ...aiData,
        inventoryPredictions: updatedPredictions
      }
    });

    renderDepletionList(isAr);
    document.getElementById("ai-critical-count").textContent = 0;
  });
}

function renderAnomalies(isAr) {
  const listEl = document.getElementById("anomaly-list");
  if (!listEl) return;

  const state = stateManager.getState();
  const anomalies = state.aiCenter?.anomalies || [];

  if (anomalies.length === 0) {
    listEl.innerHTML = `<div class="p-8 text-center text-slate-400">${isAr ? 'لم يتم رصد أي عمليات شاذة مالياً حالياً.' : 'No financial anomalies detected.'}</div>`;
    return;
  }

  listEl.innerHTML = anomalies.map(anom => {
    let severityClass = "bg-warning/10 text-warning border-warning/20";
    if (anom.Severity === 'High') severityClass = "bg-danger/10 text-danger border-danger/20";

    return `
      <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded text-[8px] font-bold border ${severityClass}">${anom.Type}</span>
            <span class="text-[9px] text-slate-400 font-mono">${anom.Date}</span>
          </div>
          <p class="font-medium text-slate-700 dark:text-gray-200 leading-normal">${anom.Message}</p>
        </div>
        <div class="flex items-center gap-2 self-end md:self-auto">
          <button class="resolve-anom-btn px-3 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-[10px] font-bold shadow-sm" data-id="${anom.id}">
            ${isAr ? 'معالجة الشذوذ' : 'Resolve'}
          </button>
        </div>
      </div>
    `;
  }).join("");

  // Attach events
  listEl.querySelectorAll(".resolve-anom-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const currentAnom = anomalies.find(a => a.id === id);
      if (!currentAnom) return;

      if (confirm(isAr ? `تأكيد إغلاق وحل تنبيه الشذوذ للذكاء الاصطناعي؟` : `Acknowledge anomaly correction?`)) {
        const remaining = anomalies.filter(a => a.id !== id);

        const auditEntry = {
          AuditId: state.auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "AIEngine",
          Action: "RESOLVE_ANOMALY",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `إغلاق تنبيه الشذوذ المكتشف: ${currentAnom.Type}`
        };

        stateManager.setState({
          aiCenter: {
            ...state.aiCenter,
            anomalies: remaining
          },
          auditLogs: [auditEntry, ...state.auditLogs]
        });

        alert(isAr ? "تم حل المشكلة وتوثيق المعالجة!" : "Anomaly flagged as resolved!");
        renderAnomalies(isAr);
        document.getElementById("ai-anom-count").textContent = remaining.length;
      }
    });
  });
}

function renderDepletionList(isAr) {
  const listEl = document.getElementById("depletion-list");
  if (!listEl) return;

  const state = stateManager.getState();
  const predictions = state.aiCenter?.inventoryPredictions || [];

  if (predictions.length === 0) {
    listEl.innerHTML = `<div class="p-8 text-center text-slate-400">${isAr ? 'جميع مستويات المخازن آمنة.' : 'No replenishment alerts.'}</div>`;
    return;
  }

  listEl.innerHTML = predictions.map(p => {
    let colorClass = "text-success";
    let progressBg = "bg-success";
    if (p.Priority === 'Critical') { colorClass = "text-danger"; progressBg = "bg-danger"; }
    else if (p.Priority === 'Medium') { colorClass = "text-warning"; progressBg = "bg-warning"; }

    return `
      <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 border border-gray-100 dark:border-darkbg-700/60 rounded-xl space-y-3 text-xs">
        <div class="flex justify-between items-start">
          <div class="min-w-0">
            <span class="font-extrabold text-slate-800 dark:text-gray-100 truncate block">${p.Name}</span>
            <span class="text-[9px] text-slate-400 font-mono block mt-0.5">${p.ProductId}</span>
          </div>
          <span class="px-2 py-0.5 rounded text-[8px] font-bold ${p.Priority === 'Critical' ? 'bg-danger/10 text-danger' : p.Priority === 'Medium' ? 'bg-warning/10 text-warning' : 'bg-slate-100 text-slate-500'}">
            ${isAr ? translatePriority(p.Priority) : p.Priority}
          </span>
        </div>

        <div class="space-y-1">
          <div class="flex justify-between text-[10px] text-slate-500">
            <span>${isAr ? 'الوقت المقدر للنفاد:' : 'Time to Empty:'}</span>
            <span class="font-bold ${colorClass}">${p.DaysToStockout} ${isAr ? 'أيام' : 'Days'}</span>
          </div>
          <div class="w-full h-1.5 bg-slate-100 dark:bg-darkbg-800 rounded-full overflow-hidden">
            <div class="h-full ${progressBg} rounded-full" style="width: ${Math.min(100, (p.DaysToStockout / 90) * 100)}%"></div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2 text-[10px] pt-1 border-t border-gray-100 dark:border-darkbg-700/30">
          <div>
            <span class="text-slate-400 block">${isAr ? 'مخزون الأمان (الحد الأدنى):' : 'Safety Stock Limit:'}</span>
            <span class="font-semibold text-slate-700 dark:text-gray-300">${p.SafetyStock} units</span>
          </div>
          <div>
            <span class="text-slate-400 block">${isAr ? 'الكمية الذكية المطلوبة:' : 'Reorder Quantity:'}</span>
            <span class="font-semibold text-slate-700 dark:text-gray-300">${p.SmartReorderQty} units</span>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function translatePriority(prio) {
  if (prio === 'Critical') return 'حرج جداً';
  if (prio === 'Medium') return 'متوسط';
  return 'آمن / منخفض';
}
