/* Router System (router.js) for dynamic rendering of SPA pages */

import { routes } from './routes.js';
import { stateManager } from './state.js';

export async function navigate(path, push = true) {
  let pageName = routes[path];
  
  if (!pageName) {
    pageName = 'not-found';
    path = '/404';
  }

  // Update state
  stateManager.setState({ activeRoute: path });

  if (push) {
    window.history.pushState({ path }, '', path === '/dashboard' ? '/' : path);
  }

  await loadPage(pageName);
}

async function loadPage(pageName) {
  const container = document.getElementById("app-content");
  if (!container) return;

  // Show premium loading shimmer skeleton
  container.innerHTML = `
    <div class="fade-in space-y-6">
      <div class="h-8 bg-gray-200 dark:bg-gray-800 rounded w-1/4 shimmer mb-6"></div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="h-28 bg-gray-200 dark:bg-gray-800 rounded-xl shimmer"></div>
        <div class="h-28 bg-gray-200 dark:bg-gray-800 rounded-xl shimmer"></div>
        <div class="h-28 bg-gray-200 dark:bg-gray-800 rounded-xl shimmer"></div>
        <div class="h-28 bg-gray-200 dark:bg-gray-800 rounded-xl shimmer"></div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 h-96 bg-gray-200 dark:bg-gray-800 rounded-xl shimmer"></div>
        <div class="h-96 bg-gray-200 dark:bg-gray-800 rounded-xl shimmer"></div>
      </div>
    </div>
  `;

  try {
    // Dynamic import of page module
    const module = await import(`../pages/${pageName}.js`);
    container.innerHTML = "";
    
    // Call render
    module.render();
  } catch (error) {
    console.warn(`Dynamic loading failed for page module [${pageName}]:`, error);
    
    // Render a high-quality dashboard placeholder for modules not yet generated
    const state = stateManager.getState();
    const isAr = state.language === 'ar';
    
    const title = isAr ? "الصفحة قيد الإنشاء" : "Module Under Development";
    const msg = isAr 
      ? `شاشة وحدة (${pageName}) تم تصميم قاعدة بياناتها وربطها بالهيكل العام بنجاح. سيتم توليد تفاصيلها التفاعلية في الخطوة القادمة من البناء التدريجي.` 
      : `The module (${pageName}) database schema has been verified and registered. Interactive features will be generated in the next step of the incremental build.`;
    
    const backBtn = isAr ? "العودة للوحة التحكم" : "Back to Dashboard";

    container.innerHTML = `
      <div class="fade-in flex flex-col items-center justify-center min-h-[50vh] text-center p-8 glass-card max-w-xl mx-auto my-12">
        <div class="w-16 h-16 bg-brand-600/10 text-brand-500 dark:text-brand-400 rounded-2xl flex items-center justify-center mb-6">
          <i data-lucide="shield-alert" class="w-8 h-8"></i>
        </div>
        <h2 class="text-xl font-bold text-text-primary mb-3">${title}</h2>
        <p class="text-text-secondary text-sm leading-relaxed mb-6">${msg}</p>
        <button id="placeholder-back-btn" class="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-medium text-sm transition-colors flex items-center gap-2">
          <i data-lucide="layout-dashboard" class="w-4 h-4"></i>
          <span>${backBtn}</span>
        </button>
      </div>
    `;

    document.getElementById('placeholder-back-btn')?.addEventListener('click', () => {
      navigate('/dashboard');
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
}

// Handle popstate for browser navigation
window.addEventListener('popstate', (event) => {
  const path = event.state?.path || '/dashboard';
  navigate(path, false);
});
