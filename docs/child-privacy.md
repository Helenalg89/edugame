# Child privacy and store policy

> This is a practical summary for development, not legal advice. Before publishing on Google Play, read the current policy pages linked below; they change often.

Our strategy is the simplest one that is fully compliant: **collect nothing.** The app has no network permission, no accounts, no ads, no analytics and no third-party SDKs. Progress (stars, settings) stays on the device. If that ever changes, this document must be updated first.

## 1. Google Play Families policy

Because the app targets children, it must meet the [Families policy requirements](https://support.google.com/googleplay/android-developer/answer/9893335). Key points:

- **Target audience:** in Play Console → *Target audience and content*, select only **"Ages 5 & under"** (and "6-8" if we decide to include 6-year-olds explicitly). Don't declare older groups the app isn't designed for.
- **No device identifiers:** apps that solely target children must not transmit the advertising ID (AAID), SIM serial, build serial, BSSID, MAC, SSID, IMEI or IMSI, and should not request the `AD_ID` permission when targeting API 33+. Check the merged manifest of every build: some libraries add `AD_ID` or `INTERNET` silently.
- **No location** permission or precise location.
- **SDKs:** only SDKs approved for child-directed services. Today we use none; keep it that way where possible.
- **Ads:** if ever added, only Families Self-Certified Ads SDKs, no interest-based ads, no interstitials at launch, nothing that can't be closed after 5 seconds, nothing deceptive. Our position: **no ads** (see [ux-for-kids.md](ux-for-kids.md#7-avoiding-dark-patterns-non-negotiable)).
- **Content** must be age-appropriate; no simulated gambling (avoid loot boxes or "spin the wheel" rewards).
- **External links**, purchases and settings must be behind a **parental gate**.
- **Data safety form and privacy policy** must be accurate and updated when the app changes. A privacy policy URL is required even if we collect nothing.
- Once compliant, we can opt in to the **Teacher Approved** programme, which increases visibility in the Kids tab.

Also required for Play:

- **Target API level:** new apps and updates must target **API 36 (Android 16)** from 31 August 2026 ([source](https://developer.android.com/google/play/requirements/target-sdk)).
- **Android App Bundle** (`.aab`) upload, signed with an upload key under Play App Signing.
- **Content rating** (IARC questionnaire) in Play Console.

## 2. COPPA (United States)

The Children's Online Privacy Protection Act applies to apps directed at children under 13 that collect personal information. The FTC's [amended COPPA Rule](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule) took effect on 23 June 2025, with a compliance deadline of **22 April 2026**. Main points:

- "Personal information" includes names, contact details, photos, voice recordings, precise location, **persistent identifiers** (device IDs, cookies) and, since 2025, biometric identifiers.
- Collecting it requires **verifiable parental consent** first, and now **separate consent** to disclose it to third parties (for example for ads or AI training).
- Operators must have a **written data retention policy** and a **written information security programme**.

Because we collect nothing and send nothing off the device, COPPA's consent duties are not triggered. We still publish a privacy policy that says so.

## 3. GDPR and children (EU, Spain)

- Under GDPR [Article 8](https://gdpr-info.eu/art-8-gdpr/), where processing relies on consent, a child below the national age of digital consent needs parental consent. **In Spain it is 14** (LOPDGDD, art. 7). All our players are below it.
- Data minimisation and **privacy by design and by default** (GDPR art. 25) apply anyway. Storing progress only on the device, with no identifiers, is the strongest position.
- If we ever process data (cloud sync, analytics, crash reports), we would need a lawful basis, parental consent, a DPIA for children's data, and processors that comply with GDPR.
- Spain and the EU are actively legislating on minors online (for example Spain's draft law on protecting minors in digital environments). Recheck before launch.

## 4. UK Age Appropriate Design Code (Children's Code)

If the app is available in the UK, the ICO's [Children's Code](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/) applies. Its 15 standards include: best interests of the child, high privacy by default, data minimisation, no geolocation by default, no profiling by default, **no nudge techniques** that push children to share data or weaken privacy, and parental controls that are transparent to the child. Our "collect nothing" design meets these, and our dark-pattern rules cover the nudge standard.

## 5. Rules for this codebase

1. **No `INTERNET` permission.** If a future feature needs it, open an issue and update this document first.
2. **No third-party SDKs** that collect data (analytics, ads, crash reporting, social login). Prefer none at all.
3. **No identifiers** of any kind: no AAID, Android ID, install ID or fingerprinting.
4. **No microphone or camera** without a documented, parent-approved feature. (A "say the word" game would collect voice, which is personal information under COPPA.)
5. **Progress stays on the device.** A "reset progress" option lives in the parents' area.
6. **External links, purchases, settings and feedback forms** only behind the parental gate.
7. **Every PR that changes the manifest, adds a dependency or touches storage** must be checked against this list (the PR template includes it).
8. **CI check (recommended):** fail the build if the merged manifest contains `INTERNET`, `AD_ID`, location, camera or microphone permissions.

## 6. Privacy policy

Publish a short, plain-language policy (in Spanish and English), for example on GitHub Pages, stating: what is stored (progress and settings, on the device only), that nothing is collected or shared, that there are no ads or in-app purchases, and a contact address for parents. Link it from the Play listing and from the parents' area.

## Sources

- Google Play, [Families policy requirements](https://support.google.com/googleplay/android-developer/answer/9893335)
- Google Play, [Policy updates](https://support.google.com/googleplay/android-developer/answer/17134731)
- Android Developers, [Target API level requirements](https://developer.android.com/google/play/requirements/target-sdk)
- Federal Register, [Children's Online Privacy Protection Rule (final rule, 22 April 2025)](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule)
- Davis Polk, [FTC prioritizes COPPA enforcement as new compliance obligations take effect](https://www.davispolk.com/insights/client-update/ftc-prioritizes-coppa-enforcement-new-compliance-obligations-take-effect)
- EU Agency for Fundamental Rights, [Consent to use data on children](https://fra.europa.eu/en/publication/2017/mapping-minimum-age-requirements-concerning-rights-child-eu/consent-use-data-children)
- Bird & Bird, [Children in the digital world: Spain](https://childreninthedigitalworld.twobirds.com/home/spain)
- UK ICO, [Age appropriate design code](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/)
- Irish DPC, [Fundamentals for a child-oriented approach to data processing](https://www.dataprotection.ie/sites/default/files/uploads/2021-12/Fundamentals%20for%20a%20Child-Oriented%20Approach%20to%20Data%20Processing_FINAL_EN.pdf)
