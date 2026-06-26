/* Reusable Dialogs Component - provides alert, confirm, prompt with focus trap and RTL support */
(function () {
  function createContainer() {
    let c = document.getElementById('app-dialogs-root');
    if (c) return c;
    c = document.createElement('div');
    c.id = 'app-dialogs-root';
    document.body.appendChild(c);
    return c;
  }

  function buildDialogHtml({ title, message, variant = 'info', input, placeholder, defaultValue, isAr }) {
    const dir = isAr ? 'rtl' : 'ltr';
    return `
      <div class="custom-dialog-backdrop fixed inset-0 flex items-center justify-center z-50 bg-black/40">
        <div class="custom-dialog w-full max-w-lg rounded-2xl bg-white dark:bg-darkbg-800 shadow-2xl border border-gray-100 dark:border-darkbg-700 p-4" dir="${dir}" role="dialog" aria-modal="true">
          <div class="flex items-start justify-between gap-3">
            <div class="flex-1">
              <h3 class="text-sm font-bold text-slate-800 dark:text-gray-100">${title || ''}</h3>
              <div class="text-xs text-slate-600 dark:text-gray-300 mt-2">${message || ''}</div>
            </div>
            <div class="flex-shrink-0">
              <span class="inline-block px-2 py-1 text-[11px] rounded ${variantClass(variant)}">${variantLabel(variant, isAr)}</span>
            </div>
          </div>
          ${input ? `<div class="mt-3"><input id="dialog-input" class="form-input w-full" placeholder="${placeholder||''}" value="${defaultValue||''}"></div>` : ''}
          <div class="mt-4 flex items-center justify-end gap-2">
            <button id="dialog-cancel" class="px-4 py-2 bg-slate-100 dark:bg-darkbg-700 rounded-xl">${isAr ? 'إلغاء' : 'Cancel'}</button>
            <button id="dialog-confirm" class="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold">${isAr ? 'موافق' : 'OK'}</button>
          </div>
        </div>
      </div>
    `;
  }

  function variantClass(v) {
    switch(v) {
      case 'success': return 'bg-success/10 text-success';
      case 'error': return 'bg-danger/10 text-danger';
      case 'warning': return 'bg-warning/10 text-warning';
      default: return 'bg-info/10 text-info';
    }
  }

  function variantLabel(v, isAr) {
    if (v === 'success') return isAr ? 'نجاح' : 'Success';
    if (v === 'error') return isAr ? 'خطأ' : 'Error';
    if (v === 'warning') return isAr ? 'تحذير' : 'Warning';
    return isAr ? 'معلومات' : 'Info';
  }

  function trapFocus(modalEl) {
    const focusable = modalEl.querySelectorAll('a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length -1];
    function keyHandler(e) {
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    }
    modalEl.addEventListener('keydown', keyHandler);
    return () => modalEl.removeEventListener('keydown', keyHandler);
  }

  function showDialog(opts={}) {
    return new Promise((resolve) => {
      const container = createContainer();
      container.innerHTML = buildDialogHtml(opts);
      const backdrop = container.querySelector('.custom-dialog-backdrop');
      const dialog = container.querySelector('.custom-dialog');
      const confirmBtn = container.querySelector('#dialog-confirm');
      const cancelBtn = container.querySelector('#dialog-cancel');
      const inputEl = container.querySelector('#dialog-input');

      const cleanupFocusTrap = trapFocus(dialog);

      function close(res) {
        cleanupFocusTrap();
        container.innerHTML = '';
        resolve(res);
      }

      confirmBtn.addEventListener('click', () => {
        if (inputEl) close(inputEl.value);
        else close(true);
      });
      cancelBtn.addEventListener('click', () => close(false));

      // keyboard
      dialog.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.preventDefault(); close(false);
        } else if (e.key === 'Enter') {
          // avoid triggering on multiline inputs
          if (document.activeElement && document.activeElement.tagName !== 'TEXTAREA') {
            e.preventDefault();
            if (inputEl) close(inputEl.value);
            else close(true);
          }
        }
      });

      // initial focus
      setTimeout(() => {
        if (inputEl) inputEl.focus();
        else confirmBtn.focus();
      }, 20);
    });
  }

  // Public helpers
  window.Dialogs = {
    alert: (message, variant='info', title) => showDialog({ message, variant, title, input: false, isAr: document.documentElement.getAttribute('lang') === 'ar' }),
    confirm: (message, title) => showDialog({ message, variant: 'warning', title, input: false, isAr: document.documentElement.getAttribute('lang') === 'ar' }),
    prompt: (message, placeholder='', defaultValue='') => showDialog({ message, variant: 'info', input: true, placeholder, defaultValue, isAr: document.documentElement.getAttribute('lang') === 'ar' })
  };

})();

export default window.Dialogs;
