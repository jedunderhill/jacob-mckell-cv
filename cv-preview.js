const url = 'Jacob McKell-UofU-CV.pdf';

const pdfjsLib = window['pdfjs-dist/build/pdf'];
pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const canvas = document.getElementById('cv-canvas');
const ctx = canvas.getContext('2d');
const container = document.getElementById('cv-container');
const button = document.getElementById('toggle-cv');

let pdfLoaded = false;

button.addEventListener('click', () => {
  if (container.style.display === 'none') {
    container.style.display = 'block';
    button.textContent = 'Hide CV';

    if (!pdfLoaded) loadPDF();
  } else {
    container.style.display = 'none';
    button.textContent = 'Preview CV';
  }
});

function loadPDF() {
  pdfjsLib.getDocument(url).promise.then(pdf => {
    pdf.getPage(1).then(page => {
      const viewport = page.getViewport({ scale: 1.3 });
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      page.render({
        canvasContext: ctx,
        viewport: viewport
      });

      pdfLoaded = true;
    });
  });
}
