/* Payment Management Page Module (payments.js) */
import { stateManager } from '../js/state.js';

let activeTab = 'dashboard'; // Default tab
let showKeys = {}; // Mask toggle state

// Initialize payment states in stateManager if they do not exist
const state = stateManager.getState();
if (!state.paymentGateways) {
  state.paymentGateways = [
    { id: "gw-jeeb", name: "Jeeb Wallet", provider: "Jeeb", status: "active", env: "production", endpoint: "https://api.jeeb.ye/v2/payments", apiKey: "pk_live_jeeb_9876543210abcdef", secretKey: "sk_live_jeeb_secret_123456789", webhookUrl: "https://agrivet.ye/api/webhooks/jeeb", callbackUrl: "https://agrivet.ye/payments/callback/jeeb", currency: "YER", fees: 1.5, timeout: 5, retries: 3, health: "online", notes: "الربط الرئيسي لعملاء يمن موبايل وسبأفون عبر محفظة جيب" },
    { id: "gw-onecash", name: "OneCash Gateway", provider: "OneCash", status: "active", env: "production", endpoint: "https://api.onecash.ye/v1/checkout", apiKey: "pk_live_onecash_4433221100fedcba", secretKey: "sk_live_onecash_secret_9876", webhookUrl: "https://agrivet.ye/api/webhooks/onecash", callbackUrl: "https://agrivet.ye/payments/callback/onecash", currency: "YER", fees: 2.0, timeout: 6, retries: 4, health: "online", notes: "تغطية كاملة لشبكة ون كاش للمدفوعات النقدية السريعة" },
    { id: "gw-jawali", name: "Jawali Wallet", provider: "Jawali", status: "active", env: "sandbox", endpoint: "https://sandbox.jawali.co/api", apiKey: "pk_test_jawali_5566778899abcdef", secretKey: "sk_test_jawali_secret_5566", webhookUrl: "https://agrivet.ye/api/webhooks/jawali", callbackUrl: "https://agrivet.ye/payments/callback/jawali", currency: "YER", fees: 1.2, timeout: 5, retries: 3, health: "online", notes: "محفظة جوالي التابعة لمصرف اليمن والبحرين الشامل" },
    { id: "gw-kuraimi", name: "Al-Kuraimi M-Floos", provider: "Al-Kuraimi", status: "active", env: "production", endpoint: "https://api.kuraimibank.com/mfloos/v3", apiKey: "pk_live_kuraimi_8899001122abcde", secretKey: "sk_live_kuraimi_secret_8899", webhookUrl: "https://agrivet.ye/api/webhooks/kuraimi", callbackUrl: "https://agrivet.ye/payments/callback/kuraimi", currency: "YER", fees: 1.8, timeout: 8, retries: 5, health: "online", notes: "الربط المصرفي المباشر لحسابات الكريمي وبطائق إم فلوس" },
    { id: "gw-yemenwallet", name: "Yemen Wallet Cash", provider: "Yemen Wallet", status: "inactive", env: "sandbox", endpoint: "https://sandbox.yemenwallet.ye/v1", apiKey: "pk_test_ywallet_1122334455xyz", secretKey: "sk_test_ywallet_secret_1122", webhookUrl: "https://agrivet.ye/api/webhooks/ywallet", callbackUrl: "https://agrivet.ye/payments/callback/ywallet", currency: "YER", fees: 1.5, timeout: 5, retries: 3, health: "offline", notes: "الربط الاحتياطي التابع للمؤسسة العامة للاتصالات" }
  ];
}
if (!state.paymentTransactions) {
  state.paymentTransactions = [
    { id: "TXN-887123", customer: "مزرعة الراجحي للتنمية", amount: 12000, currency: "YER", gateway: "Jeeb", date: "2026-06-17 12:45:10", status: "success", ref: "REF-J-9901" },
    { id: "TXN-887124", customer: "الجمعية التعاونية الزراعية بعنيزة", amount: 45000, currency: "YER", gateway: "OneCash", date: "2026-06-17 11:20:05", status: "success", ref: "REF-OC-7102" },
    { id: "TXN-887125", customer: "عبدالله صالح الحميدي", amount: 15000, currency: "YER", gateway: "Al-Kuraimi", date: "2026-06-17 10:05:40", status: "success", ref: "REF-K-3342" },
    { id: "TXN-887126", customer: "مؤسسة ذمار للمحسنات", amount: 8500, currency: "YER", gateway: "Jeeb", date: "2026-06-17 09:30:15", status: "failed", error: "Insufficient Wallet Funds (رصيد غير كاف)", ref: "REF-J-9902" },
    { id: "TXN-887127", customer: "مزرعة وادي حضرموت", amount: 64000, currency: "YER", gateway: "Jawali", date: "2026-06-16 16:15:22", status: "refunded", ref: "REF-JW-1049" },
    { id: "TXN-887128", customer: "صالح بن علي العولقي", amount: 9200, currency: "YER", gateway: "OneCash", date: "2026-06-16 14:02:11", status: "pending", ref: "REF-OC-7103" }
  ];
}
if (!state.webhookLogs) {
  state.webhookLogs = [
    { id: "wh_log_01", timestamp: "2026-06-17 12:45:12", gateway: "Jeeb", event: "payment.succeeded", payload: '{"txn_id":"TXN-887123","status":"paid"}', status: "processed", retryCount: 0 },
    { id: "wh_log_02", timestamp: "2026-06-17 11:20:08", gateway: "OneCash", event: "checkout.completed", payload: '{"invoice_id":"TXN-887124","status":"success"}', status: "processed", retryCount: 0 },
    { id: "wh_log_03", timestamp: "2026-06-17 09:30:18", gateway: "Jeeb", event: "payment.failed", payload: '{"txn_id":"TXN-887126","status":"failed","code":"104"}', status: "processed", retryCount: 0 },
    { id: "wh_log_04", timestamp: "2026-06-17 08:10:00", gateway: "Al-Kuraimi", event: "transfer.received", payload: '{"ref":"REF-K-3342"}', status: "retrying", retryCount: 2 },
    { id: "wh_log_05", timestamp: "2026-06-17 07:05:00", gateway: "Jawali", event: "refund.processed", payload: '{"txn_id":"TXN-887127"}', status: "failed_queue", retryCount: 5, error: "Gateway Endpoint Timed Out (504)" }
  ];
}
if (!state.clientApiCredentials) {
  state.clientApiCredentials = [
    { keyId: "api_key_001", name: "ERP POS Checkout client", publicKey: "pk_agrivet_live_88771122a", secretKey: "sk_agrivet_live_secret_88771122a", expiresAt: "2027-06-15", status: "active" },
    { keyId: "api_key_002", name: "Meta WhatsApp Sync Dispatcher", publicKey: "pk_agrivet_live_99002233b", secretKey: "sk_agrivet_live_secret_99002233b", expiresAt: "2026-12-31", status: "active" }
  ];
}
if (!state.routingFailoverLog) {
  state.routingFailoverLog = [
    { timestamp: "2026-06-15 08:30:22", description: "Jeeb responded with 503 Service Unavailable. Switched route automatically to OneCash.", status: "resolved" },
    { timestamp: "2026-06-12 14:15:00", description: "OneCash connection error. Failover triggered to Al-Kuraimi M-Floos.", status: "resolved" }
  ];
}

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
            ${isAr ? 'مركز إدارة المدفوعات والربط البنكي' : 'Payment Gateway & Wallet Integration Center'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-gray-400 mt-1">
            ${isAr ? 'تهيئة بوابات الدفع الإلكتروني، الربط بالمحافظ المحلية، ومراقبة تسويات الحسابات.' : 'Configure local e-wallets, setup gateways, and monitor real-time transaction settling.'}
          </p>
        </div>
      </div>

      <!-- Tab Navigation -->
      <div class="flex border-b border-gray-100 dark:border-darkbg-700/80 overflow-x-auto gap-2">
        <button id="tab-btn-dash" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="activity" class="w-4 h-4"></i>
          <span>${isAr ? 'لوحة تحكم المدفوعات' : 'Payment Dashboard'}</span>
        </button>
        <button id="tab-btn-providers" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="wallet" class="w-4 h-4"></i>
          <span>${isAr ? 'المحافظ المحلية وبوابات الدفع' : 'Wallet Providers'}</span>
        </button>
        <button id="tab-btn-api" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="key" class="w-4 h-4"></i>
          <span>${isAr ? 'مفاتيح الربط البرمجي (API Keys)' : 'API Management'}</span>
        </button>
        <button id="tab-btn-txns" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="history" class="w-4 h-4"></i>
          <span>${isAr ? 'مراقبة العمليات (Transactions)' : 'Transaction Monitor'}</span>
        </button>
        <button id="tab-btn-webhooks" class="tab-btn px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap">
          <i data-lucide="database" class="w-4 h-4"></i>
          <span>${isAr ? 'مركز الويب هوك والسجلات' : 'Webhook Center'}</span>
        </button>
      </div>

      <!-- Tab Content Box -->
      <div id="payments-tab-content" class="space-y-6">
        <!-- Loaded dynamically -->
      </div>

    </div>

    <!-- Provider Configuration Modal -->
    <div id="provider-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-white dark:bg-darkbg-800 border border-gray-150 dark:border-darkbg-700 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-4 fade-in max-h-[90vh] overflow-y-auto">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-darkbg-700">
          <h3 id="modal-title" class="text-sm font-bold text-slate-800 dark:text-gray-100"></h3>
          <button id="close-provider-modal" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 rounded-lg"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="provider-form" class="space-y-4 text-xs">
          <input type="hidden" id="prov-id">
          
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'حالة التفعيل *' : 'Status *'}</label>
              <select id="prov-status" class="form-input text-xs">
                <option value="active">${isAr ? 'نشط (Active)' : 'Active'}</option>
                <option value="inactive">${isAr ? 'موقف (Inactive)' : 'Inactive'}</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'بيئة العمل *' : 'Environment *'}</label>
              <select id="prov-env" class="form-input text-xs">
                <option value="sandbox">${isAr ? 'بيئة اختبارية (Sandbox)' : 'Sandbox / Test'}</option>
                <option value="production">${isAr ? 'الإنتاج الفعلي (Production)' : 'Production'}</option>
              </select>
            </div>
          </div>

          <div class="space-y-1">
            <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'عنوان رابط الربط البرمجي (API Endpoint) *' : 'API Endpoint *'}</label>
            <input type="url" id="prov-endpoint" required class="form-input font-mono text-xs">
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1 relative">
              <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'مفتاح الربط العام (API Key) *' : 'API Key *'}</label>
              <div class="relative">
                <input type="password" id="prov-apikey" required class="form-input font-mono text-xs pr-10">
                <button type="button" class="absolute inset-y-0 right-0 px-3 flex items-center text-slate-400 hover:text-slate-600 toggle-pwd-btn" data-target="prov-apikey">
                  <i data-lucide="eye" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
            <div class="space-y-1 relative">
              <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'المفتاح السري (Secret Key) *' : 'Secret Key *'}</label>
              <div class="relative">
                <input type="password" id="prov-secretkey" required class="form-input font-mono text-xs pr-10">
                <button type="button" class="absolute inset-y-0 right-0 px-3 flex items-center text-slate-400 hover:text-slate-600 toggle-pwd-btn" data-target="prov-secretkey">
                  <i data-lucide="eye" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'رابط الويب هوك (Webhook URL)' : 'Webhook URL'}</label>
              <input type="url" id="prov-webhook" class="form-input font-mono text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'رابط العودة (Callback URL)' : 'Callback URL'}</label>
              <input type="url" id="prov-callback" class="form-input font-mono text-xs">
            </div>
          </div>

          <div class="grid grid-cols-3 gap-3">
            <div class="space-y-1">
              <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'رسوم العمليات (%)' : 'Transaction Fee (%)'}</label>
              <input type="number" step="0.01" id="prov-fees" class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'مهلة الاتصال (ثانية)' : 'Timeout (sec)'}</label>
              <input type="number" id="prov-timeout" class="form-input text-xs">
            </div>
            <div class="space-y-1">
              <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'محاولات إعادة الإرسال' : 'Max Retries'}</label>
              <input type="number" id="prov-retries" class="form-input text-xs">
            </div>
          </div>

          <div class="space-y-1">
            <label class="font-bold text-slate-500 dark:text-gray-400">${isAr ? 'ملاحظات وتنبيهات الربط' : 'Integration Notes'}</label>
            <textarea id="prov-notes" rows="2" class="form-input text-xs"></textarea>
          </div>

          <div class="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-darkbg-700 select-none">
            <button type="button" id="test-provider-connection" class="px-4 py-2 border border-brand-500/30 text-brand-600 dark:text-brand-400 hover:bg-brand-500/10 rounded-xl font-bold flex items-center gap-1.5 transition-all">
              <i data-lucide="refresh-cw" class="w-4 h-4" id="test-spinner"></i>
              <span>${isAr ? 'فحص الاتصال الفوري' : 'Test API Connection'}</span>
            </button>
            <div class="flex gap-2">
              <button type="button" id="cancel-provider-modal" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 rounded-xl font-semibold">${isAr ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold shadow-sm">${isAr ? 'حفظ التعديلات' : 'Save Config'}</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  `;

  initTabsLogic(isAr);
}

function initTabsLogic(isAr) {
  const switchTab = (tabName) => {
    activeTab = tabName;
    
    const tabs = ['dash', 'providers', 'api', 'txns', 'webhooks'];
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

  document.getElementById("tab-btn-dash")?.addEventListener("click", () => switchTab('dash'));
  document.getElementById("tab-btn-providers")?.addEventListener("click", () => switchTab('providers'));
  document.getElementById("tab-btn-api")?.addEventListener("click", () => switchTab('api'));
  document.getElementById("tab-btn-txns")?.addEventListener("click", () => switchTab('txns'));
  document.getElementById("tab-btn-webhooks")?.addEventListener("click", () => switchTab('webhooks'));

  switchTab(activeTab);
  setupPasswordToggles();
}

function setupPasswordToggles() {
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".toggle-pwd-btn");
    if (!btn) return;
    const targetId = btn.getAttribute("data-target");
    const input = document.getElementById(targetId);
    if (input) {
      if (input.type === "password") {
        input.type = "text";
        btn.innerHTML = `<i data-lucide="eye-off" class="w-4 h-4"></i>`;
      } else {
        input.type = "password";
        btn.innerHTML = `<i data-lucide="eye" class="w-4 h-4"></i>`;
      }
      if (window.lucide) window.lucide.createIcons();
    }
  });
}

function renderTabContent(isAr) {
  const contentEl = document.getElementById("payments-tab-content");
  if (!contentEl) return;

  if (activeTab === 'dash') {
    renderDashboardTab(contentEl, isAr);
  } else if (activeTab === 'providers') {
    renderProvidersTab(contentEl, isAr);
  } else if (activeTab === 'api') {
    renderApiTab(contentEl, isAr);
  } else if (activeTab === 'txns') {
    renderTransactionsTab(contentEl, isAr);
  } else if (activeTab === 'webhooks') {
    renderWebhooksTab(contentEl, isAr);
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* =========================================================================
   1. Payments Dashboard Tab
   ========================================================================= */
function renderDashboardTab(container, isAr) {
  const state = stateManager.getState();
  const gateways = state.paymentGateways || [];
  const txns = state.paymentTransactions || [];
  
  const totalGateways = gateways.length;
  const activeGateways = gateways.filter(g => g.status === 'active').length;
  const failedCount = txns.filter(t => t.status === 'failed').length;
  const successCount = txns.filter(t => t.status === 'success').length;
  const successRate = txns.length > 0 ? ((successCount / txns.length) * 100).toFixed(1) : "100.0";
  const totalCollections = txns.filter(t => t.status === 'success').reduce((acc, curr) => acc + curr.amount, 0);
  
  const walletSums = state.walletBalances?.reduce((acc, curr) => acc + curr.Balance, 0) || 1250000;

  container.innerHTML = `
    <!-- Top Stats KPI Grid -->
    <div class="grid grid-cols-2 lg:grid-cols-6 gap-4 select-none">
      <div class="glass-card p-4 flex flex-col justify-between h-24 bg-brand-600/5">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي البوابات' : 'Total Gateways'}</span>
        <span class="text-xl font-extrabold text-slate-800 dark:text-gray-100">${totalGateways}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-24">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'البوابات النشطة' : 'Active Gateways'}</span>
        <span class="text-xl font-extrabold text-success">${activeGateways}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-24">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'العمليات الفاشلة' : 'Failed Txns'}</span>
        <span class="text-xl font-extrabold text-danger">${failedCount}</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-24">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'معدل النجاح' : 'Success Rate'}</span>
        <span class="text-xl font-extrabold text-brand-500 font-mono">${successRate}%</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-24">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'إجمالي التحصيلات' : 'Collections'}</span>
        <span class="text-sm font-extrabold text-slate-800 dark:text-gray-100 font-mono">${totalCollections.toLocaleString()} YER</span>
      </div>
      <div class="glass-card p-4 flex flex-col justify-between h-24">
        <span class="text-[10px] text-slate-400 font-bold uppercase">${isAr ? 'أرصدة المحافظ' : 'Wallet Balances'}</span>
        <span class="text-sm font-extrabold text-brand-600 dark:text-brand-400 font-mono">${walletSums.toLocaleString()} YER</span>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Failover Routing Engine Visualizer -->
      <div class="glass-card p-5 space-y-4 lg:col-span-2">
        <div class="flex justify-between items-center border-b border-gray-100 dark:border-darkbg-700 pb-3">
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 flex items-center gap-1.5">
            <i data-lucide="activity" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'محرك التوجيه التلقائي للمدفوعات (Failover Routing Chain)' : 'Dynamic Failover Routing Chain'}</span>
          </h3>
          <button id="trigger-failover-simulation-btn" class="px-3 py-1.5 bg-danger hover:bg-danger/90 text-white rounded-xl text-[10px] font-bold shadow transition-all flex items-center gap-1">
            <i data-lucide="alert-triangle" class="w-3.5 h-3.5 animate-pulse"></i>
            <span>${isAr ? 'محاكاة فشل البوابة الرئيسية' : 'Simulate Primary Gateway Failure'}</span>
          </button>
        </div>

        <div class="pt-4 flex flex-col md:flex-row items-center justify-center gap-6 select-none font-mono">
          
          <!-- Route Node 1: Jeeb -->
          <div class="flex flex-col items-center p-4 rounded-2xl border bg-slate-50/50 dark:bg-darkbg-900/40 w-40 text-center relative ${gateways[0].health === 'offline' ? 'border-danger bg-danger/5' : 'border-brand-600/20'}" id="route-node-0">
            <span class="px-2 py-0.5 rounded text-[8px] font-bold absolute -top-2 bg-brand-600 text-white">${isAr ? 'الأساسي (Primary)' : 'Primary'}</span>
            <div class="w-8 h-8 rounded-full bg-slate-200 dark:bg-darkbg-700 flex items-center justify-center font-bold text-xs text-brand-600 mb-2">JB</div>
            <h4 class="text-[10px] font-bold text-slate-800 dark:text-gray-100">Jeeb Wallet</h4>
            <span class="text-[8px] mt-1 px-1.5 py-0.5 rounded font-bold ${gateways[0].health === 'offline' ? 'bg-danger/10 text-danger' : 'bg-success/10 text-success'}" id="route-node-status-0">
              ${gateways[0].health === 'offline' ? (isAr ? 'غير متصل (Offline)' : 'Offline') : (isAr ? 'متصل (Online)' : 'Online')}
            </span>
          </div>

          <i data-lucide="chevrons-left" class="w-6 h-6 text-slate-400 rotate-180 md:rotate-0 [dir='ltr']&amp;:rotate-0 [dir='ltr']&amp;:md:rotate-180" id="route-arrow-0"></i>

          <!-- Route Node 2: OneCash -->
          <div class="flex flex-col items-center p-4 rounded-2xl border border-brand-600/20 bg-slate-50/50 dark:bg-darkbg-900/40 w-40 text-center relative" id="route-node-1">
            <span class="px-2 py-0.5 rounded text-[8px] font-bold absolute -top-2 bg-slate-400 text-white">${isAr ? 'الاحتياطي الأول' : 'Backup 1'}</span>
            <div class="w-8 h-8 rounded-full bg-slate-200 dark:bg-darkbg-700 flex items-center justify-center font-bold text-xs text-brand-600 mb-2">OC</div>
            <h4 class="text-[10px] font-bold text-slate-800 dark:text-gray-100">OneCash</h4>
            <span class="text-[8px] mt-1 px-1.5 py-0.5 rounded font-bold bg-success/10 text-success">${isAr ? 'متصل (Online)' : 'Online'}</span>
          </div>

          <i data-lucide="chevrons-left" class="w-6 h-6 text-slate-400 rotate-180 md:rotate-0 [dir='ltr']&amp;:rotate-0 [dir='ltr']&amp;:md:rotate-180" id="route-arrow-1"></i>

          <!-- Route Node 3: Al-Kuraimi -->
          <div class="flex flex-col items-center p-4 rounded-2xl border border-brand-600/20 bg-slate-50/50 dark:bg-darkbg-900/40 w-40 text-center relative" id="route-node-2">
            <span class="px-2 py-0.5 rounded text-[8px] font-bold absolute -top-2 bg-slate-400 text-white">${isAr ? 'الاحتياطي الثاني' : 'Backup 2'}</span>
            <div class="w-8 h-8 rounded-full bg-slate-200 dark:bg-darkbg-700 flex items-center justify-center font-bold text-xs text-brand-600 mb-2">KM</div>
            <h4 class="text-[10px] font-bold text-slate-800 dark:text-gray-100">Al-Kuraimi</h4>
            <span class="text-[8px] mt-1 px-1.5 py-0.5 rounded font-bold bg-success/10 text-success">${isAr ? 'متصل (Online)' : 'Online'}</span>
          </div>

        </div>

        <div class="bg-slate-50 dark:bg-darkbg-900 p-4 rounded-xl space-y-2 text-[10px] leading-relaxed text-slate-500">
          <p class="font-bold text-slate-700 dark:text-gray-300">${isAr ? 'كيف يعمل توجيه العمليات الفوري؟' : 'How does failover routing function?'}</p>
          <p>${isAr ? 'عند محاولة سداد فاتورة عبر الكاشير، يقوم النظام بإرسال الطلب إلى بوابة جيب (Jeeb). وفي حال حدوث خطأ في الاتصال أو استجابة تتجاوز مهلة الـ ٥ ثوانٍ، يتم تلقائياً تمرير العقدة للمزود الاحتياطي (OneCash) دون مقاطعة الكاشير، مع توثيق ذلك في سجل الأحداث لضمان استقرار التحصيل.' : 'Transactions route primarily to Jeeb. If Jeeb returns connection errors or latency exceeds the 5s threshold, the payment engine redirects the payload transparently to OneCash to safeguard cashier uptime.'}</p>
        </div>

      </div>

      <!-- Real-time failover events log -->
      <div class="glass-card p-5 space-y-4 flex flex-col justify-between">
        <div>
          <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100 border-b border-gray-100 dark:border-darkbg-700 pb-3 flex items-center gap-1.5">
            <i data-lucide="history" class="w-4 h-4 text-brand-600"></i>
            <span>${isAr ? 'سجل تتبع التوجيه والأعطال' : 'Routing & Failover Log'}</span>
          </h3>
          <div class="space-y-3 pt-3 overflow-y-auto max-h-48" id="failover-log-list">
            ${state.routingFailoverLog.map(log => `
              <div class="p-2.5 rounded-xl border border-gray-100 dark:border-darkbg-700/60 bg-slate-50/50 dark:bg-darkbg-900/20 text-[10px]">
                <div class="flex justify-between items-center font-mono text-[8px] text-slate-400">
                  <span>${log.timestamp}</span>
                  <span class="px-1.5 py-0.2 bg-success/10 text-success rounded font-bold">${isAr ? 'تم معالجته' : 'Resolved'}</span>
                </div>
                <p class="text-slate-600 dark:text-gray-300 mt-1 leading-normal">${log.description}</p>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="text-[9px] text-slate-400 italic text-center pt-2 select-none border-t dark:border-darkbg-700">
          ${isAr ? 'يتم مراقبة العقد البرمجية كل ٣٠ ثانية بشكل آلي.' : 'Health check status is polled automatically every 30s.'}
        </div>
      </div>

    </div>
  `;

  // Bind simulation button
  document.getElementById("trigger-failover-simulation-btn")?.addEventListener("click", () => {
    // Modify status of Jeeb to offline
    const gateways = stateManager.getState().paymentGateways;
    gateways[0].health = 'offline';

    // Add entry to failover log
    const failoverLog = stateManager.getState().routingFailoverLog || [];
    const newEntry = {
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      description: isAr 
        ? "تعذر الاتصال بـ Jeeb Wallet (Timeout: 5s). تم تنشيط بروتوكول التوجيه البديل وتمرير الطلب تلقائياً إلى OneCash." 
        : "Failed to connect to Jeeb (Timeout: 5s). Failover triggered, transaction routed seamlessly to OneCash.",
      status: "resolved"
    };

    // Audit Log Entry
    const auditLogs = stateManager.getState().auditLogs || [];
    const auditEntry = {
      AuditId: auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Payments",
      Action: "FAILOVER",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `فشل بوابة جيب للمدفوعات وتوجيه العمليات تلقائياً للبوابة الاحتياطية ون كاش`
    };

    stateManager.setState({
      paymentGateways: gateways,
      routingFailoverLog: [newEntry, ...failoverLog],
      auditLogs: [auditEntry, ...auditLogs]
    });

    window.showToast(
      isAr ? "محاكاة الفشل: تم الفشل التلقائي وتوجيه الحركة للمحفظة البديلة بنجاح!" : "Failover simulated: Connection routed to Backup OneCash!", 
      "warning"
    );

    renderDashboardTab(container, isAr);
    if (window.lucide) window.lucide.createIcons();
  });
}

/* =========================================================================
   2. Local Wallet Providers Configuration Tab
   ========================================================================= */
function renderProvidersTab(container, isAr) {
  const state = stateManager.getState();
  const gateways = state.paymentGateways || [];

  container.innerHTML = `
    <!-- Top info alert -->
    <div class="p-4 bg-brand-600/5 border border-brand-600/20 rounded-xl flex items-center gap-3 text-xs text-brand-600 dark:text-brand-400 select-none">
      <i data-lucide="shield-check" class="w-5 h-5 flex-shrink-0"></i>
      <div>
        <strong>${isAr ? 'التشفير الفيدرالي المزدوج للبيانات:' : 'Secure Credential Management:'}</strong>
        <span>${isAr ? 'يتم حفظ وتشفير كلمات المرور ومفاتيح الربط السرية (Secret Keys) محلياً وتغطيتها لحمايتها من تسرب شاشات الكاشير.' : 'All API credentials and keys are masked and encrypted. Access logs track key visibility changes.'}</span>
      </div>
    </div>

    <!-- Providers list grids -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      ${gateways.map(gw => {
        let healthClass = "bg-success text-white";
        let healthLabel = isAr ? "متصل" : "Online";
        if (gw.health === 'offline') {
          healthClass = "bg-danger text-white animate-pulse";
          healthLabel = isAr ? "غير متصل" : "Offline";
        }
        
        let statusBadge = gw.status === 'active' 
          ? `<span class="px-2 py-0.5 rounded-lg text-[9px] font-bold bg-success/15 text-success">${isAr ? 'نشط' : 'Active'}</span>`
          : `<span class="px-2 py-0.5 rounded-lg text-[9px] font-bold bg-slate-200 dark:bg-darkbg-700 text-slate-500">${isAr ? 'موقف' : 'Inactive'}</span>`;

        let envBadge = gw.env === 'production'
          ? `<span class="px-2 py-0.5 rounded-lg text-[9px] font-bold bg-info/10 text-info font-mono">Production</span>`
          : `<span class="px-2 py-0.5 rounded-lg text-[9px] font-bold bg-warning/15 text-warning font-mono">Sandbox</span>`;

        return `
          <div class="glass-card p-5 flex flex-col justify-between space-y-4 hover:border-brand-600/30 transition-all border border-gray-100 dark:border-darkbg-700">
            
            <div class="space-y-2">
              <div class="flex justify-between items-start">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-xl bg-brand-600/10 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold text-xs">
                    ${gw.provider.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 class="text-xs font-bold text-slate-800 dark:text-gray-100">${gw.name}</h4>
                    <span class="text-[8px] text-slate-400 font-mono block mt-0.5">${gw.provider} Provider</span>
                  </div>
                </div>
                <div class="flex items-center gap-1">
                  ${statusBadge}
                  ${envBadge}
                </div>
              </div>

              <p class="text-[10px] text-slate-500 leading-relaxed min-h-8">${gw.notes}</p>
            </div>

            <div class="border-t border-gray-100 dark:border-darkbg-700/60 pt-3 space-y-2.5 text-[10px]">
              <div class="flex justify-between text-slate-500">
                <span>${isAr ? 'رسوم العمليات:' : 'Transaction Fee:'}</span>
                <span class="font-bold font-mono text-slate-700 dark:text-gray-200">${gw.fees}%</span>
              </div>
              <div class="flex justify-between text-slate-500">
                <span>${isAr ? 'الحالة اللحظية للبوابة:' : 'Gateway Status:'}</span>
                <span class="px-2 py-0.5 rounded text-[8px] font-extrabold ${healthClass}">${healthLabel}</span>
              </div>
              <div class="flex justify-between text-slate-500">
                <span>${isAr ? 'العملة المدعومة:' : 'Supported Currency:'}</span>
                <span class="font-bold text-slate-700 dark:text-gray-200">${gw.currency}</span>
              </div>
            </div>

            <div class="pt-3 border-t border-gray-100 dark:border-darkbg-700/60 flex justify-end select-none">
              <button class="configure-gw-btn px-4 py-2 bg-slate-100 dark:bg-darkbg-700 hover:bg-slate-200 text-slate-700 dark:text-gray-200 rounded-xl text-[10px] font-bold shadow-sm flex items-center gap-1.5 transition-colors" data-id="${gw.id}">
                <i data-lucide="settings" class="w-3.5 h-3.5"></i>
                <span>${isAr ? 'تعديل التهيئة والربط' : 'Configure Integration'}</span>
              </button>
            </div>

          </div>
        `;
      }).join("")}
      
      <!-- Placeholder card for future gateway design without future refactoring -->
      <div class="glass-card p-5 border border-dashed border-gray-200 dark:border-darkbg-700 flex flex-col items-center justify-center text-center space-y-3 min-h-60 select-none">
        <div class="w-10 h-10 rounded-full bg-slate-100 dark:bg-darkbg-900 flex items-center justify-center text-slate-400">
          <i data-lucide="plus" class="w-6 h-6"></i>
        </div>
        <div>
          <h4 class="text-xs font-bold text-slate-700 dark:text-gray-300">${isAr ? 'إضافة بوابة ربط مخصصة' : 'Future Gateways Ready'}</h4>
          <p class="text-[9px] text-slate-400 mt-1 max-w-[200px] leading-relaxed">
            ${isAr ? 'بنية الربط مهيأة لاستيعاب Stripe, Moyasar, PayPal و MyFatoorah دون الحاجة لتحديث الكود.' : 'Architecture is ready to map Stripe, Moyasar, PayPal, or MyFatoorah without codebase refactoring.'}
          </p>
        </div>
      </div>

    </div>
  `;

  // Attach configuration buttons triggers
  container.querySelectorAll(".configure-gw-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const gwId = btn.getAttribute("data-id");
      const gw = gateways.find(x => x.id === gwId);
      if (!gw) return;

      const modal = document.getElementById("provider-modal");
      const form = document.getElementById("provider-form");
      if (!modal || !form) return;

      document.getElementById("modal-title").textContent = isAr ? `تهيئة بوابات الربط: ${gw.name}` : `Configure ${gw.name} Integration`;
      
      document.getElementById("prov-id").value = gw.id;
      document.getElementById("prov-status").value = gw.status;
      document.getElementById("prov-env").value = gw.env;
      document.getElementById("prov-endpoint").value = gw.endpoint;
      document.getElementById("prov-apikey").value = gw.apiKey;
      document.getElementById("prov-secretkey").value = gw.secretKey;
      document.getElementById("prov-webhook").value = gw.webhookUrl || "";
      document.getElementById("prov-callback").value = gw.callbackUrl || "";
      document.getElementById("prov-fees").value = gw.fees;
      document.getElementById("prov-timeout").value = gw.timeout;
      document.getElementById("prov-retries").value = gw.retries;
      document.getElementById("prov-notes").value = gw.notes || "";

      // Mask password fields initially
      document.getElementById("prov-apikey").type = "password";
      document.getElementById("prov-secretkey").type = "password";

      modal.classList.remove("hidden");
    });
  });

  // Modal events logic
  const modal = document.getElementById("provider-modal");
  const form = document.getElementById("provider-form");
  const cancelBtn = document.getElementById("cancel-provider-modal");
  const closeBtn = document.getElementById("close-provider-modal");

  const closeModal = () => {
    modal?.classList.add("hidden");
    form?.reset();
  };

  cancelBtn?.addEventListener("click", closeModal);
  closeBtn?.addEventListener("click", closeModal);

  // Connection testing inside modal (simulated)
  const testConnBtn = document.getElementById("test-provider-connection");
  testConnBtn?.addEventListener("click", () => {
    const spinner = document.getElementById("test-spinner");
    spinner?.classList.add("animate-spin");
    testConnBtn.disabled = true;

    setTimeout(() => {
      spinner?.classList.remove("animate-spin");
      testConnBtn.disabled = false;
      const latency = Math.floor(Math.random() * 80) + 20;
      
      // Audit connection test
      const state = stateManager.getState();
      const auditLogs = state.auditLogs || [];
      const auditEntry = {
        AuditId: auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Payments",
        Action: "TEST_CONNECTION",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: `فحص اتصال ناجح لبوابة الدفع في البيئة المحددة، الاستجابة: ${latency} ملي ثانية`
      };
      stateManager.setState({ auditLogs: [auditEntry, ...auditLogs] });

      window.showToast(
        isAr ? `نجح فحص الاتصال بالخادم البنكي! زمن الاستجابة: ${latency} ملي ثانية.` : `API Ping Successful! Server latency: ${latency}ms.`, 
        "success"
      );
    }, 1200);
  });

  // Handle Form Submit
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("prov-id").value;
    const status = document.getElementById("prov-status").value;
    const env = document.getElementById("prov-env").value;
    const endpoint = document.getElementById("prov-endpoint").value;
    const apiKey = document.getElementById("prov-apikey").value;
    const secretKey = document.getElementById("prov-secretkey").value;
    const webhookUrl = document.getElementById("prov-webhook").value;
    const callbackUrl = document.getElementById("prov-callback").value;
    const fees = parseFloat(document.getElementById("prov-fees").value) || 1.5;
    const timeout = parseInt(document.getElementById("prov-timeout").value) || 5;
    const retries = parseInt(document.getElementById("prov-retries").value) || 3;
    const notes = document.getElementById("prov-notes").value;

    const updatedGateways = gateways.map(gw => {
      if (gw.id === id) {
        return {
          ...gw,
          status,
          env,
          endpoint,
          apiKey,
          secretKey,
          webhookUrl,
          callbackUrl,
          fees,
          timeout,
          retries,
          notes,
          health: status === 'active' ? 'online' : 'offline'
        };
      }
      return gw;
    });

    // Audit changes
    const auditLogs = state.auditLogs || [];
    const auditEntry = {
      AuditId: auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "Payments",
      Action: "UPDATE_CONFIG",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `تحديث تهيئة وصلاحيات الاتصال للبوابة ID: ${id} وتعديل معايير المهلة ومحاولات الإرسال.`
    };

    stateManager.setState({
      paymentGateways: updatedGateways,
      auditLogs: [auditEntry, ...auditLogs]
    });

    window.showToast(
      isAr ? "تم حفظ معايير التهيئة وبوابات الدفع المحلية بنجاح!" : "Payment Gateway configuration saved successfully!", 
      "success"
    );

    closeModal();
    renderProvidersTab(container, isAr);
  });
}

