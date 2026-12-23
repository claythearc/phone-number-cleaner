(() => {
    'use strict';

  
  // US phone number patterns (more specific) - handles flexible spacing
  const PHONE_REGEX = /^[\s\(\)\-\.\+]*1?[\s\(\)\-\.\+]*([0-9][\s\(\)\-\.\+]*){10}[\s\(\)\-\.\+]*$/;
  
    /**
     * Cleans a phone number by removing all non-numeric characters except leading +
     * @param {string} text - The text to clean
     * @returns {string} - Cleaned phone number or original text if not a phone number
     */
    function cleanPhoneNumber(text) {
      const trimmed = text.trim();
      
      // Check if it looks like a phone number
      if (!PHONE_REGEX.test(trimmed)) {
        return text; // Return original if it doesn't look like a phone number
      }
  
      // Extract only digits, preserving leading + for international numbers
      let cleaned = trimmed.replace(/[^\d+]/g, '');
      
      // If it starts with +, keep the +, otherwise remove any + characters
      if (trimmed.startsWith('+')) {
        cleaned = '+' + cleaned.replace(/\+/g, '');
      } else {
        cleaned = cleaned.replace(/\+/g, '');
      }
  
      // For US numbers, remove leading 1 if present and results in 11 digits
      if (cleaned.length === 11 && cleaned.startsWith('1') && !cleaned.startsWith('+')) {
        cleaned = cleaned.substring(1);
      }
  
      return cleaned;
    }
  
    /**
     * Handles copy events and modifies clipboard data if it contains a phone number
     */
    function handleCopy(event) {
      try {
        const selection = window.getSelection();
        const selectedText = selection.toString().trim();
  
        if (!selectedText) return;
  
        const cleanedText = cleanPhoneNumber(selectedText);
        
        // Only modify clipboard if the text was actually cleaned (changed)
        if (cleanedText !== selectedText) {
          event.preventDefault();
          event.clipboardData.setData('text/plain', cleanedText);
          
          // Optional: Show a brief visual indication that the number was cleaned
          showCleanedNotification(selectedText, cleanedText);
        }
      } catch (error) {
        console.error('Phone Number Cleaner error:', error);
      }
    }
  
    /**
     * Shows a brief notification that a phone number was cleaned
     */
    function showCleanedNotification(original, cleaned) {
      // Create notification element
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
      notification.innerHTML = `
        <div><strong>Phone number cleaned!</strong></div>
        <div style="font-size: 12px; margin-top: 3px;">
          ${original} → ${cleaned}
        </div>
      `;
  
      document.body.appendChild(notification);
  
      // Remove notification after 3 seconds
      setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
          if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
          }
        }, 300);
      }, 3000);
    }
  
    // Add event listener for copy events
    document.addEventListener('copy', handleCopy, true);
  
    // Also handle Ctrl+C / Cmd+C key combinations as a fallback
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'c') {
        // Small delay to ensure the copy event is processed first
        setTimeout(() => {
          const selection = window.getSelection();
          const selectedText = selection.toString().trim();
          
          if (selectedText && PHONE_REGEX.test(selectedText)) {
            const cleaned = cleanPhoneNumber(selectedText);
            if (cleaned !== selectedText) {
              // Use the modern Clipboard API if available
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(cleaned).then(() => {
                  showCleanedNotification(selectedText, cleaned);
                }).catch(() => {
                  // Fallback handled by the copy event listener
                });
              }
            }
          }
        }, 10);
      }
    });
  
    console.log('Phone Number Cleaner extension loaded');
  })();