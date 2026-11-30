import { Exporter } from '../exporter';
import { createObjectCsvStringifier } from 'csv-writer'; // Requires 'csv-writer' package: npm install csv-writer

/**
 * Exporter for CSV files. Expects a JSON object (e.g., KPIs data).
 */
export class CSVExporter extends Exporter<object> {
  async generate(data: object): Promise<Buffer> {
    this.validateData(data);

    // Flatten JSON to a list of key-value pairs for CSV
    const flattened: { key: string; value: any }[] = [];
    this.flattenJSON(data, '', flattened);

    // Define CSV header
    const csvStringifier = createObjectCsvStringifier({
      header: [
        { id: 'key', title: 'Key' },
        { id: 'value', title: 'Value' },
      ],
    });

    const csvString = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(flattened);
    return Buffer.from(csvString, 'utf-8');
  }

  private flattenJSON(obj: any, prefix: string = '', flattened: { key: string; value: any }[]): void {
    for (const [key, value] of Object.entries(obj)) {
      const newKey = prefix ? `${prefix}.${key}` : key;
      if (typeof value === 'object' && value !== null) {
        this.flattenJSON(value, newKey, flattened);
      } else {
        flattened.push({ key: newKey, value });
      }
    }
  }

  protected validateData(data: object): void {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
      throw new Error('CSVExporter requires a non-array JSON object.');
    }
  }
}
