function openOrderForm(buttonEl) {
  const serviceName = buttonEl?.dataset?.service || 'طلب خدمة المحاسبة';
  const container = document.getElementById('order-form-container');
  const titleEl = document.getElementById('form-title');
  const hiddenService = document.getElementById('selectedService');

  if (!container) return;

  if (titleEl) titleEl.textContent = serviceName;
  if (hiddenService) hiddenService.value = serviceName;

  container.style.display = 'block';
  container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function backToSelection() {
  const container = document.getElementById('order-form-container');
  if (!container) return;

  container.style.display = 'none';
  document.getElementById('orders')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.addEventListener('DOMContentLoaded', () => {
  const fileInput = document.getElementById('file-input');
  const filesList = document.getElementById('files-list');
  const filesCount = document.getElementById('files-count');
  const uploadedFilesBox = document.getElementById('uploaded-files');

  fileInput?.addEventListener('change', () => {
    const files = Array.from(fileInput.files || []);
    if (!uploadedFilesBox) return;

    if (!files.length) {
      uploadedFilesBox.style.display = 'none';
      return;
    }

    uploadedFilesBox.style.display = 'block';
    filesCount.textContent = `${files.length} ملف`;
    filesList.innerHTML = files
      .map(f => `<div class="file-item"><div class="file-info"><div class="file-name">${f.name}</div><div class="file-size">${(f.size / 1024 / 1024).toFixed(2)} MB</div></div></div>`)
      .join('');
  });
});

function handleOrderForm(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target).entries());
  alert(`تم استلام طلبك (${data.selectedService || 'طلب خدمة'}) بنجاح!`);
  event.target.reset();
  const uploadedFilesBox = document.getElementById('uploaded-files');
  if (uploadedFilesBox) uploadedFilesBox.style.display = 'none';
  backToSelection();
}

document.getElementById('upload-trigger-btn')?.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  document.getElementById('file-input')?.click();
});
