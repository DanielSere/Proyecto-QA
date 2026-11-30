import { Exporter } from '../exporter';
import PDFDocument from 'pdfkit'; // Requires 'pdfkit' package: npm install pdfkit

/**
 * Exporter for PDF files. Expects an array of image buffers or paths.
 */
export class PDFExporter extends Exporter<Buffer[] | string[]> {
  async generate(images: Buffer[] | string[]): Promise<Buffer> {
    this.validateData(images);

    return new Promise((resolve, reject) => {
      const doc = new PDFDocument();
      const buffers: Buffer[] = [];

      doc.on('data', (chunk) => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      images.forEach((image, index) => {
        if (index > 0) doc.addPage();
        if (typeof image === 'string') {
          doc.image(image, { fit: [500, 500], align: 'center', valign: 'center' });
        } else {
          doc.image(image, { fit: [500, 500], align: 'center', valign: 'center' });
        }
      });

      doc.end();
    });
  }

  protected validateData(images: Buffer[] | string[]): void {
    if (!Array.isArray(images) || images.length === 0) {
      throw new Error('PDFExporter requires a non-empty array of image buffers or paths.');
    }
  }
}