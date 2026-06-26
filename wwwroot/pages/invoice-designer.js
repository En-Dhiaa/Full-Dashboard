/* Invoice Template Designer Page Module (invoice-designer.js) */

import { stateManager } from '../js/state.js';
import { saveRecord } from '../js/offline-db.js';

const defaultDesign = {
  logoUrl: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=80",
  companyName: "شركة الراجحي للمبيعات الزراعية",
  header: "فاتورة ضريبية مبسطة",
  footer: "شكراً لتسوقكم معنا! المنتجات الزراعية المباعة لا ترد ولا تستبدل بعد ٧ أيام.",
  watermark: "OFFICIAL ERP",
  primaryColor: "#0D522C",
  fontFamily: "Cairo",
  layout: "classic"
};

let localDesign = loadDesign();
let activePreviewLayout = "a4"; // a4 vs thermal

function loadDesign() {
  const saved = localStorage.getItem('erp_invoice_design');
  if (saved) {
    try {
      return { ...defaultDesign, ...JSON.parse(saved) };
    } catch (e) {
      console.warn("Failed to load invoice designer settings:", e);
    }
  }
  return { ...defaultDesign };
}

export function render() {
  const container = document.getElementById("app-content");
  if (!container) return;

  const state = stateManager.getState();
  const isAr = state.language === 'ar';

  container.innerHTML = `
    <div class="fade-in space-y-4">
      
      <!-- Page Header -->
      <div>
        <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100 flex items-center gap-2">
          <i data-lucide="palette" class="w-6 h-6 text-brand-600"></i>
          <span>${isAr ? 'مصمم فواتير البيع والضرائب' : 'Invoice Template Designer'}</span>
        </h1>
        <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
          ${isAr ? 'تخصيص الهوية البصرية للفواتير الضريبية المبسطة وعروض الأسعار وعينات استلام الكاشير الحرارية.' : 'Customize visual templates for tax invoices, quotations, and thermal cashier receipt ticks.'}
        </p>
      </div>

      <!-- Main Layout Columns -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        <!-- Form Settings Controls (Left - Col span 5) -->
        <div class="lg:col-span-5 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700/80 rounded-2xl p-5 flex flex-col space-y-4 select-none">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1.5">
            <i data-lucide="settings" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'إعدادات الهوية والتخطيط' : 'Design Customization Parameters'}</span>
          </h3>

          <form id="invoice-designer-form" class="space-y-4 text-xs flex-grow">
            <!-- Company Logo Upload -->
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'شعار الفاتورة الرئيسي:' : 'Invoice Logo Icon:'}</label>
              <div class="flex items-center gap-3">
                <div class="relative w-12 h-12 rounded-xl border border-gray-200 dark:border-darkbg-700 overflow-hidden bg-slate-50 flex items-center justify-center">
                  <img id="logo-preview-element" src="${localDesign.logoUrl}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1 space-y-1.5">
                  <div class="flex items-center gap-2">
                    <input type="file" id="logo-file-picker" accept="image/*" class="hidden">
                    <button type="button" id="logo-upload-btn" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-darkbg-700 dark:hover:bg-darkbg-600 rounded-lg font-bold text-[10px] text-slate-600 dark:text-gray-200 transition-colors">
                      <i data-lucide="upload-cloud" class="w-3.5 h-3.5 inline mr-1"></i>${isAr ? 'تحميل الشعار' : 'Browse Logo'}
                    </button>
                    <button type="button" id="logo-clear-btn" class="px-2.5 py-1.5 border border-danger/30 hover:bg-danger/5 text-danger rounded-lg font-semibold text-[10px] transition-colors">
                      ${isAr ? 'مسح' : 'Clear'}
                    </button>
                  </div>
                  <span class="text-[8px] text-slate-400 block">JPEG, PNG. Recommended 80x80px square (Max 1MB).</span>
                </div>
              </div>
            </div>

            <!-- Company Name -->
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'اسم الشركة / المنشأة:' : 'Company Display Name:'}</label>
              <input type="text" name="companyName" value="${localDesign.companyName}" class="form-input text-xs" required>
            </div>

            <!-- Invoice Header title -->
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'عنوان الفاتورة الرئيسي:' : 'Invoice Header Title:'}</label>
              <input type="text" name="header" value="${localDesign.header}" class="form-input text-xs" required>
            </div>

            <!-- Watermark Text -->
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'نص العلامة المائية الخلفية:' : 'Background Watermark Text:'}</label>
              <input type="text" name="watermark" value="${localDesign.watermark}" class="form-input text-xs">
            </div>

            <!-- Theme Color and Font Family -->
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'اللون التعبيري الرئيسي:' : 'Accent Branding Color:'}</label>
                <div class="flex items-center gap-1.5">
                  <input type="color" name="primaryColor" value="${localDesign.primaryColor}" class="w-8 h-8 rounded border border-gray-200 dark:border-darkbg-700 cursor-pointer">
                  <input type="text" name="primaryColorText" value="${localDesign.primaryColor}" class="w-full px-2 py-1.5 text-[10px] font-mono bg-slate-50 dark:bg-darkbg-900 border border-gray-200 rounded">
                </div>
              </div>

              <div class="space-y-1">
                <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'عائلة الخط المطبوع:' : 'Typography Web Font:'}</label>
                <select name="fontFamily" class="form-input text-xs">
                  <option value="Cairo" ${localDesign.fontFamily === 'Cairo' ? 'selected' : ''}>Cairo (Arabic)</option>
                  <option value="Amiri" ${localDesign.fontFamily === 'Amiri' ? 'selected' : ''}>Amiri (Serif)</option>
                  <option value="Tajawal" ${localDesign.fontFamily === 'Tajawal' ? 'selected' : ''}>Tajawal (Modern)</option>
                  <option value="Inter" ${localDesign.fontFamily === 'Inter' ? 'selected' : ''}>Inter (English)</option>
                  <option value="Roboto" ${localDesign.fontFamily === 'Roboto' ? 'selected' : ''}>Roboto (Sans)</option>
                </select>
              </div>
            </div>

            <!-- Layout Style Selection -->
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'طراز التخطيط الهندسي:' : 'Layout Structural Style:'}</label>
              <select name="layout" class="form-input text-xs">
                <option value="classic" ${localDesign.layout === 'classic' ? 'selected' : ''}>🏛 ${isAr ? 'تخطيط كلاسيكي رسمي (حدود رفيعة)' : 'Classic Borders Layout'}</option>
                <option value="modern" ${localDesign.layout === 'modern' ? 'selected' : ''}>🚀 ${isAr ? 'تخطيط عصري ملون (خلفيات ترويسية ملونة)' : 'Modern Highlight Headers'}</option>
                <option value="minimal" ${localDesign.layout === 'minimal' ? 'selected' : ''}>🍀 ${isAr ? 'تخطيط بسيط وهادئ (مساحات متباعدة)' : 'Minimalist Clean Spacing'}</option>
              </select>
            </div>

            <!-- Terms & Footer Notes -->
            <div class="space-y-1">
              <label class="text-[10px] font-bold text-slate-400 block">${isAr ? 'شروط وأحكام تذييل الفاتورة:' : 'Footer Notes & Return Policy:'}</label>
              <textarea name="footer" rows="2" class="form-input text-xs resize-none" placeholder="${isAr ? 'شروط الإرجاع، الاستبدال، حسابات الشركة البنكية...' : 'Notes, banking details or company policy...'}">${localDesign.footer}</textarea>
            </div>
          </form>

          <!-- Action Buttons -->
          <div class="pt-4 border-t border-gray-100 dark:border-darkbg-700 flex flex-col sm:flex-row gap-2">
            <button type="button" id="designer-reset-btn" class="px-4 py-2 border border-danger/30 hover:bg-danger/5 text-danger font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
              <span>${isAr ? 'إعادة ضبط' : 'Reset Defaults'}</span>
            </button>
            <button type="button" id="designer-save-btn" class="flex-grow px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-1.5">
              <i data-lucide="save" class="w-4 h-4"></i>
              <span>${isAr ? 'حفظ قالب التصميم' : 'Save Template'}</span>
            </button>
          </div>
        </div>

        <!-- Live Preview Pane (Right - Col span 7) -->
        <div class="lg:col-span-7 bg-white dark:bg-darkbg-800 border border-gray-200 dark:border-darkbg-700/80 rounded-2xl p-5 flex flex-col space-y-4">
          
          <!-- Live Preview Control Header -->
          <div class="flex items-center justify-between border-b border-gray-100 dark:border-darkbg-700 pb-2 select-none">
            <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
              <i data-lucide="eye" class="w-4 h-4 text-brand-600"></i>
              <span>${isAr ? 'معاينة تفاعلية حية' : 'Live Design Preview'}</span>
            </h3>

            <!-- Switcher: A4 vs Thermal -->
            <div class="flex bg-slate-50 dark:bg-darkbg-900 rounded-lg p-0.5 border border-gray-100 dark:border-darkbg-700">
              <button id="preview-toggle-a4" class="px-3 py-1 rounded-md text-[10px] font-bold transition-all ${activePreviewLayout === 'a4' ? 'bg-white dark:bg-darkbg-800 text-brand-600 shadow-sm border border-gray-100 dark:border-darkbg-700' : 'text-slate-500 hover:text-slate-700'}">
                ${isAr ? 'ورق A4' : 'A4 PDF Size'}
              </button>
              <button id="preview-toggle-thermal" class="px-3 py-1 rounded-md text-[10px] font-bold transition-all ${activePreviewLayout === 'thermal' ? 'bg-white dark:bg-darkbg-800 text-brand-600 shadow-sm border border-gray-100 dark:border-darkbg-700' : 'text-slate-500 hover:text-slate-700'}">
                ${isAr ? 'إيصال حراري' : '80mm Thermal'}
              </button>
            </div>
          </div>

          <!-- Document Render Wrapper -->
          <div class="bg-slate-100/50 dark:bg-darkbg-900/60 p-4 rounded-2xl flex-grow overflow-y-auto max-h-[58vh] flex justify-center border border-dashed border-gray-200 dark:border-darkbg-700/80">
            <div id="live-render-target" class="w-full text-slate-800 bg-white shadow-lg rounded-xl border border-gray-100 overflow-hidden" style="transition: all 0.3s ease;">
              <!-- Loaded dynamically via compileLivePreview -->
            </div>
          </div>

          <!-- Direct Test Print -->
          <div class="flex justify-between items-center select-none text-[10px] text-slate-400">
            <span>${isAr ? '✔ التغييرات تطبق فوراً على شاشات كاشير POS والمطبوعات.' : '✔ Applied configuration updates are live for POS invoice prints.'}</span>
            <button type="button" id="preview-print-test-btn" class="px-3 py-1.5 border border-slate-200 dark:border-darkbg-700 hover:bg-slate-50 dark:hover:bg-darkbg-700 rounded-xl text-slate-600 dark:text-gray-200 font-semibold flex items-center gap-1">
              <i data-lucide="printer" class="w-3.5 h-3.5"></i>
              <span>${isAr ? 'طباعة تجريبية' : 'Test Print'}</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  `;

  // Bind inputs & buttons
  setupDesignerHandlers(isAr);
  compileLivePreview(isAr);

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function setupDesignerHandlers(isAr) {
  const form = document.getElementById("invoice-designer-form");
  if (!form) return;

  // Bind input element updates to automatically re-compile preview
  form.querySelectorAll("input, select, textarea").forEach(input => {
    input.addEventListener("input", () => {
      // Sync color picker and color hex text if edited
      if (input.name === "primaryColor") {
        form.elements["primaryColorText"].value = input.value;
      }
      if (input.name === "primaryColorText") {
        if (input.value.match(/^#[0-9A-F]{6}$/i)) {
          form.elements["primaryColor"].value = input.value;
        }
      }

      // Collect data fields
      localDesign.companyName = form.elements["companyName"].value;
      localDesign.header = form.elements["header"].value;
      localDesign.watermark = form.elements["watermark"].value;
      localDesign.primaryColor = form.elements["primaryColor"].value;
      localDesign.fontFamily = form.elements["fontFamily"].value;
      localDesign.layout = form.elements["layout"].value;
      localDesign.footer = form.elements["footer"].value;

      compileLivePreview(isAr);
    });
  });

  // Logo file upload handler
  const logoBtn = document.getElementById("logo-upload-btn");
  const filePicker = document.getElementById("logo-file-picker");
  const logoPreview = document.getElementById("logo-preview-element");

  logoBtn?.addEventListener("click", () => filePicker?.click());
  filePicker?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1024 * 1024) {
        alert(isAr ? "شعار المنشأة كبير جداً! الحد الأقصى المسموح به 1 ميجابايت." : "Logo file too large! Maximum limit is 1MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (evt) => {
        logoPreview.src = evt.target.result;
        localDesign.logoUrl = evt.target.result;
        compileLivePreview(isAr);
      };
      reader.readAsDataURL(file);
    }
  });

  // Logo clear handler
  document.getElementById("logo-clear-btn")?.addEventListener("click", () => {
    localDesign.logoUrl = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'><rect width='80' height='80' fill='%23f1f5f9'/><text x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='10' fill='%2394a3b8'>No Logo</text></svg>";
    logoPreview.src = localDesign.logoUrl;
    compileLivePreview(isAr);
  });

  // Switcher triggers: A4 vs Thermal
  const btnA4 = document.getElementById("preview-toggle-a4");
  const btnThermal = document.getElementById("preview-toggle-thermal");

  btnA4?.addEventListener("click", () => {
    activePreviewLayout = "a4";
    btnA4.className = "px-3 py-1 rounded-md text-[10px] font-bold bg-white dark:bg-darkbg-800 text-brand-600 shadow-sm border border-gray-100 dark:border-darkbg-700";
    btnThermal.className = "px-3 py-1 rounded-md text-[10px] font-bold text-slate-500 hover:text-slate-700";
    compileLivePreview(isAr);
  });

  btnThermal?.addEventListener("click", () => {
    activePreviewLayout = "thermal";
    btnThermal.className = "px-3 py-1 rounded-md text-[10px] font-bold bg-white dark:bg-darkbg-800 text-brand-600 shadow-sm border border-gray-100 dark:border-darkbg-700";
    btnA4.className = "px-3 py-1 rounded-md text-[10px] font-bold text-slate-500 hover:text-slate-700";
    compileLivePreview(isAr);
  });

  // Save layout configurations
  document.getElementById("designer-save-btn")?.addEventListener("click", () => {
    localStorage.setItem('erp_invoice_design', JSON.stringify(localDesign));
    saveRecord('settings', { SettingsId: 'invoice_design_settings', ...localDesign }).catch(e => console.warn(e));

    // Audit Trail Log entry creation
    const state = stateManager.getState();
    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "InvoiceDesigner",
      Action: "UPDATE_TEMPLATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تعديل تصميم قالب الفواتير الضريبية وتطبيق الهوية (${localDesign.layout})`
    };
    stateManager.setState({ auditLogs: [auditEntry, ...state.auditLogs] });

    window.showToast(
      isAr ? "تم حفظ قالب الفاتورة الجديد وتعميمه بنجاح!" : "Invoice design template saved and applied successfully!",
      "success"
    );
  });

  // Reset to default settings
  document.getElementById("designer-reset-btn")?.addEventListener("click", () => {
    if (confirm(isAr ? "هل تود استرجاع التصميم الافتراضي الأصلي للشركة؟" : "Are you sure you want to reset layout back to corporate defaults?")) {
      localDesign = { ...defaultDesign };
      form.elements["companyName"].value = localDesign.companyName;
      form.elements["header"].value = localDesign.header;
      form.elements["watermark"].value = localDesign.watermark;
      form.elements["primaryColor"].value = localDesign.primaryColor;
      form.elements["primaryColorText"].value = localDesign.primaryColor;
      form.elements["fontFamily"].value = localDesign.fontFamily;
      form.elements["layout"].value = localDesign.layout;
      form.elements["footer"].value = localDesign.footer;
      logoPreview.src = localDesign.logoUrl;

      compileLivePreview(isAr);
      window.showToast(isAr ? "تمت إعادة التصميم الافتراضي!" : "Restored factory defaults!", "success");
    }
  });

  // Direct test print
  document.getElementById("preview-print-test-btn")?.addEventListener("click", () => {
    window.print();
  });
}

