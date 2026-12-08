---
'@deepidv/server': minor
---

Add `client.cryptoScreening.screenWallet(...)`, a synchronous crypto wallet screen (`POST /v1/crypto/screen`). Requests and results use the API's own snake_case field names. The call is never retried automatically, because the API records an audit event and charges for each call. `getCryptoErrorCode(error)` reads the API's error code from a failed call, including `SCREENING_UNAVAILABLE`, which arrives as a 500.
