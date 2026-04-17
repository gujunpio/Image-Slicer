const uploadArea = document.getElementById('uploadArea');
const imageInput = document.getElementById('imageInput');
const controlsSection = document.getElementById('controlsSection');
const previewSection = document.getElementById('previewSection');
const sliceBtn = document.getElementById('sliceBtn');
const downloadAllBtn = document.getElementById('downloadAllBtn');
const resultsGrid = document.getElementById('resultsGrid');
const columnsInput = document.getElementById('columns');
const rowsInput = document.getElementById('rows');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let originalImage = null;
let slicedImages = [];
let currentFilename = 'storyboard';

// Handle Drag and Drop
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    uploadArea.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

['dragenter', 'dragover'].forEach(eventName => {
    uploadArea.addEventListener(eventName, () => uploadArea.classList.add('dragover'), false);
});

['dragleave', 'drop'].forEach(eventName => {
    uploadArea.addEventListener(eventName, () => uploadArea.classList.remove('dragover'), false);
});

uploadArea.addEventListener('drop', (e) => {
    let dt = e.dataTransfer;
    let files = dt.files;
    handleFiles(files);
});

// Handle Click
uploadArea.addEventListener('click', () => {
    imageInput.click();
});

imageInput.addEventListener('change', function() {
    handleFiles(this.files);
});

function handleFiles(files) {
    if (files.length > 0) {
        const file = files[0];
        if (!file.type.match('image.*')) return;
        
        currentFilename = file.name.replace(/\.[^/.]+$/, ""); // strip extension
        
        const reader = new FileReader();
        reader.onload = (e) => {
            originalImage = new Image();
            originalImage.onload = () => {
                // Show controls once image is loaded
                controlsSection.classList.remove('hide');
                // Auto slice if previously sliced
                previewSection.classList.add('hide');
            };
            originalImage.src = e.target.result;
            
            // Show background image in upload area
            uploadArea.style.backgroundImage = `linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.8)), url(${e.target.result})`;
            uploadArea.style.backgroundSize = 'cover';
            uploadArea.style.backgroundPosition = 'center';
            uploadArea.querySelector('.upload-content p').innerHTML = `Loaded: <span class="highlight">${file.name}</span><br>Click or drag to change`;
        };
        reader.readAsDataURL(file);
    }
}

// Handle Slicing
sliceBtn.addEventListener('click', () => {
    if (!originalImage) return;
    
    // Animate button
    sliceBtn.style.transform = 'scale(0.95)';
    setTimeout(() => sliceBtn.style.transform = '', 150);
    
    const cols = parseInt(columnsInput.value);
    const rows = parseInt(rowsInput.value);
    
    if (cols < 1 || rows < 1) {
        alert('Grid numbers must be at least 1.');
        return;
    }
    
    processSlicing(cols, rows);
});

function processSlicing(cols, rows) {
    slicedImages = [];
    resultsGrid.innerHTML = '';
    
    const width = originalImage.width;
    const height = originalImage.height;
    
    const sliceWidth = width / cols;
    const sliceHeight = height / rows;
    
    // Set grid layout CSS dynamically
    resultsGrid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    
    // Canvas sizing for the slice
    canvas.width = sliceWidth;
    canvas.height = sliceHeight;
    
    let index = 1;
    
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            ctx.clearRect(0, 0, sliceWidth, sliceHeight);
            
            // Draw section of image onto canvas
            ctx.drawImage(
                originalImage, 
                x * sliceWidth, y * sliceHeight, sliceWidth, sliceHeight, // Source
                0, 0, sliceWidth, sliceHeight // Destination
            );
            
            const dataURL = canvas.toDataURL('image/png');
            slicedImages.push({
                data: dataURL.split(',')[1], // Just base64 for Zip later
                name: `${index}.png`
            });
            
            const imgEl = document.createElement('img');
            imgEl.src = dataURL;
            imgEl.className = 'result-item';
            imgEl.title = `Click to download ${index}.png`;
            
            let filename = `${index}.png`;
            imgEl.addEventListener('click', () => {
                saveAs(dataURL, filename);
            });
            
            resultsGrid.appendChild(imgEl);
            index++;
        }
    }
    
    previewSection.classList.remove('hide');
}

// Handle Download All
downloadAllBtn.addEventListener('click', () => {
    if (slicedImages.length === 0) return;
    
    const originalText = downloadAllBtn.innerHTML;
    downloadAllBtn.innerHTML = 'Zipping...';
    
    const zip = new JSZip();
    
    slicedImages.forEach(img => {
        zip.file(img.name, img.data, {base64: true});
    });
    
    zip.generateAsync({type: "blob"}).then(function(content) {
        saveAs(content, `slices.zip`);
        downloadAllBtn.innerHTML = originalText;
    });
});
