(() => {
  'use strict';

  // A US number with optional +1 / 1 prefix and any mix of spaces, dots, dashes and parens.
  // The lookarounds stop it from matching inside a longer run of digits (IDs, account numbers).
  const PHONE_PATTERN = /(?<!\d)(?:\+?1[\s.\-]*)?\(?\d{3}\)?[\s.\-]*\d{3}[\s.\-]*\d{4}(?!\d)/g;

  // Anything longer is a block of text that happens to contain a number, not a number being copied.
  const MAX_SELECTION_LENGTH = 100;

  /**
   * Pulls the phone number out of a selection, ignoring text around it such as
   * image alt text on the left or a "(Home)" style label on the right.
   * @param {string} text
   * @returns {string|null} Digits only (with a leading + if one was selected), or null
   *   when the selection doesn't contain exactly one phone number.
   */
  function extractPhoneNumber(text) {
    if (text.length > MAX_SELECTION_LENGTH) return null;

    const matches = text.match(PHONE_PATTERN);
    if (!matches || matches.length !== 1) return null;

    const match = matches[0];
    const digits = match.replace(/\D/g, '');

    if (match.startsWith('+')) return `+${digits}`;
    return digits.length === 11 ? digits.substring(1) : digits;
  }

  function handleCopy(event) {
    try {
      const selectedText = window.getSelection().toString().trim();
      if (!selectedText) return;

      const phoneNumber = extractPhoneNumber(selectedText);
      if (phoneNumber === null) return;

      // Always take over the clipboard: the browser's own copy can include image alt
      // text that the selection string doesn't show.
      event.preventDefault();
      event.clipboardData.setData('text/plain', phoneNumber);

      if (phoneNumber !== selectedText) {
        showCleanedNotification(selectedText, phoneNumber);
      }
    } catch (error) {
      console.error('Phone Number Cleaner error:', error);
    }
  }

  function showCleanedNotification(original, cleaned) {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #4CAF50;
      color: white;
      padding: 10px 15px;
      border-radius: 5px;
      font-family: Arial, sans-serif;
      font-size: 14px;
      z-index: 999999;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
      transition: opacity 0.3s ease;
    `;

    const title = document.createElement('strong');
    title.textContent = 'Phone number cleaned!';

    const detail = document.createElement('div');
    detail.style.cssText = 'font-size: 12px; margin-top: 3px;';
    detail.textContent = `${original} → ${cleaned}`;

    notification.append(title, detail);
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.opacity = '0';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  document.addEventListener('copy', handleCopy, true);
})();
