/* Products Catalog Page Module (products.js) rendering datagrid, search, filter and add product forms */

import { stateManager } from '../js/state.js';

// Available categories matching DATABASE_SCHEMA
const categories = [
  { id: 1, nameAr: "الأسمدة والمحسنات", nameEn: "Fertilizers & Conditioners" },
  { id: 2, nameAr: "الأدوية البيطرية", nameEn: "Veterinary Medicines" },
  { id: 3, nameAr: "بذور وتقاوي", nameEn: "Seeds & Crops" },
  { id: 4, nameAr: "معدات الحظائر والمزارع", nameEn: "Farm Equipment & IoT" }
];

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';

  // Setup main layout structure
  container.innerHTML = `
    <div class="fade-in space-y-6">
      
      <!-- Top header area -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100">
            ${isAr ? 'دليل دليل المنتجات والمواد' : 'Products & Materials Catalog'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'إدارة تصنيفات الأسمدة، البذور، واللقاحات البيطرية بمزارع الرياض.' : 'Manage fertilizer formulas, crop seeds, and veterinary vaccinations.'}
          </p>
        </div>
        
        <button id="open-add-product-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 self-start sm:self-auto">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'تعريف صنف جديد' : 'Register New Product'}</span>
        </button>
      </div>

      <!-- Catalog summary metrics -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي الأصناف' : 'Total Items'}</span>
          <span id="summary-total-items" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'القيمة الإجمالية للمخزون' : 'Total Assets Value'}</span>
          <span id="summary-total-value" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'الأصناف المتوفرة' : 'Available'}</span>
          <span id="summary-available-items" class="text-lg font-extrabold text-success">0</span>
        </div>
        <div class="glass-card p-4 flex flex-col justify-between h-20">
          <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'تنبيهات نقص المخزون' : 'Under Stock Threshold'}</span>
          <span id="summary-low-stock" class="text-lg font-extrabold text-danger">0</span>
        </div>
      </div>

      <!-- Search & Filtering Box -->
      <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <!-- Search bar -->
        <div class="relative flex-1 max-w-sm">
          <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
            <i data-lucide="search" class="w-4 h-4"></i>
          </span>
          <input 
            id="products-search-input" 
            type="text" 
            placeholder="${isAr ? 'البحث بالاسم، SKU أو الباركود...' : 'Search by name, SKU or barcode...'}" 
            class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-colors"
          >
        </div>

        <!-- Filter dropdowns -->
        <div class="flex flex-wrap items-center gap-3">
          <select id="filter-category" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500">
            <option value="">${isAr ? 'كافة التصنيفات' : 'All Categories'}</option>
            ${categories.map(c => `<option value="${c.id}">${isAr ? c.nameAr : c.nameEn}</option>`).join("")}
          </select>

          <select id="filter-status" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500">
            <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
            <option value="1">${isAr ? 'متوفر' : 'Available'}</option>
            <option value="0">${isAr ? 'غير متوفر' : 'Out of Stock'}</option>
          </select>
        </div>
      </div>

      <!-- Main Products Grid Table -->
      <div class="glass-card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
            <thead>
              <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
                <th class="p-3.5">${isAr ? 'اسم الصنف' : 'Product Name'}</th>
                <th class="p-3.5">${isAr ? 'SKU' : 'SKU'}</th>
                <th class="p-3.5">${isAr ? 'التصنيف' : 'Category'}</th>
                <th class="p-3.5 text-center">${isAr ? 'سعر البيع' : 'Sale Price'}</th>
                <th class="p-3.5 text-center">${isAr ? 'سعر الشراء' : 'Cost'}</th>
                <th class="p-3.5 text-center">${isAr ? 'الكمية المتوفرة' : 'Stock Qty'}</th>
                <th class="p-3.5 text-center">${isAr ? 'الباركود' : 'Barcode'}</th>
                <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
                <th class="p-3.5 text-center">${isAr ? 'خيارات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody id="products-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50">
              <!-- Rendered dynamically -->
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add Product Modal Drawer -->
      <div id="add-product-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden fade-in my-8 max-h-[90vh] flex flex-col">
          <!-- Modal Header -->
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">
              ${isAr ? 'تعريف صنف زراعي / بيطري جديد' : 'Register New Agricultural/Vet Product'}
            </h3>
            <button id="close-product-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          
          <!-- Modal Body Form -->
          <form id="add-product-form" class="p-6 overflow-y-auto flex-1 space-y-6 text-slate-700 dark:text-gray-200 text-xs">
            
            <!-- Section 1: الأساسية -->
            <div>
              <h4 class="font-bold text-brand-600 dark:text-brand-400 border-b border-gray-100 dark:border-darkbg-700 pb-1.5 mb-4">${isAr ? '1. البيانات الأساسية للصنف' : '1. Core Specifications'}</h4>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="md:col-span-2 space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'اسم الصنف بالكامل *' : 'Product Full Name *'}</label>
                  <input type="text" name="name" required class="form-input text-xs" placeholder="${isAr ? 'مثال: سماد نتروجين ذائب 46%' : 'e.g. Tylosin Tartrate 20% Injection'}">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'التصنيف الرئيسي *' : 'Category *'}</label>
                  <select name="categoryId" required class="form-input text-xs">
                    ${categories.map(c => `<option value="${c.id}">${isAr ? c.nameAr : c.nameEn}</option>`).join("")}
                  </select>
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'رمز SKU المخزني *' : 'SKU Code *'}</label>
                  <input type="text" name="sku" required class="form-input text-xs" placeholder="e.g. AGRI-NPK-2020">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'رقم الباركود *' : 'Barcode Number *'}</label>
                  <input type="text" name="barcode" required class="form-input text-xs" placeholder="e.g. 628123456789">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'نوع المنتج / المادة' : 'Product Type'}</label>
                  <input type="text" name="productType" class="form-input text-xs" placeholder="${isAr ? 'مثال: مبيد سائل، سماد حبيبات' : 'e.g. Liquid, Powder, Tablets'}">
                </div>
              </div>
            </div>

            <!-- Section 2: الأسعار والتعبئة -->
            <div>
              <h4 class="font-bold text-brand-600 dark:text-brand-400 border-b border-gray-100 dark:border-darkbg-700 pb-1.5 mb-4">${isAr ? '2. المبيعات والتعبئة والمخزون' : '2. Inventory & Pricing'}</h4>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'سعر الشراء (ريال) *' : 'Purchase Cost (SAR) *'}</label>
                  <input type="number" step="0.01" name="purchasePrice" required class="form-input text-xs" placeholder="0.00">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'سعر البيع (ريال) *' : 'Sale Price (SAR) *'}</label>
                  <input type="number" step="0.01" name="salePrice" required class="form-input text-xs" placeholder="0.00">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'سعر النظام الأساسي' : 'System Base Price'}</label>
                  <input type="number" step="0.01" name="basePrice" class="form-input text-xs" placeholder="0.00">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'حد الطلب الأدنى *' : 'Min Stock Alert *'}</label>
                  <input type="number" name="minStockLevel" required class="form-input text-xs" placeholder="10">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'الكمية الابتدائية المتوفرة *' : 'Initial Qty On Hand *'}</label>
                  <input type="number" name="quantity" required class="form-input text-xs" placeholder="0">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'إجمالي العلب / الحبات' : 'Total Pieces'}</label>
                  <input type="number" name="totalPieces" class="form-input text-xs" placeholder="0">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'عدد الصناديق' : 'Total Boxes'}</label>
                  <input type="number" name="totalBoxes" class="form-input text-xs" placeholder="0">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'حبة في كل صندوق' : 'Pieces Per Box'}</label>
                  <input type="number" name="piecesPerBox" class="form-input text-xs" placeholder="0">
                </div>
              </div>
            </div>

            <!-- Section 3: تصنيع ومواصفات -->
            <div>
              <h4 class="font-bold text-brand-600 dark:text-brand-400 border-b border-gray-100 dark:border-darkbg-700 pb-1.5 mb-4">${isAr ? '3. التصنيع وتواريخ الصلاحية والمواصفات' : '3. Manufacturing & Expiries'}</h4>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div class="space-y-1 col-span-2">
                  <label class="font-medium text-slate-500">${isAr ? 'الشركة المصنعة' : 'Manufacturer'}</label>
                  <input type="text" name="manufacturer" class="form-input text-xs" placeholder="${isAr ? 'سابك، شينخوام، الخ...' : 'e.g. SABIC Chemical Industries'}">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'بلد المنشأ' : 'Country of Origin'}</label>
                  <input type="text" name="countryOfOrigin" class="form-input text-xs" placeholder="e.g. Germany, Saudi Arabia">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'حالة الصنف' : 'Status'}</label>
                  <select name="status" class="form-input text-xs">
                    <option value="1">${isAr ? 'متوفر نشط' : 'Active Available'}</option>
                    <option value="0">${isAr ? 'مسودة / غير متوفر' : 'Draft / Out of Stock'}</option>
                  </select>
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'الوزن أو الحجم' : 'Weight or Vol'}</label>
                  <input type="number" step="0.01" name="weightOrSize" class="form-input text-xs" placeholder="25.0">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'وحدة القياس' : 'Unit (UOM)'}</label>
                  <input type="text" name="unitOfMeasurement" class="form-input text-xs" placeholder="kg, L, box">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'تاريخ الإنتاج' : 'Production Date'}</label>
                  <input type="date" name="productionDate" class="form-input text-xs">
                </div>
                <div class="space-y-1">
                  <label class="font-medium text-slate-500">${isAr ? 'تاريخ الانتهاء' : 'Expiry Date'}</label>
                  <input type="date" name="expiryDate" class="form-input text-xs">
                </div>
                <div class="space-y-1 col-span-2">
                  <label class="font-medium text-slate-500">${isAr ? 'التركيبة الكيميائية / الطبية' : 'Chemical/Vet Formula'}</label>
                  <input type="text" name="formula" class="form-input text-xs" placeholder="N:20% - P:20% - K:20%">
                </div>
                <div class="space-y-1 col-span-2">
                  <label class="font-medium text-slate-500">${isAr ? 'طريقة الاستخدام وتنبيهات أمنية' : 'Usage & Caution Method'}</label>
                  <input type="text" name="usageMethod" class="form-input text-xs" placeholder="${isAr ? 'يذاب 1 كجم في 100 لتر ماء...' : 'e.g. Dissolve 1kg in 100L water...'}">
                </div>
              </div>
            </div>

            <!-- Buttons -->
            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-product-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 dark:hover:bg-darkbg-700/80 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ الصنف' : 'Register Product'}</button>
            </div>
            
          </form>
        </div>
      </div>

      <!-- Barcode Scanner Display Modal -->
      <div id="barcode-display-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl p-6 text-center space-y-4 fade-in">
          <h4 id="barcode-modal-title" class="text-xs font-bold text-slate-800 dark:text-gray-100"></h4>
          <p id="barcode-modal-sku" class="text-[10px] text-slate-400 font-semibold"></p>
          
          <!-- Mock SVG Barcode -->
          <div class="flex items-center justify-center py-4 bg-slate-50 dark:bg-darkbg-900 rounded-xl border border-dashed border-gray-200 dark:border-darkbg-700">
            <svg id="barcode-svg" viewBox="0 0 200 80" class="w-48 h-20"></svg>
          </div>
          
          <p id="barcode-modal-number" class="text-xs font-mono font-bold text-slate-700 dark:text-gray-200 tracking-widest"></p>
          <button id="close-barcode-modal" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 dark:hover:bg-darkbg-700/80 rounded-xl text-xs font-semibold text-slate-700 dark:text-gray-200">${isAr ? 'إغلاق' : 'Close'}</button>
        </div>
      </div>

    </div>
  `;

  // Start logic
  initPageLogic(isAr);
}

