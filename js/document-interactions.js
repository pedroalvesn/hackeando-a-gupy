function updateProgress() {
    const checkboxes = document.querySelectorAll('.custom-checkbox');
    const total = checkboxes.length;
    let checkedCount = 0;

    checkboxes.forEach(cb => {
        if (cb.checked) checkedCount++;
    });

    const percentage = Math.round((checkedCount / total) * 100);
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    if (progressBar) progressBar.style.width = percentage + '%';
    if (progressText) progressText.textContent = `${checkedCount}/${total}`;
}

document.querySelectorAll('.custom-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', updateProgress);
});

updateProgress();
