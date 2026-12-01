# Store listing

Everything the Chrome Web Store and Edge Add-ons ask for, ready to paste, in the order the dashboards ask. Images are in `store/images/`, made by `npm run store:images` from the end-to-end screenshots (`npm run e2e` first).

## Update an existing version

The extension is live as https://chromewebstore.google.com/detail/ng-checkup/lkhkfilggifmaojbchomekpphldfobfj. For a new version: raise `version` in `package.json`, `npm run zip`, then in the Developer Dashboard open the item → Package → Upload new package, update the Store listing tab if anything changed (icon, images, description), and Submit for review. The version must be higher than the published one.

## Package

`npm run zip` → `ng-checkup-browser-<version>.zip`. Upload this file, not the folder. The version in the zip comes from `package.json`.

## Chrome Web Store

### Store listing tab

**Title** (from the manifest): ng-checkup

**Summary** (from the manifest, 132 characters at most; this one is 127):

```
Which Angular a site runs, and whether it is in trouble: version and support, development builds, hydration, script weight.
```

**Description**:

```
Click the ng-checkup icon on any website to see which Angular or AngularJS it runs and whether it is in trouble. One click, no account, nothing sent anywhere.

WHAT THE POPUP SAYS
• The Angular version and its support window: how many majors behind the latest, and whether it is still supported or already out of support.
• AngularJS, on its own or running next to Angular, which means a migration is under way. AngularJS is end of life since January 2022.
• A development build running in production: slower, larger, and it exposes debugging hooks.
• zone.js or zoneless change detection, and whether zone.js is still loaded on an Angular version that no longer needs it.
• Client rendering, server rendering, and whether hydration is on or skipped for some components.
• How much JavaScript loads before the page is usable, against the 1 MB budget a new Angular CLI project starts with.

Every finding is said as a shape and a word, never colour alone, worst first, each with a short explanation of why it matters. The toolbar badge shows the Angular major in the colour of the verdict.

THE FULL REPORT
Opens in a tab: every finding with its explanation, and every script of the site, initial and loaded later, with its size. "Copy as JSON" puts the result on your clipboard for a ticket or a spreadsheet.

FOR WHOM
• Developers and tech leads sizing up an Angular app before they take it over or quote an upgrade.
• Agencies and freelancers checking a prospect's site in one click.
• Anyone who wants to know whether a site is built with Angular, and which version.

PRIVACY
It reads only the tab you click on, and only when you click: the page, the scripts that page loaded from its own site, and their timing. Nothing on the page is clicked or changed. The result stays in the browser's session storage for that tab and is deleted when the tab navigates or closes. No telemetry, no account, no server, no ads. Open source under the MIT licence.

On localhost the production checks are off, so a development build there is a note, not a finding.

Shortcut: Alt+Shift+K checks the current page.

THE SAME RULES AS THE CLI
The verdicts come from the same rules as ng-checkup, the command line tool that grades an Angular codebase in about a minute. For the code itself (standalone components, signals, type safety, tests and a step-by-step upgrade plan) run it in the repository:

npx ng-checkup-cli --plan

Source and issues: https://github.com/stefankuburovic/ng-checkup-browser
```

**Category**: Developer Tools

**Language**: English

**Store icon** (128 × 128): `static/icons/128.png`

**Global promo video**: leave empty.

**Screenshots** (1280 × 800, in this order):

1. `store/images/1-popup.png`
2. `store/images/2-report.png`
3. `store/images/3-scripts.png`
4. `store/images/4-states.png`

**Small promo tile** (440 × 280): `store/images/promo-small.png`

**Marquee promo tile** (1400 × 560): `store/images/promo-marquee.png`

**Official URL**: none (it needs a verified domain in Search Console; leave it empty).

**Homepage URL**: https://github.com/stefankuburovic/ng-checkup-browser

**Support URL**: https://github.com/stefankuburovic/ng-checkup-browser/issues

**Mature content**: No.

### Privacy practices tab

**Single purpose description**:

```
Shows which Angular or AngularJS version the website in the current tab runs and what state it is in: support window, development or production build, zone.js or zoneless, rendering and hydration, and how much JavaScript it loads.
```

**Permission justifications**:

`activeTab`

```
To read the page the user clicked the extension on, and only that page, at the moment they click. The extension has no host permissions and cannot see any other site or tab.
```

`scripting`

```
To run the read-only check in the tab the user clicked on: it reads the page's markup, a few of the page's own JavaScript values (window.ng, window.Zone, angular.version), the scripts the page loaded from its own site, and their resource timing. Nothing on the page is clicked, submitted or changed.
```

`storage`

```
To keep the result of the last check for that tab in chrome.storage.session, so the full report tab can show it and the toolbar badge stays correct. It is deleted when the tab navigates or closes, and never leaves the browser.
```

**Remote code**: No, I am not using remote code. (Every script is in the package; the only requests are the checked page's own scripts, read as data.)

**Data usage**: tick none of the data types (the extension collects and transmits nothing). Certify all three statements:

- I do not sell or transfer user data to third parties, outside of the approved use cases
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- I do not use or transfer user data to determine creditworthiness or for lending purposes

**Privacy policy URL**: https://github.com/stefankuburovic/ng-checkup-browser/blob/main/PRIVACY.md

### Distribution tab

- **Payments**: Free of charge.
- **Visibility**: Public.
- **Distribution**: All regions.

### Test instructions (Submit dialog, optional but speeds up review)

```
No login or setup needed. Open any website built with Angular, for example https://angular.dev, and click the ng-checkup icon (or press Alt+Shift+K). The popup shows the Angular version and the findings; "Full report" opens the report tab with every script and its size. On a site without Angular, for example https://example.com, the popup says no Angular was found.
```

## Edge Add-ons (Microsoft Partner Center)

Free, no fee. Create new extension → upload the same zip.

- **Display name**: ng-checkup
- **Short description**: the Summary above.
- **Description**: the Description above (Edge needs at least 250 characters; it has about 2 700).
- **Category**: Developer tools
- **Privacy policy**: Yes, the same URL.
- **Website**: https://github.com/stefankuburovic/ng-checkup-browser
- **Support contact**: https://github.com/stefankuburovic/ng-checkup-browser/issues
- **Search terms** (at most 7):
  `Angular`, `AngularJS`, `Angular version`, `web developer tools`, `framework detector`, `hydration`, `zoneless`
- **Logo** (300 × 300): `store/images/logo-300.png`
- **Small promotional tile** (440 × 280): `store/images/promo-small.png`
- **Large promotional tile** (1400 × 560): `store/images/promo-marquee.png`
- **Screenshots**: the same four, 1280 × 800.
- **Availability**: Public, all markets.
- **Notes for certification**: the Test instructions above.
