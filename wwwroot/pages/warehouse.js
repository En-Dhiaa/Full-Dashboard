/* Warehouse Management Page Module (warehouse.js) */

import { stateManager } from '../js/state.js';

let activeView = 'list'; // 'list', 'zones', 'transfers', 'movement'
let searchQuery = '';
let selectedWarehouseId = null;
let showTransferModal = false;

// Mock warehouse metrics & zones data if not present in mock-data
const mockZones = [
  { id: 'z-01', whId: 'wh-01', name: 'Zone A - Fertilizers', shelvesCount: 6, binsCount: 24, temp: '24°C', utilization: '78%' },
  { id: 'z-02', whId: 'wh-01', name: 'Zone B - Seeds', shelvesCount: 4, binsCount: 16, temp: '18°C', utilization: '62%' },
  { id: 'z-03', whId: 'wh-02', name: 'Zone C - Vaccines (Chilled)', shelvesCount: 3, binsCount: 12, temp: '4°C', utilization: '45%' },
  { id: 'z-04', whId: 'wh-02', name: 'Zone D - Vet Instruments', shelvesCount: 5, binsCount: 20, temp: '22°C', utilization: '88%' }
];

const mockStockMovements = [
  { id: 'm-01', date: '2026-06-15 08:30:12', product: 'مركب سماد NPK', from: 'المستودع الرئيسي - الرياض', to: 'مستودع اللقاحات والأدوية - القصيم', qty: 25, type: 'Transfer' },
  { id: 'm-02', date: '2026-06-14 14:15:00', product: 'لقاح السعار للماشية', from: 'المورد الرئيسي', to: 'مستودع اللقاحات والأدوية - القصيم', qty: 100, type: 'Receipt' },
  { id: 'm-03', date: '2026-06-12 11:22:45', product: 'مبيد حشري زراعي سائل', from: 'المستودع الرئيسي - الرياض', to: 'الفرع الزراعي بالخرج', qty: 40, type: 'Transfer' }
];

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';
  const warehouses = state.warehouses || [
    { WarehouseId: 'wh-01', Name: isAr ? 'المستودع الرئيسي - الرياض' : 'Central Warehouse - Riyadh', Code: 'WH-RYD', Location: isAr ? 'السلي، الرياض' : 'As-Sulay, Riyadh', Capacity: '15,000 m³', Manager: isAr ? 'م. فهد الدوسري' : 'Eng. Fahad Al-Dawsari' },
    { WarehouseId: 'wh-02', Name: isAr ? 'مستودع اللقاحات والأدوية - القصيم' : 'Cold Storage & Vet Vaccines - Qassim', Code: 'WH-QAS', Location: isAr ? 'المدينة الصناعية، القصيم' : 'Industrial Area, Qassim', Capacity: '5,000 m³', Manager: isAr ? 'د. سليمان الحربي' : 'Dr. Sulaiman Al-Harbi' }
  ];

  container.innerHTML = `
    <div class="fade-in space-y-4">
      
      <!-- Header Area -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
            <i data-lucide="warehouse" class="w-6 h-6 text-brand-600"></i>
            <span>${isAr ? 'إدارة المستودعات واللوجستيات الجغرافية' : 'Warehouse & Stock Operations'}</span>
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'تقسيم المناطق (Zones) والرفوف، وإدارة حركات النقل ومستويات الإشغال للمخازن.' : 'Map storage bays, zone configurations, track raw stock movements, and allocate inventory bins.'}
          </p>
        </div>

        <!-- View switcher -->
        <div class="flex bg-slate-100 dark:bg-darkbg-900/40 p-1 rounded-xl self-end sm:self-auto text-xs border border-gray-100 dark:border-darkbg-700/60 font-semibold select-none">
          <button id="wh-btn-list" class="wh-tab px-3 py-1.5 rounded-lg transition-all ${activeView === 'list' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'المستودعات' : 'Warehouses'}</button>
          <button id="wh-btn-zones" class="wh-tab px-3 py-1.5 rounded-lg transition-all ${activeView === 'zones' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'المناطق والرفوف' : 'Zones & Bins'}</button>
          <button id="wh-btn-movement" class="wh-tab px-3 py-1.5 rounded-lg transition-all ${activeView === 'movement' ? 'bg-white dark:bg-darkbg-800 shadow-sm text-brand-600 dark:text-brand-400' : 'text-slate-500 hover:text-slate-800'}">${isAr ? 'حركة المخزون' : 'Stock Movements'}</button>
        </div>
      </div>

      <!-- Main Display -->
      <div id="wh-workspace-content"></div>

      <!-- Transfer Modal -->
      ${renderTransferModal(isAr, warehouses)}

    </div>
  `;

  // Bind tabs switching
  document.getElementById("wh-btn-list")?.addEventListener("click", () => switchWHView('list', isAr, warehouses));
  document.getElementById("wh-btn-zones")?.addEventListener("click", () => switchWHView('zones', isAr, warehouses));
  document.getElementById("wh-btn-movement")?.addEventListener("click", () => switchWHView('movement', isAr, warehouses));

  switchWHView(activeView, isAr, warehouses);
}

