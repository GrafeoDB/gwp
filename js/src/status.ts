/**
 * GQLSTATUS constants and helpers (ISO/IEC 39075 Chapter 23).
 *
 * The constants cover every condition in ISO/IEC 39075 Table 8. Conditions
 * that gwp names but the standard does not define use implementation-defined
 * subclasses (ISO 23.1): their subclass starts with `I`, as in `42I01`.
 */

// Success codes (class 00)
export const SUCCESS = "00000";
export const OMITTED_RESULT = "00001";

// Warning codes (class 01)
export const WARNING = "01000";
export const WARNING_STRING_TRUNCATION = "01004";
export const WARNING_GRAPH_NOT_FOUND = "01G03";
export const WARNING_GRAPH_TYPE_NOT_FOUND = "01G04";
export const WARNING_NULL_ELIMINATED = "01G11";

// No data (class 02)
export const NO_DATA = "02000";

// Informational (class 03)
export const INFORMATIONAL = "03000";

// Connection exceptions (class 08)
export const CONNECTION_EXCEPTION = "08000";
export const TRANSACTION_RESOLUTION_UNKNOWN = "08007";
export const DATABASE_UNAVAILABLE = "08I01"; // implementation-defined, gRPC UNAVAILABLE

// Data exceptions (class 22)
export const DATA_EXCEPTION = "22000";
export const STRING_TRUNCATION = "22001";
export const NUMERIC_OUT_OF_RANGE = "22003";
export const NULL_NOT_ALLOWED = "22004";
export const INVALID_DATETIME_FORMAT = "22007";
export const DATETIME_OVERFLOW = "22008";
export const SUBSTRING_ERROR = "22011";
export const DIVISION_BY_ZERO = "22012";
export const INTERVAL_FIELD_OVERFLOW = "22015";
export const INVALID_CHARACTER_VALUE_FOR_CAST = "22018";
export const INVALID_LOGARITHM_ARGUMENT = "2201E";
export const INVALID_POWER_ARGUMENT = "2201F";
export const TRIM_ERROR = "22027";
export const ARRAY_DATA_RIGHT_TRUNCATION = "2202F";
export const NEGATIVE_LIMIT = "22G02";
export const INVALID_VALUE_TYPE = "22G03";
export const NOT_COMPARABLE = "22G04";
export const INVALID_DATETIME_FUNCTION_FIELD_NAME = "22G05";
export const INVALID_DATETIME_FUNCTION_VALUE = "22G06";
export const INVALID_DURATION_FUNCTION_FIELD_NAME = "22G07";
export const LIST_DATA_RIGHT_TRUNCATION = "22G0B";
export const LIST_ELEMENT_ERROR = "22G0C";
export const INVALID_NUMBER_OF_PATHS_OR_GROUPS = "22G0F";
export const INVALID_DURATION_FORMAT = "22G0H";
export const MULTIPLE_PROPERTY_ASSIGNMENTS = "22G0M";
export const NODE_LABELS_BELOW_MINIMUM = "22G0N";
export const NODE_LABELS_ABOVE_MAXIMUM = "22G0P";
export const EDGE_LABELS_BELOW_MINIMUM = "22G0Q";
export const EDGE_LABELS_ABOVE_MAXIMUM = "22G0R";
export const NODE_PROPERTIES_ABOVE_MAXIMUM = "22G0S";
export const EDGE_PROPERTIES_ABOVE_MAXIMUM = "22G0T";
export const RECORD_MISMATCH = "22G0U";
export const REFERENCE_INVALID_BASE_TYPE = "22G0V";
export const REFERENCE_INVALID_CONSTRAINED_TYPE = "22G0W";
export const RECORD_FIELD_UNASSIGNABLE = "22G0X";
export const RECORD_FIELD_MISSING = "22G0Y";
export const MALFORMED_PATH = "22G0Z";
export const PATH_DATA_RIGHT_TRUNCATION = "22G10";
export const REFERENT_DELETED = "22G11";
export const INVALID_DYNAMIC_VALUE_TYPE = "22G12";
export const INVALID_GROUP_VARIABLE_VALUE = "22G13";
export const INCOMPATIBLE_TEMPORAL_UNIT_GROUPS = "22G14";
export const INVALID_ELEMENT_ID = "22I01"; // implementation-defined
export const DUPLICATE_NODE_IN_PATH = "22I02"; // implementation-defined
export const DUPLICATE_EDGE_IN_PATH = "22I03"; // implementation-defined
export const INCOMPATIBLE_LIST_ELEMENT_TYPES = "22I04"; // implementation-defined
export const INVALID_PROPERTY_REFERENCE = "22I05"; // implementation-defined
export const PROPERTY_NOT_FOUND = "22I06"; // implementation-defined
export const INVALID_LABEL_VALUE = "22I07"; // implementation-defined
export const INVALID_ELEMENT_TYPE = "22I08"; // implementation-defined
export const INCOMPATIBLE_RECORD_FIELD_TYPES = "22I09"; // implementation-defined

