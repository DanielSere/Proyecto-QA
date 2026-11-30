/**
 * Abstract class for file exporters. Subclasses must implement the generate method
 * to create a file buffer based on the input data.
 * 
 * @template T The type of data the exporter expects (e.g., Buffer[] for images in PDF, object for JSON in Excel/CSV).
 */
export abstract class Exporter<T> {
  /**
   * Generates a file buffer from the provided data.
   * 
   * @param data The input data to convert into a file.
   * @returns A Promise resolving to a Buffer containing the file content.
   */
  abstract generate(data: T): Promise<Buffer>;

  /**
   * Optional method for validating the input data. Can be overridden in subclasses.
   * 
   * @param data The input data to validate.
   * @throws Error if the data is invalid.
   */
  protected validateData(data: T): void {
    // Default: no validation
  }
}