function initPageLogic(isAr) {
  renderTable();
  updateSummary();

  // Attach search input keyup
  const searchInput = document.getElementById("products-search-input");
  searchInput?.addEventListener("input", () => {
    renderTable();
  });

  // Attach filter dropdowns change
  document.getElementById("filter-category")?.addEventListener("change", () => renderTable());
  document.getElementById("filter-status")?.addEventListener("change", () => renderTable());

  // Attach Add Product Modal triggers
  const modal = document.getElementById("add-product-modal");
  document.getElementById("open-add-product-modal")?.addEventListener("click", () => {
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    document.getElementById("add-product-form")?.reset();
  };

  document.getElementById("close-product-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-product-modal")?.addEventListener("click", closeModal);

  // Form submit callback
  const form = document.getElementById("add-product-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const state = stateManager.getState();

    // Map fields
    const name = formData.get("name");
    const sku = formData.get("sku");
    const barcode = formData.get("barcode");
    const categoryId = parseInt(formData.get("categoryId"));
    const purchasePrice = parseFloat(formData.get("purchasePrice")) || 0;
    const salePrice = parseFloat(formData.get("salePrice")) || 0;
    const basePrice = parseFloat(formData.get("basePrice")) || salePrice;
    const minStockLevel = parseFloat(formData.get("minStockLevel")) || 5;
    const quantity = parseFloat(formData.get("quantity")) || 0;
    const status = parseInt(formData.get("status"));
    
    // Advanced fields
    const totalPieces = parseInt(formData.get("totalPieces")) || 0;
    const totalBoxes = parseInt(formData.get("totalBoxes")) || 0;
    const piecesPerBox = parseInt(formData.get("piecesPerBox")) || 0;
    const formula = formData.get("formula") || "";
    const productType = formData.get("productType") || "";
    const manufacturer = formData.get("manufacturer") || "";
    const countryOfOrigin = formData.get("countryOfOrigin") || "";
    const weightOrSize = parseFloat(formData.get("weightOrSize")) || 0;
    const unitOfMeasurement = formData.get("unitOfMeasurement") || "";
    const productionDate = formData.get("productionDate") || null;
    const expiryDate = formData.get("expiryDate") || null;
    const usageMethod = formData.get("usageMethod") || "";

    const newProduct = {
      ProductId: crypto.randomUUID(),
      StoreId: state.stores[0].StoreId,
      Name: name,
      SKU: sku,
      Barcode: barcode,
      CategoryId: categoryId,
      PurchasePrice: purchasePrice,
      SalePrice: salePrice,
      BasePrice: basePrice,
      Quantity: quantity,
      MinStockLevel: minStockLevel,
      Status: status,
      TotalPieces: totalPieces,
      TotalBoxes: totalBoxes,
      PiecesPerBox: piecesPerBox,
      Formula: formula,
      ProductType: productType,
      Manufacturer: manufacturer,
      CountryOfOrigin: countryOfOrigin,
      WeightOrSize: weightOrSize,
      UnitOfMeasurement: unitOfMeasurement,
      ProductionDate: productionDate,
      ExpiryDate: expiryDate,
      UsageMethod: usageMethod
    };

    // Update state
    const updatedProducts = [newProduct, ...state.products];
    
    // Add item to inventory state as well so inventory.js can read it!
    const newInventoryItem = {
      InventoryId: state.inventory.length + 1,
      WarehouseId: "WH-RYD-01", // Default main Riyadh warehouse
      ProductName: name,
      QuantityOnHand: quantity,
      QuantityReserved: 0,
      QuantityAvailable: quantity
    };
    const updatedInventory = [...state.inventory, newInventoryItem];

    stateManager.setState({ 
      products: updatedProducts,
      inventory: updatedInventory
    });

    closeModal();
    renderTable();
    updateSummary();

    // Show simulated success notice
    alert(isAr ? "تم تعريف المنتج الزراعي بنجاح وإدراجه في المخازن!" : "Product registered successfully and tracked in warehouses!");
  });

  // Subscribe to changes to update dynamically
  stateManager.subscribe('products', () => {
    if (document.getElementById("products-table-body")) {
      renderTable();
      updateSummary();
    }
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function updateSummary() {
  const state = stateManager.getState();
  const products = state.products;

  const total = products.length;
  const available = products.filter(p => p.Status === 1).length;
  const lowStock = products.filter(p => p.Quantity <= p.MinStockLevel).length;
  
  // Calculate valuation (qty * purchase price)
  const totalVal = products.reduce((acc, p) => acc + (p.Quantity * p.PurchasePrice), 0);

  const formatCurrency = (val) => {
    const isAr = state.language === 'ar';
    return new Intl.NumberFormat(isAr ? 'ar-SA' : 'en-US', {
      style: 'currency',
      currency: 'SAR',
      maximumFractionDigits: 0
    }).format(val);
  };

  document.getElementById("summary-total-items").textContent = total;
  document.getElementById("summary-available-items").textContent = available;
  document.getElementById("summary-low-stock").textContent = lowStock;
  document.getElementById("summary-total-value").textContent = formatCurrency(totalVal);
}

function renderTable() {
  const tableBody = document.getElementById("products-table-body");
  if (!tableBody) return;

  const state = stateManager.getState();
  const products = state.products;
  const isAr = state.language === 'ar';

  const searchQuery = document.getElementById("products-search-input")?.value.toLowerCase().trim() || "";
  const catFilter = document.getElementById("filter-category")?.value || "";
  const statusFilter = document.getElementById("filter-status")?.value || "";

  // Filter products
  const filtered = products.filter(p => {
    const matchesSearch = p.Name.toLowerCase().includes(searchQuery) || p.SKU.toLowerCase().includes(searchQuery) || p.Barcode.includes(searchQuery);
    const matchesCat = catFilter === "" ? true : p.CategoryId === parseInt(catFilter);
    const matchesStatus = statusFilter === "" ? true : p.Status === parseInt(statusFilter);
    return matchesSearch && matchesCat && matchesStatus;
  });

  if (filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="9" class="p-8 text-center text-slate-400">
          ${isAr ? 'لا توجد أصناف مطابقة لخيارات البحث.' : 'No matching catalog items found.'}
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = filtered.map(p => {
    // Get category name
    const cat = categories.find(c => c.id === p.CategoryId);
    const catName = isAr ? (cat ? cat.nameAr : "غير مصنف") : (cat ? cat.nameEn : "Unclassified");

    // Status styling
    const statusText = p.Status === 1 ? (isAr ? "متوفر" : "Available") : (isAr ? "غير متوفر" : "Out of stock");
    const statusClass = p.Status === 1 ? "bg-success/10 text-success" : "bg-danger/10 text-danger";
    const isLow = p.Quantity <= p.MinStockLevel;

    return `
      <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
        <td class="p-3 font-semibold text-slate-800 dark:text-gray-100 max-w-[200px] truncate" title="${p.Name}">
          ${p.Name}
          ${p.Formula ? `<span class="block text-[9px] text-slate-400 font-normal">${p.Formula}</span>` : ''}
        </td>
        <td class="p-3 font-mono">${p.SKU}</td>
        <td class="p-3">${catName}</td>
        <td class="p-3 text-center font-bold text-slate-800 dark:text-gray-100">${p.SalePrice.toFixed(2)}</td>
        <td class="p-3 text-center text-slate-400">${p.PurchasePrice.toFixed(2)}</td>
        <td class="p-3 text-center">
          <span class="font-extrabold ${isLow ? 'text-danger' : ''}">${p.Quantity}</span>
          <span class="text-[9px] text-slate-400 font-normal"> ${p.UnitOfMeasurement || (isAr ? 'علبة' : 'pcs')}</span>
          ${isLow ? `<span class="block text-[8px] font-bold text-danger leading-none mt-0.5">${isAr ? 'مخزون حرج' : 'low alert'}</span>` : ''}
        </td>
        <td class="p-3 text-center font-mono">
          <button class="barcode-preview-btn hover:text-brand-500 hover:underline flex items-center justify-center gap-1 mx-auto" data-name="${p.Name}" data-sku="${p.SKU}" data-barcode="${p.Barcode}">
            <i data-lucide="barcode" class="w-4 h-4"></i>
            <span class="text-[10px]">${p.Barcode}</span>
          </button>
        </td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
        </td>
        <td class="p-3 text-center">
          <div class="flex items-center justify-center gap-1.5">
            <button class="edit-product-btn p-1 text-slate-400 hover:text-brand-500 rounded transition-colors" data-id="${p.ProductId}" title="${isAr ? 'تعديل الصنف' : 'Edit item'}">
              <i data-lucide="pencil" class="w-4 h-4"></i>
            </button>
            <button class="delete-product-btn p-1 text-slate-400 hover:text-danger rounded transition-colors" data-id="${p.ProductId}" title="${isAr ? 'حذف الصنف' : 'Delete item'}">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  // Attach barcode click previews
  tableBody.querySelectorAll(".barcode-preview-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      const sku = btn.getAttribute("data-sku");
      const barcode = btn.getAttribute("data-barcode");
      showBarcodeModal(name, sku, barcode, isAr);
    });
  });

  // Attach delete triggers
  tableBody.querySelectorAll(".delete-product-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const confirmMsg = isAr ? "هل أنت متأكد من رغبتك في حذف هذا الصنف الزراعي نهائياً من النظام؟" : "Are you sure you want to delete this agricultural catalog item permanently?";
      if (confirm(confirmMsg)) {
        const remaining = products.filter(p => p.ProductId !== id);
        stateManager.setState({ products: remaining });
        renderTable();
        updateSummary();
      }
    });
  });

  // Attach edit triggers (simulated edit form filling)
  tableBody.querySelectorAll(".edit-product-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const p = products.find(prod => prod.ProductId === id);
      if (p) {
        // Show modal and prepopulate values
        const modal = document.getElementById("add-product-modal");
        modal.classList.remove("hidden");
        const form = document.getElementById("add-product-form");
        
        // Fill form fields
        form.querySelector("[name='name']").value = p.Name;
        form.querySelector("[name='sku']").value = p.SKU;
        form.querySelector("[name='barcode']").value = p.Barcode;
        form.querySelector("[name='categoryId']").value = p.CategoryId;
        form.querySelector("[name='purchasePrice']").value = p.PurchasePrice;
        form.querySelector("[name='salePrice']").value = p.SalePrice;
        form.querySelector("[name='basePrice']").value = p.BasePrice;
        form.querySelector("[name='minStockLevel']").value = p.MinStockLevel;
        form.querySelector("[name='quantity']").value = p.Quantity;
        form.querySelector("[name='status']").value = p.Status;
        form.querySelector("[name='totalPieces']").value = p.TotalPieces || 0;
        form.querySelector("[name='totalBoxes']").value = p.TotalBoxes || 0;
        form.querySelector("[name='piecesPerBox']").value = p.PiecesPerBox || 0;
        form.querySelector("[name='formula']").value = p.Formula || "";
        form.querySelector("[name='productType']").value = p.ProductType || "";
        form.querySelector("[name='manufacturer']").value = p.Manufacturer || "";
        form.querySelector("[name='countryOfOrigin']").value = p.CountryOfOrigin || "";
        form.querySelector("[name='weightOrSize']").value = p.WeightOrSize || 0;
        form.querySelector("[name='unitOfMeasurement']").value = p.UnitOfMeasurement || "";
        form.querySelector("[name='productionDate']").value = p.ProductionDate || "";
        form.querySelector("[name='expiryDate']").value = p.ExpiryDate || "";
        form.querySelector("[name='usageMethod']").value = p.UsageMethod || "";

        // Remove item temporarily on save so it updates
        form.onsubmit = (e) => {
          e.preventDefault();
          const formData = new FormData(form);
          
          const updatedProduct = {
            ...p,
            Name: formData.get("name"),
            SKU: formData.get("sku"),
            Barcode: formData.get("barcode"),
            CategoryId: parseInt(formData.get("categoryId")),
            PurchasePrice: parseFloat(formData.get("purchasePrice")) || 0,
            SalePrice: parseFloat(formData.get("salePrice")) || 0,
            BasePrice: parseFloat(formData.get("basePrice")) || 0,
            MinStockLevel: parseFloat(formData.get("minStockLevel")) || 5,
            Quantity: parseFloat(formData.get("quantity")) || 0,
            Status: parseInt(formData.get("status")),
            TotalPieces: parseInt(formData.get("totalPieces")) || 0,
            TotalBoxes: parseInt(formData.get("totalBoxes")) || 0,
            PiecesPerBox: parseInt(formData.get("piecesPerBox")) || 0,
            Formula: formData.get("formula") || "",
            ProductType: formData.get("productType") || "",
            Manufacturer: formData.get("manufacturer") || "",
            CountryOfOrigin: formData.get("countryOfOrigin") || "",
            WeightOrSize: parseFloat(formData.get("weightOrSize")) || 0,
            UnitOfMeasurement: formData.get("unitOfMeasurement") || "",
            ProductionDate: formData.get("productionDate") || null,
            ExpiryDate: formData.get("expiryDate") || null,
            UsageMethod: formData.get("usageMethod") || ""
          };

          const newProducts = products.map(prod => prod.ProductId === id ? updatedProduct : prod);
          stateManager.setState({ products: newProducts });

          modal.classList.add("hidden");
          form.reset();
          form.onsubmit = null; // restore submit callback
          initPageLogic(isAr); // re-attach standard trigger
        };
      }
    });
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function showBarcodeModal(name, sku, barcode, isAr) {
  const modal = document.getElementById("barcode-display-modal");
  const title = document.getElementById("barcode-modal-title");
  const skuText = document.getElementById("barcode-modal-sku");
  const numText = document.getElementById("barcode-modal-number");
  const svg = document.getElementById("barcode-svg");

  title.textContent = name;
  skuText.textContent = `SKU: ${sku}`;
  numText.textContent = barcode;

  // Generate SVG barcode stripes based on digits
  let stripes = "";
  let x = 15;
  for (let i = 0; i < barcode.length; i++) {
    const digit = parseInt(barcode[i]) || 3;
    const width1 = (digit % 3) + 1.5;
    const width2 = ((digit + 2) % 4) + 1;
    stripes += `
      <rect x="${x}" y="10" width="${width1}" height="60" fill="currentColor" class="text-slate-800 dark:text-gray-200" />
      <rect x="${x + width1 + 2}" y="10" width="${width2}" height="60" fill="currentColor" class="text-slate-800 dark:text-gray-200" />
    `;
    x += width1 + width2 + 5;
  }

  svg.innerHTML = `
    <g>
      ${stripes}
    </g>
  `;

  modal.classList.remove("hidden");

  // Attach close event
  document.getElementById("close-barcode-modal").onclick = () => {
    modal.classList.add("hidden");
  };
}
