const copy = document.getElementById('copy');
const address = document.getElementById('address');
const status = document.getElementById('status');
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    status.textContent = 'Адрес скопирован';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Адрес выделен. Выбери «Копировать».';
  }
});