function switchWHView(viewName, isAr, warehouses) {
  activeView = viewName;
  const container = document.getElementById("wh-workspace-content");
  if (!container) return;

  // Sync tab buttons highlight
  document.querySelectorAll(".wh-tab").forEach(btn => {
    btn.classList.remove("bg-white", "dark:bg-darkbg-800", "shadow-sm", "text-brand-600", "dark:text-brand-400");
    btn.classList.add("text-slate-500");
  });
  document.getElementById(`wh-btn-${viewName}`)?.classList.add("bg-white", "dark:bg-darkbg-800", "shadow-sm", "text-brand-600", "dark:text-brand-400");
  document.getElementById(`wh-btn-${viewName}`)?.classList.remove("text-slate-500");

  if (viewName === 'list') {
    renderWarehouseList(container, isAr, warehouses);
  } else if (viewName === 'zones') {
    renderZonesView(container, isAr, warehouses);
  } else if (viewName === 'movement') {
    renderMovementsView(container, isAr);
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderWarehouseList(container, isAr, warehouses) {
  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      ${warehouses.map(wh => {
        return `
          <div class="glass-card flex flex-col justify-between p-5 space-y-4">
            <div class="flex items-start justify-between border-b border-gray-100 dark:border-darkbg-700/60 pb-3">
              <div class="flex items-center gap-3">
                <span class="w-10 h-10 bg-brand-600/10 text-brand-600 dark:text-brand-400 rounded-xl flex items-center justify-center">
                  <i data-lucide="warehouse" class="w-5 h-5"></i>
                </span>
                <div>
                  <h4 class="font-bold text-slate-800 dark:text-gray-100 text-xs">${wh.Name}</h4>
                  <span class="text-[9px] font-mono text-slate-400 block mt-0.5">${wh.Code}</span>
                </div>
              </div>
              <span class="px-2 py-0.5 bg-success/15 text-success rounded text-[9px] font-bold">Active</span>
            </div>

            <div class="grid grid-cols-2 gap-4 text-[10px] text-slate-600 dark:text-gray-300 font-medium">
              <div>
                <span class="text-slate-400 block">${isAr ? 'الموقع الجغرافي:' : 'Location:'}</span>
                <span class="text-slate-800 dark:text-gray-100">${wh.Location}</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'السعة الكلية:' : 'Total Capacity:'}</span>
                <span class="text-slate-800 dark:text-gray-100">${wh.Capacity}</span>
              </div>
              <div>
                <span class="text-slate-400 block">${isAr ? 'أمين المستودع المسؤول:' : 'Warehouse Manager:'}</span>
                <span class="text-slate-800 dark:text-gray-100 font-bold">${wh.Manager}</span>
              </div>
            </div>

            <div class="flex gap-2 select-none pt-2 border-t border-gray-100 dark:border-darkbg-700/60">
              <button class="flex-1 py-1.5 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 text-slate-700 dark:text-gray-200 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 wh-link-zones-btn" data-id="${wh.WarehouseId}">
                <i data-lucide="layers" class="w-3.5 h-3.5"></i>
                <span>${isAr ? 'عرض مخطط الرفوف والرفات' : 'View Shelves & Zones'}</span>
              </button>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  // Bind buttons
  container.querySelectorAll(".wh-link-zones-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedWarehouseId = btn.getAttribute("data-id");
      switchWHView('zones', isAr, warehouses);
    });
  });
}

function renderZonesView(container, isAr, warehouses) {
  const selectedWh = warehouses.find(w => w.WarehouseId === selectedWarehouseId) || warehouses[0];
  const zones = mockZones.filter(z => z.whId === selectedWh.WarehouseId);

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      <!-- Left: Warehouse Selector -->
      <div class="lg:col-span-1 glass-card p-4 space-y-4">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2">${isAr ? 'اختر المستودع للمخطط:' : 'Select Target Warehouse:'}</h4>
        
        <div class="flex flex-col gap-2">
          ${warehouses.map(w => {
            const isSel = w.WarehouseId === selectedWh.WarehouseId;
            return `
              <div class="wh-select-item p-3 border rounded-xl cursor-pointer text-xs transition-colors
                ${isSel ? 'border-brand-600 bg-brand-600/5 font-bold' : 'border-gray-100 hover:bg-slate-50 dark:hover:bg-darkbg-700/30'}"
                data-id="${w.WarehouseId}"
              >
                <span>${w.Name}</span>
              </div>
            `;
          }).join("")}
        </div>

        <button id="open-transfer-btn" class="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-1.5">
          <i data-lucide="repeat" class="w-4 h-4"></i>
          <span>${isAr ? 'نقل مخزون داخلي' : 'Internal Stock Transfer'}</span>
        </button>
      </div>

      <!-- Right: Zones & Bin Map grid -->
      <div class="lg:col-span-2 glass-card p-4 space-y-4">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center justify-between">
          <span>${isAr ? 'مخطط تصنيفات الرفوف والأرفف' : 'Internal Bay Map & Zones'}</span>
          <span class="text-[9px] text-slate-400 font-mono">${selectedWh.Name}</span>
        </h4>

        <div class="space-y-4">
          ${zones.map(z => {
            return `
              <div class="p-3 border border-gray-100 dark:border-darkbg-700 rounded-xl space-y-2 text-xs">
                <div class="flex justify-between items-center border-b border-gray-50 pb-1.5">
                  <span class="font-bold text-slate-800 dark:text-gray-200">${z.name}</span>
                  <span class="px-1.5 py-0.5 bg-slate-100 dark:bg-darkbg-900 text-slate-500 rounded text-[9px] font-bold">${isAr ? 'نسبة الإشغال: ' : 'Utilization: '}${z.utilization}</span>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px] text-slate-500">
                  <div>${isAr ? 'عدد الأرفف (Shelves):' : 'Active Shelves:'} <span class="font-bold text-slate-800 dark:text-gray-200">${z.shelvesCount}</span></div>
                  <div>${isAr ? 'حاويات تخزين (Bins):' : 'Allocated Bins:'} <span class="font-bold text-slate-800 dark:text-gray-200">${z.binsCount}</span></div>
                  <div>${isAr ? 'درجة الحرارة (Temp):' : 'Internal Temp:'} <span class="font-bold text-success">${z.temp}</span></div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;

  // Bind WH selector click
  container.querySelectorAll(".wh-select-item").forEach(item => {
    item.addEventListener("click", () => {
      selectedWarehouseId = item.getAttribute("data-id");
      renderActiveTabContent(isAr);
      renderZonesView(container, isAr, warehouses);
    });
  });

  // Bind Open Transfer modal
  document.getElementById("open-transfer-btn")?.addEventListener("click", () => {
    document.getElementById("wh-transfer-modal")?.classList.remove("hidden");
  });
}

function renderMovementsView(container, isAr) {
  container.innerHTML = `
    <div class="glass-card p-4 space-y-4">
      <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2">${isAr ? 'سجل تتبع حركات النقل والمخزون' : 'Stock Movement Tracking Ledger'}</h4>
      
      <div class="overflow-x-auto">
        <table class="w-full text-left [dir='rtl']&amp;:text-right border-collapse text-xs">
          <thead>
            <tr class="border-b border-gray-100 text-[10px] text-slate-400 font-bold uppercase bg-slate-50/50">
              <th class="px-4 py-2">${isAr ? 'المنتج' : 'Product'}</th>
              <th class="px-4 py-2">${isAr ? 'نوع الحركة' : 'Movement Type'}</th>
              <th class="px-4 py-2">${isAr ? 'من مستودع' : 'Source Warehouse'}</th>
              <th class="px-4 py-2">${isAr ? 'إلى مستودع' : 'Destination Warehouse'}</th>
              <th class="px-4 py-2">${isAr ? 'الكمية المنقولة' : 'Qty'}</th>
              <th class="px-4 py-2">${isAr ? 'التاريخ والوقت' : 'Timestamp'}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50 text-slate-700 dark:text-gray-300">
            ${mockStockMovements.map(m => {
              return `
                <tr class="hover:bg-slate-50/50">
                  <td class="px-4 py-3 font-semibold">${m.product}</td>
                  <td class="px-4 py-3"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold ${m.type === 'Receipt' ? 'bg-success/15 text-success' : 'bg-brand-500/10 text-brand-600'}">${m.type}</span></td>
                  <td class="px-4 py-3">${m.from}</td>
                  <td class="px-4 py-3">${m.to}</td>
                  <td class="px-4 py-3 font-bold text-brand-600">${m.qty}</td>
                  <td class="px-4 py-3 font-mono text-[10px] text-slate-400">${m.date}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderTransferModal(isAr, warehouses) {
  return `
    <div id="wh-transfer-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-up">
        <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
          <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${isAr ? 'نقل داخلي بين الفروع' : 'Warehouse Stock Transfer'}</h3>
          <button type="button" id="close-transfer-modal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="wh-transfer-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
          <div class="space-y-1">
            <label class="font-bold text-slate-400">${isAr ? 'المادة / الصنف المطلوب نقله *' : 'Product *'}</label>
            <select name="productName" class="form-input text-xs font-semibold">
              <option value="NPK Fertilizer">مركب سماد NPK ذوبان سريع</option>
              <option value="Rabies Vaccine">لقاح السعار للماشية</option>
              <option value="Agricultural Liquid Pesticide">مبيد حشري زراعي سائل</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'من مستودع *' : 'Source WH *'}</label>
              <select name="fromWh" class="form-input text-xs">
                ${warehouses.map(w => `<option value="${w.Name}">${w.Name}</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-400">${isAr ? 'إلى مستودع *' : 'Destination WH *'}</label>
              <select name="toWh" class="form-input text-xs">
                ${warehouses.map(w => `<option value="${w.Name}">${w.Name}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="space-y-1">
            <label class="font-bold text-slate-400">${isAr ? 'الكمية المنقولة *' : 'Quantity *'}</label>
            <input type="number" name="qty" required min="1" value="10" class="form-input text-xs">
          </div>
          
          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700 select-none">
            <button type="button" id="cancel-transfer-btn" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-sm">${isAr ? 'بدء النقل الفوري' : 'Execute Transfer'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

document.addEventListener("submit", (e) => {
  if (e.target.id === 'wh-transfer-form') {
    e.preventDefault();
    const fd = new FormData(e.target);
    const newMovement = {
      id: `m-${100 + mockStockMovements.length + 1}`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      product: fd.get("productName"),
      from: fd.get("fromWh"),
      to: fd.get("toWh"),
      qty: parseInt(fd.get("qty")),
      type: 'Transfer'
    };

    mockStockMovements.unshift(newMovement);
    
    // Audit log entry
    const state = stateManager.getState();
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Warehouse",
      Action: "TRANSFER",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تنفيذ معاملة نقل مخزني داخلي للمنتج: ${newMovement.product} (كمية: ${newMovement.qty})`
    };

    stateManager.setState({ auditLogs: [auditEntry, ...state.auditLogs] });

    document.getElementById("wh-transfer-modal")?.classList.add("hidden");
    e.target.reset();

    const isAr = state.language === 'ar';
    window.showToast(isAr ? "تم نقل المخزون وجاري التحديث!" : "Stock transferred successfully!", "success");
    
    const container = document.getElementById("wh-workspace-content");
    if (container) {
      if (activeView === 'movement') renderMovementsView(container, isAr);
      else if (activeView === 'zones') renderZonesView(container, isAr, state.warehouses);
    }
  }
});

document.addEventListener("click", (e) => {
  if (e.target.id === 'close-transfer-modal' || e.target.id === 'cancel-transfer-btn') {
    document.getElementById("wh-transfer-modal")?.classList.add("hidden");
  }
});
