export default {
  common: {
    homeLink: "Back to Home",
    language: "Language",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    footer: "Footer",
    notFound: "This page could not be found.",
    back: "Back to home",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    support: "Support",
  },
  meta: {
    guide: "Getting started & understanding your logs",
    guideDescription:
      "Find an analytics log, import it into MochiLog, and understand capacity and charge cycles.",
    privacyDescription:
      "On-device analysis, optional iCloud sync, Apple Watch transfers, and sharing.",
    termsDescription: "Terms and conditions for using MochiLog.",
    supportDescription: "MochiLog help, contact information, and reporting a problem.",
  },
  copy: {
    nav: ["Features", "Guide", "Support"],
    skip: "Skip to content",
    menu: "Menu",
    periodLabel: "Sample period",
    chartLabel: "Sample line chart showing capacity changes over time",
    sampleLabel: "SAMPLE",
    axis: ["APR", "OCT ’25", "SEP ’26"],
    cycleUnit: "cycles",
    altStore: " is also available. The PAL version has no in-app donations.",
    faqLabel: "FAQ",
    title: "A clearer picture of your battery, over time.",
    description:
      "MochiLog turns iPhone and iPad analytics logs into battery records. Explore capacity and cycle trends, sync with iCloud, and view records on Apple Watch.",
    eyebrow: "BATTERY RECORDS FOR IPHONE & IPAD",
    hero: ["Your battery today.", "Its story over time."],
    intro:
      "Capacity, charge cycles, and the changes in between.\nTurn everyday logs into a better understanding of your devices.",
    download: "Download on the App Store",
    guideLink: "See how it works",
    free: "Free · In-app purchases",
    sample: "Illustrative preview · Sample data",
    preview: "Battery records preview",
    history: "Battery history",
    health: "Estimated capacity",
    cycles: "Charge cycles",
    capacity: "Logged capacity",
    months: ["6 months", "1 year"],
    record: "Build a history. Discover the changes.",
    facts: [
      ["Record", "Capacity, cycles, and log dates"],
      ["Explore", "Compare your history in charts"],
      ["Take it with you", "On iPhone, iPad, and Watch"],
    ],
    featureKicker: "YOUR BATTERY, OVER TIME",
    featureTitle: ["More than a number.", "A history you can see."],
    featureIntro:
      "Make sense of the details in your analytics logs. Keep each device’s records together and explore them at your own pace.",
    features: [
      {
        icon: "chart",
        title: "Connect the dots.",
        text: "See capacity and charge cycles change over time. Keep separate records for each of your devices.",
      },
      {
        icon: "import",
        title: "Share a log. Open MochiLog.",
        text: "Open MochiLog from the analytics log’s share menu to import it. You can also import a saved file from the app.",
      },
      {
        icon: "cloud",
        title: "Pick up where you left off.",
        text: "Enable iCloud sync to share records between your iPhone and iPad using the same Apple Account.",
      },
      {
        icon: "watch",
        title: "A quick look, on your wrist.",
        text: "Send records to your paired Apple Watch and view the devices imported on your iPhone. This does not continuously measure the Watch’s own battery.",
      },
    ],
    macKicker: "PC 1.0.11 · AUTOMATIC LOG COLLECTION",
    macTitle: "Less time finding logs.\nMore time seeing the story.",
    macIntro:
      "MochiLog Mac and Windows collect daily battery logs for you to receive and record when you open the mobile app. An optional tab also shows current cycle count and capacity, separate from history. Manual mobile import remains available without a computer.",
    macBenefits: [
      "Includes paired Apple Watch logs stored on iPhone",
      "Transfers batches securely from Mac or Windows to iPhone or iPad",
      "Switch on Live Battery in settings to see current readings separately from history",
    ],
    macFootnote:
      "PC 1.0.11 is available on GitHub, and mobile 4.2.0 is available on the App Store. PC Transfer requires iOS/iPadOS 27, macOS 27 or Windows 11. Daily log collection needs an unlocked device. Current values are not saved to history or iCloud.",
    privacyKicker: "PRIVATE BY DESIGN",
    privacyTitle: "Your logs. Your device.",
    privacyText:
      "Log analysis runs on your device. iCloud sync is optional, and Mac transfer stays on your local network. Support receives the information you send when you contact us.",
    privacyLink: "How your data is handled",
    howKicker: "GETTING STARTED",
    howTitle: "Your first record, in 3 steps.",
    howIntro: "Start with one recent analytics log. An in-app tutorial helps you along the way.",
    steps: [
      {
        title: "Find an analytics log",
        text: "Go to Settings → Privacy & Security → Analytics & Improvements → Analytics Data. Look for a file starting with Analytics-.",
      },
      {
        title: "Open it in MochiLog",
        text: "Use the log’s share button and choose MochiLog. If it isn’t listed, save the log to Files, then import it from the app.",
      },
      {
        title: "Explore your records",
        text: "Review and save capacity, cycles, and other available values. Add logs from different dates to see trends in the charts.",
      },
    ],
    nextTitle: "More time with your records.",
    nextText:
      "4.0.0 adds automatic log collection, current battery readings and multi-record deletion. This release supports eight languages and still works without a PC.",
    beta: "Check TestFlight",
    betaNote: "Beta features and available places depend on the current distribution.",
    faqTitle: "A few things worth knowing.",
    faqs: [
      {
        q: "Why is the capacity different from Settings?",
        a: "MochiLog displays values from logs and calculations using reference capacities. Calculation methods and recording dates can differ from Settings. For repair or replacement decisions, refer to Apple’s guidance and official diagnostics.",
      },
      {
        q: "Why can’t I find an analytics log?",
        a: "Log availability depends on your settings and OS. Changing analytics sharing settings may not generate a log immediately. Check again later and refer to the in-app tutorial for supported logs.",
      },
      {
        q: "Which devices and OS versions are supported?",
        a: "iOS and iPadOS 16 or later, with watchOS 9 or later for Apple Watch. iCloud sync requires iOS or iPadOS 17 or later. Some features vary with the app and OS version. Available data varies by device and log format. See the App Store for current requirements.",
      },
      {
        q: "Does MochiLog measure my battery automatically?",
        a: "Normal records use imported Analytics logs. After initial setup, the PC companion can collect and transfer daily logs and offers an optional current-values view. Current values are not saved as history. Manual import still works on mobile without a computer.",
      },
      {
        q: "Can I import multiple files?",
        a: "The public release has known OS-related limitations, and multi-file imports are being improved. If an import does not work, import your files one at a time.",
      },
    ],
    finalTitle: "A log today. A little more insight tomorrow.",
    finalText: "Get to know the devices you use every day.",
    disclaimer:
      "Values are reference information derived from logs. They do not replace official Apple diagnostics or hardware warranties.",
  },
  guide: {
    title: "Start with a log. Build a history.",
    callout: "If a log is missing or won’t import",
    help: "Analytics data may take time to appear. If multiple files fail to import, try one at a time. iCloud sync requires iOS or iPadOS 17 or later. Some features vary with the app and OS version.",
    topics: [
      {
        title: "A new way to use your paired computer.",
        paragraphs: [
          "The Mac or Windows companion collects daily Analytics files for your mobile app to receive when opened. Complete initial trust and QR pairing, then let mobile handle parsing and recording. Manual import remains available without a computer.",
          "Enable Settings → Advanced Settings → Live Battery (off by default) to see a table of understood readings such as cycle count, charging and voltage, using existing computer pairings. Uncertain capacity fields remain in details. Open Show detailed information to inspect uncertain internal fields and channel metadata. Desktop Live Battery also has its own tab, with paired devices first in Overview. Mobile shows friendly model names, combines identical values from multiple computers reading the same device, and compares only differing fields. Each source keeps its acquisition time and state. Values refresh while open; only changed values are transferred, encrypted. Values are not saved to history, records or iCloud. Missing fields and outdated values are shown separately.",
          "Mobile 4.2.0 is available on the App Store, and MochiLog Mac and Windows 1.0.11 are available on GitHub. Windows 11 is required; initial USB trust uses Apple Devices or classic iTunes from Apple. Daily-log collection requires an unlocked device. Current-value acquisition can also fail depending on OS and connectivity, and is separate from daily logs or official Apple diagnosis.",
        ],
      },
      {
        title: "Choose how to collect your logs.",
        paragraphs: [
          "Settings → Automatic Log Collection contains independent PC and on-device options. On-device acquisition is experimental and off by default. It connects to your own diagnostic service through a compatible local VPN/reflector route. Explicitly reuse your own OS pairing from an updated authenticated computer, or import an RPPairing file. Initial OS trust and a compatible route are required. On-device collection supports iOS/iPadOS 17 or later. Initial pairing entirely on the device requires 27 or later and Developer Mode. From 4.0.0 beta 1050, an unlocked device with its VPN connected can also attempt collection while the app is not displayed, when iOS allows it. Complete files are analyzed and recorded the next time you open the app. Timing and intervals are not guaranteed. Daily diagnostics record OS wakes, starts, completion and interruptions; feature-file headers identify the log format and app version.",
          "From 4.0.0 beta 1051, Settings → Debug → Activity logs groups daily device logs, received computer logs, and retention settings. Saved logs remain available when on-device or PC collection is disabled. On iPad, they open in the settings detail pane.",
          "From 4.0.0 beta 1054, error logs are grouped by date and searchable by message. Wider iPad screens show the list and details side by side. Activity logs can be browsed by date, device and feature. Page controls above the text let you move through large logs or jump directly to their first and last pages; copying or sharing still includes the full text. Opening or refreshing the viewer does not start collection or transfer. Mac 0.2.26 and Windows 0.1.24 also improve loading of large logs.",
          "Beta 1055 recognizes fully saved on-device reports and recovers them for import, preventing unnecessary downloads of the same file. Mac 0.2.27 and Windows 0.1.25 prioritize newer reports and retry unreadable files individually. Activity logs record failure reasons, retry times and progress from saving to import. Existing pairings remain valid.",
          "Beta 1058 adds multiple selection and deletion of battery records from Home. Tap Select, check records and confirm the count before deleting; select all and deselect all are available. Records changed on another device during confirmation are skipped. With iCloud sync enabled, deletion also applies to synced devices.",
          "Beta 1057 and later with Mac 0.2.29 or Windows 0.1.27 sends current mobile LAN endpoints inside encrypted requests. Companions verify those candidates using existing OS trust when VPN routing makes the transfer peer different from the diagnostic endpoint. No re-pairing is needed. Failed downloads and retry waiting remain visibly incomplete, while multi-PC history exchange and older-version communication are retained.",
          "The VPN is provided by a separate app. A MochiLog QR alone cannot establish Apple OS trust. Fully wireless initial setup, Developer Mode-off operation and background acquisition are not guaranteed. Both paths use the same import queue to avoid duplicates.",
          "Confirmed iCloud sync on both devices and the same Apple Account also allow current battery readings from other devices paired with the same PC. PC automatic update checks are off by default and can be enabled in the initial prompt or settings. These additions require MochiLog 4.0.0 (1041), Mac 0.2.20 or Windows 0.1.17 or later.",
        ],
      },
      {
        title: "Logs from other devices, with their original identity.",
        paragraphs: [
          "In the multi-device sharing feature under development, iPhone and iPad paired with the same computer can receive each other’s logs encrypted only when both have iCloud sync enabled and the same Apple Account is confirmed. The rule applies per recipient with three or four devices too. Sync off, different accounts or unconfirmed settings prevent sharing. If the source app has not been opened recently, sharing waits for confirmation. Logs already deleted on the computer cannot be recovered.",
          "Source device identities are preserved, and duplicate transfers and records are avoided. Another recipient’s acknowledgement protects the source’s pending queue. Log collection and current battery acquisition run independently.",
          "For multi-device sharing, update to MochiLog 4.0.0 beta 1052 or later and Mac 0.2.25 or Windows 0.1.23 or later. When a log omits its model, the authenticated source device supplies it. Verified older records with the wrong model are corrected while preserving dates, record IDs and measurements. Existing pairing is retained.",
        ],
      },
    ],
    sections: [
      [
        "Capacity is a value recorded in your log.",
        "mAh measures electric charge capacity. MochiLog shows logged capacity values and ratios to reference capacities. These estimates can fluctuate with temperature, usage, and OS corrections. They are not an official diagnosis that is more accurate than Settings.",
      ],
      [
        "One cycle means 100% of use, in total.",
        "Using 50% on each of two days amounts to one cycle. It is not the number of times you plug in a charger. Cycle count alone does not determine replacement timing; consider real battery life and Apple’s diagnostics too.",
      ],
      [
        "Build a history for the same device.",
        "Logs from different dates help you see longer-term trends rather than focus on daily fluctuations. Some values may be unavailable depending on the log format and the information it contains.",
      ],
      [
        "Choose how to sync and share.",
        "Enabling iCloud sync stores records in your private database. Your paired iPhone transfers records to Watch. Before sending a log to support, check for identifiers or other information and share only what is necessary.",
      ],
    ],
    apple: "Apple: iPhone battery and performance",
  },
  support: {
    title: "A little help, when you need it.",
    intro: "Need help importing a log, understanding a result, or sharing an idea? Get in touch.",
    guide: "Start with the guide",
    description: "Find an analytics log and learn how to read the values MochiLog displays.",
    read: "Read the guide",
    contact: "Contact by email",
    compose: "Compose an email",
    report: "What to include in a bug report",
    items: [
      "Device model and OS version",
      "MochiLog version",
      "Steps to reproduce the issue and any error message",
      "A screenshot with personal information hidden, if useful",
    ],
    note: "You do not need to attach an entire log initially. Start by describing the problem.",
  },
  privacy: {
    title: "MochiLog Privacy Policy",
    intro: "This policy explains how MochiLog and its Mac and Windows companions handle data.",
    sections: [
      {
        title: "Data processed",
        paragraphs: [
          "MochiLog processes iPhone, iPad, and Apple Watch analytics logs selected by the user on the device. It stores battery records, model, date, capacity, product region, and identifiers used to distinguish physical devices. Original analytics logs may contain other device and usage information. Settings and records are generally stored on the user’s device. Analytics logs and records are not automatically sent to the developer.",
        ],
      },
      {
        title: "Optional sync and transfer",
        paragraphs: [
          "If iCloud sync is enabled, records are synchronized through the user’s private iCloud database between devices using the same Apple Account. Records may be sent to the paired Apple Watch app. Exports, file sharing, and imports use data selected by the user.",
          "In the Mac transfer beta for iOS/iPadOS 27 and macOS 27, a paired Mac collects and temporarily stores analytics logs while the mobile device is unlocked, then sends them in encrypted form to MochiLog on the same local network. The Mac and mobile device exchange pairing data, transfer status, and diagnostics. Mac transfer does not send logs to a developer server. The Mac app contacts GitHub to check for updates; GitHub may receive network information such as the IP address. The Windows 11 companion alpha also sends logs from a paired PC to MochiLog using encrypted transfer.",
          "If Live Battery is enabled, a paired computer reads current cycle count, capacity and all returned battery fields (including manufacturing metadata, battery identifiers and flags) from the device diagnostics service and sends them encrypted to the mobile app. These current values are held only in memory and are not stored as history, battery records, iCloud data or support diagnostic logs. The setting is off by default. This is separate from collection and retention of daily Analytics files.",
          "PC log sharing can deliver another device’s logs encrypted only when both devices are paired with the same computer, have iCloud sync enabled, and the same Apple Account is confirmed. Matching uses a hash derived from an app-scoped CloudKit user ID; the Apple ID, email and original user ID are not sent to the computer. This hash is an account-matching identifier, not a guarantee of anonymity. Consent is held temporarily in computer memory and revoked when sync is disabled or the account changes. If a device cannot communicate, revocation is not immediate and the last consent may remain for up to 15 minutes. Records retain the source device’s identity. Logs are not sent to a developer server. If communication uses a VPN such as Tailscale configured by the user, that service’s terms and data handling also apply.",
          "Optional on-device acquisition authenticates to this device’s diagnostic service through a local VPN/reflector route. OS pairing credentials are held in device-only Keychain and explicitly reused over an encrypted authenticated PC connection or imported by the user. Keys and analytics files are not sent to a developer server. Staged files are removed after successful import. Current readings from another device using the same PC are shared only with confirmed iCloud sync enabled on both devices and the same Apple Account; readings are not saved to history, iCloud or diagnostic logs. PC automatic update checks are off by default and connect to GitHub when enabled. The data practices of your VPN service also apply.",
        ],
      },
      {
        title: "Support requests",
        paragraphs: [
          "If the user sends a support email, the developer receives the nickname, email address, message, and attachments supplied. Companion support attaches OS and app versions, model, transfer status, device identifiers, errors, and recent diagnostic events from the mobile device and Mac or Windows PC when the user sends the email. Events may include filenames or file paths. Review the email before sending it. The user’s and developer’s email providers process the message. Support information is retained as needed to handle the request and keep necessary records; deletion requests are honored except where retention is required by law.",
        ],
      },
      {
        title: "Storage and deletion",
        paragraphs: [
          "Records on the mobile device can be deleted with the app’s deletion controls. Turning off iCloud sync does not automatically delete records already stored in iCloud or on another device. Pending logs and pairing information on the Mac are stored in Application Support and may remain after deleting only the app. Contact support for help deleting Mac data. Reinstallation, OS backups, and iCloud settings affect what remains or can be restored. By default, the Mac and Windows companions delete the transfer copy of a raw log after the mobile app acknowledges it. If retention is enabled, acknowledged logs are kept up to 500 MB and one month by default (both adjustable), and can be exported, manually resent, or deleted. Pending unacknowledged logs are excluded from automatic cleanup and manual deletion.",
          "Starting with MochiLog 4.3.0 and version 1.0.11 for Mac and Windows, you can keep compressed copies of original logs on each device. These copies are excluded from iCloud Backup. In Settings, you can turn retention on or off, adjust the retention period and storage limit, delete individual logs, or export them as a ZIP file.",
        ],
      },
      {
        title: "External services and changes",
        paragraphs: [
          "MochiLog does not use advertising, tracking SDKs, or third-party usage analytics SDKs. Optional tips in the App Store version use Apple StoreKit. Cloudflare serves the website and may process network information such as IP addresses when the site is visited. Since version 4.1.0, MochiLog can update device reference data such as model names and standard capacities. It first contacts the Cloudflare mirror at mochilog.ryuya-dev.net and tries GitHub if the download or verification fails. Automatic checks are on by default and can be disabled in settings; manual checks are also available. Requests do not include records, analytics logs or physical device identifiers, but these services may receive normal network information such as the IP address. Verified reference data is cached on the device for offline use. If this policy changes, the website and in-app documents will be updated with the revision date.",
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          "For policy questions or requests to delete support emails, contact support@mochilog.ryuya-dev.net.",
        ],
      },
    ],
    date: "Revised: 2026-12-19",
  },
  terms: {
    title: "MochiLog Terms of Use",
    intro: "These terms govern MochiLog and its Mac and Windows companions.",
    sections: [
      {
        title: "Scope and results",
        paragraphs: [
          "These terms apply to MochiLog, MochiLog Mac and the alpha version of MochiLog Windows. Battery figures and diagnostic results are estimates based on analytics logs and model reference values. Their accuracy or suitability for repair decisions is not guaranteed. The apps are not official Apple diagnostic services. The developer’s liability is limited only to the extent permitted by applicable law.",
        ],
      },
      {
        title: "Companion transfer beta",
        paragraphs: [
          "Mac transfer is an in-development feature for iOS/iPadOS 27 and macOS 27 or later. It requires conditions such as initial pairing, a shared local network, and an unlocked mobile device. Collection or transfer may fail because of OS changes, connectivity, or whether logs exist. Keep your own backup of important records. The Windows companion alpha supports Windows 11 and iOS/iPadOS 27 and likewise requires initial pairing, an unlocked device, and connectivity.",
          "Live Battery is an optional beta feature. Available fields, their meaning and refresh frequency depend on device, OS and connectivity. Matching daily logs, continuous availability and locked-device acquisition are not guaranteed. The display is not a substitute for history or an official Apple diagnosis.",
          "On-device acquisition is experimental and requires iOS/iPadOS 17 or later, a compatible VPN/reflector route and initial OS trust. Initial pairing entirely on the device requires 27 or later and Developer Mode. From 4.0.0 beta 1050, collection can also be attempted while the app is not displayed, when the device is unlocked, its VPN is connected, and iOS permits execution. Files are analyzed and recorded when the app next becomes visible. Timing, intervals and daily execution are not guaranteed. It is independently configurable from PC transfer. Fully wireless initial setup, Developer Mode-off operation, background or continuous acquisition are not guaranteed.",
        ],
      },
      {
        title: "Tips and refunds",
        paragraphs: [
          "The App Store version may offer optional tips through Apple In-App Purchase. This payment feature is not offered in the AltStore PAL version or Mac app. Tips are not required for core features. Purchases, cancellations, and refunds are governed by Apple’s applicable terms and law. Request a refund through your Apple purchase history.",
        ],
      },
      {
        title: "Licenses and prohibited conduct",
        paragraphs: [
          "MochiLog source code and bundled third-party components are governed by their respective open-source licenses. These terms do not limit rights to copy, modify, inspect, or redistribute granted by those licenses. Do not violate the law or interfere with services or another person’s device.",
        ],
      },
      {
        title: "Changes",
        paragraphs: [
          "These terms may be revised to reflect changes in features or law. The revised terms and date will appear on the website and in the app.",
        ],
      },
      {
        title: "Law and contact",
        paragraphs: [
          "Japanese law governs these terms, without limiting mandatory consumer rights in your place of residence. Contact support@mochilog.ryuya-dev.net with questions.",
        ],
      },
    ],
    date: "Revised: 2026-10-09",
  },
};