// Transaction state (class 25)
export const INVALID_TRANSACTION_STATE = "25000";
export const ACTIVE_TRANSACTION = "25G01";
export const CATALOG_AND_DATA_STATEMENT_MIXING = "25G02";
export const READ_ONLY_TRANSACTION = "25G03";
export const MULTIPLE_GRAPHS_NOT_SUPPORTED = "25G04";
export const NO_ACTIVE_TRANSACTION = "25I01"; // implementation-defined
export const TRANSACTION_FAILED_STATE = "25I02"; // implementation-defined
export const TRANSACTION_TIMEOUT = "25I03"; // implementation-defined, gRPC DEADLINE_EXCEEDED

// Transaction termination (class 2D)
export const INVALID_TRANSACTION_TERMINATION = "2D000";

// Transaction rollback (class 40)
export const TRANSACTION_ROLLBACK = "40000";
export const COMPLETION_UNKNOWN = "40003";

// Syntax / access (class 42)
export const SYNTAX_OR_ACCESS_ERROR = "42000";
export const INVALID_SYNTAX = "42001";
export const INVALID_REFERENCE = "42002";
export const VISUALLY_CONFUSABLE_IDENTIFIERS = "42004";
export const GRAPH_TYPE_EDGE_LABELS_BELOW_MINIMUM = "42006";
export const GRAPH_TYPE_EDGE_LABELS_ABOVE_MAXIMUM = "42007";
export const GRAPH_TYPE_EDGE_PROPERTIES_ABOVE_MAXIMUM = "42008";
export const GRAPH_TYPE_NODE_LABELS_BELOW_MINIMUM = "42009";
export const GRAPH_TYPE_NODE_LABELS_ABOVE_MAXIMUM = "42010";
export const GRAPH_TYPE_NODE_PROPERTIES_ABOVE_MAXIMUM = "42011";
export const GRAPH_TYPE_NODE_KEY_LABELS_BELOW_MINIMUM = "42012";
export const GRAPH_TYPE_NODE_KEY_LABELS_ABOVE_MAXIMUM = "42013";
export const GRAPH_TYPE_EDGE_KEY_LABELS_BELOW_MINIMUM = "42014";
export const GRAPH_TYPE_EDGE_KEY_LABELS_ABOVE_MAXIMUM = "42015";
export const DUPLICATE_DEFINITION = "42I01"; // implementation-defined
export const AMBIGUOUS_REFERENCE = "42I02"; // implementation-defined
export const UNSUPPORTED_FEATURE = "42I03"; // implementation-defined
export const DUPLICATE_LABEL = "42I04"; // implementation-defined
export const INVALID_ARGUMENT_COUNT = "42I05"; // implementation-defined
export const INCOMPATIBLE_TYPES = "42I06"; // implementation-defined
export const INVALID_PATTERN = "42I07"; // implementation-defined
export const INVALID_AGGREGATION_OPERAND = "42I08"; // implementation-defined
export const INVALID_ORDERING = "42I09"; // implementation-defined
export const MISSING_MANDATORY_PROPERTY = "42I10"; // implementation-defined
export const INVALID_GRAPH_MODIFICATION = "42I11"; // implementation-defined
export const PROCEDURE_NOT_FOUND = "42I12"; // implementation-defined

// Dependent object errors (class G1)
export const DEPENDENT_OBJECTS_EXIST = "G1000";
export const EDGES_STILL_EXIST = "G1001";
export const ENDPOINT_NODE_DELETED = "G1002";
export const ENDPOINT_NODE_NOT_IN_GRAPH = "G1003";
export const GRAPH_DEPENDS_ON_SCHEMA = "G1I01"; // implementation-defined
export const GRAPH_TYPE_DEPENDS_ON_SCHEMA = "G1I02"; // implementation-defined
export const GRAPH_DEPENDS_ON_GRAPH_TYPE = "G1I03"; // implementation-defined

// Graph type violation (class G2)
export const GRAPH_TYPE_VIOLATION = "G2000";

/** Extract the 2-character class from a 5-character GQLSTATUS code. */
export function statusClass(code: string): string {
  return code.slice(0, 2);
}

/** Check if the status indicates success (class 00). */
export function isSuccess(code: string): boolean {
  return statusClass(code) === "00";
}

/** Check if the status indicates a warning (class 01). */
export function isWarning(code: string): boolean {
  return statusClass(code) === "01";
}

/** Check if the status indicates no data (class 02). */
export function isNoData(code: string): boolean {
  return statusClass(code) === "02";
}

/** Check if the status indicates an exception (a class starting with a letter, or 08 and above). */
export function isException(code: string): boolean {
  const cls = statusClass(code);
  if (cls.length < 2) return false;
  if (/^[A-Za-z]/.test(cls)) return true;
  return cls >= "08";
}
