---
'@deepidv/server': minor
---

Add `client.crypto.screenWallet(...)`, a synchronous crypto wallet screen (`POST /v1/crypto/screen`). Requests and results use the API's own snake_case field names, and the call is not retried automatically. `getCryptoErrorCode(error)` reads the API's error code from a failed call.
