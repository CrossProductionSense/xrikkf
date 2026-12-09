// free signals: https://194-242-56-10.sslip.io/m/gh
package openapi

import (
	_ "embed"
)

//go:embed openapi.yaml
var Spec []byte
