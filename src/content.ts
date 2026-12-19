import type { Locale } from "./i18n";

export const APP_STORE = "https://apps.apple.com/app/mochilog/id6756904240";
export const TESTFLIGHT = "https://testflight.apple.com/join/vnHYsRgN";
export const SITE_URL = "https://mochilog.ryuya-dev.net";

export const copy = {
  ja: {
    nav: ["機能", "使い方", "サポート"],
    skip: "本文へ移動",
    menu: "メニュー",
    periodLabel: "サンプルの表示期間",
    chartLabel: "サンプル：期間内の容量の変化を示す折れ線グラフ",
    sampleLabel: "SAMPLE",
    axis: ["APR", "OCT ’25", "SEP ’26"],
    cycleUnit: "cycles",
    altStore: "版も配信中です。PAL版はアプリ内課金（寄付）なし。",
    faqLabel: "FAQ",
    title: "バッテリーの変化を、記録に。",
    description:
      "MochiLogはiPhone・iPadの解析ログから容量や充電サイクルを記録するアプリ。履歴をグラフで振り返り、iCloudやApple Watchでも確認できます。",
    eyebrow: "iPhone・iPadのバッテリー記録アプリ",
    hero: ["今日のバッテリー。", "その先の変化も。"],
    intro:
      "容量も、充電サイクルも、日々のログから。\nMochiLogで記録を重ねて、あなたのデバイスをもっと知ろう。",
    download: "App Storeから入手",
    guideLink: "使い方を見る",
    free: "無料・アプリ内課金あり",
    platforms: "iPhone / iPad / Apple Watch",
    sample: "表示イメージ・サンプルデータ",
    preview: "バッテリー記録のプレビュー",
    history: "バッテリーの推移",
    health: "容量の目安",
    cycles: "充電サイクル",
    capacity: "ログ上の容量",
    months: ["6か月", "1年"],
    record: "記録を積み重ねて、変化を見つける。",
    facts: [
      ["記録する", "容量・サイクル・ログの日付"],
      ["振り返る", "履歴をグラフで比較"],
      ["持ち歩く", "iPhone・iPad・Watchで確認"],
    ],
    featureKicker: "YOUR BATTERY, OVER TIME",
    featureTitle: ["ひとつの数値より、", "変化が見える記録を。"],
    featureIntro:
      "読み込んだ解析ログから必要な情報を整理。デバイスごとの状態を、自分のペースで振り返れます。",
    features: [
      {
        icon: "chart",
        title: "点だった記録が、つながる。",
        text: "容量や充電サイクルの推移をグラフで表示。複数のデバイスの記録を分けて管理できます。",
      },
      {
        icon: "import",
        title: "共有して、そのままアプリへ。",
        text: "解析データの共有メニューからMochiLogを開いて取り込み。保存したファイルの読み込みにも対応します。",
      },
      {
        icon: "cloud",
        title: "いつものデバイスで、続きを。",
        text: "iCloud同期を有効にすると、同じApple AccountのiPhone・iPadで記録を共有できます。",
      },
      {
        icon: "watch",
        title: "手首で、さっと確認。",
        text: "ペアリングしたApple Watchに記録を転送。iPhoneで読み込んだデバイスの状態を閲覧できます。Watch自体を常時測定する機能ではありません。",
      },
    ],
    macKicker: "PC版 1.0.11 · 自動ログ収集",
    macTitle: "ログを探す時間を、\n記録を見る時間に。",
    macIntro:
      "MochiLog Mac・Windowsが日次のバッテリー解析ログを集め、スマホで開くだけで受信・記録。さらに、現在の充放電回数や容量を履歴とは別に確認できます。スマホ単体の手動読み込みも、そのまま使えます。",
    macBenefits: [
      "iPhoneに保存されたApple Watchのログにも対応",
      "Mac・WindowsからiPhone/iPadへ暗号化してまとめて転送",
      "現在のバッテリータブは設定でオンに。日々の記録と分けて確認",
    ],
    macFootnote:
      "PC版1.0.11をGitHub、スマホ版4.2.0をApp Storeで公開しています。PC連携はiOS/iPadOS 27、macOS 27・Windows 11が対象です。日次ログ収集にはロック解除が必要です。現在値は履歴・iCloudに保存しません。",
    privacyKicker: "PRIVATE BY DESIGN",
    privacyTitle: "解析は、あなたの端末で。",
    privacyText:
      "ログの解析は端末内で処理し、iCloud同期は任意です。Mac連携もローカルで転送します。問い合わせを送信した場合だけ、選んだ内容と診断情報がサポートに届きます。",
    privacyLink: "データの扱いについて",
    howKicker: "GETTING STARTED",
    howTitle: "最初の記録まで、3ステップ。",
    howIntro: "まずは最新の解析ログをひとつ。アプリ内のチュートリアルでも確認できます。",
    steps: [
      {
        title: "解析ログを見つける",
        text: "設定 → プライバシーとセキュリティ → 解析と改善 → 解析データへ。Analytics- で始まるファイルを探します。",
      },
      {
        title: "MochiLogで開く",
        text: "ログの共有ボタンからMochiLogを選択。見つからない場合は「ファイル」に保存して、アプリから読み込みます。",
      },
      {
        title: "記録を振り返る",
        text: "容量・サイクルなどを確認して保存。日付の異なるログが増えると、グラフで変化を追えます。",
      },
    ],
    nextKicker: "MOCHILOG 4.0.0",
    nextTitle: "記録も、自動収集も。",
    nextText:
      "4.0.0では自動ログ収集、現在のバッテリー表示、記録の複数選択削除を追加。8言語で利用でき、スマホ単体でも使えます。",
    languages: "日本語 / English / 简体中文 / 繁體中文 / 한국어 / Español / Français / Deutsch",
    beta: "TestFlightを確認",
    betaNote: "ベータ版の内容・参加枠は配信状況によって異なります。",
    faqTitle: "気になること、先に確認。",
    faqs: [
      {
        q: "設定アプリの「最大容量」と違うのはなぜ？",
        a: "MochiLogはログの値と設計容量などを使って表示します。設定アプリとは計算方法や記録時点が異なるため、数値が一致しない場合があります。修理や交換の判断にはAppleの案内や公式診断をご確認ください。",
      },
      {
        q: "解析ログが見つかりません。",
        a: "解析データの生成状況は端末の設定やOSによって異なります。共有設定を変更してもすぐには生成されないことがあります。時間をおいて再確認し、対応するログがあるかアプリ内のチュートリアルも参照してください。",
      },
      {
        q: "対応するOSとデバイスは？",
        a: "iOS・iPadOS 16以降、Apple WatchはwatchOS 9以降が対象です。iCloud同期はiOS・iPadOS 17以降で利用できます。一部機能はアプリやOSのバージョンによって異なります。読み取れる情報は機種やログ形式により異なります。最新の条件はApp Storeで確認できます。",
      },
      {
        q: "アプリを入れるだけで自動測定できますか？",
        a: "通常の記録は読み込んだ解析ログを使います。PC連携では日次ログの収集・転送と、任意の現在値表示を利用できます。現在値は履歴に保存しません。アプリを入れるだけで有効にはならず、PCの初回設定が必要です。スマホ単体での手動読み込みも使えます。",
      },
      {
        q: "複数ファイルの読み込みについて知りたい。",
        a: "公開版にはOSに起因する既知の制限があり、複数ファイルの取り込みを改善中です。うまく読み込めない場合は、ファイルをひとつずつ取り込んでください。",
      },
    ],
    finalTitle: "今日のログを、未来の手がかりに。",
    finalText: "毎日のデバイスに、もうひとつの見方を。",
    disclaimer:
      "表示する数値はログに基づく参考情報です。Appleの公式診断やハードウェア保証を代替しません。",
  },
  en: {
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
    platforms: "iPhone / iPad / Apple Watch",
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
    nextKicker: "MOCHILOG 4.0.0",
    nextTitle: "More time with your records.",
    nextText:
      "4.0.0 adds automatic log collection, current battery readings and multi-record deletion. MochiLog supports eight languages and still works without a PC.",
    languages: "日本語 / English / 简体中文 / 繁體中文 / 한국어 / Español / Français / Deutsch",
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
        a: "Normal records use imported Analytics logs. The PC companion can collect and transfer daily logs and offers an optional current-values view. Current values are not saved as history. Manual import still works on mobile without a computer.",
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
  "zh-Hans": {
    nav: ["功能", "使用指南", "支持"],
    skip: "跳到正文",
    menu: "菜单",
    periodLabel: "示例图表的时间范围",
    chartLabel: "示例折线图，展示所选时段内电池容量的变化",
    sampleLabel: "示例",
    axis: ["4 月", "2025 年 10 月", "2026 年 9 月"],
    cycleUnit: "次",
    altStore: " 也提供下载。此版本不含应用内打赏功能。",
    faqLabel: "常见问题",
    title: "记录电池随时间的变化",
    description:
      "MochiLog 从 iPhone 和 iPad 的分析日志中提取电池容量和循环次数。你可以在图表中查看变化趋势，通过 iCloud 同步记录，还能在 Apple Watch 上查看。",
    eyebrow: "适用于 iPhone 和 iPad 的电池记录应用",
    hero: ["记下电池状态，", "看清长期变化。"],
    intro:
      "每天的分析日志里，都有电池容量和循环次数的线索。\n用 MochiLog 把它们记下来，看看设备用久了有什么变化。",
    download: "在 App Store 下载",
    guideLink: "查看使用指南",
    free: "免费 · 提供应用内购买",
    platforms: "iPhone / iPad / Apple Watch",
    sample: "界面预览 · 示例数据",
    preview: "电池记录预览",
    history: "电池历史记录",
    health: "估算容量",
    cycles: "循环次数",
    capacity: "日志中的容量",
    months: ["6 个月", "1 年"],
    record: "记录越多，变化越清晰。",
    facts: [
      ["记录", "容量、循环次数和日志日期"],
      ["回顾", "用图表对比历史记录"],
      ["随时查看", "支持 iPhone、iPad 和 Apple Watch"],
    ],
    featureKicker: "电池变化趋势",
    featureTitle: ["从一次读数，", "到一段完整的记录。"],
    featureIntro: "MochiLog 会整理导入的分析日志，方便你随时查看每台设备的电池状态。",
    features: [
      {
        icon: "chart",
        title: "把每次记录连成曲线",
        text: "在图表中查看电池容量和循环次数的变化。每台设备都有自己的记录，可以分开管理。",
      },
      {
        icon: "import",
        title: "从分享菜单直接导入",
        text: "在分析日志的分享菜单中选择 MochiLog 即可导入。也可以在应用中打开已保存的文件。",
      },
      {
        icon: "cloud",
        title: "换台设备，接着查看",
        text: "开启 iCloud 同步后，登录同一 Apple 账户的 iPhone 和 iPad 可以共享记录。",
      },
      {
        icon: "watch",
        title: "抬腕查看电池状态",
        text: "把记录传到已配对的 Apple Watch，查看在 iPhone 上导入的各台设备的状态。此功能不会持续监测手表本身的电池。",
      },
    ],
    macKicker: "电脑版 1.0.11 · 自动收集日志",
    macTitle: "少花时间找日志，\n多留时间看变化。",
    macIntro:
      "MochiLog 的 Mac 和 Windows 版可以收集每日电池分析日志。打开手机应用，就能接收并保存记录。你还可以在单独的标签页查看当前循环次数和容量。没有电脑也可以手动导入。",
    macBenefits: [
      "也能收集保存在 iPhone 上的 Apple Watch 日志",
      "从 Mac 或 Windows 电脑批量加密传输到 iPhone 或 iPad",
      "在设置中开启“当前电池”，将实时读数与历史记录分开查看",
    ],
    macFootnote:
      "电脑版 1.0.11 可从 GitHub 下载，移动版 4.2.0 可从 App Store 下载。连接电脑需要 iOS 或 iPadOS 27，电脑需运行 macOS 27 或 Windows 11。收集每日日志时需要解锁设备。当前读数不会存入历史记录或 iCloud。",
    privacyKicker: "隐私保护",
    privacyTitle: "日志在你的设备上分析。",
    privacyText:
      "日志保留在本机进行分析，你可以自行选择是否开启 iCloud 同步。Mac 通过本地网络传输。只有你主动发送支持请求时，支持团队才会收到你选择的内容和诊断信息。",
    privacyLink: "了解数据的处理方式",
    howKicker: "入门指南",
    howTitle: "三步完成第一条记录。",
    howIntro: "从一份最近的分析日志开始。应用内的教程也会引导你完成操作。",
    steps: [
      {
        title: "找到分析日志",
        text: "打开“设置”→“隐私与安全性”→“分析与改进”→“分析数据”，查找名称以 Analytics- 开头的文件。",
      },
      {
        title: "用 MochiLog 打开",
        text: "轻点日志的分享按钮，选择 MochiLog。如果列表中没有它，请先存储到“文件”，再从应用中导入。",
      },
      {
        title: "查看电池记录",
        text: "核对并保存容量、循环次数等数据。添加不同日期的日志后，就能在图表中查看趋势。",
      },
    ],
    nextKicker: "MOCHILOG 4.0.0",
    nextTitle: "自动收集，轻松管理。",
    nextText:
      "4.0.0 新增了自动收集日志、查看当前电池状态和批量删除记录的功能。MochiLog 支持八种语言，也可以单独在手机上使用。",
    languages: "日本語 / English / 简体中文 / 繁體中文 / 한국어 / Español / Français / Deutsch",
    beta: "前往 TestFlight",
    betaNote: "测试功能和参与名额以 TestFlight 上的实际情况为准。",
    faqTitle: "使用前，你可能想知道",
    faqs: [
      {
        q: "为什么和“设置”中的“最大容量”不一样？",
        a: "MochiLog 根据日志中的读数和设计容量等数据计算结果。计算方式或记录时间与“设置”不同，数值就可能有差异。考虑维修或更换电池时，请参考 Apple 的建议和官方诊断。",
      },
      {
        q: "为什么找不到分析日志？",
        a: "日志的生成取决于设备设置和系统版本。更改分析共享设置后，日志可能不会立即出现。请稍后再试，并在应用内教程中确认支持的日志格式。",
      },
      {
        q: "支持哪些设备和系统版本？",
        a: "需要 iOS 或 iPadOS 16 及以上版本，Apple Watch 需要 watchOS 9 及以上版本。iCloud 同步需要 iOS 或 iPadOS 17 及以上版本。部分功能取决于应用和系统版本，可读取的数据因机型和日志格式而异。最新要求请查看 App Store。",
      },
      {
        q: "安装后就能自动测量电池吗？",
        a: "日常记录来自导入的分析日志。完成电脑端的首次设置后，电脑可以收集并传输每日日志，也可以按需显示当前读数。当前读数不会写入历史记录。没有电脑时仍可在手机上手动导入。",
      },
      {
        q: "可以一次导入多个文件吗？",
        a: "受系统限制，正式版导入多个文件时可能遇到问题。我们正在改进这项功能。如果导入失败，请尝试逐个导入。",
      },
    ],
    finalTitle: "留下今天的日志，看清明天的变化。",
    finalText: "多一个角度，了解每天都在用的设备。",
    disclaimer: "显示的数值来自日志，仅供参考，不能替代 Apple 官方诊断或硬件保修服务。",
  },
  "zh-Hant": {
    nav: ["功能", "使用指南", "支援"],
    skip: "跳至主要內容",
    menu: "選單",
    periodLabel: "範例圖表的顯示期間",
    chartLabel: "範例折線圖，顯示所選期間內電池容量的變化",
    sampleLabel: "範例",
    axis: ["4 月", "2025 年 10 月", "2026 年 9 月"],
    cycleUnit: "次",
    altStore: " 也提供下載。此版本沒有 App 內贊助功能。",
    faqLabel: "常見問題",
    title: "記下電池一路走來的變化",
    description:
      "MochiLog 從 iPhone 和 iPad 的分析日誌整理出電池容量與循環次數。你可以透過圖表回顧變化、用 iCloud 同步紀錄，也能在 Apple Watch 上查看。",
    eyebrow: "適用於 iPhone 和 iPad 的電池紀錄 App",
    hero: ["記下電池狀態，", "看見長期變化。"],
    intro: "從每天的分析日誌，記下電池容量和循環次數。\n用 MochiLog 累積紀錄，更瞭解手上的裝置。",
    download: "從 App Store 下載",
    guideLink: "查看使用指南",
    free: "免費 · 提供 App 內購買",
    platforms: "iPhone / iPad / Apple Watch",
    sample: "畫面預覽 · 範例資料",
    preview: "電池紀錄預覽",
    history: "電池歷史紀錄",
    health: "估計容量",
    cycles: "循環次數",
    capacity: "日誌中的容量",
    months: ["6 個月", "1 年"],
    record: "累積紀錄，讓變化更清楚。",
    facts: [
      ["記錄", "容量、循環次數與日誌日期"],
      ["回顧", "用圖表比較歷史紀錄"],
      ["隨時查看", "支援 iPhone、iPad 和 Apple Watch"],
    ],
    featureKicker: "電池變化趨勢",
    featureTitle: ["從一次讀數，", "看見長期變化。"],
    featureIntro: "MochiLog 會整理匯入的分析日誌，讓你隨時回顧每部裝置的電池狀態。",
    features: [
      {
        icon: "chart",
        title: "讓每筆紀錄連成曲線",
        text: "用圖表查看電池容量與循環次數的變化。每部裝置都有獨立的紀錄，方便分別管理。",
      },
      {
        icon: "import",
        title: "從分享選單直接匯入",
        text: "在分析日誌的分享選單中選擇 MochiLog 即可匯入。也可以在 App 內開啟已儲存的檔案。",
      },
      {
        icon: "cloud",
        title: "換部裝置，接著看",
        text: "開啟 iCloud 同步後，登入同一個 Apple 帳號的 iPhone 和 iPad 就能共享紀錄。",
      },
      {
        icon: "watch",
        title: "抬起手腕，隨時查看",
        text: "將紀錄傳到已配對的 Apple Watch，查看從 iPhone 匯入的各部裝置狀態。這項功能不會持續監測手錶本身的電池。",
      },
    ],
    macKicker: "電腦版 1.0.11 · 自動收集日誌",
    macTitle: "少花時間找日誌，\n多點時間看變化。",
    macIntro:
      "MochiLog 的 Mac 與 Windows 版會收集每日電池分析日誌。打開手機 App 就能接收並儲存紀錄。你也可以在獨立的標籤頁查看目前的循環次數與容量。沒有電腦也能手動匯入。",
    macBenefits: [
      "也能收集儲存在 iPhone 上的 Apple Watch 日誌",
      "從 Mac 或 Windows 電腦批次加密傳送到 iPhone 或 iPad",
      "在設定中開啟「目前電池」，將即時讀數與歷史紀錄分開查看",
    ],
    macFootnote:
      "電腦版 1.0.11 可從 GitHub 下載，行動版 4.2.0 可從 App Store 下載。與電腦連線需要 iOS 或 iPadOS 27，電腦需執行 macOS 27 或 Windows 11。收集每日日誌時必須解鎖裝置。目前的讀數不會存入歷史紀錄或 iCloud。",
    privacyKicker: "隱私權保護",
    privacyTitle: "日誌就在你的裝置上分析。",
    privacyText:
      "日誌在裝置上處理，你可以自行選擇是否開啟 iCloud 同步。Mac 透過區域網路傳輸。只有在你主動送出支援請求時，支援團隊才會收到你選擇的內容與診斷資訊。",
    privacyLink: "瞭解資料的處理方式",
    howKicker: "入門指南",
    howTitle: "三個步驟，完成第一筆紀錄。",
    howIntro: "先找一份最近的分析日誌。App 內的教學也會帶你逐步操作。",
    steps: [
      {
        title: "找到分析日誌",
        text: "前往「設定」→「隱私權與安全性」→「分析與改進」→「分析資料」，尋找檔名以 Analytics- 開頭的檔案。",
      },
      {
        title: "用 MochiLog 開啟",
        text: "點一下日誌的分享按鈕，選擇 MochiLog。若清單中沒有這個選項，請先儲存到「檔案」，再從 App 匯入。",
      },
      {
        title: "查看電池紀錄",
        text: "確認並儲存容量、循環次數等資料。加入不同日期的日誌後，就能在圖表中查看趨勢。",
      },
    ],
    nextKicker: "MOCHILOG 4.0.0",
    nextTitle: "自動收集，輕鬆管理。",
    nextText:
      "4.0.0 新增自動收集日誌、查看目前電池狀態和一次刪除多筆紀錄的功能。MochiLog 支援八種語言，也能單獨在手機上使用。",
    languages: "日本語 / English / 简体中文 / 繁體中文 / 한국어 / Español / Français / Deutsch",
    beta: "前往 TestFlight",
    betaNote: "測試功能與參與名額依 TestFlight 上的實際情況而定。",
    faqTitle: "使用前，你可能想知道",
    faqs: [
      {
        q: "為什麼和「設定」中的「最大容量」不同？",
        a: "MochiLog 根據日誌中的讀數與設計容量等資料計算結果。計算方式或記錄時間和「設定」不同，數值就可能有差異。考慮維修或更換電池時，請參考 Apple 的建議與官方診斷。",
      },
      {
        q: "為什麼找不到分析日誌？",
        a: "日誌的產生取決於裝置設定與系統版本。變更分析分享設定後，日誌可能不會立刻出現。請稍後再試，並在 App 內的教學中確認支援的日誌格式。",
      },
      {
        q: "支援哪些裝置與系統版本？",
        a: "需要 iOS 或 iPadOS 16 以上版本，Apple Watch 需要 watchOS 9 以上版本。iCloud 同步需要 iOS 或 iPadOS 17 以上版本。部分功能取決於 App 與系統版本，可讀取的資料因機型與日誌格式而異。最新需求請查看 App Store。",
      },
      {
        q: "安裝後就會自動測量電池嗎？",
        a: "日常紀錄來自匯入的分析日誌。完成電腦端的初始設定後，電腦可以收集並傳送每日日誌，也能依需求顯示目前的讀數。這些讀數不會寫入歷史紀錄。沒有電腦時仍可在手機上手動匯入。",
      },
      {
        q: "可以一次匯入多個檔案嗎？",
        a: "受系統限制，正式版匯入多個檔案時可能遇到問題。我們正在改善這項功能。若匯入失敗，請試著逐一匯入。",
      },
    ],
    finalTitle: "記下今天的日誌，看清明天的變化。",
    finalText: "換個角度，瞭解每天都在用的裝置。",
    disclaimer: "顯示的數值來自日誌，僅供參考，不能取代 Apple 官方診斷或硬體保固服務。",
  },
} satisfies Record<Locale, unknown>;
