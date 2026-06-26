/* Customers CRM Page Module (customers.js) with Customer segmentation, loyalty tier scorecards, and lifecycle tracking */

import { stateManager } from '../js/state.js';

let activeTab = 'directory'; // 'directory' or 'loyalty'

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
          <h1 class="text-xl font-bold text-slate-800 dark:text-gray-100">
            ${isAr ? 'العملاء وإدارة علاقات العملاء (CRM)' : 'Farmers & CRM Directory'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'إدارة بيانات مزارعي القصيم وحائل والرياض، مستويات الولاء، تقسيم العملاء الذكي وتتبع دورة الحياة.' : 'Manage details of regional farmers, loyalty tiers, smart segmentation analytics, and customer lifecycle stage paths.'}
          </p>
        </div>
        
        <div class="flex items-center gap-2.5">
          <button id="open-add-customer-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5">
            <i data-lucide="user-plus" class="w-4 h-4"></i>
            <span>${isAr ? 'تسجيل عميل جديد' : 'Add New Client'}</span>
          </button>
        </div>
      </div>

      <!-- Tab Navigation -->
      <div class="flex border-b border-gray-100 dark:border-darkbg-700/80 overflow-x-auto gap-2">
        <button id="tab-btn-directory" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="users" class="w-4 h-4"></i>
          <span>${isAr ? 'دليل العملاء' : 'Customer Directory'}</span>
        </button>
        <button id="tab-btn-loyalty" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="award" class="w-4 h-4"></i>
          <span>${isAr ? 'تقسيم العملاء والولاء' : 'Segmentation & Loyalty Engine'}</span>
        </button>
      </div>

      <!-- Tab Content Area -->
      <div id="crm-tab-content" class="space-y-6"></div>

      <!-- Add/Edit Customer Modal -->
      <div id="customer-form-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <div class="p-4 border-b border-gray-100 dark:border-darkbg-700 flex justify-between items-center bg-slate-50 dark:bg-darkbg-900/30">
            <h3 id="customer-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
            <button id="close-customer-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          
          <form id="customer-form" class="p-6 space-y-4 text-xs text-slate-700 dark:text-gray-200 overflow-y-auto max-h-[75vh]">
            <input type="hidden" name="customerId">

            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الاسم بالكامل (أو اسم المزرعة/العيادة) *' : 'Client or Farm Name *'}</label>
              <input type="text" name="name" required class="form-input text-xs" placeholder="${isAr ? 'مثال: مزارع الراجحي العضوية' : 'e.g. Al Rajhi Organic Farms'}">
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'كود العميل (رمز فريد) *' : 'Customer Code *'}</label>
                <input type="text" name="customerCode" required class="form-input text-xs font-mono" placeholder="CUST-XXXX">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'رقم الجوال *' : 'Mobile Number *'}</label>
                <input type="text" name="phone" required class="form-input text-xs font-mono" placeholder="+96650XXXXXXX">
              </div>
            </div>

            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'البريد الإلكتروني *' : 'Email Address *'}</label>
              <input type="email" name="email" required class="form-input text-xs" placeholder="farmer@example.com">
            </div>

            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'العنوان والموقع (المنطقة والمدينة والشارع) *' : 'Default Shipping Address *'}</label>
              <input type="text" name="address" required class="form-input text-xs" placeholder="${isAr ? 'مثال: القصيم، بريدة، طريق الملك عبدالعزيز' : 'e.g. Qassim, Buraidah, King Abdulaziz Road'}">
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'الشريحة المستهدفة (Segment)' : 'Customer Segment'}</label>
                <select name="segment" class="form-input text-xs">
                  <option value="VIP">${isAr ? 'عميل مهم (VIP)' : 'VIP Customer'}</option>
                  <option value="Regular">${isAr ? 'عميل منتظم (Regular)' : 'Regular'}</option>
                  <option value="Occasional">${isAr ? 'عميل غير منتظم (Occasional)' : 'Occasional'}</option>
                  <option value="New">${isAr ? 'عميل جديد (New)' : 'New Farmer'}</option>
                </select>
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'مرحلة دورة الحياة (Lifecycle Stage)' : 'Lifecycle Stage'}</label>
                <select name="lifecycleStage" class="form-input text-xs">
                  <option value="Lead">${isAr ? 'عميل محتمل (Lead)' : 'Lead'}</option>
                  <option value="Onboarding">${isAr ? 'قيد التهيئة (Onboarding)' : 'Onboarding'}</option>
                  <option value="Active">${isAr ? 'عميل نشط (Active)' : 'Active'}</option>
                  <option value="Churn-risk">${isAr ? 'معرض للفقدان (Churn-risk)' : 'Churn-risk'}</option>
                  <option value="Inactive">${isAr ? 'غير نشط (Inactive)' : 'Inactive'}</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'فئة الولاء (Loyalty Tier)' : 'Loyalty Tier'}</label>
                <select name="loyaltyTier" class="form-input text-xs">
                  <option value="Platinum">${isAr ? 'بلاتيني (Platinum)' : 'Platinum'}</option>
                  <option value="Gold">${isAr ? 'ذهبي (Gold)' : 'Gold'}</option>
                  <option value="Silver">${isAr ? 'فضي (Silver)' : 'Silver'}</option>
                  <option value="Bronze">${isAr ? 'برونزي (Bronze)' : 'Bronze'}</option>
                </select>
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'نقاط الولاء المحصلة' : 'Loyalty Points'}</label>
                <input type="number" name="loyaltyPoints" class="form-input text-xs" min="0" value="0">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'اللغة المفضلة' : 'Preferred Language'}</label>
                <select name="preferredLanguage" class="form-input text-xs">
                  <option value="ar">${isAr ? 'العربية' : 'Arabic'}</option>
                  <option value="en">${isAr ? 'الإنجليزية' : 'English'}</option>
                </select>
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'العملة المفضلة للفوترة' : 'Preferred Currency'}</label>
                <select name="preferredCurrency" class="form-input text-xs">
                  <option value="SAR">${isAr ? 'ريال سعودي (SAR)' : 'Saudi Riyal (SAR)'}</option>
                  <option value="USD">${isAr ? 'دولار أمريكي (USD)' : 'US Dollar (USD)'}</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'إجمالي الطلبات' : 'Total Orders'}</label>
                <input type="number" name="totalOrders" class="form-input text-xs" min="0" value="0">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'إجمالي المشتريات بالريال' : 'Total Spent (SAR)'}</label>
                <input type="number" name="totalSpent" class="form-input text-xs" min="0" value="0">
              </div>
            </div>

            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'الفئة المفضلة من المشتريات' : 'Favorite Product Category'}</label>
              <select name="favoriteCategory" class="form-input text-xs">
                <option value="أسمدة ومحسنات">${isAr ? 'أسمدة ومحسنات' : 'Fertilizers'}</option>
                <option value="أدوية بيطرية">${isAr ? 'أدوية بيطرية' : 'Veterinary Medicines'}</option>
                <option value="بذور وتقاوي">${isAr ? 'بذور وتقاوي' : 'Seeds'}</option>
                <option value="معدات ومستشعرات">${isAr ? 'معدات ومستشعرات' : 'Equipment & IoT'}</option>
              </select>
            </div>

            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'حالة الحساب العامة' : 'Account Status'}</label>
              <select name="status" class="form-input text-xs">
                <option value="1">${isAr ? 'نشط معتمد' : 'Active Approved'}</option>
                <option value="0">${isAr ? 'موقوف / مجمد مؤقتاً' : 'Suspended / Inactive'}</option>
              </select>
            </div>

            <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
              <button type="button" id="cancel-customer-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ البيانات' : 'Save CRM'}</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Customer Details Modal -->
      <div id="customer-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
          <div class="flex justify-between items-start">
            <h4 id="details-customer-name" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="details-customer-status" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
          </div>

          <div class="space-y-2.5 text-xs text-slate-600 dark:text-gray-300">
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'كود العميل الفريد:' : 'Customer Code:'}</span>
              <span id="details-customer-code" class="font-mono font-semibold text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'البريد الإلكتروني:' : 'Email Address:'}</span>
              <span id="details-customer-email" class="font-semibold text-slate-700 dark:text-gray-200"></span>
            </div>
            <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
              <span class="text-slate-400">${isAr ? 'رقم الجوال:' : 'Phone Contact:'}</span>
              <span id="details-customer-phone" class="font-mono font-semibold text-slate-700 dark:text-gray-200"></span>
            </div>
            
            <div class="grid grid-cols-2 gap-2 p-2.5 bg-slate-50 dark:bg-darkbg-900 rounded-xl border border-gray-100 dark:border-darkbg-700/60 font-medium">
              <div>
                <span class="text-slate-400 text-[10px] block">${isAr ? 'فئة الولاء:' : 'Loyalty Tier:'}</span>
                <span id="details-customer-tier" class="font-bold text-brand-600 dark:text-brand-400"></span>
              </div>
              <div>
                <span class="text-slate-400 text-[10px] block">${isAr ? 'نقاط الولاء:' : 'Loyalty Points:'}</span>
                <span id="details-customer-points" class="font-bold text-slate-800 dark:text-gray-200"></span>
              </div>
              <div>
                <span class="text-slate-400 text-[10px] block">${isAr ? 'الشريحة السلوكية:' : 'Segment:'}</span>
                <span id="details-customer-segment" class="font-bold text-slate-800 dark:text-gray-200"></span>
              </div>
              <div>
                <span class="text-slate-400 text-[10px] block">${isAr ? 'دورة حياة العميل:' : 'Lifecycle Stage:'}</span>
                <span id="details-customer-lifecycle" class="font-bold text-slate-800 dark:text-gray-200"></span>
              </div>
              <div>
                <span class="text-slate-400 text-[10px] block">${isAr ? 'إجمالي الطلبات:' : 'Total Orders:'}</span>
                <span id="details-customer-total-orders" class="font-bold text-slate-800 dark:text-gray-200"></span>
              </div>
              <div>
                <span class="text-slate-400 text-[10px] block">${isAr ? 'إجمالي الإنفاق ماليًا:' : 'Total Value Spent:'}</span>
                <span id="details-customer-total-spent" class="font-bold text-success"></span>
              </div>
            </div>

            <div class="flex justify-between pb-1 flex-col">
              <span class="text-slate-400 mb-1">${isAr ? 'عنوان الشحن والزيارات الافتراضي:' : 'Default Shipping & Visit Address:'}</span>
              <span id="details-customer-address" class="font-medium text-slate-800 dark:text-gray-200 leading-normal p-2 bg-slate-50 dark:bg-darkbg-900 rounded-lg border border-gray-100 dark:border-darkbg-700/60"></span>
            </div>
          </div>
          
          <button id="close-customer-details-modal" class="w-full py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold text-slate-700 dark:text-gray-200">${isAr ? 'إغلاق' : 'Close'}</button>
        </div>
      </div>

    </div>
  `;

  initTabLogic(isAr);
}

function initTabLogic(isAr) {
  const switchTab = (tabName) => {
    activeTab = tabName;

    const directoryBtn = document.getElementById("tab-btn-directory");
    const loyaltyBtn = document.getElementById("tab-btn-loyalty");

    if (activeTab === 'directory') {
      directoryBtn?.classList.add("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
      directoryBtn?.classList.remove("border-transparent", "text-slate-500", "dark:text-gray-400");

      loyaltyBtn?.classList.remove("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
      loyaltyBtn?.classList.add("border-transparent", "text-slate-500", "dark:text-gray-400");

      renderDirectoryTab(isAr);
    } else {
      loyaltyBtn?.classList.add("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
      loyaltyBtn?.classList.remove("border-transparent", "text-slate-500", "dark:text-gray-400");

      directoryBtn?.classList.remove("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
      directoryBtn?.classList.add("border-transparent", "text-slate-500", "dark:text-gray-400");

      renderLoyaltyTab(isAr);
    }
  };

  document.getElementById("tab-btn-directory")?.addEventListener("click", () => switchTab('directory'));
  document.getElementById("tab-btn-loyalty")?.addEventListener("click", () => switchTab('loyalty'));

  // Initial tab loading
  switchTab(activeTab);

  // Modal event hooks
  const modal = document.getElementById("customer-form-modal");
  const form = document.getElementById("customer-form");

  document.getElementById("open-add-customer-modal")?.addEventListener("click", () => {
    document.getElementById("customer-modal-title").textContent = isAr ? 'تسجيل عميل زراعي جديد' : 'Register New Farmer Client';
    form.reset();
    form.querySelector("[name='customerId']").value = "";
    form.querySelector("[name='customerCode']").value = `CUST-${Math.floor(1000 + Math.random() * 9000)}`;
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-customer-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-customer-modal")?.addEventListener("click", closeModal);

  // Form submit handler
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const state = stateManager.getState();

    const customerId = formData.get("customerId");
    const name = formData.get("name");
    const customerCode = formData.get("customerCode");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const address = formData.get("address");
    const segment = formData.get("segment");
    const lifecycleStage = formData.get("lifecycleStage");
    const loyaltyTier = formData.get("loyaltyTier");
    const loyaltyPoints = parseInt(formData.get("loyaltyPoints")) || 0;
    const preferredLanguage = formData.get("preferredLanguage");
    const preferredCurrency = formData.get("preferredCurrency");
    const totalOrders = parseInt(formData.get("totalOrders")) || 0;
    const totalSpent = parseFloat(formData.get("totalSpent")) || 0;
    const favoriteCategory = formData.get("favoriteCategory");
    const status = parseInt(formData.get("status"));

    if (customerId) {
      // Edit mode
      const updatedList = state.customers.map(c => {
        if (c.CustomerId === customerId) {
          return {
            ...c,
            Name: name,
            CustomerCode: customerCode,
            Email: email,
            Phone: phone,
            Address: address,
            Segment: segment,
            LifecycleStage: lifecycleStage,
            LoyaltyTier: loyaltyTier,
            LoyaltyPoints: loyaltyPoints,
            PreferredLanguage: preferredLanguage,
            PreferredCurrency: preferredCurrency,
            TotalOrders: totalOrders,
            TotalSpent: totalSpent,
            FavoriteCategory: favoriteCategory,
            Status: status,
            LastActiveDate: new Date().toISOString().split('T')[0]
          };
        }
        return c;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Customers",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل بيانات العميل CRM: ${name} وتحديث فئة الولاء والتقسيم`
      };

      stateManager.setState({
        customers: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تحديث بيانات العميل بنجاح!" : "Customer CRM profile updated successfully!");
    } else {
      // Create mode
      const newCustomer = {
        CustomerId: crypto.randomUUID(),
        Name: name,
        CustomerCode: customerCode,
        Email: email,
        Phone: phone,
        Address: address,
        Segment: segment,
        LifecycleStage: lifecycleStage,
        LoyaltyTier: loyaltyTier,
        LoyaltyPoints: loyaltyPoints,
        PreferredLanguage: preferredLanguage,
        PreferredCurrency: preferredCurrency,
        TotalOrders: totalOrders,
        TotalSpent: totalSpent,
        FavoriteCategory: favoriteCategory,
        Status: status,
        LastActiveDate: new Date().toISOString().split('T')[0]
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Customers",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إضافة عميل جديد للـ CRM: ${name} كود ${customerCode}`
      };

      stateManager.setState({
        customers: [newCustomer, ...state.customers],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تسجيل العميل بنجاح في قاعدة CRM!" : "Customer profile added to CRM database!");
    }

    closeModal();
    switchTab(activeTab);
  });
}

