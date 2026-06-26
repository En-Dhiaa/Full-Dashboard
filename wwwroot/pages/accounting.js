/* Accounting ERP & Cash Flow Page Module (accounting.js) covering Chart of Accounts, Journal Entries, Cash/Bank ledger, E-Wallets, and Financial Statements Mocks */

import { stateManager } from '../js/state.js';

let activeTab = 'accounts'; // Default tab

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
            ${isAr ? 'النظام المالي والمحاسبي الموحد ERP' : 'General Ledger & Cash Flow ERP'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'إدارة دليل الحسابات العام، إدخال قيود اليومية، تدقيق صندوق النقدية وحسابات البنوك، والميزانيات العمومية.' : 'Manage chart of accounts, draft double-entry journal logs, audit cash boxes/banks, and view financial statements.'}
          </p>
        </div>
      </div>

      <!-- Tab Navigation -->
      <div class="flex border-b border-gray-100 dark:border-darkbg-700/80 overflow-x-auto gap-2">
        <button id="tab-btn-accounts" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="book-open" class="w-4 h-4"></i>
          <span>${isAr ? 'دليل الحسابات' : 'Chart of Accounts'}</span>
        </button>
        <button id="tab-btn-journals" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="scroll" class="w-4 h-4"></i>
          <span><span>${isAr ? 'قيود اليومية' : 'Journal Entries'}</span>
        </button>
        <button id="tab-btn-cashflow" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="coins" class="w-4 h-4"></i>
          <span>${isAr ? 'النقدية والبنوك' : 'Cash & Banks'}</span>
        </button>
        <button id="tab-btn-wallets" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="wallet" class="w-4 h-4"></i>
          <span>${isAr ? 'المحافظ الرقمية' : 'Electronic Wallets'}</span>
        </button>
        <button id="tab-btn-statements" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="bar-chart-4" class="w-4 h-4"></i>
          <span>${isAr ? 'القوائم المالية' : 'Financial Statements'}</span>
        </button>
      </div>

      <!-- Tab Content Box -->
      <div id="accounting-tab-content" class="space-y-6">
        <!-- Loaded dynamically -->
      </div>

    </div>
  `;

  initTabsLogic(isAr);
}

function initTabsLogic(isAr) {
  const switchTab = (tabName) => {
    activeTab = tabName;
    
    const tabs = ['accounts', 'journals', 'cashflow', 'wallets', 'statements'];
    tabs.forEach(t => {
      const btn = document.getElementById(`tab-btn-${t}`);
      if (!btn) return;
      if (t === tabName) {
        btn.classList.add("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
        btn.classList.remove("border-transparent", "text-slate-500", "dark:text-gray-400");
      } else {
        btn.classList.remove("border-brand-600", "text-brand-600", "dark:border-brand-500", "dark:text-brand-400");
        btn.classList.add("border-transparent", "text-slate-500", "dark:text-gray-400");
      }
    });

    renderTabContent(isAr);
  };

  document.getElementById("tab-btn-accounts")?.addEventListener("click", () => switchTab('accounts'));
  document.getElementById("tab-btn-journals")?.addEventListener("click", () => switchTab('journals'));
  document.getElementById("tab-btn-cashflow")?.addEventListener("click", () => switchTab('cashflow'));
  document.getElementById("tab-btn-wallets")?.addEventListener("click", () => switchTab('wallets'));
  document.getElementById("tab-btn-statements")?.addEventListener("click", () => switchTab('statements'));

  switchTab(activeTab);
}

function renderTabContent(isAr) {
  const contentEl = document.getElementById("accounting-tab-content");
  if (!contentEl) return;

  if (activeTab === 'accounts') {
    renderAccountsContent(contentEl, isAr);
  } else if (activeTab === 'journals') {
    renderJournalsContent(contentEl, isAr);
  } else if (activeTab === 'cashflow') {
    renderCashFlowContent(contentEl, isAr);
  } else if (activeTab === 'wallets') {
    renderWalletsContent(contentEl, isAr);
  } else if (activeTab === 'statements') {
    renderStatementsContent(contentEl, isAr);
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* =========================================================================
   1. Chart of Accounts Sub-Module
   ========================================================================= */
function renderAccountsContent(container, isAr) {
  const state = stateManager.getState();
  const accounts = state.accountingAccounts || [];

  container.innerHTML = `
    <!-- Stats Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي الحسابات المالية' : 'Total COA Accounts'}</span>
        <span id="coa-total" class="text-lg font-extrabold text-slate-800 dark:text-gray-100">0</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'أصول الصندوق والبنك' : 'Total Assets (Liquid)'}</span>
        <span id="coa-assets" class="text-lg font-extrabold text-success">0 SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'الالتزامات والدائنين' : 'Liabilities (Vendor Bills)'}</span>
        <span id="coa-liabilities" class="text-lg font-extrabold text-danger">0 SAR</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-20">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'الإيرادات المحققة' : 'Revenue Total'}</span>
        <span id="coa-revenue" class="text-lg font-extrabold text-brand-500">0 SAR</span>
      </div>
    </div>

    <!-- Actions Bar -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="coa-search" 
          type="text" 
          placeholder="${isAr ? 'البحث باسم الحساب أو رمز الكود...' : 'Search account name or code...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <select id="coa-type-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة الأنواع' : 'All Types'}</option>
          <option value="1">${isAr ? 'أصول (Assets)' : 'Assets'}</option>
          <option value="2">${isAr ? 'خصوم/التزامات (Liabilities)' : 'Liabilities'}</option>
          <option value="3">${isAr ? 'حقوق ملكية (Equity)' : 'Equity'}</option>
          <option value="4">${isAr ? 'إيرادات (Revenue)' : 'Revenue'}</option>
          <option value="5">${isAr ? 'مصاريف (Expenses)' : 'Expenses'}</option>
        </select>

        <button id="open-add-coa-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إضافة حساب جديد' : 'New GL Account'}</span>
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'كود الحساب' : 'Account Code'}</th>
              <th class="p-3.5">${isAr ? 'اسم الحساب في الدفتر' : 'Account Name'}</th>
              <th class="p-3.5">${isAr ? 'نوع الحساب الرئيسي' : 'Account Type'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="coa-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Add/Edit Account Modal -->
    <div id="coa-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-sm rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h3 id="coa-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-coa-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="coa-form" class="space-y-4 text-xs">
          <input type="hidden" name="accountId">
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'اسم الحساب بالدفتر الدائن/المدين *' : 'Account Name *'}</label>
            <input type="text" name="accountName" required class="form-input text-xs" placeholder="e.g. مبيعات أسمدة القمح">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'كود الحساب الفريد *' : 'Account Code *'}</label>
              <input type="text" name="accountCode" required class="form-input text-xs font-mono" placeholder="e.g. 110103">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'النوع الرئيسي للحساب' : 'Account Type'}</label>
              <select name="accountType" class="form-input text-xs">
                <option value="1">${isAr ? 'أصول (Assets)' : 'Assets'}</option>
                <option value="2">${isAr ? 'خصوم (Liabilities)' : 'Liabilities'}</option>
                <option value="3">${isAr ? 'حقوق ملكية (Equity)' : 'Equity'}</option>
                <option value="4">${isAr ? 'إيرادات (Revenue)' : 'Revenue'}</option>
                <option value="5">${isAr ? 'مصاريف (Expenses)' : 'Expenses'}</option>
              </select>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
            <button type="button" id="cancel-coa-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ الحساب' : 'Save Account'}</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Calculate COA stats
  const total = accounts.length;
  // Liquid assets mock calculations from cash / bank balances
  const assetsVal = state.cashTransactions.filter(t => t.Type === 'Inflow').reduce((acc, curr) => acc + curr.Amount, 0) - 
                    state.cashTransactions.filter(t => t.Type === 'Outflow').reduce((acc, curr) => acc + curr.Amount, 0) + 100000; // base deposit
  const liabilityVal = state.vendorBills.filter(b => b.Status === 1).reduce((acc, curr) => acc + (curr.TotalAmount - curr.PaidAmount), 0);
  const revenueVal = state.invoices.filter(i => i.Status === 3).reduce((acc, curr) => acc + (curr.TotalAmount - curr.TaxAmount), 0);

  document.getElementById("coa-total").textContent = total;
  document.getElementById("coa-assets").textContent = `${assetsVal.toLocaleString()} SAR`;
  document.getElementById("coa-liabilities").textContent = `${liabilityVal.toLocaleString()} SAR`;
  document.getElementById("coa-revenue").textContent = `${revenueVal.toLocaleString()} SAR`;

  const drawCOATable = () => {
    const tableBody = document.getElementById("coa-table-body");
    if (!tableBody) return;

    const query = document.getElementById("coa-search")?.value.toLowerCase().trim() || "";
    const filterType = document.getElementById("coa-type-filter")?.value || "";

    const filtered = accounts.filter(a => {
      const matchesSearch = a.AccountName.toLowerCase().includes(query) || a.AccountCode.includes(query);
      const matchesType = filterType === "" ? true : a.AccountType === parseInt(filterType);
      return matchesSearch && matchesType;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="4" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد حسابات مطابقة.' : 'No GL accounts found.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(a => {
      let typeText = isAr ? "أصول" : "Assets";
      let typeClass = "text-success font-bold";
      if (a.AccountType === 2) { typeText = isAr ? "خصوم / التزامات" : "Liabilities"; typeClass = "text-danger font-bold"; }
      else if (a.AccountType === 3) { typeText = isAr ? "حقوق ملكية" : "Equity"; typeClass = "text-brand-500 font-bold"; }
      else if (a.AccountType === 4) { typeText = isAr ? "إيرادات زراعية" : "Revenue"; typeClass = "text-success font-bold"; }
      else if (a.AccountType === 5) { typeText = isAr ? "مصاريف تشغيلية" : "Expenses"; typeClass = "text-warning font-bold"; }

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[11px] text-brand-600 dark:text-brand-400">#${a.AccountCode}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${a.AccountName}</td>
          <td class="p-3 font-medium ${typeClass}">${typeText}</td>
          <td class="p-3 text-center">
            <div class="flex items-center justify-center gap-1.5">
              <button class="edit-coa-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${a.AccountId}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button class="delete-coa-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${a.AccountId}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Edit actions
    tableBody.querySelectorAll(".edit-coa-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const a = accounts.find(x => x.AccountId === btn.getAttribute("data-id"));
        if (!a) return;
        const modal = document.getElementById("coa-modal");
        const form = document.getElementById("coa-form");
        document.getElementById("coa-modal-title").textContent = isAr ? 'تعديل الحساب المالي بالدفتر' : 'Edit Account Details';

        form.querySelector("[name='accountId']").value = a.AccountId;
        form.querySelector("[name='accountName']").value = a.AccountName;
        form.querySelector("[name='accountCode']").value = a.AccountCode;
        form.querySelector("[name='accountType']").value = a.AccountType;

        modal.classList.remove("hidden");
      });
    });

    // Delete accounts
    tableBody.querySelectorAll(".delete-coa-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const a = accounts.find(x => x.AccountId === id);
        if (!a) return;

        if (a.AccountCode === "110101" || a.AccountCode === "110102") {
          alert(isAr ? "عذراً! لا يمكنك حذف الحسابات النقدية والبنكية الرئيسية للنظام." : "Error! Main Cash Box/Bank accounts cannot be deleted.");
          return;
        }

        if (confirm(isAr ? `هل أنت متأكد من رغبتك في حذف الحساب المالي (${a.AccountName})؟` : `Are you sure you want to delete GL account (${a.AccountName})?`)) {
          const remaining = accounts.filter(x => x.AccountId !== id);
          
          const auditEntry = {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "ChartOfAccounts",
            Action: "DELETE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `حذف حساب من الدليل المالي: ${a.AccountName} بكود ${a.AccountCode}`
          };

          stateManager.setState({
            accountingAccounts: remaining,
            auditLogs: [auditEntry, ...state.auditLogs]
          });

          renderTabContent(isAr);
        }
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // Search/Filters events
  document.getElementById("coa-search")?.addEventListener("input", drawCOATable);
  document.getElementById("coa-type-filter")?.addEventListener("change", drawCOATable);

  // Modal events
  const modal = document.getElementById("coa-modal");
  const form = document.getElementById("coa-form");

  document.getElementById("open-add-coa-modal")?.addEventListener("click", () => {
    document.getElementById("coa-modal-title").textContent = isAr ? 'إضافة حساب جديد لدليل الحسابات' : 'Create GL Account';
    form.reset();
    form.querySelector("[name='accountId']").value = "";
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-coa-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-coa-modal")?.addEventListener("click", closeModal);

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const accountId = formData.get("accountId");
    const accountName = formData.get("accountName");
    const accountCode = formData.get("accountCode");
    const accountType = parseInt(formData.get("accountType"));

    if (accountId) {
      // Edit
      const updatedList = accounts.map(a => {
        if (a.AccountId === accountId) {
          return {
            ...a,
            AccountName: accountName,
            AccountCode: accountCode,
            AccountType: accountType
          };
        }
        return a;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "ChartOfAccounts",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل حساب في الدليل المالي: ${accountName}`
      };

      stateManager.setState({
        accountingAccounts: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تحديث الحساب بنجاح!" : "General Ledger account updated!");
    } else {
      // Create
      const newAcc = {
        AccountId: `acc-${100 + accounts.length + 1}`,
        AccountCode: accountCode,
        AccountName: accountName,
        AccountType: accountType
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "ChartOfAccounts",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إضافة حساب جديد لدليل المحاسبة: ${accountName} بكود ${accountCode}`
      };

      stateManager.setState({
        accountingAccounts: [...accounts, newAcc],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم إضافة الحساب بنجاح لدليل الحسابات المالي!" : "GL Account created successfully!");
    }

    closeModal();
    renderTabContent(isAr);
  });

  drawCOATable();
}

/* =========================================================================
   2. Journal Entries Sub-Module (with Debits/Credits balanced validations)
   ========================================================================= */
function renderJournalsContent(container, isAr) {
  const state = stateManager.getState();
  const entries = state.recentJournalEntries || [];

  container.innerHTML = `
    <!-- Stats / Actions -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 dark:text-gray-500 [dir='ltr']&amp;:left-0 [dir='ltr']&amp;:right-auto [dir='ltr']&amp;:pl-3">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="jv-search" 
          type="text" 
          placeholder="${isAr ? 'البحث بالبيان أو برقم القيد المحاسبي...' : 'Search description or JV number...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <select id="jv-status-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة الحالات' : 'All Statuses'}</option>
          <option value="1">${isAr ? 'مسودة قيد المراجعة' : 'Draft'}</option>
          <option value="2">${isAr ? 'مُرحل للحسابات العامة' : 'Posted'}</option>
        </select>

        <button id="open-add-jv-modal" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>${isAr ? 'إضافة قيد يومية' : 'Create Journal Entry'}</span>
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم القيد' : 'JV Number'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ القيد' : 'Entry Date'}</th>
              <th class="p-3.5">${isAr ? 'البيان والوصف المحاسبي' : 'Description'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="jv-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>

    <!-- Create/Edit JV Modal -->
    <div id="jv-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h3 id="jv-modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-jv-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        
        <form id="jv-form" class="space-y-4 text-xs">
          <input type="hidden" name="journalEntryId">
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'رقم السند المحاسبي *' : 'JV Number *'}</label>
              <input type="text" name="entryNumber" required class="form-input text-xs font-mono" placeholder="JV-2026-XXX">
            </div>
            <div class="space-y-1">
              <label class="font-medium text-slate-500">${isAr ? 'تاريخ السند *' : 'Entry Date *'}</label>
              <input type="date" name="entryDate" required class="form-input text-xs">
            </div>
          </div>
          <div class="space-y-1">
            <label class="font-medium text-slate-500">${isAr ? 'البيان التوضيحي للسند *' : 'GL Description *'}</label>
            <input type="text" name="description" required class="form-input text-xs" placeholder="${isAr ? 'تسوية قيود مالية لفرع...' : 'Settlement of financial ledger entries...'}">
          </div>
          
          <!-- Double entry simulation fields -->
          <div class="p-3 bg-slate-50 dark:bg-darkbg-900 rounded-xl space-y-3">
            <div class="flex justify-between items-center">
              <span class="font-bold text-[10px] text-brand-600 dark:text-brand-400 uppercase">${isAr ? 'أطراف القيد المالي المحاسبي' : 'Double Entry Balancing Lines'}</span>
              <span class="text-[9px] text-slate-400 font-bold font-mono">${isAr ? 'المدين = الدائن' : 'Debit must equal Credit'}</span>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'حساب الطرف المدين (Debit) *' : 'Debit Account *'}</label>
                <select id="jv-debit-acc" class="form-input text-xs">
                  ${state.accountingAccounts.map(a => `<option value="${a.AccountName}">${a.AccountName} (${a.AccountCode})</option>`).join("")}
                </select>
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'حساب الطرف الدائن (Credit) *' : 'Credit Account *'}</label>
                <select id="jv-credit-acc" class="form-input text-xs">
                  ${state.accountingAccounts.map(a => `<option value="${a.AccountName}">${a.AccountName} (${a.AccountCode})</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'المبلغ المدين (Debit Amount) *' : 'Debit Amount *'}</label>
                <input type="number" id="jv-debit-amount" value="5000" min="1" class="form-input text-xs">
              </div>
              <div class="space-y-1">
                <label class="font-medium text-slate-500">${isAr ? 'المبلغ الدائن (Credit Amount) *' : 'Credit Amount *'}</label>
                <input type="number" id="jv-credit-amount" value="5000" min="1" class="form-input text-xs">
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-gray-100 dark:border-darkbg-700">
            <button type="button" id="cancel-jv-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ السند' : 'Save Entry'}</button>
          </div>
        </form>
      </div>
    </div>

    <!-- JV Details View Modal -->
    <div id="jv-details-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-100 dark:border-darkbg-700 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 fade-in">
        <div class="flex justify-between items-start">
          <div>
            <h4 id="det-jv-num" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h4>
            <span id="det-jv-date" class="text-[10px] text-slate-400 font-mono"></span>
          </div>
          <span id="det-jv-status" class="px-2 py-0.5 rounded text-[8px] font-bold"></span>
        </div>

        <div class="space-y-3 text-xs text-slate-600 dark:text-gray-300">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/30 pb-1.5">
            <span class="text-slate-400">${isAr ? 'البيان المحاسبي للمقيد:' : 'Description:'}</span>
            <span id="det-jv-desc" class="font-semibold text-slate-700 dark:text-gray-200"></span>
          </div>

          <!-- Debits / Credits details -->
          <div class="space-y-1">
            <span class="text-slate-400 block">${isAr ? 'قيود الحركة الدفترية (Debits / Credits):' : 'Balanced Journal Lines:'}</span>
            <div id="det-jv-lines-list" class="p-3 bg-slate-50 dark:bg-darkbg-900 rounded-lg space-y-2 border border-gray-100 dark:border-darkbg-700/60 font-mono text-[10px]">
              <!-- Rendered debits/credits balance list -->
            </div>
          </div>
        </div>

        <div class="flex gap-2">
          <button id="jv-post-btn" class="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5">
            <i data-lucide="check-circle" class="w-4 h-4"></i>
            <span>${isAr ? 'ترحيل القيد المالي نهائياً' : 'Post to Ledger'}</span>
          </button>
          <button id="close-jv-details-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl text-xs font-semibold">${isAr ? 'إغلاق' : 'Close'}</button>
        </div>
      </div>
    </div>
  `;

  const drawJVTable = () => {
    const tableBody = document.getElementById("jv-table-body");
    if (!tableBody) return;

    const query = document.getElementById("jv-search")?.value.toLowerCase().trim() || "";
    const filterStatus = document.getElementById("jv-status-filter")?.value || "";

    const filtered = entries.filter(jv => {
      const matchesSearch = jv.EntryNumber.toLowerCase().includes(query) || jv.Description.toLowerCase().includes(query);
      const matchesStatus = filterStatus === "" ? true : jv.Status === parseInt(filterStatus);
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="5" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد قيود يومية مطابقة.' : 'No journal entries matched selected filters.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(jv => {
      let statusText = isAr ? "مسودة" : "Draft";
      let statusClass = "bg-slate-100 text-slate-400";
      if (jv.Status === 2) { statusText = isAr ? "مُرحل" : "Posted"; statusClass = "bg-success/10 text-success"; }

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">${jv.EntryNumber}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${jv.EntryDate}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${jv.Description}</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
          </td>
          <td class="p-3 text-center">
            <div class="flex items-center justify-center gap-1.5">
              <button class="view-jv-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${jv.JournalEntryId}"><i data-lucide="eye" class="w-4 h-4"></i></button>
              <button class="edit-jv-btn p-1 text-slate-400 hover:text-brand-500 rounded" data-id="${jv.JournalEntryId}"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button class="delete-jv-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${jv.JournalEntryId}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Details actions
    tableBody.querySelectorAll(".view-jv-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const jv = entries.find(x => x.JournalEntryId === btn.getAttribute("data-id"));
        if (!jv) return;

        // Retrieve mock debit/credit amount or generate one based on ID
        const amt = jv.JournalEntryId === 'je-02' ? 1200 : 8500;
        const debitAcc = jv.JournalEntryId === 'je-02' ? (isAr ? 'تكلفة البضاعة المباعة' : 'COGS Expense') : (isAr ? 'صندوق النقدية الرئيسي' : 'Cash box');
        const creditAcc = jv.JournalEntryId === 'je-02' ? (isAr ? 'صندوق النقدية الرئيسي' : 'Cash box') : (isAr ? 'إيرادات مبيعات الأسمدة الزراعية' : 'NPK Revenue');

        document.getElementById("det-jv-num").textContent = jv.EntryNumber;
        document.getElementById("det-jv-date").textContent = jv.EntryDate;
        document.getElementById("det-jv-desc").textContent = jv.Description;

        let statusText = isAr ? "مسودة" : "Draft";
        let statusClass = "bg-slate-100 text-slate-400";
        if (jv.Status === 2) { statusText = isAr ? "مُرحل للحسابات العامة" : "Posted to Ledger"; statusClass = "bg-success/10 text-success"; }

        const statusEl = document.getElementById("det-jv-status");
        statusEl.textContent = statusText;
        statusEl.className = `px-2 py-0.5 rounded text-[8px] font-bold ${statusClass}`;

        document.getElementById("det-jv-lines-list").innerHTML = `
          <div class="flex justify-between font-bold border-b border-gray-100 dark:border-darkbg-700/60 pb-1.5 mb-1.5">
            <span>${isAr ? 'الحساب' : 'Account Name'}</span>
            <span class="flex gap-4">
              <span>${isAr ? 'مدين (Dr)' : 'Debit'}</span>
              <span>${isAr ? 'دائن (Cr)' : 'Credit'}</span>
            </span>
          </div>
          <div class="flex justify-between">
            <span>${debitAcc}</span>
            <span class="flex gap-8">
              <span class="text-success font-bold">${amt.toLocaleString()}</span>
              <span>0</span>
            </span>
          </div>
          <div class="flex justify-between">
            <span>${creditAcc}</span>
            <span class="flex gap-8">
              <span>0</span>
              <span class="text-success font-bold">${amt.toLocaleString()}</span>
            </span>
          </div>
        `;

        // Post action
        const postBtn = document.getElementById("jv-post-btn");
        if (jv.Status === 1) {
          postBtn.onclick = () => {
            postJournalEntry(jv, isAr);
          };
          postBtn.classList.remove("opacity-50", "pointer-events-none");
        } else {
          postBtn.classList.add("opacity-50", "pointer-events-none");
          postBtn.onclick = null;
        }

        document.getElementById("jv-details-modal").classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".edit-jv-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const jv = entries.find(x => x.JournalEntryId === btn.getAttribute("data-id"));
        if (!jv) return;

        const modal = document.getElementById("jv-modal");
        const form = document.getElementById("jv-form");
        document.getElementById("jv-modal-title").textContent = isAr ? 'تعديل سند القيد اليومية' : 'Edit Journal Entry';

        form.querySelector("[name='journalEntryId']").value = jv.JournalEntryId;
        form.querySelector("[name='entryNumber']").value = jv.EntryNumber;
        form.querySelector("[name='entryDate']").value = jv.EntryDate;
        form.querySelector("[name='description']").value = jv.Description;

        modal.classList.remove("hidden");
      });
    });

    tableBody.querySelectorAll(".delete-jv-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const jv = entries.find(x => x.JournalEntryId === id);
        if (!jv) return;

        if (confirm(isAr ? `هل أنت متأكد من حذف وإلغاء القيد المحاسبي (${jv.EntryNumber})؟` : `Are you sure you want to delete journal entry (${jv.EntryNumber})?`)) {
          const remaining = entries.filter(x => x.JournalEntryId !== id);

          const auditEntry = {
            AuditId: state.auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "JournalEntries",
            Action: "DELETE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `حذف وإلغاء قيد اليومية رقم: ${jv.EntryNumber}`
          };

          stateManager.setState({
            recentJournalEntries: remaining,
            auditLogs: [auditEntry, ...state.auditLogs]
          });

          renderTabContent(isAr);
        }
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  const postJournalEntry = (jv, isAr) => {
    const state = stateManager.getState();
    const list = state.recentJournalEntries || [];

    const updated = list.map(x => {
      if (x.JournalEntryId === jv.JournalEntryId) {
        return { ...x, Status: 2 }; // Posted
      }
      return x;
    });

    const auditEntry = {
      AuditId: state.auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "JournalEntries",
      Action: "UPDATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `ترحيل واعتماد قيد اليومية بالرقم ${jv.EntryNumber} نهائياً إلى الدفاتر المحاسبية العامة`
    };

    stateManager.setState({
      recentJournalEntries: updated,
      auditLogs: [auditEntry, ...state.auditLogs]
    });

    document.getElementById("jv-details-modal").classList.add("hidden");
    alert(isAr ? "تم ترحيل القيد بنجاح للحسابات العامة!" : "Journal entry posted successfully to GL!");
    renderTabContent(isAr);
  };

  // Search/Filters events
  document.getElementById("jv-search")?.addEventListener("input", drawJVTable);
  document.getElementById("jv-status-filter")?.addEventListener("change", drawJVTable);

  // Modal events
  const modal = document.getElementById("jv-modal");
  const form = document.getElementById("jv-form");

  document.getElementById("open-add-jv-modal")?.addEventListener("click", () => {
    document.getElementById("jv-modal-title").textContent = isAr ? 'تسجيل قيد محاسبي جديد' : 'New Journal Entry';
    form.reset();
    form.querySelector("[name='journalEntryId']").value = "";
    form.querySelector("[name='entryNumber']").value = `JV-2026-${100 + entries.length + 1}`;
    form.querySelector("[name='entryDate']").value = new Date().toISOString().split('T')[0];
    modal.classList.remove("hidden");
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  document.getElementById("close-jv-modal")?.addEventListener("click", closeModal);
  document.getElementById("cancel-jv-modal")?.addEventListener("click", closeModal);
  document.getElementById("close-jv-details-modal")?.addEventListener("click", () => {
    document.getElementById("jv-details-modal").classList.add("hidden");
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const journalEntryId = formData.get("journalEntryId");
    const entryNumber = formData.get("entryNumber");
    const entryDate = formData.get("entryDate");
    const description = formData.get("description");

    const debitAmt = parseFloat(document.getElementById("jv-debit-amount").value);
    const creditAmt = parseFloat(document.getElementById("jv-credit-amount").value);

    // DEBIT must equal CREDIT validation!
    if (debitAmt !== creditAmt) {
      alert(isAr ? "خطأ محاسبي! يجب أن يتساوى مبلغ الجانب المدين (Debit) مع مبلغ الجانب الدائن (Credit) لموازنة القيد." : "Accounting error! Debit amount must equal credit amount to balance the entry.");
      return;
    }

    if (journalEntryId) {
      // Edit
      const updatedList = entries.map(x => {
        if (x.JournalEntryId === journalEntryId) {
          return {
            ...x,
            EntryNumber: entryNumber,
            EntryDate: entryDate,
            Description: description
          };
        }
        return x;
      });

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "JournalEntries",
        Action: "UPDATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `تعديل قيد اليومية رقم: ${entryNumber}`
      };

      stateManager.setState({
        recentJournalEntries: updatedList,
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تحديث القيد اليومي بنجاح!" : "Journal entry updated!");
    } else {
      // Create
      const newJV = {
        JournalEntryId: `je-${100 + entries.length + 1}`,
        EntryNumber: entryNumber,
        EntryDate: entryDate,
        Description: description,
        Status: 1 // Draft initially
      };

      const auditEntry = {
        AuditId: state.auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "JournalEntries",
        Action: "CREATE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `إدراج قيد يومية جديد بالرقم: ${entryNumber} لشرح: ${description}`
      };

      stateManager.setState({
        recentJournalEntries: [...entries, newJV],
        auditLogs: [auditEntry, ...state.auditLogs]
      });

      alert(isAr ? "تم تسجيل القيد بنجاح (قيد مراجعة مسودة)!" : "Journal entry recorded as Draft!");
    }

    closeModal();
    renderTabContent(isAr);
  });

  drawJVTable();
}

/* =========================================================================
   3. Cash Flow (Cash Box & Bank Accounts Ledger) Sub-Module
   ========================================================================= */
function renderCashFlowContent(container, isAr) {
  const state = stateManager.getState();
  const cashTx = state.cashTransactions || [];
  const bankTx = state.bankTransactions || [];

  container.innerHTML = `
    <!-- Top summary panel -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <!-- Left: Cash transactions log -->
      <div class="glass-card space-y-4">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'حركة صندوق النقدية (Cash Box)' : 'Cash Book Ledger'}</h4>
          <span class="text-[9px] font-mono font-bold bg-success/15 text-success px-2 py-0.5 rounded">${isAr ? 'الخزينة الرئيسية' : 'Cash Main Box'}</span>
        </div>

        <div class="space-y-2 max-h-72 overflow-y-auto pr-1">
          ${cashTx.map(tx => {
            const isIn = tx.Type === 'Inflow';
            const color = isIn ? 'text-success' : 'text-danger';
            const prefix = isIn ? '+' : '-';
            return `
              <div class="p-2.5 bg-slate-50 dark:bg-darkbg-900 rounded-xl flex items-center justify-between border border-gray-100 dark:border-darkbg-700/60 text-[10px]">
                <div>
                  <span class="font-bold text-slate-800 dark:text-gray-200 block">${tx.Description}</span>
                  <span class="text-[9px] text-slate-400 mt-0.5 block font-mono">${tx.Date} | Box: ${tx.CashBoxName}</span>
                </div>
                <span class="font-extrabold ${color}">${prefix}${tx.Amount.toLocaleString()} SAR</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Right: Bank transactions log -->
      <div class="glass-card space-y-4">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'حسابات البنوك والحوالات المصرفية' : 'Bank Accounts Reconciliation'}</h4>
          <span class="text-[9px] font-mono font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400 px-2 py-0.5 rounded">${isAr ? 'حساب الراجحي' : 'AlRajhi Current Acc'}</span>
        </div>

        <div class="space-y-2 max-h-72 overflow-y-auto pr-1">
          ${bankTx.map(tx => {
            const isDeposit = tx.Type === 'Deposit';
            const color = isDeposit ? 'text-success' : 'text-danger';
            const prefix = isDeposit ? '+' : '-';
            return `
              <div class="p-2.5 bg-slate-50 dark:bg-darkbg-900 rounded-xl flex items-center justify-between border border-gray-100 dark:border-darkbg-700/60 text-[10px]">
                <div>
                  <span class="font-bold text-slate-800 dark:text-gray-200 block">${tx.BankName} (${tx.AccountNumber})</span>
                  <span class="text-[9px] text-slate-400 mt-0.5 block font-mono">${tx.Date} | status: ${tx.Status}</span>
                </div>
                <span class="font-extrabold ${color}">${prefix}${tx.Amount.toLocaleString()} SAR</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

    </div>
  `;
}

/* =========================================================================
   4. E-Wallets Sub-Module
   ========================================================================= */
function renderWalletsContent(container, isAr) {
  const state = stateManager.getState();
  const wallets = state.walletBalances || [];

  container.innerHTML = `
    <!-- Header -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200">${isAr ? 'أرصدة المحافظ الإلكترونية المتاحة للشركاء والمزرعة' : 'Customer & Vendor Digital E-Wallet Balances'}</h4>
    </div>

    <!-- Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم المحفظة' : 'Wallet ID'}</th>
              <th class="p-3.5">${isAr ? 'اسم مالك المحفظة' : 'Owner'}</th>
              <th class="p-3.5 text-center">${isAr ? 'معرف المالك (UUID)' : 'Owner UUID'}</th>
              <th class="p-3.5 text-center">${isAr ? 'الرصيد المتاح' : 'Available Balance'}</th>
              <th class="p-3.5 text-center">${isAr ? 'إجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="wal-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50">
            ${wallets.map(w => `
              <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
                <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${w.WalletId}</td>
                <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${w.OwnerName}</td>
                <td class="p-3 text-center font-mono text-[10px] text-slate-500">${w.OwnerId}</td>
                <td class="p-3 text-center font-extrabold text-success">${w.Balance.toLocaleString()} SAR</td>
                <td class="p-3 text-center">
                  <button class="topup-wallet-btn px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-[10px] font-bold shadow-sm transition-colors" data-id="${w.WalletId}">${isAr ? 'شحن رصيد المحفظة' : 'Top Up Wallet'}</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Attach Top Up Handler
  document.querySelectorAll(".topup-wallet-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const wid = btn.getAttribute("data-id");
      const wallet = wallets.find(w => w.WalletId === wid);
      if (!wallet) return;

      const amt = prompt(isAr ? `أدخل قيمة المبلغ المراد شحنه لمحفظة (${wallet.OwnerName}) بالريال:` : `Enter top-up amount for (${wallet.OwnerName}) in SAR:`, "500");
      const numAmt = parseFloat(amt);

      if (!isNaN(numAmt) && numAmt > 0) {
        const updated = wallets.map(w => {
          if (w.WalletId === wid) {
            return { ...w, Balance: w.Balance + numAmt };
          }
          return w;
        });

        const auditEntry = {
          AuditId: state.auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "WalletBalances",
          Action: "UPDATE",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `شحن رصيد المحفظة الإلكترونية ${wid} بمبلغ ${numAmt} ريال للعميل ${wallet.OwnerName}`
        };

        stateManager.setState({
          walletBalances: updated,
          auditLogs: [auditEntry, ...state.auditLogs]
        });

        renderTabContent(isAr);
        alert(isAr ? "تم شحن المحفظة بنجاح!" : "Wallet topped up successfully!");
      }
    });
  });
}

/* =========================================================================
   5. Financial Statements Mocks (Trial Balance, Income Sheet, Balance Sheet)
   ========================================================================= */
function renderStatementsContent(container, isAr) {
  const state = stateManager.getState();
  const accounts = state.accountingAccounts || [];

  // Mocks dynamic financial sheets calculations
  let assetSum = 100000; // start base
  let liabilitySum = 0;
  let revenueSum = 0;
  let expenseSum = 0;

  // Derive sums from invoice collections & bills
  state.invoices.forEach(i => {
    if (i.Status === 3) {
      assetSum += i.TotalAmount; // Cash added
      revenueSum += (i.TotalAmount - i.TaxAmount);
    }
  });

  state.vendorBills.forEach(b => {
    liabilitySum += (b.TotalAmount - b.PaidAmount);
    expenseSum += b.PaidAmount;
  });

  const trialBalanceRows = accounts.map(a => {
    let debit = 0;
    let credit = 0;

    // Categorize
    if (a.AccountType === 1 || a.AccountType === 5) {
      // Asset or Expense -> debit balance
      debit = a.AccountType === 1 ? (a.AccountCode === "110101" ? assetSum * 0.7 : assetSum * 0.3) : (expenseSum * 0.5);
    } else {
      // Liability, Equity, or Revenue -> credit balance
      credit = a.AccountType === 2 ? liabilitySum : a.AccountType === 3 ? 100000 : revenueSum * 0.5;
    }

    return `
      <div class="grid grid-cols-3 p-2 border-b border-gray-50 dark:border-darkbg-700/30 text-[10px] font-mono">
        <span class="font-semibold text-slate-800 dark:text-gray-200">${a.AccountName} (${a.AccountCode})</span>
        <span class="text-center text-success font-bold">${debit > 0 ? debit.toLocaleString() + ' SAR' : '-'}</span>
        <span class="text-center text-brand-500 font-bold">${credit > 0 ? credit.toLocaleString() + ' SAR' : '-'}</span>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- 1. Trial Balance Panel -->
      <div class="glass-card space-y-4">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1">
          <i data-lucide="calculator" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'ميزان المراجعة (Trial Balance)' : 'Trial Balance'}</span>
        </h4>
        
        <div class="space-y-1">
          <div class="grid grid-cols-3 p-2 bg-slate-50 dark:bg-darkbg-900/50 rounded-lg text-[9px] font-bold text-slate-400">
            <span>${isAr ? 'الحساب' : 'Account'}</span>
            <span class="text-center">${isAr ? 'مدين (Dr)' : 'Debit'}</span>
            <span class="text-center">${isAr ? 'دائن (Cr)' : 'Credit'}</span>
          </div>
          ${trialBalanceRows}
        </div>
      </div>

      <!-- 2. Income Statement Panel -->
      <div class="glass-card space-y-4">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1">
          <i data-lucide="trending-up" class="w-4 h-4 text-success"></i>
          <span>${isAr ? 'قائمة الدخل السنوية (Profit & Loss)' : 'Income Statement'}</span>
        </h4>

        <div class="space-y-2.5 text-xs">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/20 pb-1.5">
            <span class="text-slate-400">${isAr ? 'إجمالي المبيعات والإيرادات:' : 'Gross Revenue:'}</span>
            <span class="font-bold text-success">${revenueSum.toLocaleString()} SAR</span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/20 pb-1.5">
            <span class="text-slate-400">${isAr ? 'تكلفة المشتريات والمصروفات:' : 'Expenses & Purchases:'}</span>
            <span class="font-bold text-danger">${expenseSum.toLocaleString()} SAR</span>
          </div>
          <div class="flex justify-between pt-2 border-t border-brand-500 font-extrabold text-brand-600 dark:text-brand-400">
            <span>${isAr ? 'صافي الأرباح التشغيلية:' : 'Net Income (Profit):'}</span>
            <span>${(revenueSum - expenseSum).toLocaleString()} SAR</span>
          </div>
        </div>
      </div>

      <!-- 3. Balance Sheet Panel -->
      <div class="glass-card space-y-4">
        <h4 class="text-xs font-bold text-slate-800 dark:text-gray-200 border-b border-gray-100 dark:border-darkbg-700 pb-2 flex items-center gap-1">
          <i data-lucide="landmark" class="w-4 h-4 text-brand-600"></i>
          <span>${isAr ? 'الميزانية العمومية (Balance Sheet)' : 'Balance Sheet'}</span>
        </h4>

        <div class="space-y-2.5 text-xs">
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/20 pb-1.5">
            <span class="text-slate-400">${isAr ? 'إجمالي الأصول (الأموال والمخزون):' : 'Total Assets:'}</span>
            <span class="font-bold text-success">${assetSum.toLocaleString()} SAR</span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/20 pb-1.5">
            <span class="text-slate-400">${isAr ? 'الخصوم والدائنون:' : 'Liabilities (Creditors):'}</span>
            <span class="font-bold text-danger">${liabilitySum.toLocaleString()} SAR</span>
          </div>
          <div class="flex justify-between border-b border-gray-50 dark:border-darkbg-700/20 pb-1.5">
            <span class="text-slate-400">${isAr ? 'حقوق الملكية (رأس المال):' : 'Equity capital:'}</span>
            <span class="font-bold text-slate-800 dark:text-gray-100">100,000 SAR</span>
          </div>
          <div class="flex justify-between pt-2 border-t border-brand-500 font-extrabold text-brand-600 dark:text-brand-400">
            <span>${isAr ? 'إجمالي الالتزامات وحقوق الملكية:' : 'Liabilities & Equity:'}</span>
            <span>${(liabilitySum + 100000).toLocaleString()} SAR</span>
          </div>
        </div>
      </div>

    </div>
  `;
}
