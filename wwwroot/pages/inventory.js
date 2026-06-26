/* Inventory Page Module (inventory.js) rendering warehouse directories, stock ledger, stock transfers and expiry tracking warnings */

import { stateManager } from '../js/state.js';

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';

  // Setup layout grid
  container.innerHTML = `
    <div class="fade-in space-y-6">
      
      <!-- Page Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100">
            ${isAr ? 'إدار المستودعات وحركات المخزون' : 'Inventory & Warehouse Ledger'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'متابعة كميات المخازن المتاحة، المحجوزة، وتفاصيل حركة التوريد والنقل.' : 'Track stock levels, reserve items, manage transfers, and track chemical expiration.'}
          </p>
        </div>
        
        <button id="open-transfer-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-start sm:self-auto">
          <i data-lucide="arrow-left-right" class="w-4 h-4"></i>
          <span>${isAr ? 'نقل بضائع بين المخازن' : 'Transfer Stock'}</span>
        </button>
      </div>

      <!-- Active Warehouses Card Directory -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        ${state.warehouses.map(w => {
          // Calculate stats for this warehouse
          const whInventory = state.inventory.filter(i => i.WarehouseId === w.Code || i.WarehouseId === w.Name);
          const totalQty = whInventory.reduce((acc, curr) => acc + curr.QuantityOnHand, 0);
          const alertsCount = whInventory.filter(i => i.QuantityAvailable <= 20).length;

          return `
            <div class="glass-card flex flex-col justify-between border-t-4 border-t-brand-600">
              <div class="flex justify-between items-start">
                <div class="space-y-1">
                  <span class="text-[9px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest">${w.Code}</span>
                  <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${w.Name}</h3>
                  <p class="text-[10px] text-slate-400 flex items-center gap-1">
                    <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
                    <span>${w.AddressLine1}</span>
                  </p>
                </div>
                <span class="px-2 py-0.5 rounded text-[9px] font-bold bg-success/10 text-success">
                  ${isAr ? 'نشط' : 'Active'}
                </span>
              </div>
              
              <!-- Stats -->
              <div class="grid grid-cols-3 gap-3 border-t border-gray-100 dark:border-darkbg-700/60 pt-3.5 mt-4 text-center">
                <div class="space-y-0.5">
                  <span class="text-[9px] text-slate-400">${isAr ? 'عدد الأصناف' : 'Unique Items'}</span>
                  <p class="text-sm font-bold text-slate-700 dark:text-gray-200">${whInventory.length}</p>
                </div>
                <div class="space-y-0.5">
                  <span class="text-[9px] text-slate-400">${isAr ? 'إجمالي الكميات' : 'Total Units'}</span>
                  <p class="text-sm font-bold text-slate-700 dark:text-gray-200">${totalQty}</p>
                </div>
                <div class="space-y-0.5">
                  <span class="text-[9px] text-slate-400">${isAr ? 'أصناف حرجة' : 'Low Stock Alert'}</span>
                  <p class="text-sm font-bold text-danger">${alertsCount}</p>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Tabs or Grid split: Ledger & Expiries -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Inventory Ledger table (Col span 2) -->
        <div class="lg:col-span-2 glass-card flex flex-col">
          <div class="flex justify-between items-center mb-4">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'دفتر قيود المخزون ومستويات الكمية' : 'Stock Ledger Balance'}</h4>
          </div>
          <div class="overflow-x-auto flex-1">
            <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
              <thead>
                <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/20 dark:bg-darkbg-900/10">
                  <th class="p-3">${isAr ? 'اسم الصنف' : 'Product'}</th>
                  <th class="p-3">${isAr ? 'المستودع' : 'Warehouse'}</th>
                  <th class="p-3 text-center">${isAr ? 'الرصيد الدفتري' : 'On Hand'}</th>
                  <th class="p-3 text-center">${isAr ? 'المحجوز' : 'Reserved'}</th>
                  <th class="p-3 text-center">${isAr ? 'المتاح للبيع' : 'Available'}</th>
                  <th class="p-3 text-center">${isAr ? 'حالة المخزون' : 'Status'}</th>
                </tr>
              </thead>
              <tbody id="inventory-ledger-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50">
                ${state.inventory.map(inv => {
                  const isCritical = inv.QuantityAvailable <= 20;
                  const statusClass = isCritical ? "bg-danger/10 text-danger" : "bg-success/10 text-success";
                  const statusLabel = isCritical ? (isAr ? 'أقل من الحد' : 'Low stock') : (isAr ? 'مستقر' : 'In stock');

                  return `
                    <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300 border-b border-gray-50 dark:border-darkbg-700/30 last:border-0">
                      <td class="p-3 font-semibold text-slate-800 dark:text-gray-100 truncate max-w-[150px]">${inv.ProductName}</td>
                      <td class="p-3 text-slate-400 font-mono text-[10px]">${inv.WarehouseId}</td>
                      <td class="p-3 text-center font-bold">${inv.QuantityOnHand}</td>
                      <td class="p-3 text-center text-slate-400">${inv.QuantityReserved}</td>
                      <td class="p-3 text-center font-extrabold text-slate-800 dark:text-gray-100">${inv.QuantityAvailable}</td>
                      <td class="p-3 text-center">
                        <span class="px-2 py-0.5 rounded text-[9px] font-bold ${statusClass}">${statusLabel}</span>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Expiry Tracker Warning panel -->
        <div class="glass-card flex flex-col">
          <div class="flex justify-between items-center mb-4">
            <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'جدول تواريخ انتهاء الصلاحية' : 'Chemical & Vaccine Expiry'}</h4>
            <i data-lucide="calendar" class="w-4 h-4 text-slate-400"></i>
          </div>
          
          <div class="space-y-3.5 overflow-y-auto max-h-[360px] pr-1">
            ${state.products.filter(p => p.ExpiryDate).map(p => {
              // Calculate days left
              const expDate = new Date(p.ExpiryDate);
              const today = new Date();
              const diffTime = expDate - today;
              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

              let statusColor = "bg-success/10 text-success border-success/20";
              let statusText = isAr ? `متبقي ${diffDays} يوم` : `${diffDays} days left`;
              
              if (diffDays <= 0) {
                statusColor = "bg-danger/10 text-danger border-danger/20 animate-pulse";
                statusText = isAr ? "منتهية الصلاحية!" : "EXPIRED!";
              } else if (diffDays <= 90) {
                statusColor = "bg-warning/10 text-warning border-warning/20";
                statusText = isAr ? `حرجة: متبقي ${diffDays} يوم` : `Warning: ${diffDays} days`;
              }

              return `
                <div class="p-3 border border-gray-100 dark:border-darkbg-700/60 rounded-xl flex items-center justify-between gap-3 hover:border-brand-500 transition-colors">
                  <div class="min-w-0">
                    <h5 class="text-xs font-bold text-slate-800 dark:text-gray-100 truncate">${p.Name}</h5>
                    <span class="text-[9px] text-slate-400 font-mono">EXP: ${p.ExpiryDate}</span>
                  </div>
                  <span class="px-2 py-0.8 border rounded text-[9px] font-bold flex-shrink-0 ${statusColor}">
                    ${statusText}
                  </span>
                </div>
              `;
            }).join("")}
          </div>
        </div>

      </div>

      <!-- Stock Transfer Modal Form -->
      <div id="transfer-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden fade-in flex flex-col">
          
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">
              ${isAr ? 'إنشاء أمر تحويل مخزني داخلي' : 'Internal Warehouse Stock Transfer'}
            </h3>
            <button id="close-transfer-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <form id="transfer-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الصنف المراد نقله *' : 'Select Product *'}</label>
              <select name="productName" required class="form-input text-xs">
                ${state.products.map(p => `<option value="${p.Name}">${p.Name}</option>`).join("")}
              </select>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'مستودع المصدر *' : 'From Warehouse *'}</label>
                <select name="fromWh" required class="form-input text-xs">
                  ${state.warehouses.map(w => `<option value="${w.Code}">${w.Name}</option>`).join("")}
                </select>
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'مستودع الوجهة *' : 'To Warehouse *'}</label>
                <select name="toWh" required class="form-input text-xs">
                  ${state.warehouses.reverse().map(w => `<option value="${w.Code}">${w.Name}</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'الكمية المنقولة *' : 'Transfer Qty *'}</label>
                <input type="number" name="qty" required min="1" class="form-input text-xs" placeholder="0">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'تاريخ النقل' : 'Transfer Date'}</label>
                <input type="date" name="transferDate" class="form-input text-xs" value="2026-06-14">
              </div>
            </div>

            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'ملاحظات التحويل والمسؤول' : 'Transfer Notes'}</label>
              <input type="text" name="notes" class="form-input text-xs" placeholder="${isAr ? 'تحويل مواد للمستودع الفرعي...' : 'e.g. Replenishing stock for branch Wh...'}">
            </div>

            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-transfer-btn" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'تأكيد التحويل' : 'Approve Transfer'}</button>
            </div>
          </form>

        </div>
      </div>

    </div>
  `;

  initInventoryLogic(isAr);
}

function initInventoryLogic(isAr) {
  // Modal handlers
  const modal = document.getElementById("transfer-modal");
  document.getElementById("open-transfer-modal")?.addEventListener("click", () => {
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    document.getElementById("transfer-form")?.reset();
  };

  document.getElementById("close-transfer-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-transfer-btn")?.addEventListener("click", closeModal);

  // Form submit callback
  const form = document.getElementById("transfer-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const state = stateManager.getState();

    const pName = formData.get("productName");
    const fromWh = formData.get("fromWh");
    const toWh = formData.get("toWh");
    const qty = parseFloat(formData.get("qty")) || 0;

    if (fromWh === toWh) {
      alert(isAr ? "خطأ: مستودع المصدر ومستودع الوجهة متطابقان!" : "Error: Source and destination warehouses are identical!");
      return;
    }

    // Process internal transfer
    // 1. Decrease inventory from 'fromWh'
    // 2. Increase inventory at 'toWh'
    const fromWhItem = state.inventory.find(i => i.ProductName === pName && i.WarehouseId === fromWh);
    
    if (!fromWhItem || fromWhItem.QuantityAvailable < qty) {
      alert(isAr 
        ? `خطأ: كمية المتاح في المستودع المختار غير كافية! (المتوفر: ${fromWhItem ? fromWhItem.QuantityAvailable : 0})` 
        : `Error: Insufficient available stock in selected warehouse! (Available: ${fromWhItem ? fromWhItem.QuantityAvailable : 0})`
      );
      return;
    }

    const nextInventory = state.inventory.map(item => {
      if (item.ProductName === pName && item.WarehouseId === fromWh) {
        const nextQty = item.QuantityOnHand - qty;
        return {
          ...item,
          QuantityOnHand: nextQty,
          QuantityAvailable: nextQty - item.QuantityReserved
        };
      }
      if (item.ProductName === pName && item.WarehouseId === toWh) {
        const nextQty = item.QuantityOnHand + qty;
        return {
          ...item,
          QuantityOnHand: nextQty,
          QuantityAvailable: nextQty - item.QuantityReserved
        };
      }
      return item;
    });

    // If toWh item does not exist, create it!
    const toWhItemExists = state.inventory.some(i => i.ProductName === pName && i.WarehouseId === toWh);
    if (!toWhItemExists) {
      nextInventory.push({
        InventoryId: state.inventory.length + 1,
        WarehouseId: toWh,
        ProductName: pName,
        QuantityOnHand: qty,
        QuantityReserved: 0,
        QuantityAvailable: qty
      });
    }

    stateManager.setState({ inventory: nextInventory });

    closeModal();
    render(); // refresh entire layout to recalculate stats

    alert(isAr ? "تم إتمام عملية النقل الداخلي بنجاح!" : "Internal stock transfer approved successfully!");
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
