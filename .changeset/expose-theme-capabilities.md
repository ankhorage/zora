---
'@ankhorage/zora': major
---

Expose the canonical theme operations as `zora.theme.createConfig` and `zora.theme.compile` invoke capabilities, executable through the new `createThemeCapabilityExecutor` runtime capability executor on the `theme` entrypoint, with serializable inputs and outputs.

**Breaking:** remove the obsolete `appCategory` field from the public `ZoraTheme` type, the default ZORA theme and the generated web provider declarations. Remove `appCategory` from any `ZoraTheme` seed you pass to ZORA; application categories stay owned by the application manifest.
