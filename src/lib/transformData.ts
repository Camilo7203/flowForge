/**
 * Data transformation utilities - applies all transformations locally
 */

export interface DataRow {
  [key: string]: string | number | boolean | null;
}

function toSnakeCase(name: string): string {
  // Handle spaces, hyphens, and camelCase
  return name
    .replace(/[\s\-]+/g, '_')
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .toLowerCase()
    .replace(/^_+|_+$/g, '')
    .replace(/_+/g, '_');
}

function capitalizeWords(text: string): string {
  return text.replace(/\b\w/g, (c) => c.toUpperCase());
}

function isNumericValue(value: string | number | boolean | null): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'number') return true;
  const strVal = String(value).trim();
  if (strVal === '') return false;
  return !isNaN(Number(strVal)) && isFinite(Number(strVal));
}

function isEmailColumn(columnName: string): boolean {
  return columnName.toLowerCase().includes('email');
}

function isNameColumn(columnName: string): boolean {
  const nameKeywords = ['name', 'nombre', 'first', 'last', 'full', 'person', 'customer', 'client', 'user', 'contact'];
  return nameKeywords.some(kw => columnName.toLowerCase().includes(kw));
}

function isIdColumn(columnName: string): boolean {
  const idKeywords = ['id', 'uuid', 'key', 'code', 'identifier'];
  return idKeywords.some(kw => columnName.toLowerCase().includes(kw));
}

function findIdColumns(columns: string[]): string[] {
  return columns.filter(col => isIdColumn(col));
}

function isDiscountColumn(columnName: string): boolean {
  const discountKeywords = ['discount', 'descuento', 'desc', 'dcto', 'off'];
  return discountKeywords.some(kw => columnName.toLowerCase().includes(kw));
}

function isEmptyOrNullName(value: string | number | boolean | null): boolean {
  if (value === null || value === undefined) return true;
  const strVal = String(value).trim().toLowerCase();
  return strVal === '' || strVal === 'null' || strVal === 'n/a' || strVal === 'undefined' || strVal === 'unknown';
}

export function transformData(data: DataRow[]): DataRow[] {
  if (!data || data.length === 0) return data;
  
  console.log("[TRANSFORM] Starting transformations on", data.length, "rows");
  
  // First, identify columns
  const originalColumns = Object.keys(data[0]);
  const idColumns = findIdColumns(originalColumns);
  const nameColumns = originalColumns.filter(col => isNameColumn(col));
  const discountColumns = originalColumns.filter(col => isDiscountColumn(col));
  
  console.log("[TRANSFORM] ID columns found:", idColumns);
  console.log("[TRANSFORM] Name columns found:", nameColumns);
  console.log("[TRANSFORM] Discount columns found:", discountColumns);
  
  // Filter out rows with null/empty ID values
  let filteredData = data;
  if (idColumns.length > 0) {
    const originalCount = filteredData.length;
    filteredData = filteredData.filter((row, idx) => {
      for (const idCol of idColumns) {
        const value = row[idCol];
        if (value === null || value === undefined || value === '') {
          console.log(`[TRANSFORM] Filtering row ${idx} - null ID in column "${idCol}"`);
          return false;
        }
      }
      return true;
    });
    console.log(`[TRANSFORM] Filtered ${originalCount - filteredData.length} rows with null IDs`);
  }
  
  const transformed = filteredData.map((row, rowIdx) => {
    const newRow: DataRow = {};
    
    // Get original columns
    const originalColumns = Object.keys(row);
    
    // 1. Rename columns to snake_case
    const columnMapping: Record<string, string> = {};
    for (const col of originalColumns) {
      columnMapping[col] = toSnakeCase(col);
    }
    
    // 2. Process each value
    for (const originalCol of originalColumns) {
      const newColName = columnMapping[originalCol];
      let value = row[originalCol];
      
      // Skip null/undefined
      if (value === null || value === undefined) {
        newRow[newColName] = value;
        continue;
      }
      
      // 3. Convert numeric strings to numbers (only for columns that are purely numeric)
      if (typeof value === 'string' && isNumericValue(value)) {
        const numVal = Number(value);
        // Check if it's an integer or float
        if (numVal === Math.floor(numVal)) {
          value = Math.floor(numVal);
        } else {
          value = numVal;
        }
      }
      
      // 4. Convert all strings to lowercase
      if (typeof value === 'string') {
        value = value.toLowerCase().trim();
      }
      
      // 5. Handle empty/null names - assign "no-name"
      if (isNameColumn(newColName)) {
        if (isEmptyOrNullName(value)) {
          value = "no-name";
          console.log(`[TRANSFORM] Row ${rowIdx}: set empty name to "no-name"`);
        } else if (typeof value === 'string') {
          // Capitalize name columns
          value = capitalizeWords(value);
        }
      }
      
      // 6. Handle discount columns - set null/n/a to 0
      if (isDiscountColumn(newColName)) {
        if (value === null || value === undefined || value === '' || 
            String(value).toLowerCase() === 'n/a' || String(value).toLowerCase() === 'null') {
          value = 0;
          console.log(`[TRANSFORM] Row ${rowIdx}: set null discount to 0`);
        }
      }
      
      // 7. Normalize emails (already lowercase, just ensure proper format)
      if (isEmailColumn(newColName) && typeof value === 'string') {
        value = value.toLowerCase().trim();
      }
      
      newRow[newColName] = value;
    }
    
    if (rowIdx === 0) {
      console.log("[TRANSFORM] Sample transformation:", {
        originalColumns,
        newColumns: Object.keys(newRow),
        sample: newRow
      });
    }
    
    return newRow;
  });
  
  console.log("[TRANSFORM] Complete. Final columns:", Object.keys(transformed[0] || {}));
  return transformed;
}