function renderDirectoryTab(isAr) {
  const contentEl = document.getElementById("crm-tab-content");
  if (!contentEl) return;

  contentEl.innerHTML = `
    <!-- Statistics Summary Cards Grid -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي العملاء المسجلين' : 'Total CRM Clients'}</span>
        <span id="summary-total-customers" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'الحسابات النشطة' : 'Active Accounts'}</span>
        <span id="summary-active-customers" class="text-lg font-extrabold text-success">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'تفضيل اللغة العربية' : 'Prefer Arabic Lang'}</span>
        <span id="summary-arabic-prefer" class="text-lg font-extrabold text-brand-500">0%</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'العملة المفضلة (ريال سعودي)' : 'Preferred Currency (SAR)'}</span>
        <span id="summary-sar-prefer" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0%</span>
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
          id="customers-search-input" 
          type="text" 
          placeholder="${isAr ? 'البحث بالاسم، المعرف، الهاتف أو العنوان...' : 'Search by name, code, phone or address...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-colors"
        >
      </div>

      <!-- Filter dropdowns -->
      <div class="flex flex-wrap items-center gap-3">
        <select id="filter-customer-status" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500">
          <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
          <option value="1">${isAr ? 'نشط معتمد' : 'Active'}</option>
          <option value="0">${isAr ? 'موقوف / غير مفعل' : 'Inactive'}</option>
        </select>

        <select id="filter-customer-lang" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none focus:border-brand-500">
          <option value="">${isAr ? 'كافة اللغات' : 'All Languages'}</option>
          <option value="ar">${isAr ? 'العربية' : 'Arabic'}</option>
          <option value="en">${isAr ? 'الإنجليزية' : 'English'}</option>
        </select>
      </div>
    </div>

    <!-- Main Customers Table Grid -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'العميل / المزرعة' : 'Customer / Farm Name'}</th>
              <th class="p-3.5">${isAr ? 'معرف العميل' : 'Code'}</th>
              <th class="p-3.5">${isAr ? 'البريد الإلكتروني' : 'Email'}</th>
              <th class="p-3.5 text-center">${isAr ? 'رقم الجوال' : 'Phone'}</th>
              <th class="p-3.5 text-center">${isAr ? 'اللغة' : 'Lang'}</th>
              <th class="p-3.5 text-center">${isAr ? 'العملة' : 'Currency'}</th>
              <th class="p-3.5">${isAr ? 'العنوان الافتراضي' : 'Default Address'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="customers-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>
  `;

  drawDirectoryTable(isAr);
  updateDirectorySummary();

  // Search/Filters inputs hooks
  document.getElementById("customers-search-input")?.addEventListener("input", () => drawDirectoryTable(isAr));
  document.getElementById("filter-customer-status")?.addEventListener("change", () => drawDirectoryTable(isAr));
  document.getElementById("filter-customer-lang")?.addEventListener("change", () => drawDirectoryTable(isAr));

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function drawDirectoryTable(isAr) {
  const tableBody = document.getElementById("customers-table-body");
  if (!tableBody) return;

  const state = stateManager.getState();
  const customers = state.customers || [];

  const searchQuery = document.getElementById("customers-search-input")?.value.toLowerCase().trim() || "";
  const statusFilter = document.getElementById("filter-customer-status")?.value || "";
  const langFilter = document.getElementById("filter-customer-lang")?.value || "";

  const filtered = customers.filter(c => {
    const matchesSearch = c.Name.toLowerCase().includes(searchQuery) || 
                          c.CustomerCode.toLowerCase().includes(searchQuery) || 
                          c.Email.toLowerCase().includes(searchQuery) || 
                          c.Phone.includes(searchQuery) ||
                          c.Address.toLowerCase().includes(searchQuery);
    const matchesStatus = statusFilter === "" ? true : c.Status === parseInt(statusFilter);
    const matchesLang = langFilter === "" ? true : c.PreferredLanguage === langFilter;
    return matchesSearch && matchesStatus && matchesLang;
  });

  if (filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="9" class="p-8 text-center text-slate-400">
          ${isAr ? 'لا توجد نتائج تطابق خيارات التصفية.' : 'No customer records found.'}
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = filtered.map(c => {
    const statusText = c.Status === 1 ? (isAr ? "نشط" : "Active") : (isAr ? "موقوف" : "Suspended");
    const statusClass = c.Status === 1 ? "bg-success/10 text-success" : "bg-danger/10 text-danger";
    const langText = c.PreferredLanguage === 'ar' ? (isAr ? "العربية" : "Arabic") : (isAr ? "الإنجليزية" : "English");

    return `
      <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
        <td class="p-3 font-semibold text-slate-800 dark:text-gray-100 max-w-[150px] truncate" title="${c.Name}">
          ${c.Name}
        </td>
        <td class="p-3 font-mono text-[10px] text-brand-600 dark:text-brand-400 font-bold">${c.CustomerCode}</td>
        <td class="p-3 text-slate-500 dark:text-gray-400">${c.Email}</td>
        <td class="p-3 text-center font-mono text-[10px]">${c.Phone}</td>
        <td class="p-3 text-center font-medium">${langText}</td>
        <td class="p-3 text-center font-bold text-slate-800 dark:text-gray-200">${c.PreferredCurrency || 'SAR'}</td>
        <td class="p-3 max-w-[200px] truncate text-slate-500" title="${c.Address}">${c.Address}</td>
        <td class="p-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
        </td>
        <td class="p-3 text-center">
          <div class="flex items-center justify-center gap-1.5">
            <button class="view-customer-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${c.CustomerId}" title="${isAr ? 'عرض التفاصيل' : 'View Details'}">
              <i data-lucide="eye" class="w-4 h-4"></i>
            </button>
            <button class="edit-customer-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${c.CustomerId}" title="${isAr ? 'تعديل البيانات' : 'Edit Customer'}">
              <i data-lucide="pencil" class="w-4 h-4"></i>
            </button>
            <button class="delete-customer-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${c.CustomerId}" title="${isAr ? 'حذف العميل' : 'Delete Customer'}">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  // Table buttons bind
  tableBody.querySelectorAll(".view-customer-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const customer = customers.find(c => c.CustomerId === id);
      if (customer) {
        showCustomerDetails(customer, isAr);
      }
    });
  });

  tableBody.querySelectorAll(".edit-customer-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const customer = customers.find(c => c.CustomerId === id);
      if (customer) {
        const modal = document.getElementById("customer-form-modal");
        const form = document.getElementById("customer-form");
        document.getElementById("customer-modal-title").textContent = isAr ? 'تعديل بيانات العميل' : 'Edit Customer Details';

        form.querySelector("[name='customerId']").value = customer.CustomerId;
        form.querySelector("[name='name']").value = customer.Name;
        form.querySelector("[name='customerCode']").value = customer.CustomerCode;
        form.querySelector("[name='email']").value = customer.Email;
        form.querySelector("[name='phone']").value = customer.Phone;
        form.querySelector("[name='address']").value = customer.Address;
        form.querySelector("[name='segment']").value = customer.Segment || "Regular";
        form.querySelector("[name='lifecycleStage']").value = customer.LifecycleStage || "Active";
        form.querySelector("[name='loyaltyTier']").value = customer.LoyaltyTier || "Bronze";
        form.querySelector("[name='loyaltyPoints']").value = customer.LoyaltyPoints || 0;
        form.querySelector("[name='preferredLanguage']").value = customer.PreferredLanguage;
        form.querySelector("[name='preferredCurrency']").value = customer.PreferredCurrency || 'SAR';
        form.querySelector("[name='totalOrders']").value = customer.TotalOrders || 0;
        form.querySelector("[name='totalSpent']").value = customer.TotalSpent || 0;
        form.querySelector("[name='favoriteCategory']").value = customer.FavoriteCategory || "أسمدة ومحسنات";
        form.querySelector("[name='status']").value = customer.Status;

        modal.classList.remove("hidden");
      }
    });
  });

  tableBody.querySelectorAll(".delete-customer-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const customer = customers.find(c => c.CustomerId === id);
      if (!customer) return;

      const confirmMsg = isAr 
        ? `هل أنت متأكد من رغبتك في حذف ملف العميل (${customer.Name}) من قاعدة البيانات؟` 
        : `Are you sure you want to delete client (${customer.Name}) from CRM database?`;

      if (confirm(confirmMsg)) {
        const remaining = customers.filter(c => c.CustomerId !== id);

        const auditEntry = {
          AuditId: state.auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "Customers",
          Action: "DELETE",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `حذف العميل من CRM: ${customer.Name}`
        };

        stateManager.setState({
          customers: remaining,
          auditLogs: [auditEntry, ...state.auditLogs]
        });

        drawDirectoryTable(isAr);
        updateDirectorySummary();
      }
    });
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function updateDirectorySummary() {
  const state = stateManager.getState();
  const customers = state.customers || [];

  const total = customers.length;
  const active = customers.filter(c => c.Status === 1).length;
  
  const arCount = customers.filter(c => c.PreferredLanguage === 'ar').length;
  const arRatio = total > 0 ? (arCount / total) * 100 : 0;

  const sarCount = customers.filter(c => c.PreferredCurrency === 'SAR').length;
  const sarRatio = total > 0 ? (sarCount / total) * 100 : 0;

  document.getElementById("summary-total-customers").textContent = total;
  document.getElementById("summary-active-customers").textContent = active;
  document.getElementById("summary-arabic-prefer").textContent = `${arRatio.toFixed(0)}%`;
  document.getElementById("summary-sar-prefer").textContent = `${sarRatio.toFixed(0)}%`;
}

/* =========================================================================
   CRM Deep Expansion: Loyalty, Segmentation & Lifecycle Engine
   ========================================================================= */
function renderLoyaltyTab(isAr) {
  const contentEl = document.getElementById("crm-tab-content");
  if (!contentEl) return;

  const state = stateManager.getState();
  const customers = state.customers || [];

  // Loyalty statistics calculations
  const totalPoints = customers.reduce((sum, c) => sum + (c.LoyaltyPoints || 0), 0);
  const vipCount = customers.filter(c => c.Segment === 'VIP').length;
  const churnRiskCount = customers.filter(c => c.LifecycleStage === 'Churn-risk').length;
  const avgSpent = customers.length > 0 ? customers.reduce((sum, c) => sum + (c.TotalSpent || 0), 0) / customers.length : 0;

  // Lifecycle stage percentages
  const stages = ['Lead', 'Onboarding', 'Active', 'Churn-risk', 'Inactive'];
  const stageStats = stages.map(st => {
    const count = customers.filter(c => c.LifecycleStage === st).length;
    const pct = customers.length > 0 ? (count / customers.length) * 100 : 0;
    return { name: st, count, pct };
  });

  // Tiers and VIP Table
  const tierCardsHtml = customers.map(c => {
    let tierBadgeClass = "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-gray-300";
    if (c.LoyaltyTier === 'Platinum') tierBadgeClass = "bg-brand-600 text-white";
    else if (c.LoyaltyTier === 'Gold') tierBadgeClass = "bg-amber-500 text-white";
    else if (c.LoyaltyTier === 'Silver') tierBadgeClass = "bg-slate-300 text-slate-800";

    return `
      <div class="p-3.5 bg-slate-50 dark:bg-darkbg-900 rounded-xl border border-gray-100 dark:border-darkbg-700/60 flex items-center justify-between text-xs">
        <div>
          <h5 class="font-bold text-slate-800 dark:text-gray-100">${c.Name}</h5>
          <span class="text-[10px] text-slate-400 font-mono mt-0.5 block">${isAr ? 'نقاط الولاء:' : 'Points:'} ${c.LoyaltyPoints || 0} | spent: ${(c.TotalSpent || 0).toLocaleString()} SAR</span>
        </div>
        <span class="px-2 py-0.5 rounded text-[9px] font-bold ${tierBadgeClass}">${c.LoyaltyTier || 'Bronze'}</span>
      </div>
    `;
  }).join("");

  contentEl.innerHTML = `
    <!-- Top summary panel -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'نقاط الولاء المجمعة للمؤسسة' : 'Total Loyalty Pool'}</span>
        <span class="text-lg font-extrabold text-brand-500">${totalPoints.toLocaleString()} Pts</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'عملاء الشريحة الذهبية/VIP' : 'VIP Partners'}</span>
        <span class="text-lg font-extrabold text-success">${vipCount}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'عملاء معرضون للتسرب' : 'Churn-Risk Warnings'}</span>
        <span class="text-lg font-extrabold text-danger">${churnRiskCount}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'متوسط قيمة مشتريات المزرعة' : 'Avg Spent per Farm'}</span>
        <span class="text-lg font-extrabold text-slate-800 dark:text-gray-100">${avgSpent.toLocaleString()} SAR</span>
      </div>
    </div>

    <!-- Main Analytics Content -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Column 1: Customer Segmentation Tiers -->
      <div class="glass-card space-y-4 lg:col-span-2">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'ترتيب مستويات ولاء العملاء والمزارع' : 'Customer Loyalty Tier Board'}</h4>
          <span class="text-[9px] font-mono bg-brand-600/10 text-brand-600 dark:text-brand-400 px-2 py-0.5 rounded font-bold">${isAr ? 'محرك المكافآت' : 'Loyalty Matrix'}</span>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-1">
          ${tierCardsHtml}
        </div>
      </div>

      <!-- Column 2: Customer Lifecycle Tracking (Event Driven Stages) -->
      <div class="glass-card space-y-4">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'مراحل تتبع دورة حياة العميل' : 'CRM Lifecycle funnel'}</h4>
          <span class="text-[9px] font-mono bg-warning/10 text-warning px-2 py-0.5 rounded font-bold">${isAr ? 'قمع المبيعات' : 'Funnel Stages'}</span>
        </div>

        <div class="space-y-4">
          ${stageStats.map(st => {
            let color = "bg-brand-600";
            if (st.name === 'Active') color = "bg-success";
            else if (st.name === 'Churn-risk') color = "bg-danger";
            else if (st.name === 'Onboarding') color = "bg-warning";
            else if (st.name === 'Inactive') color = "bg-slate-400";

            return `
              <div class="space-y-1.5 text-xs">
                <div class="flex justify-between text-[11px] font-semibold text-slate-600 dark:text-gray-400">
                  <span>${isAr ? translateStageAr(st.name) : st.name}</span>
                  <span>${st.count} ${isAr ? 'عملاء' : 'Clients'} (${st.pct.toFixed(0)}%)</span>
                </div>
                <div class="w-full h-2 bg-slate-100 dark:bg-darkbg-900 rounded-full overflow-hidden">
                  <div class="h-full ${color} rounded-full" style="width: ${st.pct}%"></div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

    </div>

    <!-- Behavior & Marketing Target analytics -->
    <div class="glass-card space-y-4">
      <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200 pb-2 border-b border-gray-100 dark:border-darkbg-700">${isAr ? 'التحليل السلوكي وتفضيل المنتجات' : 'Client Behavior & Product Preferences Matrix'}</h4>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        ${customers.slice(0, 4).map(c => `
          <div class="p-3 bg-brand-600/5 border border-brand-600/15 rounded-xl space-y-1.5 text-xs">
            <span class="font-extrabold text-slate-800 dark:text-gray-100 block truncate">${c.Name}</span>
            <div class="flex justify-between text-[10px] text-slate-500">
              <span>${isAr ? 'الفئة المفضلة:' : 'Pref. Category:'}</span>
              <span class="font-bold text-brand-600 dark:text-brand-400">${c.FavoriteCategory || '-'}</span>
            </div>
            <div class="flex justify-between text-[10px] text-slate-500">
              <span>${isAr ? 'آخر نشاط بالـ CRM:' : 'Last Active:'}</span>
              <span class="font-mono">${c.LastActiveDate || '-'}</span>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function translateStageAr(stage) {
  switch (stage) {
    case 'Lead': return 'عميل محتمل (Lead)';
    case 'Onboarding': return 'قيد التهيئة (Onboarding)';
    case 'Active': return 'عميل نشط (Active)';
    case 'Churn-risk': return 'عرضة للفقدان (Churn-risk)';
    case 'Inactive': return 'غير نشط (Inactive)';
    default: return stage;
  }
}

function showCustomerDetails(customer, isAr) {
  const modal = document.getElementById("customer-details-modal");
  
  document.getElementById("details-customer-name").textContent = customer.Name;
  
  const statusEl = document.getElementById("details-customer-status");
  statusEl.textContent = customer.Status === 1 ? (isAr ? "نشط معتمد" : "Active Approved") : (isAr ? "موقوف" : "Suspended");
  statusEl.className = `px-2 py-0.5 rounded text-[8px] font-bold ${customer.Status === 1 ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`;

  document.getElementById("details-customer-code").textContent = customer.CustomerCode;
  document.getElementById("details-customer-email").textContent = customer.Email;
  document.getElementById("details-customer-phone").textContent = customer.Phone;
  document.getElementById("details-customer-lang").textContent = customer.PreferredLanguage === 'ar' ? (isAr ? "العربية" : "Arabic") : (isAr ? "الإنجليزية" : "English");
  document.getElementById("details-customer-currency").textContent = customer.PreferredCurrency || 'SAR';
  document.getElementById("details-customer-address").textContent = customer.Address;

  // Phase 5 elements details mapping
  document.getElementById("details-customer-tier").textContent = customer.LoyaltyTier || "Bronze";
  document.getElementById("details-customer-points").textContent = customer.LoyaltyPoints || 0;
  document.getElementById("details-customer-segment").textContent = isAr 
    ? (customer.Segment === 'VIP' ? 'مهم جدًا (VIP)' : customer.Segment || 'اعتيادي')
    : customer.Segment || 'Regular';
  document.getElementById("details-customer-lifecycle").textContent = isAr ? translateStageAr(customer.LifecycleStage) : customer.LifecycleStage || 'Active';
  document.getElementById("details-customer-total-orders").textContent = customer.TotalOrders || 0;
  document.getElementById("details-customer-total-spent").textContent = `${(customer.TotalSpent || 0).toLocaleString()} SAR`;

  modal.classList.remove("hidden");

  document.getElementById("close-customer-details-modal").onclick = () => {
    modal.classList.add("hidden");
  };

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
