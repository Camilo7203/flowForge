import Papa from "papaparse";

export interface ParseResult {
  data: Record<string, string>[];
  errors: string[];
}

export function parseCsv(file: File): Promise<ParseResult> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      dynamicTyping: false,
      skipEmptyLines: true,
      complete: (results: Papa.ParseResult<Record<string, string>>) => {
        const errors = results.errors.map((e) => e.message);
        resolve({
          data: results.data || [],
          errors,
        });
      },
      error: (error) => {
        resolve({
          data: [],
          errors: [error.message],
        });
      },
    });
  });
}
