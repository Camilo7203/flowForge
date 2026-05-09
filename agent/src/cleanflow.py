"""
Herramientas de CleanFlow Agent para limpieza de datos en tiempo real.
"""

from langchain.tools import tool
from langchain.messages import ToolMessage
from langgraph.types import Command
import json
import re
from typing import TypedDict, Optional

class CleaningState(TypedDict):
    """Estado de una sesión de limpieza de datos"""
    dataset_id: str
    original_data: list[dict]
    cleaned_data: list[dict]
    cleaning_log: list[str]

class DataCleaningSession:
    """Maneja una sesión de limpieza de datos"""
    sessions: dict[str, CleaningState] = {}

    @classmethod
    def create_session(cls, session_id: str, original_data: list[dict]) -> CleaningState:
        """Crear una nueva sesión de limpieza"""
        state = CleaningState(
            dataset_id=session_id,
            original_data=original_data,
            cleaned_data=original_data.copy(),
            cleaning_log=["Session started with {} rows".format(len(original_data))]
        )
        cls.sessions[session_id] = state
        return state

    @classmethod
    def get_session(cls, session_id: str) -> Optional[CleaningState]:
        """Obtener una sesión existente"""
        return cls.sessions.get(session_id)

def is_valid_email(email: str) -> bool:
    """Validar formato de email"""
    pattern = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    return bool(re.match(pattern, email.strip()))

@tool
def start_cleaning_session(session_id: str, original_data: str, runtime) -> str:
    """
    Inicia una nueva sesión de limpieza de datos.

    Args:
        session_id: ID único para esta sesión
        original_data: JSON string con los datos originales

    Returns:
        Confirmación de inicio de sesión
    """
    try:
        print(f"[CLEAN] START_CLEANING_SESSION - session_id: {session_id}")
        print(f"[CLEAN] Original data length: {len(original_data)} chars")
        print(f"[CLEAN] First 200 chars of data: {original_data[:200]}")

        data = json.loads(original_data)
        print(f"[CLEAN] JSON parsed successfully, {len(data)} rows")
        print(f"[CLEAN] First row keys: {list(data[0].keys()) if data else 'no data'}")
        print(f"[CLEAN] First row sample: {data[0] if data else 'no data'}")

        state = DataCleaningSession.create_session(session_id, data)
        print(f"[CLEAN] Session created successfully")

        return json.dumps({
            "status": "success",
            "message": f"Cleaning session started with {len(data)} rows",
            "session_id": session_id
        })
    except json.JSONDecodeError as e:
        print(f"[CLEAN] JSON decode error: {e}")
        return json.dumps({"status": "error", "message": f"Invalid JSON: {str(e)}"})
    except Exception as e:
        print(f"[CLEAN] Unexpected error: {type(e).__name__}: {e}")
        import traceback
        traceback.print_exc()
        return json.dumps({"status": "error", "message": str(e)})

