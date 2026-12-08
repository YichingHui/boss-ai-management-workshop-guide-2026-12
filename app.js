'use strict';

const isMobile = /iPhone|iPad|iPod|Android|MicroMessenger/i.test(navigator.userAgent)
  || (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

if (!isMobile) {
  const route = new URL('https://ditu.amap.com/dir');
  route.search = new URLSearchParams({
    type: 'car',
    policy: '1',
    'to[lnglat]': '106.57512098550795,29.629037755316023',
    'to[name]': '重庆意心会教育咨询有限公司',
    src: 'yixinhui',
    callnative: '0',
    innersrc: 'uriapi'
  });
  document.querySelectorAll('[data-venue-nav]').forEach(link => { link.href = route.href; });
}

const toast = document.getElementById('toast');
let toastTimer;

function announce(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 3000);
}

function copyWithSelection(value) {
  const input = document.createElement('textarea');
  input.value = value;
  input.readOnly = true;
  input.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0';
  const focused = document.activeElement;
  document.body.append(input);
  input.select();
  input.setSelectionRange(0, value.length);
  try {
    return document.execCommand('copy');
  } finally {
    input.remove();
    focused?.focus({ preventScroll: true });
  }
}

document.querySelectorAll('[data-copy]').forEach(button => {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      announce(button.dataset.copyLabel + '已复制');
      return;
    } catch {
      // WeChat or an older browser may block the Clipboard API.
    }
    try {
      if (copyWithSelection(value)) {
        announce(button.dataset.copyLabel + '已复制');
        return;
      }
    } catch {
      // The prompt leaves the original value available for manual copying.
    }
    window.prompt('请长按或选中下方内容复制', value);
  });
});

const imageDialog = document.getElementById('image-dialog');
if (typeof imageDialog.showModal === 'function') {
  const photo = document.getElementById('guide-full-image');
  const title = document.getElementById('image-title');
  let imageOpener;

  document.querySelectorAll('[data-image-title]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      imageOpener = link;
      title.textContent = link.dataset.imageTitle;
      photo.alt = link.dataset.imageTitle;
      photo.src = link.href;
      imageDialog.showModal();
    });
  });
  imageDialog.addEventListener('close', () => imageOpener?.focus({ preventScroll: true }));
}
