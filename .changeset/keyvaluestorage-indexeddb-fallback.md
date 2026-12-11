---
"@walletconnect/keyvaluestorage": patch
---

Fall back to localStorage when opening IndexedDB fails because the browser has none or can't open it, instead of rejecting unhandled and never finishing initialization.
