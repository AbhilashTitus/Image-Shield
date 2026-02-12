const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const filePreview = document.getElementById('file-preview');
const removeFileBtn = document.getElementById('remove-file');
const scanBtn = document.getElementById('scan-btn');
const filenameSpan = document.getElementById('filename');
const filesizeSpan = document.getElementById('filesize');

// Drag and Drop Events
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, highlight, false);
});

['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, unhighlight, false);
});

function highlight(e) {
    dropZone.classList.add('drag-over');
}

function unhighlight(e) {
    dropZone.classList.remove('drag-over');
}

dropZone.addEventListener('drop', handleDrop, false);
fileInput.addEventListener('change', handleFiles, false);

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles({ target: { files: files } });
}

function handleFiles(e) {
    const files = e.target.files;
    if (files.length > 0) {
        const file = files[0];
        
        // Update UI
        dropZone.style.display = 'none';
        filePreview.style.display = 'block';
        
        filenameSpan.textContent = file.name;
        filesizeSpan.textContent = formatBytes(file.size);
    }
}

// Remove File
if (removeFileBtn) {
    removeFileBtn.addEventListener('click', () => {
        fileInput.value = '';
        dropZone.style.display = 'block';
        filePreview.style.display = 'none';
    });
}

// Format Bytes
function formatBytes(bytes, decimals = 2) {
    if (!+bytes) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

// Scan Button (Navigation Simulation)
if (scanBtn) {
    scanBtn.addEventListener('click', () => {
        scanBtn.innerHTML = '<i class="ph-bold ph-spinner ph-spin"></i> Scanning...';
        
        // Simulate processing time
        setTimeout(() => {
            window.location.href = 'results.html';
        }, 1500);
    });
}
