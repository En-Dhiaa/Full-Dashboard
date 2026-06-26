/* Global State Management Layer (state.js) */

import { mockData } from './mock-data.js';

const defaultState = {
  currentUser: mockData.users[0],
  users: mockData.users,
  stores: mockData.stores,
  suppliers: mockData.suppliers,
  roles: mockData.roles,
  permissions: mockData.permissions,
  rolePermissions: mockData.rolePermissions,
  userSessions: mockData.userSessions,
  auditLogs: mockData.auditLogs,
  language: localStorage.getItem('erp_lang') || 'ar',
  theme: localStorage.getItem('erp_theme') || 'dark',
  activeRoute: '/dashboard',
  sidebarCollapsed: localStorage.getItem('erp_sidebar_collapsed') === 'true',
  notifications: mockData.notifications,
  dashboardKPIs: mockData.dashboardKPIs,
  products: mockData.products,
  orders: mockData.orders,
  customers: mockData.customers,
  warehouses: mockData.warehouses,
  inventory: mockData.inventory,
  tasks: mockData.tasks,
  recentJournalEntries: mockData.recentJournalEntries,
  quotations: mockData.quotations,
  salesOrders: mockData.salesOrders,
  invoices: mockData.invoices,
  salesReturns: mockData.salesReturns,
  purchaseRequests: mockData.purchaseRequests,
  purchaseOrders: mockData.purchaseOrders,
  goodsReceiving: mockData.goodsReceiving,
  vendorBills: mockData.vendorBills,
  supplierPayments: mockData.supplierPayments,
  purchaseReturns: mockData.purchaseReturns || [],
  cashTransactions: mockData.cashTransactions,
  bankTransactions: mockData.bankTransactions,
  walletBalances: mockData.walletBalances,
  shipments: mockData.shipments,
  promotions: mockData.promotions,
  aiCenter: mockData.aiCenter,
  communicationThreads: mockData.communicationThreads,
  notificationRules: mockData.notificationRules,
  notificationLogs: mockData.notificationLogs,
  apiApps: mockData.apiApps,
  apiKeys: mockData.apiKeys,
  apiWebhooks: mockData.apiWebhooks,
  apiLogs: mockData.apiLogs,
  securitySettings: mockData.securitySettings,
  sqlServerMetrics: mockData.sqlServerMetrics,
  backupHistory: mockData.backupHistory,
  pwaStats: mockData.pwaStats
};

class StateManager {
  constructor() {
    this.state = { ...defaultState };
    this.listeners = {};
  }

  getState() {
    return this.state;
  }

  // Subscribe to changes on a specific key
  subscribe(key, callback) {
    if (!this.listeners[key]) {
      this.listeners[key] = [];
    }
    this.listeners[key].push(callback);
    return () => {
      this.listeners[key] = this.listeners[key].filter(cb => cb !== callback);
    };
  }

  // Mutate state and notify subscribers
  setState(newState) {
    const prev = { ...this.state };
    this.state = { ...this.state, ...newState };

    // Find keys that changed
    for (const key in newState) {
      // Handle simple comparisons
      const hasChanged = JSON.stringify(prev[key]) !== JSON.stringify(this.state[key]);
      if (hasChanged) {
        if (this.listeners[key]) {
          this.listeners[key].forEach(callback => callback(this.state[key], prev[key]));
        }
      }
    }
  }
}

export const stateManager = new StateManager();
export default stateManager;
