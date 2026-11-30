import express, { Request, Response, Router } from "express";
import multer from "multer";
import { PDFExporter } from "../models/export/pdf-exporter";
import { ExcelExporter } from "../models/export/excel-exporter";

// Configuración de multer para manejar archivos
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 10,
  },
  fileFilter: (req, file, cb) => {
    const allowedMimes = ["image/jpeg", "image/png", "image/jpg"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG and PNG images are allowed"), false);
    }
  },
});
 
export default class ExportController {
  public router: Router;
  private pdfExporter: PDFExporter;
  private excelExporter: ExcelExporter;

  constructor(
    pdfExporter: PDFExporter = new PDFExporter(),
    excelExporter: ExcelExporter = new ExcelExporter()
  ) {
    this.pdfExporter = pdfExporter;
    this.excelExporter = excelExporter;
    this.router = express.Router();
    this.registerRoutes();
  }

  private registerRoutes() {
    this.router.post("/:id/pdf", upload.array("images", 10), this.exportToPDF.bind(this));
    this.router.post("/:id/excel", this.exportToExcel.bind(this));
    this.router.post("/:id/csv", this.exportToCSV.bind(this));
  }

  // POST /exports/:id/pdf - Retorna base64
  private async exportToPDF(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const files = req.files as Express.Multer.File[];
      const { data } = req.body.kpis ;

      console.log('📥 PDF Export Request received for dataset:', id);
      console.log('📊 Files count:', files?.length || 0);
      console.log('📦 Data received:', data ? 'Yes' : 'No');

      // Validar entrada
      // if (!data) {
      //   return res.status(400).json({ 
      //     success: false,
      //     error: "data field is required for PDF export" 
      //   });
      // }

      // let exportData;
      // try {
      //   exportData = JSON.parse(data);
      // } catch (err) {
      //   return res.status(400).json({ 
      //     success: false,
      //     error: "Invalid data JSON format" 
      //   });
      // }

      // Extraer buffers de las imágenes si existen
      const imageBuffers = files ? files.map((file) => file.buffer) : [];

      // console.log('🔄 Generating PDF...');
      
      // // Generar PDF
      // const pdfBuffer = await this.pdfExporter.generate({
      //   ...exportData,
      //   images: imageBuffers
      // });


//       // Extraer buffers de las imágenes
//       const imageBuffers = files.map((file) => file.buffer);

//       // Generar PDF con las imágenes
      const pdfBuffer = await this.pdfExporter.generate(imageBuffers);

      // Convertir a base64
      const base64PDF = pdfBuffer.toString('base64');
      
      console.log('✅ PDF generated successfully, size:', base64PDF.length, 'chars in base64');

      res.json({
        success: true,
        data: base64PDF,
        filename: `dataset-${id}-report.pdf`,
        mimeType: "application/pdf",
        message: "PDF generated successfully"
      });

    } catch (err: any) {
      console.error('❌ PDF Export Error:', err);
      res.status(500).json({ 
        success: false,
        error: err.message || "Error generating PDF" 
      });
    }
  }

  // POST /exports/:id/excel - Retorna base64
  private async exportToExcel(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const exportData = req.body;

      console.log('📥 Excel Export Request received for dataset:', id);
      console.log('📦 Export data:', exportData);

      if (!exportData) {
        return res.status(400).json({ 
          success: false,
          error: "Export data is required for Excel export" 
        });
      }

      console.log('🔄 Generating Excel...');
      
      // Generar archivo Excel
      const excelBuffer = await this.excelExporter.generate(exportData);

      // Convertir a base64
      const base64Excel = excelBuffer.toString('base64');
      
      console.log('✅ Excel generated successfully, size:', base64Excel.length, 'chars in base64');

      res.json({
        success: true,
        data: base64Excel,
        filename: `dataset-${id}-report.xlsx`,
        mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        message: "Excel file generated successfully"
      });

    } catch (err: any) {
      console.error('❌ Excel Export Error:', err);
      res.status(500).json({ 
        success: false,
        error: err.message || "Error generating Excel file" 
      });
    }
  }

  // POST /exports/:id/csv - Retorna base64
  private async exportToCSV(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const exportData = req.body;

      console.log('📥 CSV Export Request received for dataset:', id);

      // Para CSV, podrías implementar un CSVExporter similar
      // Por ahora simulamos la respuesta
      const csvContent = "id,name,value\n1,Example,100\n2,Test,200";
      const base64CSV = Buffer.from(csvContent).toString('base64');

      res.json({
        success: true,
        data: base64CSV,
        filename: `dataset-${id}-report.csv`,
        mimeType: "text/csv",
        message: "CSV file generated successfully"
      });

    } catch (err: any) {
      console.error('❌ CSV Export Error:', err);
      res.status(500).json({ 
        success: false,
        error: err.message || "Error generating CSV file" 
      });
    }
  }
}