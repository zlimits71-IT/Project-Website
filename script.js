const { jsPDF } = window.jspdf;

document.getElementById('convertBtn').addEventListener('click', convertToPDF);

function convertToPDF() {
  const imageInput = document.getElementById('imageInput');
  const pageSpread = document.getElementById('pageSpread').checked;
  const borderSize = parseInt(document.getElementById('borderSize').value, 10);
  const images = imageInput.files;

  if (images.length === 0) {
    alert('Please upload at least one image.');
    return;
  }

  const pdf = new jsPDF();
  let x = borderSize;
  let y = borderSize;

  for (let i = 0; i < images.length; i++) {
    const img = new Image();
    img.src = URL.createObjectURL(images[i]);

    img.onload = function () {
      const imgWidth = img.width;
      const imgHeight = img.height;
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const ratio = Math.min((pageWidth - 2 * borderSize) / imgWidth, (pageHeight - 2 * borderSize) / imgHeight);
      const scaledWidth = imgWidth * ratio;
      const scaledHeight = imgHeight * ratio;

      if (pageSpread && i % 2 === 1) {
        x = pageWidth / 2 + borderSize;
      } else {
        x = borderSize;
      }

      pdf.addImage(img, 'JPEG', x, y, scaledWidth, scaledHeight);

      if (pageSpread && i % 2 === 1) {
        pdf.addPage();
        y = borderSize;
      } else if (!pageSpread) {
        pdf.addPage();
        y = borderSize;
      } else {
        y += scaledHeight + borderSize;
      }

      if (i === images.length - 1) {
        pdf.save('converted.pdf');
      }
    };
  }
}

// Preview images
document.getElementById('imageInput').addEventListener('change', function (event) {
  const preview = document.getElementById('preview');
  preview.innerHTML = '';
  const files = event.target.files;

  for (let i = 0; i < files.length; i++) {
    const img = document.createElement('img');
    img.src = URL.createObjectURL(files[i]);
    preview.appendChild(img);
  }
});