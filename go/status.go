package gwp

// GQLSTATUS constants (ISO/IEC 39075 Chapter 23).
//
// The constants cover every condition in ISO/IEC 39075 Table 8. Conditions
// that gwp names but the standard does not define use implementation-defined
// subclasses (ISO 23.1): their subclass starts with I, as in 42I01.
const (
	// Success codes (class 00)
	Success       = "00000"
	OmittedResult = "00001"

	// Warning codes (class 01)
	Warning                  = "01000"
	WarningStringTruncation  = "01004"
	WarningGraphNotFound     = "01G03"
	WarningGraphTypeNotFound = "01G04"
	WarningNullEliminated    = "01G11"

	// No data (class 02)
	NoData = "02000"

	// Informational (class 03)
	Informational = "03000"

	// Connection exceptions (class 08)
	ConnectionException          = "08000"
	TransactionResolutionUnknown = "08007"
	DatabaseUnavailable          = "08I01" // implementation-defined, gRPC UNAVAILABLE

	// Data exceptions (class 22)
	DataException                    = "22000"
	StringTruncation                 = "22001"
	NumericOutOfRange                = "22003"
	NullNotAllowed                   = "22004"
	InvalidDatetimeFormat            = "22007"
	DatetimeOverflow                 = "22008"
	SubstringError                   = "22011"
	DivisionByZero                   = "22012"
	IntervalFieldOverflow            = "22015"
	InvalidCharacterValueForCast     = "22018"
	InvalidLogarithmArgument         = "2201E"
	InvalidPowerArgument             = "2201F"
	TrimError                        = "22027"
	ArrayDataRightTruncation         = "2202F"
	NegativeLimit                    = "22G02"
	InvalidValueType                 = "22G03"
	NotComparable                    = "22G04"
	InvalidDatetimeFunctionFieldName = "22G05"
	InvalidDatetimeFunctionValue     = "22G06"
	InvalidDurationFunctionFieldName = "22G07"
	ListDataRightTruncation          = "22G0B"
	ListElementError                 = "22G0C"
	InvalidNumberOfPathsOrGroups     = "22G0F"
	InvalidDurationFormat            = "22G0H"
	MultiplePropertyAssignments      = "22G0M"
	NodeLabelsBelowMinimum           = "22G0N"
	NodeLabelsAboveMaximum           = "22G0P"
	EdgeLabelsBelowMinimum           = "22G0Q"
	EdgeLabelsAboveMaximum           = "22G0R"
	NodePropertiesAboveMaximum       = "22G0S"
	EdgePropertiesAboveMaximum       = "22G0T"
	RecordMismatch                   = "22G0U"
	ReferenceInvalidBaseType         = "22G0V"
	ReferenceInvalidConstrainedType  = "22G0W"
	RecordFieldUnassignable          = "22G0X"
	RecordFieldMissing               = "22G0Y"
	MalformedPath                    = "22G0Z"
	PathDataRightTruncation          = "22G10"
	ReferentDeleted                  = "22G11"
	InvalidDynamicValueType          = "22G12"
	InvalidGroupVariableValue        = "22G13"
	IncompatibleTemporalUnitGroups   = "22G14"
	InvalidElementID                 = "22I01" // implementation-defined
	DuplicateNodeInPath              = "22I02" // implementation-defined
	DuplicateEdgeInPath              = "22I03" // implementation-defined
	IncompatibleListElementTypes     = "22I04" // implementation-defined
	InvalidPropertyReference         = "22I05" // implementation-defined
	PropertyNotFound                 = "22I06" // implementation-defined
	InvalidLabelValue                = "22I07" // implementation-defined
	InvalidElementType               = "22I08" // implementation-defined
	IncompatibleRecordFieldTypes     = "22I09" // implementation-defined

	// Transaction state (class 25)
	InvalidTransactionState       = "25000"
	ActiveTransaction             = "25G01"
	CatalogAndDataStatementMixing = "25G02"
	ReadOnlyTransaction           = "25G03"
	MultipleGraphsNotSupported    = "25G04"
	NoActiveTransaction           = "25I01" // implementation-defined
	TransactionFailedState        = "25I02" // implementation-defined
	TransactionTimeout            = "25I03" // implementation-defined, gRPC DEADLINE_EXCEEDED

	// Transaction termination (class 2D)
	InvalidTransactionTermination = "2D000"

	// Transaction rollback (class 40)
	TransactionRollback = "40000"
	CompletionUnknown   = "40003"

	// Syntax / access (class 42)
	SyntaxOrAccessError                 = "42000"
	InvalidSyntax                       = "42001"
	InvalidReference                    = "42002"
	VisuallyConfusableIdentifiers       = "42004"
	GraphTypeEdgeLabelsBelowMinimum     = "42006"
	GraphTypeEdgeLabelsAboveMaximum     = "42007"
	GraphTypeEdgePropertiesAboveMaximum = "42008"
	GraphTypeNodeLabelsBelowMinimum     = "42009"
	GraphTypeNodeLabelsAboveMaximum     = "42010"
	GraphTypeNodePropertiesAboveMaximum = "42011"
	GraphTypeNodeKeyLabelsBelowMinimum  = "42012"
	GraphTypeNodeKeyLabelsAboveMaximum  = "42013"
	GraphTypeEdgeKeyLabelsBelowMinimum  = "42014"
	GraphTypeEdgeKeyLabelsAboveMaximum  = "42015"
	DuplicateDefinition                 = "42I01" // implementation-defined
	AmbiguousReference                  = "42I02" // implementation-defined
	UnsupportedFeature                  = "42I03" // implementation-defined
	DuplicateLabel                      = "42I04" // implementation-defined
	InvalidArgumentCount                = "42I05" // implementation-defined
	IncompatibleTypes                   = "42I06" // implementation-defined
	InvalidPattern                      = "42I07" // implementation-defined
	InvalidAggregationOperand           = "42I08" // implementation-defined
	InvalidOrdering                     = "42I09" // implementation-defined
	MissingMandatoryProperty            = "42I10" // implementation-defined
	InvalidGraphModification            = "42I11" // implementation-defined
	ProcedureNotFound                   = "42I12" // implementation-defined

	// Dependent object errors (class G1)
	DependentObjectsExist    = "G1000"
	EdgesStillExist          = "G1001"
	EndpointNodeDeleted      = "G1002"
	EndpointNodeNotInGraph   = "G1003"
	GraphDependsOnSchema     = "G1I01" // implementation-defined
	GraphTypeDependsOnSchema = "G1I02" // implementation-defined
	GraphDependsOnGraphType  = "G1I03" // implementation-defined

	// Graph type violation (class G2)
	GraphTypeViolation = "G2000"
)

// StatusClass extracts the 2-character class from a 5-character GQLSTATUS code.
func StatusClass(code string) string {
	if len(code) < 2 {
		return code
	}
	return code[:2]
}

// IsSuccess checks if the status indicates success (class 00).
func IsSuccess(code string) bool {
	return StatusClass(code) == "00"
}

// IsWarning checks if the status indicates a warning (class 01).
func IsWarning(code string) bool {
	return StatusClass(code) == "01"
}

// IsNoData checks if the status indicates no data (class 02).
func IsNoData(code string) bool {
	return StatusClass(code) == "02"
}

// IsException checks if the status indicates an exception: a class that
// starts with a letter, or 08 and above.
func IsException(code string) bool {
	cls := StatusClass(code)
	if len(cls) < 2 {
		return false
	}
	if c := cls[0]; (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') {
		return true
	}
	return cls >= "08"
}