/* =========================================================================
   3. Client API Keys & Tokens Tab
   ========================================================================= */
function renderApiTab(container, isAr) {
  const state = stateManager.getState();
  const credentials = state.clientApiCredentials || [];

  container.innerHTML = `
    <!-- Keys Header Actions -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 select-none">
      <div>
        <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100">${isAr ? 'مفاتيح الربط البرمجية للمطورين والأنظمة الخارجية' : 'Client API Keys & Access Tokens'}</h3>
        <p class="text-[10px] text-slate-400 mt-0.5">${isAr ? 'إنشاء وتدوير مفاتيح برمجية لربط المبيعات ومحاكاة الفواتير مع الجهات الأخرى.' : 'Issue, rotate, and manage API keys for system integrations and client applications.'}</p>
      </div>

      <button id="pos-generate-api-key-btn" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors">
        <i data-lucide="plus" class="w-4 h-4"></i>
        <span>${isAr ? 'إنشاء مفتاح ربط جديد (Generate Key)' : 'Generate API Key'}</span>
      </button>
    </div>

    <!-- API Keys list table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'اسم التطبيق / الاستخدام' : 'Client/Application Name'}</th>
              <th class="p-3.5">${isAr ? 'مفتاح الربط العام (Public API Key)' : 'Public Key'}</th>
              <th class="p-3.5">${isAr ? 'المفتاح السري (Secret API Key)' : 'Secret Key'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ انتهاء الصلاحية' : 'Expires At'}</th>
              <th class="p-3.5">${isAr ? 'الحالة' : 'Status'}</th>
              <th class="p-3.5 text-center">${isAr ? 'الإجراءات' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody id="api-keys-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50 font-mono text-[10px]">
            ${credentials.map(cred => {
              const isMasked = !showKeys[cred.keyId];
              const displaySecret = isMasked ? "••••••••••••••••••••••••••••" : cred.secretKey;
              
              let statusBadge = cred.status === 'active' 
                ? `<span class="px-2 py-0.5 rounded text-[8px] font-bold bg-success/10 text-success">${isAr ? 'نشط' : 'Active'}</span>`
                : `<span class="px-2 py-0.5 rounded text-[8px] font-bold bg-danger/10 text-danger">${isAr ? 'معطل' : 'Blocked'}</span>`;

              return `
                <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
                  <td class="p-3 font-sans font-bold text-slate-800 dark:text-gray-100">${cred.name}</td>
                  <td class="p-3">${cred.publicKey}</td>
                  <td class="p-3 flex items-center gap-2">
                    <span>${displaySecret}</span>
                    <button class="toggle-secret-visibility-btn text-slate-400 hover:text-brand-500 p-0.5" data-id="${cred.keyId}">
                      <i data-lucide="${isMasked ? 'eye' : 'eye-off'}" class="w-3.5 h-3.5"></i>
                    </button>
                  </td>
                  <td class="p-3 text-slate-500">${cred.expiresAt}</td>
                  <td class="p-3">${statusBadge}</td>
                  <td class="p-3 text-center font-sans">
                    <div class="flex items-center justify-center gap-2">
                      <button class="rotate-key-btn px-2 py-1 bg-brand-600/10 text-brand-600 dark:text-brand-400 hover:bg-brand-600 hover:text-white rounded-lg text-[9px] font-bold transition-all flex items-center gap-1" data-id="${cred.keyId}">
                        <i data-lucide="rotate-cw" class="w-3 h-3"></i>
                        <span>${isAr ? 'تدوير (Rotate)' : 'Rotate'}</span>
                      </button>
                      <button class="toggle-key-status-btn p-1 text-slate-400 hover:text-danger rounded" data-id="${cred.keyId}">
                        <i data-lucide="${cred.status === 'active' ? 'ban' : 'check-circle'}" class="w-4 h-4" title="${isAr ? 'تعطيل / تفعيل' : 'Block / Active'}"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Bind Generate Key button
  document.getElementById("pos-generate-api-key-btn")?.addEventListener("click", () => {
    const appName = prompt(isAr ? "يرجى إدخال اسم التطبيق / العميل المستهدف:" : "Enter Target Application / Client name:", "Sales POS Tablet Branch");
    if (!appName) return;

    const newKey = {
      keyId: `api_key_${credentials.length + 101}`,
      name: appName,
      publicKey: `pk_agrivet_live_${Math.random().toString(36).substring(2, 11)}`,
      secretKey: `sk_agrivet_live_secret_${Math.random().toString(36).substring(2, 15)}`,
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: "active"
    };

    // Audit key creation
    const auditLogs = state.auditLogs || [];
    const auditEntry = {
      AuditId: auditLogs.length + 10001,
      UserId: state.currentUser.UserId,
      EntityName: "API_KEYS",
      Action: "CREATE",
      IPAddress: "127.0.0.1",
      CreatedAt: new Date().toISOString(),
      Description: `توليد زوج مفاتيح برمجي جديد (API Key) للتطبيق: ${appName}`
    };

    stateManager.setState({
      clientApiCredentials: [...credentials, newKey],
      auditLogs: [auditEntry, ...auditLogs]
    });

    window.showToast(
      isAr ? "تم إصدار مفتاح الربط وتوليد الرمز البرمجي بنجاح!" : "New API Key issued successfully!", 
      "success"
    );

    renderApiTab(container, isAr);
    if (window.lucide) window.lucide.createIcons();
  });

  // Bind Secret Key visibility toggle
  container.querySelectorAll(".toggle-secret-visibility-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      showKeys[id] = !showKeys[id];
      renderApiTab(container, isAr);
      if (window.lucide) window.lucide.createIcons();
    });
  });

  // Bind key rotation trigger
  container.querySelectorAll(".rotate-key-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const cred = credentials.find(x => x.keyId === id);
      if (!cred) return;

      if (confirm(isAr 
        ? `هل أنت متأكد من رغبتك في تدوير (Rotate) الرموز للمفتاح [${cred.name}]؟ سيتم فوراً إبطال الرمز السري القديم.` 
        : `Are you sure you want to rotate keys for [${cred.name}]? The old secret key will be permanently invalidated.`)) {
        
        const updated = credentials.map(c => {
          if (c.keyId === id) {
            return {
              ...c,
              secretKey: `sk_agrivet_live_secret_${Math.random().toString(36).substring(2, 15)}`,
              expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
            };
          }
          return c;
        });

        // Audit Log Entry
        const auditLogs = state.auditLogs || [];
        const auditEntry = {
          AuditId: auditLogs.length + 10001,
          UserId: state.currentUser.UserId,
          EntityName: "API_KEYS",
          Action: "ROTATE",
          IPAddress: "127.0.0.1",
          CreatedAt: new Date().toISOString(),
          Description: `تدوير وتحديث الرمز السري البرمجي للعميل: ${cred.name}`
        };

        stateManager.setState({
          clientApiCredentials: updated,
          auditLogs: [auditEntry, ...auditLogs]
        });

        window.showToast(
          isAr ? "تم تدوير المفتاح وتجديد الرمز السري بنجاح!" : "Secret key rotated successfully!", 
          "success"
        );

        renderApiTab(container, isAr);
        if (window.lucide) window.lucide.createIcons();
      }
    });
  });

  // Bind key status toggle
  container.querySelectorAll(".toggle-key-status-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const updated = credentials.map(c => {
        if (c.keyId === id) {
          const newStatus = c.status === 'active' ? 'blocked' : 'active';
          
          // Audit Log
          const auditLogs = state.auditLogs || [];
          const auditEntry = {
            AuditId: auditLogs.length + 10001,
            UserId: state.currentUser.UserId,
            EntityName: "API_KEYS",
            Action: "STATUS_TOGGLE",
            IPAddress: "127.0.0.1",
            CreatedAt: new Date().toISOString(),
            Description: `تعديل حالة الوصول لمفتاح الربط الخاص بـ ${c.name} إلى: ${newStatus}`
          };
          stateManager.setState({ auditLogs: [auditEntry, ...auditLogs] });

          return { ...c, status: newStatus };
        }
        return c;
      });

      stateManager.setState({ clientApiCredentials: updated });
      renderApiTab(container, isAr);
      if (window.lucide) window.lucide.createIcons();
    });
  });
}