@tool
def clean_invalid_emails(session_id: str, column_name: str, runtime) -> str:
    """
    Limpia emails inválidos de un dataset.
    Elimina filas con emails en formato incorrecto.

    Args:
        session_id: ID de la sesión de limpieza
        column_name: Nombre de la columna de emails

    Returns:
        Resumen de la limpieza realizada
    """
    try:
        print(f"[CLEAN] CLEAN_INVALID_EMAILS - session_id: {session_id}, column: {column_name}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            print(f"[CLEAN] Session not found: {session_id}")
            return json.dumps({"status": "error", "message": "Session not found"})

        original_count = len(session["cleaned_data"])
        print(f"[CLEAN] Processing {original_count} rows")

        # Filtrar filas con emails inválidos
        cleaned = [
            row for row in session["cleaned_data"]
            if not row.get(column_name) or is_valid_email(row.get(column_name, ""))
        ]

        removed_count = original_count - len(cleaned)
        session["cleaned_data"] = cleaned
        session["cleaning_log"].append(
            f"Removed {removed_count} rows with invalid emails in '{column_name}'"
        )
        print(f"[CLEAN] Removed {removed_count} rows, kept {len(cleaned)} rows")

        return json.dumps({
            "status": "success",
            "action": "clean_invalid_emails",
            "rows_before": original_count,
            "rows_after": len(cleaned),
            "rows_removed": removed_count,
            "log": session["cleaning_log"]
        })
    except Exception as e:
        print(f"[CLEAN] Error in clean_invalid_emails: {type(e).__name__}: {e}")
        import traceback
        traceback.print_exc()
        return json.dumps({"status": "error", "message": str(e)})

@tool
def remove_duplicates(session_id: str, key_column: str, runtime) -> str:
    """
    Elimina filas duplicadas basadas en una columna clave.
    Mantiene la primera ocurrencia y elimina los duplicados.

    Args:
        session_id: ID de la sesión de limpieza
        key_column: Columna que define la unicidad

    Returns:
        Resumen de la limpieza
    """
    try:
        print(f"[CLEAN] REMOVE_DUPLICATES - session_id: {session_id}, key_column: {key_column}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            print(f"[CLEAN] Session not found: {session_id}")
            return json.dumps({"status": "error", "message": "Session not found"})

        original_count = len(session["cleaned_data"])
        print(f"[CLEAN] Processing {original_count} rows")

        # Eliminar duplicados manteniendo la primera ocurrencia
        seen = set()
        cleaned = []
        for row in session["cleaned_data"]:
            key = row.get(key_column, "")
            if key not in seen:
                seen.add(key)
                cleaned.append(row)

        removed_count = original_count - len(cleaned)
        session["cleaned_data"] = cleaned
        session["cleaning_log"].append(
            f"Removed {removed_count} duplicate rows based on '{key_column}'"
        )
        print(f"[CLEAN] Removed {removed_count} duplicates, kept {len(cleaned)} rows")

        return json.dumps({
            "status": "success",
            "action": "remove_duplicates",
            "rows_before": original_count,
            "rows_after": len(cleaned),
            "rows_removed": removed_count,
            "log": session["cleaning_log"]
        })
    except Exception as e:
        print(f"[CLEAN] Error in remove_duplicates: {type(e).__name__}: {e}")
        import traceback
        traceback.print_exc()
        return json.dumps({"status": "error", "message": str(e)})

@tool
def fill_missing_values(session_id: str, column_name: str, fill_value: str, runtime) -> str:
    """
    Rellena valores faltantes (nulos o vacíos) en una columna.

    Args:
        session_id: ID de la sesión de limpieza
        column_name: Columna a rellenar
        fill_value: Valor con el que rellenar (ej: "N/A", "0", "Unknown")

    Returns:
        Resumen de la limpieza
    """
    try:
        print(f"[CLEAN] FILL_MISSING_VALUES - session_id: {session_id}, column: {column_name}, fill_value: {fill_value}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            print(f"[CLEAN] Session not found: {session_id}")
            return json.dumps({"status": "error", "message": "Session not found"})

        filled_count = 0
        for row in session["cleaned_data"]:
            if not row.get(column_name) or row.get(column_name, "").strip() == "":
                row[column_name] = fill_value
                filled_count += 1

        session["cleaning_log"].append(
            f"Filled {filled_count} missing values in '{column_name}' with '{fill_value}'"
        )
        print(f"[CLEAN] Filled {filled_count} missing values")

        return json.dumps({
            "status": "success",
            "action": "fill_missing_values",
            "column": column_name,
            "values_filled": filled_count,
            "fill_value": fill_value,
            "log": session["cleaning_log"]
        })
    except Exception as e:
        print(f"[CLEAN] Error in fill_missing_values: {type(e).__name__}: {e}")
        import traceback
        traceback.print_exc()
        return json.dumps({"status": "error", "message": str(e)})

@tool
def remove_negative_values(session_id: str, column_name: str, runtime) -> str:
    """
    Elimina o reemplaza valores negativos en una columna numérica.

    Args:
        session_id: ID de la sesión de limpieza
        column_name: Columna numérica a limpiar

    Returns:
        Resumen de la limpieza
    """
    try:
        print(f"[CLEAN] REMOVE_NEGATIVE_VALUES - session_id: {session_id}, column: {column_name}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            print(f"[CLEAN] Session not found: {session_id}")
            return json.dumps({"status": "error", "message": "Session not found"})

        original_count = len(session["cleaned_data"])
        print(f"[CLEAN] Processing {original_count} rows")

        # Remover filas con valores negativos
        cleaned = []
        removed_count = 0
        for row in session["cleaned_data"]:
            try:
                val = float(row.get(column_name, 0))
                if val >= 0:
                    cleaned.append(row)
                else:
                    removed_count += 1
            except (ValueError, TypeError):
                cleaned.append(row)

        session["cleaned_data"] = cleaned
        session["cleaning_log"].append(
            f"Removed {removed_count} rows with negative values in '{column_name}'"
        )
        print(f"[CLEAN] Removed {removed_count} rows with negative values, kept {len(cleaned)} rows")

        return json.dumps({
            "status": "success",
            "action": "remove_negative_values",
            "rows_before": original_count,
            "rows_after": len(cleaned),
            "rows_removed": removed_count,
            "log": session["cleaning_log"]
        })
    except Exception as e:
        print(f"[CLEAN] Error in remove_negative_values: {type(e).__name__}: {e}")
        import traceback
        traceback.print_exc()
        return json.dumps({"status": "error", "message": str(e)})

@tool
def get_cleaned_data(session_id: str, runtime) -> str:
    """
    Obtiene los datos limpiados de una sesión.

    Args:
        session_id: ID de la sesión de limpieza

    Returns:
        JSON con los datos limpios y el log de limpieza
    """
    try:
        print(f"[CLEAN] GET_CLEANED_DATA - session_id: {session_id}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            print(f"[CLEAN] Session not found: {session_id}")
            return json.dumps({"status": "error", "message": "Session not found"})

        rows_final = len(session["cleaned_data"])
        rows_removed = len(session["original_data"]) - rows_final
        print(f"[CLEAN] Returning cleaned data: {rows_final} rows remaining, {rows_removed} rows removed")
        print(f"[CLEAN] Cleaning log: {session['cleaning_log']}")

        result = {
            "status": "success",
            "cleaned_data": session["cleaned_data"],
            "cleaning_log": session["cleaning_log"],
            "rows_final": rows_final,
            "rows_removed": rows_removed
        }

        json_result = json.dumps(result)
        print(f"[CLEAN] JSON result length: {len(json_result)} chars")
        return json_result

    except Exception as e:
        print(f"[CLEAN] Error in get_cleaned_data: {type(e).__name__}: {e}")
        import traceback
        traceback.print_exc()
        return json.dumps({"status": "error", "message": str(e)})

def to_snake_case(name: str) -> str:
    """Convertir nombre a snake_case"""
    name = re.sub(r'(?<!^)(?=[A-Z])', '_', name)
    name = re.sub(r'[\s\-]+', '_', name)
    return name.lower().strip('_')

def is_numeric_string(value: str) -> bool:
    """Verificar si un string representa un número"""
    try:
        float(value)
        return True
    except (ValueError, TypeError):
        return False

def capitalize_words(text: str) -> str:
    """Poner en Title Case (capitalizar cada palabra)"""
    return text.title()

@tool
def normalize_email_column(session_id: str, column_name: str, runtime) -> str:
    """
    Normaliza una columna de emails: minúsculas y trim.

    Args:
        session_id: ID de la sesión de limpieza
        column_name: Nombre de la columna de email

    Returns:
        Resumen de la normalización
    """
    try:
        print(f"[CLEAN] NORMALIZE_EMAIL - session_id: {session_id}, column: {column_name}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            return json.dumps({"status": "error", "message": "Session not found"})

        normalized_count = 0
        for row in session["cleaned_data"]:
            if row.get(column_name):
                original = row[column_name]
                normalized = str(original).lower().strip()
                if original != normalized:
                    row[column_name] = normalized
                    normalized_count += 1

        session["cleaning_log"].append(f"Normalized {normalized_count} emails in '{column_name}'")
        print(f"[CLEAN] Normalized {normalized_count} emails")

        return json.dumps({
            "status": "success",
            "action": "normalize_email",
            "column": column_name,
            "normalized_count": normalized_count,
            "log": session["cleaning_log"]
        })
    except Exception as e:
        print(f"[CLEAN] Error in normalize_email: {e}")
        return json.dumps({"status": "error", "message": str(e)})

@tool
def rename_columns_to_snake_case(session_id: str, runtime) -> str:
    """
    Renombra TODAS las columnas del dataset a formato snake_case.

    Args:
        session_id: ID de la sesión de limpieza

    Returns:
        Resumen del renombrado
    """
    try:
        print(f"[CLEAN] RENAME_TO_SNAKE_CASE - session_id: {session_id}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            return json.dumps({"status": "error", "message": "Session not found"})

        if not session["cleaned_data"]:
            return json.dumps({"status": "error", "message": "No data in session"})

        original_columns = list(session["cleaned_data"][0].keys())
        column_mapping = {}

        for col in original_columns:
            new_name = to_snake_case(col)
            column_mapping[col] = new_name

        renamed_count = 0
        for row in session["cleaned_data"]:
            new_row = {}
            for old_col, new_col in column_mapping.items():
                new_row[new_col] = row.get(old_col)
            row.clear()
            row.update(new_row)
            renamed_count += 1

        session["cleaning_log"].append(f"Renamed columns to snake_case: {list(column_mapping.values())}")
        print(f"[CLEAN] Renamed {len(column_mapping)} columns to snake_case")

        return json.dumps({
            "status": "success",
            "action": "rename_to_snake_case",
            "original_columns": original_columns,
            "new_columns": list(column_mapping.values()),
            "rows_affected": renamed_count,
            "log": session["cleaning_log"]
        })
    except Exception as e:
        print(f"[CLEAN] Error in rename_to_snake_case: {e}")
        return json.dumps({"status": "error", "message": str(e)})

@tool
def lowercase_all_strings(session_id: str, runtime) -> str:
    """
    Convierte TODOS los valores de texto a minúsculas.

    Args:
        session_id: ID de la sesión de limpieza

    Returns:
        Resumen de la conversión
    """
    try:
        print(f"[CLEAN] LOWERCASE_ALL - session_id: {session_id}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            return json.dumps({"status": "error", "message": "Session not found"})

        converted_count = 0
        for row in session["cleaned_data"]:
            for key, value in row.items():
                if isinstance(value, str) and value:
                    original = value
                    lowercased = value.lower()
                    if original != lowercased:
                        row[key] = lowercased
                        converted_count += 1

        session["cleaning_log"].append(f"Converted {converted_count} string values to lowercase")
        print(f"[CLEAN] Converted {converted_count} strings to lowercase")

        return json.dumps({
            "status": "success",
            "action": "lowercase_all_strings",
            "values_converted": converted_count,
            "log": session["cleaning_log"]
        })
    except Exception as e:
        print(f"[CLEAN] Error in lowercase_all_strings: {e}")
        return json.dumps({"status": "error", "message": str(e)})

@tool
def convert_string_numbers_to_numeric(session_id: str, runtime) -> str:
    """
    Convierte columnas que contienen solo números de strings a valores numéricos.

    Args:
        session_id: ID de la sesión de limpieza

    Returns:
        Resumen de la conversión
    """
    try:
        print(f"[CLEAN] CONVERT_TO_NUMERIC - session_id: {session_id}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            return json.dumps({"status": "error", "message": "Session not found"})

        if not session["cleaned_data"]:
            return json.dumps({"status": "error", "message": "No data in session"})

        columns = list(session["cleaned_data"][0].keys())
        converted_columns = {}

        for col in columns:
            is_numeric_col = True
            has_values = False
            for row in session["cleaned_data"]:
                val = row.get(col)
                if val and str(val).strip():
                    has_values = True
                    if not is_numeric_string(str(val)):
                        is_numeric_col = False
                        break
            
            if is_numeric_col and has_values:
                converted_count = 0
                for row in session["cleaned_data"]:
                    val = row.get(col)
                    if val and str(val).strip():
                        try:
                            if '.' in str(val):
                                row[col] = float(val)
                            else:
                                row[col] = int(val)
                            converted_count += 1
                        except (ValueError, TypeError):
                            pass
                if converted_count > 0:
                    converted_columns[col] = converted_count

        session["cleaning_log"].append(f"Converted to numeric: {converted_columns}")
        print(f"[CLEAN] Converted columns: {converted_columns}")

        return json.dumps({
            "status": "success",
            "action": "convert_to_numeric",
            "converted_columns": converted_columns,
            "log": session["cleaning_log"]
        })
    except Exception as e:
        print(f"[CLEAN] Error in convert_to_numeric: {e}")
        return json.dumps({"status": "error", "message": str(e)})

@tool
def capitalize_name_columns(session_id: str, runtime) -> str:
    """
    Capitaliza la primera letra de cada palabra en columnas de nombres.

    Args:
        session_id: ID de la sesión de limpieza

    Returns:
        Resumen de la capitalización
    """
    try:
        print(f"[CLEAN] CAPITALIZE_NAMES - session_id: {session_id}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            return json.dumps({"status": "error", "message": "Session not found"})

        if not session["cleaned_data"]:
            return json.dumps({"status": "error", "message": "No data in session"})

        columns = list(session["cleaned_data"][0].keys())
        name_columns = [col for col in columns if any(keyword in col.lower() for keyword in ['name', 'nombre', 'first', 'last', 'full', 'person'])]
        
        if not name_columns:
            name_columns = columns[:3]

        converted_count = 0
        for row in session["cleaned_data"]:
            for col in name_columns:
                val = row.get(col)
                if isinstance(val, str) and val:
                    original = val
                    capitalized = capitalize_words(val)
                    if original != capitalized:
                        row[col] = capitalized
                        converted_count += 1

        session["cleaning_log"].append(f"Capitalized names in columns: {name_columns}")
        print(f"[CLEAN] Capitalized {converted_count} name values")

        return json.dumps({
            "status": "success",
            "action": "capitalize_names",
            "columns": name_columns,
            "values_converted": converted_count,
            "log": session["cleaning_log"]
        })
    except Exception as e:
        print(f"[CLEAN] Error in capitalize_names: {e}")
        return json.dumps({"status": "error", "message": str(e)})

@tool
def apply_all_transformations(session_id: str, runtime) -> str:
    """
    Aplica TODAS las transformaciones de datos en el dataset:
    1. Renombra columnas a snake_case
    2. Convierte todos los textos a minúsculas
    3. Convierte strings numéricos a números reales
    4. Capitaliza nombres
    5. Normaliza emails

    Args:
        session_id: ID de la sesión de limpieza

    Returns:
        Resumen de todas las transformaciones aplicadas
    """
    try:
        print(f"[CLEAN] APPLY_ALL_TRANSFORMATIONS - session_id: {session_id}")
        session = DataCleaningSession.get_session(session_id)
        if not session:
            return json.dumps({"status": "error", "message": "Session not found"})

        if not session["cleaned_data"]:
            return json.dumps({"status": "error", "message": "No data in session"})

        original_columns = list(session["cleaned_data"][0].keys())
        print(f"[CLEAN] Original columns: {original_columns}")

        transformations = {}

        # 1. Rename columns to snake_case
        column_mapping = {}
        for col in original_columns:
            new_name = to_snake_case(col)
            column_mapping[col] = new_name

        if any(col != new_col for col, new_col in column_mapping.items()):
            for row in session["cleaned_data"]:
                new_row = {}
                for old_col, new_col in column_mapping.items():
                    new_row[new_col] = row.get(old_col)
                row.clear()
                row.update(new_row)
            transformations["snake_case"] = list(column_mapping.values())
            print(f"[CLEAN] Renamed to snake_case: {transformations['snake_case']}")

        new_columns = list(session["cleaned_data"][0].keys())

        # 2. Lowercase all strings
        lower_count = 0
        for row in session["cleaned_data"]:
            for key, value in row.items():
                if isinstance(value, str) and value:
                    original = value
                    lowercased = value.lower()
                    if original != lowercased:
                        row[key] = lowercased
                        lower_count += 1

        transformations["lowercase_count"] = lower_count
        print(f"[CLEAN] Lowercased {lower_count} values")

        # 3. Convert string numbers to numeric
        converted_columns = {}
        for col in new_columns:
            is_numeric_col = True
            has_values = False
            for row in session["cleaned_data"]:
                val = row.get(col)
                if val and str(val).strip():
                    has_values = True
                    if not is_numeric_string(str(val)):
                        is_numeric_col = False
                        break

            if is_numeric_col and has_values:
                converted_count = 0
                for row in session["cleaned_data"]:
                    val = row.get(col)
                    if val and str(val).strip():
                        try:
                            if '.' in str(val):
                                row[col] = float(val)
                            else:
                                row[col] = int(val)
                            converted_count += 1
                        except (ValueError, TypeError):
                            pass
                if converted_count > 0:
                    converted_columns[col] = converted_count

        transformations["numeric_columns"] = converted_columns
        print(f"[CLEAN] Converted to numeric: {converted_columns}")

        # 4. Capitalize name columns
        name_columns = [col for col in new_columns if any(keyword in col.lower() for keyword in ['name', 'nombre', 'first', 'last', 'full', 'person', 'customer', 'client'])]
        if not name_columns:
            name_columns = new_columns[:3]

        capitalize_count = 0
        for row in session["cleaned_data"]:
            for col in name_columns:
                val = row.get(col)
                if isinstance(val, str) and val:
                    original = val
                    capitalized = capitalize_words(val)
                    if original != capitalized:
                        row[col] = capitalized
                        capitalize_count += 1

        transformations["capitalize_columns"] = name_columns
        transformations["capitalize_count"] = capitalize_count
        print(f"[CLEAN] Capitalized {capitalize_count} name values in {name_columns}")

        # 5. Normalize email columns
        email_columns = [col for col in new_columns if 'email' in col.lower()]
        email_normalized = {}
        for email_col in email_columns:
            normalized_count = 0
            for row in session["cleaned_data"]:
                if row.get(email_col):
                    original = row[email_col]
                    normalized = str(original).lower().strip()
                    if original != normalized:
                        row[email_col] = normalized
                        normalized_count += 1
            if normalized_count > 0:
                email_normalized[email_col] = normalized_count

        transformations["email_normalized"] = email_normalized
        print(f"[CLEAN] Normalized emails: {email_normalized}")

        session["cleaning_log"].append(f"Applied all transformations: {transformations}")
        print(f"[CLEAN] All transformations complete: {transformations}")

        return json.dumps({
            "status": "success",
            "action": "apply_all_transformations",
            "transformations": transformations,
            "log": session["cleaning_log"]
        })
    except Exception as e:
        print(f"[CLEAN] Error in apply_all_transformations: {e}")
        import traceback
        traceback.print_exc()
        return json.dumps({"status": "error", "message": str(e)})

# Exportar todas las herramientas
cleaning_tools = [
    start_cleaning_session,
    clean_invalid_emails,
    remove_duplicates,
    fill_missing_values,
    remove_negative_values,
    get_cleaned_data,
    normalize_email_column,
    rename_columns_to_snake_case,
    lowercase_all_strings,
    convert_string_numbers_to_numeric,
    capitalize_name_columns,
    apply_all_transformations,
]
