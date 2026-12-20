package gwp

import (
	"go/ast"
	"go/parser"
	"go/token"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"testing"
)

func TestIsSuccess(t *testing.T) {
	if !IsSuccess(Success) {
		t.Fatal("expected success")
	}
	if IsException(Success) {
		t.Fatal("expected not exception")
	}
}

func TestOmitted(t *testing.T) {
	if !IsSuccess(OmittedResult) {
		t.Fatal("expected success for omitted")
	}
}

func TestWarning(t *testing.T) {
	if !IsWarning(Warning) {
		t.Fatal("expected warning")
	}
	if IsSuccess(Warning) {
		t.Fatal("expected not success")
	}
	if IsException(Warning) {
		t.Fatal("expected not exception")
	}
}

func TestNoData(t *testing.T) {
	if !IsNoData(NoData) {
		t.Fatal("expected no data")
	}
	if IsSuccess(NoData) {
		t.Fatal("expected not success")
	}
}

func TestException(t *testing.T) {
	if !IsException(InvalidSyntax) {
		t.Fatal("expected exception")
	}
	if IsSuccess(InvalidSyntax) {
		t.Fatal("expected not success")
	}
}

func TestGraphTypeViolation(t *testing.T) {
	if !IsException(GraphTypeViolation) {
		t.Fatal("expected exception")
	}
}

func TestStatusClass(t *testing.T) {
	tests := []struct {
		code string
		want string
	}{
		{"00000", "00"},
		{"42001", "42"},
		{"G2000", "G2"},
	}
	for _, tt := range tests {
		got := StatusClass(tt.code)
		if got != tt.want {
			t.Fatalf("StatusClass(%q) = %q, want %q", tt.code, got, tt.want)
		}
	}
}

func TestInformationalAndMalformedAreNotExceptions(t *testing.T) {
	for _, code := range []string{Informational, "", "0"} {
		if IsException(code) {
			t.Fatalf("IsException(%q) = true, want false", code)
		}
	}
}

func TestTimeoutAndUnavailableCodes(t *testing.T) {
	if DatabaseUnavailable != "08I01" || TransactionTimeout != "25I03" {
		t.Fatal("unexpected code")
	}
	if !IsException(DatabaseUnavailable) || !IsException(TransactionTimeout) {
		t.Fatal("expected exceptions")
	}
}

// goName turns a Rust constant name into its Go name: DATABASE_UNAVAILABLE
// is DatabaseUnavailable, INVALID_ELEMENT_ID is InvalidElementID.
func goName(rustName string) string {
	var b strings.Builder
	for _, word := range strings.Split(rustName, "_") {
		if word == "ID" {
			b.WriteString(word)
			continue
		}
		b.WriteString(word[:1] + strings.ToLower(word[1:]))
	}
	return b.String()
}

func TestStatusCodesMatchRust(t *testing.T) {
	rust, err := os.ReadFile(filepath.Join("..", "src", "status.rs"))
	if err != nil {
		t.Fatal(err)
	}
	want := map[string]string{}
	for _, m := range regexp.MustCompile(`pub const (\w+): &str = "(\w{5})";`).FindAllStringSubmatch(string(rust), -1) {
		want[goName(m[1])] = m[2]
	}
	if len(want) < 100 {
		t.Fatalf("found %d codes in src/status.rs", len(want))
	}

	file, err := parser.ParseFile(token.NewFileSet(), "status.go", nil, 0)
	if err != nil {
		t.Fatal(err)
	}
	got := map[string]string{}
	for _, decl := range file.Decls {
		gen, ok := decl.(*ast.GenDecl)
		if !ok || gen.Tok != token.CONST {
			continue
		}
		for _, spec := range gen.Specs {
			vs := spec.(*ast.ValueSpec)
			for i, name := range vs.Names {
				got[name.Name], _ = strconv.Unquote(vs.Values[i].(*ast.BasicLit).Value)
			}
		}
	}

	for name, code := range want {
		if got[name] != code {
			t.Errorf("%s = %q, want %q as in src/status.rs", name, got[name], code)
		}
	}
	for name := range got {
		if _, ok := want[name]; !ok {
			t.Errorf("%s is not in src/status.rs", name)
		}
	}
}