/* =========================================================================
   4. Transaction Monitoring Tab
   ========================================================================= */
function renderTransactionsTab(container, isAr) {
  const state = stateManager.getState();
  const txns = state.paymentTransactions || [];

  container.innerHTML = `
    <!-- Search and Filter Panel -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 select-none">
      <div class="relative flex-1 max-w-sm">
        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
          <i data-lucide="search" class="w-4 h-4"></i>
        </span>
        <input 
          id="txn-search-input" 
          type="text" 
          placeholder="${isAr ? 'ابحث برقم المعاملة أو اسم العميل...' : 'Search by Transaction ID or Customer...'}" 
          class="w-full pl-4 pr-10 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none"
        >
      </div>

      <div class="flex items-center gap-3">
        <select id="txn-status-filter" class="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-darkbg-900 border border-gray-200 dark:border-darkbg-700/60 text-slate-700 dark:text-gray-200 focus:outline-none">
          <option value="">${isAr ? 'كافة حالات السداد' : 'All Statuses'}</option>
          <option value="success">${isAr ? 'ناجحة (Success)' : 'Success'}</option>
          <option value="failed">${isAr ? 'فاشلة (Failed)' : 'Failed'}</option>
          <option value="pending">${isAr ? 'معلقة (Pending)' : 'Pending'}</option>
          <option value="refunded">${isAr ? 'مستردة (Refunded)' : 'Refunded'}</option>
        </select>

        <button id="txn-export-csv-btn" class="px-4 py-2 border border-brand-500/20 text-brand-600 dark:text-brand-400 hover:bg-brand-500/10 rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors">
          <i data-lucide="download" class="w-4 h-4"></i>
          <span>${isAr ? 'تصدير البيانات CSV' : 'Export CSV'}</span>
        </button>
      </div>
    </div>

    <!-- Transactions Table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'رقم المعاملة' : 'Transaction ID'}</th>
              <th class="p-3.5">${isAr ? 'العميل المزارع' : 'Customer Name'}</th>
              <th class="p-3.5">${isAr ? 'المبلغ المحصل' : 'Amount'}</th>
              <th class="p-3.5">${isAr ? 'بوابة السداد' : 'Gateway'}</th>
              <th class="p-3.5">${isAr ? 'المرجع البنكي' : 'Bank Reference'}</th>
              <th class="p-3.5">${isAr ? 'تاريخ العملية' : 'Transaction Date'}</th>
              <th class="p-3.5">${isAr ? 'حالة السداد' : 'Payment Status'}</th>
            </tr>
          </thead>
          <tbody id="txn-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50"></tbody>
        </table>
      </div>
    </div>
  `;

  // Draw table function
  const drawTxnsTable = () => {
    const tableBody = document.getElementById("txn-table-body");
    if (!tableBody) return;

    const query = document.getElementById("txn-search-input")?.value.toLowerCase().trim() || "";
    const filterStatus = document.getElementById("txn-status-filter")?.value || "";

    const filtered = txns.filter(t => {
      const matchesSearch = t.id.toLowerCase().includes(query) || t.customer.toLowerCase().includes(query);
      const matchesStatus = filterStatus === "" ? true : t.status === filterStatus;
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" class="p-8 text-center text-slate-400">${isAr ? 'لا توجد معاملات سداد متطابقة.' : 'No transactions matched.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(t => {
      let statusText = t.status.toUpperCase();
      let statusClass = "bg-slate-100 text-slate-400";
      if (t.status === 'success') { statusText = isAr ? "ناجحة" : "Success"; statusClass = "bg-success/10 text-success"; }
      else if (t.status === 'failed') { statusText = isAr ? "فاشلة" : "Failed"; statusClass = "bg-danger/10 text-danger"; }
      else if (t.status === 'pending') { statusText = isAr ? "معلقة" : "Pending"; statusClass = "bg-warning/10 text-warning"; }
      else if (t.status === 'refunded') { statusText = isAr ? "مستردة" : "Refunded"; statusClass = "bg-info/10 text-info"; }

      return `
        <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
          <td class="p-3 font-bold font-mono text-[10px] text-brand-600 dark:text-brand-400">#${t.id}</td>
          <td class="p-3 font-semibold text-slate-800 dark:text-gray-100">${t.customer}</td>
          <td class="p-3 font-mono font-bold text-slate-900 dark:text-white">${t.amount.toLocaleString()} ${t.currency}</td>
          <td class="p-3 font-sans"><span class="px-1.5 py-0.5 bg-slate-100 dark:bg-darkbg-700 rounded text-[9px] font-bold font-mono">${t.gateway}</span></td>
          <td class="p-3 font-mono text-[10px] text-slate-400">${t.ref}</td>
          <td class="p-3 font-mono text-[10px] text-slate-500">${t.date}</td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
            ${t.error ? `<span class="block text-[8px] text-danger mt-0.5 font-mono">${t.error}</span>` : ''}
          </td>
        </tr>
      `;
    }).join("");
  };

  // Bind Events
  document.getElementById("txn-search-input")?.addEventListener("input", drawTxnsTable);
  document.getElementById("txn-status-filter")?.addEventListener("change", drawTxnsTable);
  
  document.getElementById("txn-export-csv-btn")?.addEventListener("click", () => {
    alert(isAr 
      ? "تصدير البيانات محاكاة: تم تحميل ملف سجل عمليات المدفوعات بنجاح (CSV)!" 
      : "Simulated Export: Transaction settling logs downloaded successfully!");
  });

  drawTxnsTable();
}

