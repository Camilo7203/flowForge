/**
 * Data transformation utilities - applies all transformations locally
 */

export interface DataRow {
  [key: string]: string | number | boolean | null;
}

function toSnakeCase(name: string): string {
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

function removeSpecialChars(text: string): string {
  return text.replace(/[^a-z0-9\s]/gi, '').replace(/\s+/g, ' ').trim();
}

function isNumericValue(value: string | number | boolean | null): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'number') return true;
  const strVal = String(value).trim();
  if (strVal === '') return false;
  return !isNaN(Number(strVal)) && isFinite(Number(strVal));
}

function isNumericColumn(columnName: string, value: any): boolean {
  if (typeof value === 'number') return true;
  const numericKeywords = ['amount', 'price', 'cost', 'total', 'qty', 'quantity', 'count', 'num', 'number', 'age', 'year', 'month', 'day'];
  return numericKeywords.some(kw => columnName.toLowerCase().includes(kw));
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

function isDiscountColumn(columnName: string): boolean {
  const discountKeywords = ['discount', 'descuento', 'desc', 'dcto', 'off'];
  return discountKeywords.some(kw => columnName.toLowerCase().includes(kw));
}

function isPhoneColumn(columnName: string): boolean {
  const phoneKeywords = ['phone', 'telefono', 'tel', 'mobile', 'cell', 'whatsapp'];
  return phoneKeywords.some(kw => columnName.toLowerCase().includes(kw));
}

function isAddressColumn(columnName: string): boolean {
  const addressKeywords = ['address', 'direccion', 'street', 'address1', 'address2'];
  return addressKeywords.some(kw => columnName.toLowerCase().includes(kw));
}

function isCityColumn(columnName: string): boolean {
  const cityKeywords = ['city', 'ciudad', 'town', 'municipality'];
  return cityKeywords.some(kw => columnName.toLowerCase().includes(kw));
}

function isCountryColumn(columnName: string): boolean {
  const countryKeywords = ['country', 'pais', 'nation'];
  return countryKeywords.some(kw => columnName.toLowerCase().includes(kw));
}

function isStatusColumn(columnName: string): boolean {
  const statusKeywords = ['status', 'estado', 'state'];
  return statusKeywords.some(kw => columnName.toLowerCase().includes(kw));
}

function getDefaultValue(columnName: string): string | number {
  const colLower = columnName.toLowerCase();
  
  if (isNameColumn(columnName)) return 'no-name';
  if (isEmailColumn(columnName)) return 'no-email';
  if (isPhoneColumn(columnName)) return 'no-phone';
  if (isAddressColumn(columnName)) return 'no-address';
  if (isCityColumn(columnName)) return 'no-city';
  if (isCountryColumn(columnName)) return 'no-country';
  if (isStatusColumn(columnName)) return 'unknown';
  if (isDiscountColumn(columnName)) return 0;
  if (isIdColumn(columnName)) return 'unknown';
  if (isNumericColumn(columnName, null)) return 0;
  
  return 'unknown';
}

function isEmptyOrNull(value: any): boolean {
  if (value === null || value === undefined) return true;
  const strVal = String(value).trim().toLowerCase();
  return strVal === '' || strVal === 'null' || strVal === 'n/a' || strVal === 'undefined' || strVal === 'unknown' || strVal === '-' || strVal === 'nan';
}

function isNumericString(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed === '') return false;
  const num = Number(trimmed);
  return !isNaN(num) && isFinite(num);
}

export function transformData(data: DataRow[]): DataRow[] {
  if (!data || data.length === 0) return data;
  
  console.log("[TRANSFORM] Starting transformations on", data.length, "rows");
  
  const firstRow = data[0];
  const columns = Object.keys(firstRow);
  
  const idColumns = columns.filter(col => isIdColumn(col));
  const nameColumns = columns.filter(col => isNameColumn(col));
  const emailColumns = columns.filter(col => isEmailColumn(col));
  const discountColumns = columns.filter(col => isDiscountColumn(col));
  const numericColumns = columns.filter(col => isNumericColumn(col, firstRow[col]));
  
  console.log("[TRANSFORM] Column analysis:", {
    ids: idColumns,
    names: nameColumns,
    emails: emailColumns,
    discounts: discountColumns,
    numeric: numericColumns
  });
  
  // Filter out rows with null/empty ID values
  let filteredData = data;
  if (idColumns.length > 0) {
    const originalCount = filteredData.length;
    filteredData = filteredData.filter((row, idx) => {
      for (const idCol of idColumns) {
        const value = row[idCol];
        if (isEmptyOrNull(value)) {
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
      
      // Check if it's a numeric column
      const isNumericCol = isNumericColumn(newColName, value) || numericColumns.includes(newColName);
      
      // 3. Handle null/empty/invalid values
      if (isEmptyOrNull(value)) {
        const defaultValue = isNumericCol ? 0 : getDefaultValue(newColName);
        console.log(`[TRANSFORM] Row ${rowIdx}: column "${newColName}" null -> "${defaultValue}"`);
        newRow[newColName] = defaultValue;
        continue;
      }
      
      // 4. For numeric columns: convert to number or set to 0
      if (isNumericCol) {
        if (typeof value === 'number') {
          // Already a number, check if valid
          if (!isNaN(value) && isFinite(value)) {
            value = value;
          } else {
            value = 0;
            console.log(`[TRANSFORM] Row ${rowIdx}: column "${newColName}" invalid number -> 0`);
          }
        } else if (typeof value === 'string') {
          // Try to convert string to number
          const numVal = Number(value.trim());
          if (!isNaN(numVal) && isFinite(numVal)) {
            value = numVal;
          } else {
            value = 0;
            console.log(`[TRANSFORM] Row ${rowIdx}: column "${newColName}" non-numeric string -> 0`);
          }
        }
        newRow[newColName] = value;
        continue;
      }
      
      // 5. Normalize strings (lowercase + remove special chars) - EXCLUDING emails
      if (typeof value === 'string') {
        // Skip if it's an email column (keep original format)
        if (!isEmailColumn(newColName)) {
          // Keep spaces for now, convert to lowercase
          value = value.toLowerCase().trim();
          // Remove special characters (keep letters, numbers, spaces)
          value = removeSpecialChars(value);
        } else {
          // For emails: lowercase and basic cleanup
          value = value.toLowerCase().trim().replace(/[^a-z0-9@._-]/g, '');
        }
      }
      
      // 6. Capitalize name columns after normalization
      if (isNameColumn(newColName) && typeof value === 'string' && value !== 'no-name') {
        value = capitalizeWords(value);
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