function compileLivePreview(isAr) {
  const renderTarget = document.getElementById("live-render-target");
  if (!renderTarget) return;

  const design = localDesign;

  // Custom styling border overrides depending on selected design layout style
  let layoutStyle = "";
  if (design.layout === 'modern') {
    layoutStyle = `
      .inv-preview-header { background-color: ${design.primaryColor}20 !important; border-bottom: 4px solid ${design.primaryColor} !important; }
      .inv-preview-table-head { background-color: ${design.primaryColor} !important; color: white !important; }
      .inv-preview-card { border-top: 6px solid ${design.primaryColor} !important; border-radius: 12px; }
    `;
  } else if (design.layout === 'minimal') {
    layoutStyle = `
      .inv-preview-header { background-color: transparent !important; border-bottom: 1px solid #e2e8f0 !important; }
      .inv-preview-table-head { background-color: transparent !important; color: #475569 !important; border-bottom: 2px solid #000000 !important; }
      .inv-preview-card { border: none !important; box-shadow: none !important; }
    `;
  } else {
    // classic
    layoutStyle = `
      .inv-preview-header { background-color: transparent !important; border-bottom: 2px solid ${design.primaryColor} !important; }
      .inv-preview-table-head { background-color: #f8fafc !important; color: ${design.primaryColor} !important; border-bottom: 1px solid #cbd5e1 !important; }
      .inv-preview-card { border: 1px solid #e2e8f0 !important; }
    `;
  }

  if (activePreviewLayout === 'thermal') {
    // Thermal Receipt 80mm
    renderTarget.innerHTML = `
      <style>
        ${layoutStyle}
      </style>
      <div class="p-3 mx-auto bg-white text-slate-900 text-[9px] space-y-3 relative overflow-hidden select-none inv-preview-card" style="max-width: 280px; font-family: '${design.fontFamily}', 'Cairo', sans-serif;">
        <!-- Watermark -->
        <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none text-xl font-bold uppercase rotate-45 select-none">${design.watermark}</div>

        <!-- Receipt Header -->
        <div class="text-center space-y-1">
          <img src="${design.logoUrl}" class="w-8 h-8 object-cover mx-auto rounded-full border border-gray-200">
          <h3 class="font-extrabold text-[11px]" style="color: ${design.primaryColor}">${design.companyName}</h3>
          <p class="text-[8px] text-slate-500">${design.header}</p>
          <p class="text-[7px] text-slate-400 font-mono">INV-POS-2026-90412</p>
        </div>

        <hr class="border-dashed border-slate-300">

        <!-- Info -->
        <div class="text-[7px] space-y-0.5 text-slate-600 font-mono">
          <div class="flex justify-between"><span>${isAr ? 'تاريخ الفاتورة:' : 'Invoice Date:'}</span><span>2026-06-15 11:22</span></div>
          <div class="flex justify-between"><span>${isAr ? 'العميل المزارع:' : 'Farmer Name:'}</span><span class="font-bold">${isAr ? 'العميل عاصم القصيمي' : 'Asim Al Qassimi'}</span></div>
          <div class="flex justify-between"><span>${isAr ? 'طريقة الدفع:' : 'Payment:'}</span><span>SPLIT (CASH/BANK)</span></div>
        </div>

        <hr class="border-dashed border-slate-300">

        <!-- Items -->
        <div class="space-y-1.5 text-[7px] font-mono">
          <div class="flex justify-between font-bold text-[8px]">
            <span class="flex-1">${isAr ? 'الصنف' : 'Item'}</span>
            <span class="w-8 text-center">${isAr ? 'الكمية' : 'Qty'}</span>
            <span class="w-16 text-right">${isAr ? 'المجموع' : 'Total'}</span>
          </div>
          <div class="flex justify-between">
            <span class="flex-1">${isAr ? 'سماد سماد مركب NPK ذوبان' : 'NPK Soluble Fertilizer 20-20-20'}</span>
            <span class="w-8 text-center">x5</span>
            <span class="w-16 text-right">375.00</span>
          </div>
          <div class="flex justify-between">
            <span class="flex-1">${isAr ? 'بذور طماطم هجين ممتاز ٥٠٠٠ بذرة' : 'Premium Hybrid Tomato Seeds 5K'}</span>
            <span class="w-8 text-center">x2</span>
            <span class="w-16 text-right">540.00</span>
          </div>
        </div>

        <hr class="border-dashed border-slate-300">

        <!-- Totals -->
        <div class="space-y-1 text-[8px] font-mono">
          <div class="flex justify-between"><span>${isAr ? 'المجموع الفرعي:' : 'Subtotal:'}</span><span>915.00</span></div>
          <div class="flex justify-between text-danger"><span>${isAr ? 'الخصم الترويجي:' : 'Promo Discount:'}</span><span>-45.00</span></div>
          <div class="flex justify-between"><span>${isAr ? 'الضريبة (15%):' : 'VAT (15%):'}</span><span>130.50</span></div>
          <div class="flex justify-between font-extrabold text-[10px] border-t border-dashed border-slate-300 pt-1 text-slate-800">
            <span>${isAr ? 'الصافي النهائي:' : 'NET TOTAL:'}</span>
            <span>1,000.50 SAR</span>
          </div>
        </div>

        <!-- ZATCA QR Compliant simulation -->
        <div class="text-center pt-2 space-y-1">
          <div class="w-16 h-16 bg-slate-100 border border-slate-200 mx-auto p-1 flex items-center justify-center rounded">
            <div class="grid grid-cols-5 gap-0.5 w-full h-full opacity-60">
              <div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div>
              <div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div>
              <div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div>
              <div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div>
              <div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div>
            </div>
          </div>
          <span class="text-[6px] text-slate-400 block font-mono">ZATCA VAT QR Code</span>
        </div>

        <!-- Footer policy terms -->
        <div class="text-center text-[7px] text-slate-500 pt-1.5 border-t border-dashed border-slate-200 leading-tight font-serif">
          ${design.footer}
        </div>
      </div>
    `;
  } else {
    // Standard A4 Layout
    renderTarget.innerHTML = `
      <style>
        ${layoutStyle}
      </style>
      <div class="p-6 bg-white text-slate-800 space-y-5 relative overflow-hidden select-none inv-preview-card" style="font-family: '${design.fontFamily}', 'Cairo', sans-serif;">
        <!-- Watermark -->
        <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] select-none text-5xl font-bold uppercase rotate-45 select-none">${design.watermark}</div>

        <!-- Corporate Letterhead -->
        <div class="flex justify-between items-start border-b border-gray-100 pb-4 inv-preview-header">
          <div class="flex items-center gap-3">
            <img src="${design.logoUrl}" class="w-10 h-10 object-cover rounded-lg border">
            <div>
              <h2 class="text-xs font-extrabold" style="color: ${design.primaryColor}">${design.companyName}</h2>
              <p class="text-[8px] text-slate-400">${isAr ? 'فرع القصيم الرئيسي - سجل تجاري 1010203040' : 'Al Qassim Corporate HQ - CR 1010203040'}</p>
              <p class="text-[8px] text-slate-400">VAT Reg: 300099988800003</p>
            </div>
          </div>
          <div class="text-right">
            <h1 class="text-sm font-extrabold uppercase tracking-wide" style="color: ${design.primaryColor}">${design.header}</h1>
            <span class="text-[8px] px-1.5 py-0.5 bg-success/10 text-success rounded font-bold">${isAr ? 'رقم الفاتورة' : 'Invoice No'}: INV-2026-1049</span>
          </div>
        </div>

        <!-- Customer and Invoice Meta Details -->
        <div class="grid grid-cols-2 gap-4 text-[9px] text-slate-600 bg-slate-50 p-3 rounded-lg">
          <div class="space-y-1">
            <span class="text-[7px] font-bold text-slate-400 uppercase block">${isAr ? 'العميل المشتري:' : 'Customer details / Bill To:'}</span>
            <p class="font-extrabold text-slate-800 text-[11px]">${isAr ? 'شركة القصيم للتطوير الزراعي' : 'Qassim Agricultural Development Co'}</p>
            <p>${isAr ? 'القصيم، بريدة، طريق الملك عبدالعزيز' : 'Buraidah, King Abdulaziz Road, KSA'}</p>
            <p>${isAr ? 'هاتف: 966501234567+' : 'Phone: +966501234567'}</p>
          </div>
          <div class="space-y-1 text-right font-mono">
            <span class="text-[7px] font-bold text-slate-400 uppercase block">${isAr ? 'تواريخ ومراجع الفاتورة:' : 'Invoice dates & references:'}</span>
            <p><strong>${isAr ? 'تاريخ الفاتورة: ' : 'Invoice Date: '}</strong> 2026-06-15</p>
            <p><strong>${isAr ? 'تاريخ الاستحقاق: ' : 'Due Date: '}</strong> 2026-06-30</p>
            <p><strong>${isAr ? 'طريقة الدفع: ' : 'Payment Method: '}</strong> BANK TRANSFER</p>
          </div>
        </div>

        <!-- Items Table -->
        <div class="overflow-x-auto">
          <table class="w-full text-left [dir='rtl']&amp;:text-right border-collapse text-[9px]">
            <thead>
              <tr class="text-slate-400 font-bold uppercase text-[8px] inv-preview-table-head">
                <th class="px-3 py-1.5">${isAr ? 'المنتج / البنود والخدمات' : 'Product & Description'}</th>
                <th class="px-3 py-1.5 text-center">${isAr ? 'الكمية' : 'Qty'}</th>
                <th class="px-3 py-1.5 text-right">${isAr ? 'سعر الوحدة' : 'Unit Price'}</th>
                <th class="px-3 py-1.5 text-right">${isAr ? 'المجموع' : 'Total'}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 font-mono text-slate-700">
              <tr>
                <td class="px-3 py-2 font-bold text-slate-800 text-[9px]">
                  <div>${isAr ? 'سماد سماد مركب NPK ذوبان ٢٠-٢٠-٢٠ (حقيبة ٢٥ كجم)' : 'NPK Soluble Fertilizer 20-20-20 (25kg Bag)'}</div>
                  <div class="text-[7px] text-slate-400 font-normal mt-0.5">SKU: NPK-202020-25</div>
                </td>
                <td class="px-3 py-2 text-center">50</td>
                <td class="px-3 py-2 text-right">75.00</td>
                <td class="px-3 py-2 text-right font-bold">3,750.00</td>
              </tr>
              <tr>
                <td class="px-3 py-2 font-bold text-slate-800 text-[9px]">
                  <div>${isAr ? 'عبوة مبيد حشري عضوي فائق الفعالية (سعة ٥ لتر)' : 'Organic Bio-Insecticide Concentrated (5L Jug)'}</div>
                  <div class="text-[7px] text-slate-400 font-normal mt-0.5">SKU: BIO-INS-5L</div>
                </td>
                <td class="px-3 py-2 text-center">10</td>
                <td class="px-3 py-2 text-right">240.00</td>
                <td class="px-3 py-2 text-right font-bold">2,400.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Totals summary block layout -->
        <div class="flex justify-between items-start pt-4 border-t border-slate-100">
          
          <!-- Compliance ZATCA QR -->
          <div class="flex gap-3 items-center">
            <div class="w-16 h-16 bg-white border p-1 rounded">
              <div class="grid grid-cols-5 gap-0.5 w-full h-full opacity-90">
                <div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div>
                <div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div>
                <div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div>
                <div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div>
                <div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-0"></div><div class="bg-black opacity-100"></div><div class="bg-black opacity-100"></div>
              </div>
            </div>
            <div class="text-[7px] text-slate-400 max-w-[170px] leading-normal">
              ${isAr ? 'هذه الفاتورة خاضعة وموافقة لمتطلبات الفوترة الضريبية الإلكترونية للملكة العربية السعودية (الربط والتحقق للطور الثاني ZATCA).' : 'Compliance verified under ZATCA electronic billing guidelines and regulations.'}
            </div>
          </div>
          
          <!-- Mathematical summary totals -->
          <div class="w-48 space-y-1.5 text-[9px] font-mono text-right">
            <div class="flex justify-between border-b pb-1"><span>${isAr ? 'المجموع الفرعي:' : 'Subtotal:'}</span><span>6,150.00 SAR</span></div>
            <div class="flex justify-between border-b pb-1 text-danger"><span>${isAr ? 'الخصم المطبق:' : 'Applied Discount:'}</span><span>-150.00 SAR</span></div>
            <div class="flex justify-between border-b pb-1"><span>${isAr ? 'الضريبة (15%):' : 'VAT (15%):'}</span><span>900.00 SAR</span></div>
            <div class="flex justify-between font-extrabold text-[11px] text-slate-900 border-t pt-1.5">
              <span>${isAr ? 'الصافي شامل الضريبة:' : 'NET TOTAL:'}</span>
              <span style="color: ${design.primaryColor}">6,900.00 SAR</span>
            </div>
          </div>
        </div>

        <!-- Footer Terms & returning conditions -->
        <div class="pt-4 border-t border-slate-100 text-center text-[7px] text-slate-400 italic leading-relaxed">
          ${design.footer}
        </div>
      </div>
    `;
  }
}