/* =========================================================================
   5. Webhook Logs & Retry Center Tab
   ========================================================================= */
function renderWebhooksTab(container, isAr) {
  const state = stateManager.getState();
  const logs = state.webhookLogs || [];

  container.innerHTML = `
    <!-- Top actions bar -->
    <div class="glass-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 select-none">
      <div>
        <h3 class="text-xs font-bold text-slate-800 dark:text-gray-100">${isAr ? 'سجلات استلام وإعادة إرسال الويب هوك (Webhook Logs & Retry Queue)' : 'Webhook Logs & Retry Queue'}</h3>
        <p class="text-[10px] text-slate-400 mt-0.5">${isAr ? 'مراقبة إشعارات الدفع الواردة من بوابات الكريمي وجيب ون كاش، وإعادة المحاولة التلقائية للفاشل.' : 'Monitor incoming IPN callbacks, verify payloads, and manage webhook retry and error queues.'}</p>
      </div>

      <button id="webhook-retry-all-btn" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors">
        <i data-lucide="refresh-cw" class="w-4 h-4"></i>
        <span>${isAr ? 'إعادة معالجة كافة المعلقين (Retry All)' : 'Retry All Queued'}</span>
      </button>
    </div>

    <!-- Webhook Event list table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right rtl:text-right ltr:text-left text-xs">
          <thead>
            <tr class="border-b border-gray-100 dark:border-darkbg-700 text-slate-400 font-semibold bg-slate-50/50 dark:bg-darkbg-900/10">
              <th class="p-3.5">${isAr ? 'معرف الويب هوك' : 'Webhook ID'}</th>
              <th class="p-3.5">${isAr ? 'وقت التلقي' : 'Received Time'}</th>
              <th class="p-3.5">${isAr ? 'المصدر' : 'Source'}</th>
              <th class="p-3.5">${isAr ? 'نوع الحدث (Event)' : 'Event Type'}</th>
              <th class="p-3.5">${isAr ? 'محتوى الرسالة (Payload)' : 'Payload JSON'}</th>
              <th class="p-3.5 text-center">${isAr ? 'المحاولات' : 'Retries'}</th>
              <th class="p-3.5">${isAr ? 'حالة التوصيل' : 'Status'}</th>
            </tr>
          </thead>
          <tbody id="webhook-table-body" class="divide-y divide-gray-100 dark:divide-darkbg-700/50 font-mono text-[10px]">
            ${logs.map(log => {
              let statusText = log.status.toUpperCase();
              let statusClass = "bg-slate-100 text-slate-400";
              if (log.status === 'processed') { statusText = isAr ? "تمت معالجته" : "Processed"; statusClass = "bg-success/10 text-success"; }
              else if (log.status === 'retrying') { statusText = isAr ? "إعادة محاولة" : "Retrying"; statusClass = "bg-warning/10 text-warning animate-pulse"; }
              else if (log.status === 'failed_queue') { statusText = isAr ? "فشل طابور التوصيل" : "Failed Queue"; statusClass = "bg-danger/10 text-danger"; }

              return `
                <tr class="hover:bg-slate-50 dark:hover:bg-darkbg-700/30 text-slate-700 dark:text-gray-300">
                  <td class="p-3 text-brand-600 dark:text-brand-400 font-bold">#${log.id}</td>
                  <td class="p-3 text-slate-500">${log.timestamp}</td>
                  <td class="p-3 font-sans font-semibold">${log.gateway}</td>
                  <td class="p-3 text-slate-800 dark:text-gray-200 font-bold">${log.event}</td>
                  <td class="p-3 max-w-xs truncate" title="${log.payload}">${log.payload}</td>
                  <td class="p-3 text-center font-bold text-slate-800 dark:text-gray-100">${log.retryCount}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusClass}">${statusText}</span>
                    ${log.error ? `<span class="block text-[8px] text-danger mt-0.5">${log.error}</span>` : ''}
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Bind Retry All button
  document.getElementById("webhook-retry-all-btn")?.addEventListener("click", () => {
    const spinner = document.querySelector("#webhook-retry-all-btn i");
    spinner?.classList.add("animate-spin");
    document.getElementById("webhook-retry-all-btn").disabled = true;

    setTimeout(() => {
      // Set all retrying and failed_queue webhooks to processed
      const updatedLogs = logs.map(l => {
        if (l.status === 'retrying' || l.status === 'failed_queue') {
          return { ...l, status: "processed", retryCount: l.retryCount + 1, error: null };
        }
        return l;
      });

      // Audit logs
      const auditLogs = state.auditLogs || [];
      const auditEntry = {
        AuditId: auditLogs.length + 10001,
        UserId: state.currentUser.UserId,
        EntityName: "Webhooks",
        Action: "FORCE_RETRY_QUEUE",
        IPAddress: "127.0.0.1",
        CreatedAt: new Date().toISOString(),
        Description: "إعادة محاولة معالجة إشعارات الويب هوك المتراكمة قسراً وتسوية المعاملات العالقة."
      };

      stateManager.setState({
        webhookLogs: updatedLogs,
        auditLogs: [auditEntry, ...auditLogs]
      });

      window.showToast(
        isAr ? "تم إجبار فحص طوابير الويب هوك بنجاح وتسوية المدفوعات العالقة!" : "Webhook queues processed! Active transactions settled successfully.", 
        "success"
      );

      spinner?.classList.remove("animate-spin");
      document.getElementById("webhook-retry-all-btn").disabled = false;
      renderWebhooksTab(container, isAr);
      if (window.lucide) window.lucide.createIcons();
    }, 1500);
  });
}
