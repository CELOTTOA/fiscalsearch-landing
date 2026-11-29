'use strict';

function configureInstallerDownload(page) {
  const value = page.querySelector('meta[name="fiscalsearch-installer"]')?.content?.trim();
  if (!value) return;

  let url;
  try {
    url = new URL(value);
  } catch {
    return;
  }
  if (url.protocol !== 'https:' || url.username || url.password) return;

  for (const link of page.querySelectorAll('[data-installer-link]')) {
    link.href = url.href;
    link.hidden = false;
    link.removeAttribute('aria-describedby');
  }
  for (const pending of page.querySelectorAll('[data-installer-pending]')) {
    pending.hidden = true;
  }
}

if (typeof document !== 'undefined') configureInstallerDownload(document);
if (typeof module !== 'undefined') module.exports = { configureInstallerDownload };
