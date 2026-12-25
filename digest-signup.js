/* Hōlus Digest sign-up: posts to the same Google Apps Script as the contact form.
   Stays hidden until CONTACT.digestSignup is true (after the updated script is deployed). */
(function () {
  function init() {
    var url = String((window.CONTACT && window.CONTACT.appsScriptUrl) || '').trim();
    var preview = /[?&]signup-preview\b/.test(location.search);
    if (preview) {
      document.querySelectorAll('[data-digest-join]').forEach(function (box) {
        var form = box.querySelector('form'), status = box.querySelector('[data-dj-status]');
        box.hidden = false;
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          if (!form.reportValidity()) return;
          form.hidden = true;
          status.textContent = 'You’re in. Check your inbox for a welcome email. (Preview: nothing was sent.)';
        });
      });
      return;
    }
    if (!(window.CONTACT && window.CONTACT.digestSignup) || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) return;
    document.querySelectorAll('[data-digest-join]').forEach(function (box) {
      var form = box.querySelector('form'), status = box.querySelector('[data-dj-status]'), btn = form.querySelector('button');
      box.hidden = false;
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        btn.disabled = true; status.textContent = 'Signing you up…';
        fetch(url, { method: 'POST', body: new URLSearchParams(new FormData(form)) })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (!res.ok) throw new Error(res.error || 'Not accepted');
            form.hidden = true;
            status.textContent = 'You’re in. Check your inbox for a welcome email.';
          })
          .catch(function () { btn.disabled = false; status.textContent = 'Something went wrong. Please try again, or email hello@holus.ca.'; });
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
