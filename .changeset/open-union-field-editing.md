---
'@ankhorage/zora': minor
---

Structure Projection now edits a union without a discriminator through the one variant that matches its current value. A value that matches more than one variant stays read-only with a diagnostic.
