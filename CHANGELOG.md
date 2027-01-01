# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [3.7.8] - 2026-12-31

### Fixed

- The links in `LinkDetail` lighten on hover in dark mode, to `brand-light`, so they stay readable against the panel. In light mode they still darken.

## [3.7.7] - 2026-12-31

### Fixed

- `LinkTable` scrolls sideways inside its own box on narrow viewports, and the page around it stays put. The heading of its last column, for screen readers only, is clipped with the rest of the table.

## [3.7.6] - 2026-12-30

### Fixed

- The lines inside `LinkDetail`'s panels (under the headers, between rows, and around the deep link parameters) take their color from `--color-popover-border`, through `.border-themed` and the new `.divide-themed`, so they follow the host's color theme like the panels' outlines. The bundled stylesheet has light and dark fallbacks when the variable isn't set. A host without the bundled stylesheet must define both classes.

## [3.7.5] - 2026-12-30

### Fixed

- The X button of `CreateLinkModal` and `EditLinkModal` is named "Close" for screen readers, and its icon is hidden from them.

## [3.7.4] - 2026-12-29

### Fixed

- `LinkDetail`'s panels take their border color from `--color-popover-border`, through `.surface-popover`, so their outlines follow the host's color theme. The bundled stylesheet has light and dark fallbacks when the variable isn't set. A host that defines its own `.surface-popover` without the bundled stylesheet needs a `border-color` in it.

## [3.7.3] - 2026-12-27

### Fixed

- Screen readers announce a toast's message when it appears: the toast container is a polite live region that is on the page before the first toast.
- The toast close button is named "Dismiss notification", and the toast's icons are hidden from screen readers.

## [3.7.2] - 2026-12-26

### Fixed

- Toasts stay fully on screen on narrow viewports, with the same margin on both sides, and wrap a long word without spaces. From 640px up they keep their place at the top right, at most 448px wide.
- The empty area beside and between toasts lets clicks through to the page.

## [3.7.1] - 2026-12-14

### Changed

- `CreateLinkModal` and `EditLinkModal` ease in when they open: the panel fades in while moving 12px down into its centered position (220ms), and the backdrop fades in (180ms). They close immediately, as before. The animations are the `animate-modal-in` and `animate-backdrop-in` classes, and the bundled stylesheet defines them. A host that builds with its own Tailwind config needs the same `modal-in` and `backdrop-in` keyframes for the entrance to show; without them the modals appear at once.

## [3.7.0] - 2026-12-11

### Added

- `LinkTable` ends each row with a ⋯ menu of the link's actions, in a fixed order: Copy URL, Open link, QR code, Duplicate, View analytics, Edit, then Delete in red after a divider. Copy URL and Open link are always there; the others show when the host passes `onShowQrCode`, `onDuplicate`, `onViewAnalytics`, `onEdit` or `onDelete`. `canEdit` can leave Edit out for a given link. The menu is rendered into `document.body`, opens upward when there is no room below, and closes on Escape, an outside click or scrolling; the arrow keys move between items.
- `LinkDetail`'s QR section carries `data-link-detail-section="qr"`, so a host can scroll to it.

### Changed

- `LinkTable` rows no longer show Open and View analytics icons beside the short URL; both are in the row menu. The Copy icon stays.

## [3.6.1] - 2026-11-25

### Fixed

- `CreateLinkModal` and `EditLinkModal` use the LinkForty teal for their Create Link and Save Changes buttons, checkboxes, focus rings, selected targeting options, the "Hide Advanced Options" link, the Add Parameter button and the two callouts, in place of a fixed blue. Their Cancel buttons and unselected targeting options are transparent with a themed outline, and their dividers use the themed `border-themed` color, so both modals follow the host's color theme like their other surfaces.
- The bundled stylesheet includes the `brand` color classes (`bg-brand`, `text-brand`, `border-brand` and their variants). `LinkDetail` uses them for the selected QR option, which had no background without them.
- `EditLinkModal`'s Save Changes button and `LinkDetail`'s Download button use `bg-brand` in place of `btn-primary`, a class the bundled stylesheet doesn't define, so they have their teal background without a host stylesheet.
- The bundled stylesheet defines `.border-themed`, with light and dark fallbacks when the host sets no `--color-popover-border`.
- `LinkChannelField` (in both link modals) uses the teal focus ring.

