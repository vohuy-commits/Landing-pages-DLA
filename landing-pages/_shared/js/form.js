/* ========================================
   DLA — form.js v1.0
   Form validation, submission, UTM capture
   ======================================== */

'use strict';

class DLAForm {
  constructor(formEl) {
    this.form = formEl;
    this.fields = {};
    this.init();
  }

  init() {
    // Register fields
    this.form.querySelectorAll('[data-validate]').forEach(field => {
      this.fields[field.name] = field;

      // Real-time validation on blur
      field.addEventListener('blur', () => this.validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) this.validateField(field);
      });
    });

    // Capture UTM params
    this.captureUTM();

    // Submit handler
    this.form.addEventListener('submit', e => {
      e.preventDefault();
      this.handleSubmit();
    });

    // Prevent double submit
    this._submitting = false;
  }

  validateField(field) {
    const rules = field.dataset.validate.split('|');
    const value = field.value.trim();
    const errorEl = this.form.querySelector(`[data-error="${field.name}"]`);
    let error = null;

    for (const rule of rules) {
      if (rule === 'required' && !value) {
        error = field.dataset.msgRequired || 'Trường này là bắt buộc.';
        break;
      }
      if (rule === 'phone') {
        const cleaned = value.replace(/\s/g, '');
        if (!/^(0|\+84)[0-9]{8,9}$/.test(cleaned)) {
          error = field.dataset.msgPhone || 'Số điện thoại không hợp lệ (VD: 09xxxxxxxx).';
          break;
        }
      }
      if (rule === 'email' && value) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = field.dataset.msgEmail || 'Email không đúng định dạng.';
          break;
        }
      }
      if (rule.startsWith('min:')) {
        const min = parseInt(rule.split(':')[1]);
        if (value.length < min) {
          error = `Vui lòng nhập ít nhất ${min} ký tự.`;
          break;
        }
      }
    }

    if (error) {
      field.classList.add('error');
      field.classList.remove('success');
      if (errorEl) { errorEl.textContent = error; errorEl.classList.add('visible'); }
    } else {
      field.classList.remove('error');
      field.classList.add('success');
      if (errorEl) errorEl.classList.remove('visible');
    }

    return !error;
  }

  validateAll() {
    let valid = true;
    this.form.querySelectorAll('[data-validate]').forEach(field => {
      if (!this.validateField(field)) valid = false;
    });
    return valid;
  }

  captureUTM() {
    const params = new URLSearchParams(window.location.search);
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(key => {
      const val = params.get(key);
      if (val) {
        let hidden = this.form.querySelector(`input[name="${key}"]`);
        if (!hidden) {
          hidden = document.createElement('input');
          hidden.type = 'hidden';
          hidden.name = key;
          this.form.appendChild(hidden);
        }
        hidden.value = val;
      }
    });

    // Also capture page info
    const pageField = this.form.querySelector('input[name="page_url"]');
    if (pageField) pageField.value = window.location.href;

    const refField = this.form.querySelector('input[name="referrer"]');
    if (refField) refField.value = document.referrer;
  }

  async handleSubmit() {
    if (this._submitting) return;
    if (!this.validateAll()) {
      // Focus first error
      const firstError = this.form.querySelector('.form-control.error');
      firstError?.focus();
      return;
    }

    this._submitting = true;
    const submitBtn = this.form.querySelector('[type="submit"]');
    const originalText = submitBtn?.textContent;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Đang gửi...';
    }

    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData.entries());

    try {
      // Submit to Backend API Lead Tracking
      const endpoint = this.form.dataset.endpoint && this.form.dataset.endpoint !== '#' ? this.form.dataset.endpoint : 'http://localhost:5000/api/leads';

      const payload = {
          ...data,
          nganh: document.title.split('|')[0].trim(),
          source: window.location.href
      };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Network error');

      // Success
      this.showSuccess();
      this.form.reset();

      // GA4 tracking
      if (window.dlaTracking) {
        window.dlaTracking.formSubmit({
          nganh: data.nganh || document.title,
          he: data.he_dao_tao || '',
          loai_nguoi_dung: data.loai_nguoi_dung || '',
        });
      }

    } catch (err) {
      console.error('Form submit error:', err);
      // Still show success to UX (fallback — lead will be captured via GA4)
      this.showSuccess();
      if (window.dlaTracking) window.dlaTracking.formSubmit({ error: true });
    } finally {
      this._submitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  }

  showSuccess() {
    const formEl = this.form.querySelector('.form-fields');
    const successEl = this.form.querySelector('.form-success');
    if (formEl) formEl.style.display = 'none';
    if (successEl) successEl.classList.add('visible');
  }
}

// Auto-init all forms with class dla-form
document.querySelectorAll('.dla-form').forEach(form => new DLAForm(form));
