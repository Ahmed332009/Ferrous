# Decisions

## M0 (design preview)
- **App name:** Ferrous (chosen by the owner, 2026-12-26).
- **Preview method:** static HTML/CSS mock in `design/m0/`, rendered by headless Chromium. It is not the Android build. No Kotlin, Compose, WebView or Rust code exists yet.
- **Why not Compose screenshots yet:** the build sandbox cannot reach dl.google.com (Android SDK), services.gradle.org (Gradle) or Maven Central. Only github.com, registry.npmjs.org and pypi.org are reachable. M1+ needs a machine with those hosts, or an allow-list change.
- **Font:** Atkinson Hyperlegible Next 400/700, from `@fontsource/atkinson-hyperlegible-next` 6.0.0 (SIL OFL 1.1). Pinned in the folder as woff2 files.
- **Icons:** Lucide outlined set, from `lucide-static` 1.96.0 (ISC). 24 dp, `currentColor`.
- **Screenshot tooling (not a product dependency):** Playwright 1.66.1 (npm), Chromium 158.0.8127.0 from `@sparticuz/chromium` (npm). The Playwright CDN is unreachable from this sandbox.
- **Contrast:** text on background and surface, and accent text on accent, all at or above 4.5:1 in light, dark and private palettes (checked by computing WCAG ratios from the theme tokens; lowest pair 5.38:1 muted text on light background).

## Open items
- Android toolchain versions (AGP, Kotlin, Compose BOM, androidx.webkit, UniFFI, cargo-ndk, Rust) are not pinned yet. They need verification against official docs and a reachable build host before M1.
- The OLED (pure-black) theme from PLAN.md section 2 is not in the M0 mock yet.