## [3.6.0] - 2026-11-23

### Added

- `LinkTable` shows optional Installs, Conversions and Revenue columns for a recent period, after Clicks, when given `results` (per-link figures, keyed by link id) and `resultsDays` (the period's length, shown in the headers; 30 by default). A link without figures shows dashes. Without `results` the table is unchanged.
- `LinkTable` takes an optional `clicksPeriod` (e.g. "90 days"), shown under the Clicks header in the same small type, so a host can say which period its click counts cover when they differ from `resultsDays`. Without it the header is unchanged.
- The `LinkResultFigures` type is exported.

## [3.5.0] - 2026-11-15

### Added

- A channel picker ("Where will this link go?") in `CreateLinkModal` and `EditLinkModal`: email, push or SMS; bio or social; website; QR or print; or product link. Choosing a template with a channel pre-selects it, and "Not set" leaves it to the template or UTM medium on create and clears it on edit. A link an app created for a user to share shows "User share (created by your app)" and is not editable.
- The `LinkChannel` type, `channel` on `Link`, `CreateLinkRequest`, `UpdateLinkRequest` and template settings, and `LINK_CHANNEL_OPTIONS` and `linkChannelLabel()`.

### Fixed

- `EditLinkModal` keeps what was typed when the host re-renders. It reloads the form from the link only when the link, the open state or the offered domains change, not whenever a new `domains` array is passed or the prop is left out.

## [3.4.0] - 2026-11-12

### Added

- `LinkDetail`'s QR panel can put a rounded tile in any color behind the logo ("Background behind the logo"), so a white or light logo works on a dark-on-light code. It is off by default, goes in the preview and download URL, and is saved with the design.
- `logoBackground` on `QrDesign`.

## [3.3.0] - 2026-11-11

### Added

- `LinkDetail`'s QR panel styles the code: dots (square, rounded or dots), corners (square, rounded or circle), a corner color or "Same color as the dots", and a logo in the center (none, the brand logo, or one uploaded for the link). A saved design keeps the foreground and background colors too. Every style option goes in the preview and download URL, so the image is always the one on screen.
- A warning under the preview when the foreground is lighter than the background or their contrast is under 4:1, which many scanners can't read. It doesn't block the download.
- `LinkDetail` props `qrDefaults` (the style a link without its own design starts from), `brandLogoUrl` (offers the brand logo), `onSaveQrDesign` (shows "Save for this link" and "Reset to workspace default") and `onUploadQrLogo` (shows "Upload…"). All are optional; without the callbacks the panel styles downloads only.
- `QrDesign` type (with optional `color` and `bgcolor`), and `qr_design` on `Link`.

## [3.2.3] - 2026-11-07

### Changed

- `LinkDetail` updates the QR preview 250 ms after the foreground or background color stops changing, instead of requesting a new image for every step of a color-picker drag. Downloads always use the colors as chosen.

## [3.2.2] - 2026-11-03

### Changed

- Sample values in a Storybook story. Stories are not published, so the package contents are unchanged.

## [3.2.1] - 2026-10-28

### Changed

- The Targeting Rules section of `CreateLinkModal` and `EditLinkModal` now says what happens to a visitor who doesn't match: they see the not-found page instead of the link's destination.

## [3.2.0] - 2026-10-26

### Added

- **Shorter URLs on a workspace's own hosts.** `LinkTable` and `LinkDetail` take an optional `ownHosts` list. For a templated link on one of those hosts, they show, copy and QR-encode `https://{host}/{code}` instead of `https://{host}/{templateSlug}/{code}`. `LinkDetail` lists the template form under it as "Also works", with its own Copy button. Without `ownHosts`, nothing changes.
- `shortUrlForms(link, baseOrigin, ownHosts)` is exported for hosts that print the same URLs elsewhere.

## [3.1.0] - 2026-10-21

### Added

- **Install windows under an hour.** The Attribution Window select in `CreateLinkModal` and `EditLinkModal` offers 5, 15 and 30 minutes alongside the hour presets, and sends `attributionWindowMinutes` for those (`attributionWindowHours` otherwise). A link's or template's window that isn't a preset is listed as its own option.
- **Match each click to one install only.** A checkbox in both modals sends `oneInstallPerClick`; `CreateLinkModal` turns it on when the selected template's `defaultOneInstallPerClick` is set.
- `INSTALL_WINDOW_OPTIONS`, `installWindowValue`, `installWindowFields` and `installWindowOptions` are exported for hosts that edit the same setting.
- Types: `Link.attribution_window_minutes`, `Link.one_install_per_click`, `CreateLinkRequest.attributionWindowMinutes`, `CreateLinkRequest.oneInstallPerClick`, and the template settings `defaultAttributionWindowMinutes` and `defaultOneInstallPerClick`.

### Fixed

- `EditLinkModal` keeps a link's install window when it isn't one of the presets. Before, the select had no matching option and a save sent the first one, 1 hour.

## [3.0.3] - 2026-09-27

### Fixed

- The `CreateLinkModal` and `EditLinkModal` backdrop no longer switches to a navy tint in dark mode. Both now use the same neutral gray backdrop in light and dark, so they match a host's other dialogs.

## [3.0.2] - 2026-09-21

### Fixed

- **The stylesheet ships.** `@linkforty/ui/styles` pointed at `dist/styles/index.css`, but no build had ever produced that file, so `import '@linkforty/ui/styles'` failed to resolve and every component rendered unstyled outside the LinkForty dashboard. The build now compiles it (Tailwind, minified, ~27 KB).
- **Surfaces are self-contained.** Panels, cards, table chrome and inputs use `surface-popover`, `surface-card`, `surface-sunken`, `surface-table` and `surface-table-header`, which only the LinkForty dashboard defined. The stylesheet now defines them, with light defaults and dark ones under `prefers-color-scheme: dark`, and reads the host's `--color-popover-bg`, `--color-popover-border`, `--color-input-bg`, `--color-input-border`, `--color-table-bg` and `--color-table-header-bg` custom properties when set — so a host can theme all of them at once.
- `OrganizationAppConfig` has a Storybook story.

## [3.0.1] - 2026-09-21

Same contents as 3.0.0. Re-released under a new version number because the registry refused `3.0.0`: a `@linkforty/ui` package had been published and unpublished earlier in 2026, and npm never reuses a version number that existed before. This is the first version of the package available on npm.

## [3.0.0] - 2026-09-21

This release brings the published package back in line with the copy that the LinkForty dashboard is built from, which had moved on without it since 2.0.0. It is a large breaking release; read the Removed and Changed sections before upgrading.

### Removed

- **BREAKING: `DeviceSimulator` and `LiveRequestInspector`** — not part of the maintained package. Stay on 2.0.0 if you depend on them.
- **BREAKING: `Link.original_url` / `CreateLinkRequest.originalUrl`** — a link's destination is its `web_fallback_url` plus the platform store URLs; there is no separate original URL.
- **BREAKING: Open Graph fields** — `og_title`, `og_description`, `og_image_url`, `og_type` on `Link` and their camelCase request counterparts. Social previews are configured outside the link form.
- **BREAKING: `LinkTemplateSettings`** — the settings shape is inlined as `LinkTemplate['settings']`; `LinkTemplate.userId` is gone.

### Changed

- **BREAKING: `LinkTable` props** — `onEdit`, `onDelete`, `onViewQRCode` and `baseUrl` are removed. The table is now read-only navigation: `onInspect(link)`, `onViewAnalytics(link)`, optional row selection (`selectedIds`, `onSelectionChange`), and the short URL is built from `defaultDomain` / `customDomain` plus the link's own `domain`.
- **BREAKING: `Link.userId` is required again** (2.0.0 made it optional).
- **BREAKING: template settings keys** — `defaultIosUrl` → `defaultIosAppStoreUrl`, `defaultAndroidUrl` → `defaultAndroidAppStoreUrl`, matching the link fields renamed in 2.0.0.
- `UpdateLinkRequest.expiresAt` accepts `null` to clear an expiration date.
- Toasts render through a portal on `document.body`, so they are no longer clipped by a transformed or overflow-hidden ancestor.
- Peer and runtime dependencies are unchanged.

### Added

- **`LinkDetail`** — read-only view of a link: basic information with copyable short URL and QR code, campaign (UTM) parameters, template, project, deep link info, fallback paths, targeting rules, and a Launchpad funnel card loaded through `fetchLaunchpadStats`. Types `LinkDetailProps`, `DiscoveredLink`, `LaunchpadLinkStats`. `renderUtmValue` lets the host overlay friendly names for UTM values.
- **`OrganizationAppConfig`** — the form for a workspace's app configuration (URI scheme, iOS team/bundle id, Android package and SHA-256 fingerprints, Universal Link / App Link domains, default store and fallback URLs, ephemeral deep links). Types `AppConfig`, `OrganizationSettings`, `Organization`.
- **Project assignment** — `CreateLinkModal` / `EditLinkModal` take `projects?: Project[]` and send `projectId` (`null` clears it). `Link` carries `project_id`, `project_name`, `project_color`; `PROJECT_COLORS` and `DEFAULT_PROJECT_COLOR` constants.
- **Custom domain assignment** — both modals take `domains?: CustomDomainOption[]` and `defaultDomain?: string`, show a Domain select when there is a real choice, and send `domainId` (`null` returns the link to the workspace default). `Link` carries `domain_id`, `domain`, `short_url`.
- `CreateLinkModal` takes `orgAppConfig?: AppConfig` to prefill deep-linking fields; `EditLinkModal` takes `templates?: LinkTemplate[]`.
- `Link` fields `custom_scheme_url`, `append_click_id`, `launchpad_mode`, `event_attribution_window_hours`; matching `customSchemeUrl`, `appendClickId`, `launchpadMode`, `eventAttributionWindowHours` on the request types.
- `DEFAULT_SHORTLINK_DOMAIN` constant.
- `CHANGELOG.md` ships in the npm package.

## [2.0.0] - 2026-02-20

### Changed

- **BREAKING: Renamed platform URL fields** to match Core v1.6.0 — `ios_url` is now `ios_app_store_url`, `android_url` is now `android_app_store_url` (types, form schemas, and submit handlers all updated)
- **BREAKING: `Link.userId` is now optional** — Core v1.5.0 made `userId` optional across the framework
- **BREAKING: Renamed camelCase API fields** — `iosUrl` → `iosAppStoreUrl`, `androidUrl` → `androidAppStoreUrl` in `CreateLinkRequest` and `UpdateLinkRequest`
- **LinkTable short URLs now include template slug** — `getShortUrl()` renders `baseUrl/templateSlug/shortCode` when `template_slug` is present
- Updated form labels: "iOS App URL" → "iOS App Store URL", "Android App URL" → "Android App Store URL"

### Added

- **Deep Linking section** in CreateLinkModal and EditLinkModal — App URI Scheme, Deep Link Path, iOS Universal Link, Android App Link fields
- `template_id`, `template_slug`, `app_scheme`, `ios_universal_link`, `android_app_link`, `deep_link_path`, `deep_link_parameters` fields to `Link` type
- `appScheme`, `iosUniversalLink`, `androidAppLink`, `deepLinkPath`, `deepLinkParameters` fields to `CreateLinkRequest`
- `LinkTemplateSettings` interface (extracted from inline type)
- `userId` field to `LinkTemplate` type
- EditLinkModal now populates OG fields and attribution window from link data

## [1.0.0] - 2025-11-20

### Added

- Initial release with LinkTable, CreateLinkModal, EditLinkModal components
- Shared TypeScript types for Link, LinkTemplate, CreateLinkRequest, UpdateLinkRequest
- Storybook component explorer
- Tailwind CSS styling
- Vite library build with ESM and CJS outputs
