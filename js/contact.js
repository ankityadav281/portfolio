/**
 * Contact Controller Module
 * Handles minimal editorial contact form validation, mailto dispatch,
 * Gmail web compose fallback, and accessible inline status feedback.
 */
function setContactStatus(statusEl, type, htmlContent) {
  if (!statusEl) return;
  statusEl.className = 'contact-status visible ' + type;
  statusEl.innerHTML = htmlContent;
}

function copyContactEmail(btnEl) {
  const email = 'ankityadav11005@gmail.com';
  const finish = () => {
    if (btnEl) {
      const prev = btnEl.textContent;
      btnEl.textContent = 'Copied!';
      setTimeout(() => {
        btnEl.textContent = prev;
      }, 2000);
    }
  };

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(email).then(finish).catch(() => {});
  } else {
    const tmp = document.createElement('textarea');
    tmp.value = email;
    tmp.style.position = 'fixed';
    tmp.style.opacity = '0';
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand('copy');
      finish();
    } catch (_) {}
    document.body.removeChild(tmp);
  }
}

function handleEditorialSubmit(event) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

  const nameEl = document.getElementById('inp-name');
  const emailEl = document.getElementById('inp-email');
  const msgEl = document.getElementById('inp-msg');
  const statusEl = document.getElementById('contact-status');

  if (!nameEl || !emailEl || !msgEl) return;

  const name = nameEl.value.trim();
  const email = emailEl.value.trim();
  const msg = msgEl.value.trim();

  [nameEl, emailEl, msgEl].forEach((el) => el.classList.remove('input-error'));

  if (!name) {
    nameEl.classList.add('input-error');
    nameEl.focus();
    setContactStatus(statusEl, 'error', 'Please enter your name.');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    emailEl.classList.add('input-error');
    emailEl.focus();
    setContactStatus(statusEl, 'error', 'Please enter a valid email address.');
    return;
  }

  if (!msg) {
    msgEl.classList.add('input-error');
    msgEl.focus();
    setContactStatus(statusEl, 'error', 'Please enter a message before sending.');
    return;
  }

  const subjectText = 'Portfolio Inquiry from ' + name;
  const bodyText = 'Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + msg;

  const subjectEncoded = encodeURIComponent(subjectText);
  const bodyEncoded = encodeURIComponent(bodyText);

  const mailtoUrl = 'mailto:ankityadav11005@gmail.com?subject=' + subjectEncoded + '&body=' + bodyEncoded;
  const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=ankityadav11005@gmail.com&su=' + subjectEncoded + '&body=' + bodyEncoded;

  // Trigger native mail client without leaving behind an empty blank tab
  const mailLink = document.createElement('a');
  mailLink.href = mailtoUrl;
  mailLink.style.display = 'none';
  document.body.appendChild(mailLink);
  mailLink.click();
  document.body.removeChild(mailLink);

  setContactStatus(
    statusEl,
    'success',
    '<span>Email draft prepared for <strong>ankityadav11005@gmail.com</strong>. Didn\'t open? </span>' +
      '<a href="' + gmailUrl + '" target="_blank" rel="noopener noreferrer" class="contact-status-link">Open in Gmail ↗</a>' +
      '<span> · </span>' +
      '<button type="button" class="contact-status-link" onclick="copyContactEmail(this)">Copy email</button>'
  );

  nameEl.value = '';
  emailEl.value = '';
  msgEl.value = '';
}

function initContactForm() {
  const inputs = ['inp-name', 'inp-email', 'inp-msg']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  inputs.forEach((el) => {
    el.addEventListener('input', () => {
      el.classList.remove('input-error');
      const statusEl = document.getElementById('contact-status');
      if (statusEl && statusEl.classList.contains('error')) {
        statusEl.className = 'contact-status';
        statusEl.textContent = '';
      }
    });
  });
}

if (typeof window !== 'undefined') {
  window.handleEditorialSubmit = handleEditorialSubmit;
  window.copyContactEmail = copyContactEmail;
  window.initContactForm = initContactForm;
}
