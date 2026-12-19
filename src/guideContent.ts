import type { Locale } from "./i18n";

export const guideContent = {
  ja: {
    title: "ログから始める、\nバッテリーの記録。",
    callout: "ログがない・読み込めないときは",
    help: "解析データが生成されるまで時間がかかる場合があります。複数ファイルで失敗する場合はひとつずつ試してください。iCloud同期にはiOS・iPadOS 17以降が必要です。",
    topics: [
      {
        title: "PCとつなぐ、新しい使い方。",
        paragraphs: [
          "PC連携では、Mac・Windowsが日次の解析ログを収集し、スマホでアプリを開いたときにまとめて受信します。初回の信頼設定とQRペアリングを済ませれば、解析・記録はスマホに任せられます。PC連携を使わなくても、これまでの手動読み込みは使えます。",
          "現在値を見るには「設定 → 高度な設定 → 現在のバッテリー」をオンにします（初期状態はオフ）。既存のPCペアリングで、意味が確認できた充放電回数・充電状態・電圧などを専用タブの表に表示します。容量の内部値など、意味や単位が未確定の項目は詳細側に分けます。「詳細情報を表示」を開くと、意味が未確定の内部値やチャンネル情報も確認できます。PCでも現在値は専用タブに表示し、概要の先頭はペアリング済み端末一覧にしています。スマホは機種名を表示し、同じ端末を複数PCから取得した場合の共通値はまとめ、違う項目だけPC別に比較できます。取得日時と状態は各PCごとに残します。アプリを開いている間に更新し、値が変化したときだけ暗号化して転送します。履歴・記録・iCloudには保存せず、取得できない項目や古い値は区別して表示します。",
          "スマホ版4.2.0はApp Store、MochiLog Mac／Windows 1.0.11はGitHubから利用できます。Windowsは11のみ対応し、初回USB信頼設定にはApple DevicesまたはApple公式のクラシック版iTunesを使用します。日次ログの収集にはロック解除が必要です。現在値の取得もOSや接続状態で失敗する場合があり、日次ログやAppleの公式診断と同じ意味ではありません。",
        ],
      },
      {
        title: "自動ログ収集を、自分の使い方で。",
        paragraphs: [
          "設定 → 自動ログ収集にPC連携と端末内取得をまとめました。それぞれ独立して切り替えられます。端末内取得は初期状態でオフの実験機能です。対応するローカルVPN／リフレクター経路で自分の端末の診断サービスへ接続します。最新版の認証済みPCから、自分の端末のOSペアリングを明示的に引き継ぐか、RPPairingファイルを読み込みます。初期OS信頼設定と対応経路が必要です。端末内取得はiOS/iPadOS 17以降に対応します。27以降は端末内で初回ペアリングも可能です（Developer Modeが必要です）。4.0.0ベータ1050以降では、ロック解除とVPN接続を維持すると、アプリを表示していない間もOSが許可したタイミングで取得を試みます。完成したファイルは次にアプリを開いた時に解析・記録します。実行時刻や間隔は保証されません。OSの背景起動・開始終了・中断は日付別の診断ログに残り、機能別ファイルの先頭で形式とアプリのバージョンを確認できます。",
          "4.0.0ベータ1051以降では、「設定 → デバッグ → 動作ログ」に日付別の端末ログ・受信したPCのログ・保存設定をまとめています。端末内取得やPC連携をオフにしていても保存済みログを確認できます。iPadでは設定の右側の画面で開きます。",
          "4.0.0ベータ1054以降のエラーログは日付ごとの一覧とメッセージ検索で探せます。iPadの広い画面では一覧と詳細を並べて表示します。動作ログは日付・端末・機能ごとに確認できます。大量のログは本文の上の操作でページを切り替え、先頭・末尾へもすぐ移動できます。コピーや共有では全文を取り出せます。画面を開いたり更新したりするだけではログ収集や転送を始めません。Mac 0.2.26／Windows 0.1.24にも大きなログの読み込み改善を反映しています。",
          "4.0.0ベータ1055では、端末内に保存できたログを認識して取り込みへ回復し、同じファイルの不要な再取得を防ぐ修正を追加しました。Mac 0.2.27／Windows 0.1.25では新しいログを優先し、読めないファイルは個別に再試行します。取得失敗の理由や再試行時刻、保存から取り込みまでの経過も動作ログで確認できます。既存のペアリングはそのまま使えます。",
          "4.0.0ベータ1058では、ホームの「選択」からバッテリー記録を複数選び、件数を確認して削除できます。全選択・選択解除にも対応します。確認中に別端末で変更された記録は削除対象から外し、iCloud同期が有効な場合は削除を同期先にも反映します。",
          "4.0.0ベータ1057以降とMac 0.2.29／Windows 0.1.27では、スマホの現在のLAN接続先を暗号化してPCに通知します。VPNなどで転送元IPと診断先が違うときにも、既存のOSペアリングで候補を認証して収集します。再ペアリングは不要です。取得失敗や再試行待ちは完了扱いにせず、状態と件数を表示します。複数PCの履歴交換や旧版との通信も維持します。",
          "VPNは別アプリで提供されます。MochiLogのQRだけでAppleの信頼設定は作れません。初回設定の完全無線化・Developer Modeオフ・バックグラウンドでの取得は保証しません。両方式で同じログが届いても共通の取り込み処理で重複を避けます。",
          "双方のiCloud同期と同じApple Accountが確認できた場合は、同じPCの他の端末の現在のバッテリー値も確認できます。PCの自動更新確認は初期状態でオフで、最初の選択画面や設定で有効にできます。これらの追加機能にはMochiLog 4.0.0 (1041)、Mac 0.2.20／Windows 0.1.17以降が必要です。",
        ],
      },
      {
        title: "複数端末のログも、元の端末のまま。",
        paragraphs: [
          "開発中の複数端末共有では、同じPCとペアリングしたiPhone・iPadについて、双方のiCloud同期がオン・同じApple Accountと確認できた場合だけ、ほかの端末のログも暗号化して受信します。3台・4台でも受信先ごとに確認します。同期オフ・別アカウント・未確認なら共有しません。共有元のアプリをしばらく開いていない場合は確認まで保留します。PC側で削除済みのログは復元しません。",
          "元の端末の個体IDを保持し、同じログの二重転送・二重記録を防ぎます。ほかの端末が受信しても、元端末向けの未転送ログは保護します。ログ収集と現在のバッテリー情報は独立して動作します。",
          "複数端末共有を使う場合は、MochiLog 4.0.0ベータ1052以降とMac 0.2.25／Windows 0.1.23以降へ更新してください。ログに機種情報がない場合も、認証した取得元の端末から機種を確認します。確認できた過去の取り違え記録は、日付・記録ID・実測値を保って訂正します。ペアリングのやり直しは不要です。",
        ],
      },
    ],
    sections: [
      [
        "容量は、ログに記録された値。",
        "mAhはバッテリーの電荷容量を表す単位です。MochiLogはログの容量値や設計容量との比率を表示します。ログは記録時点の推定値なので、温度や使用状況、OSの補正などで変動します。「設定」より正確な公式診断という意味ではありません。",
      ],
      [
        "1サイクルは、合計100%分の使用。",
        "たとえば50%使った日が2日あれば、合計で1サイクルに相当します。充電器につないだ回数ではありません。サイクル数だけで交換時期が決まるわけではなく、実際の持続時間やAppleの診断も合わせて確認してください。",
      ],
      [
        "同じデバイスの記録を重ねる。",
        "日付の異なるログを保存すると、単日の上下に振り回されず、長い期間の傾向を見やすくなります。ログの形式や含まれる項目によって、一部の数値を取得できない場合があります。",
      ],
      [
        "同期と共有は、自分で選ぶ。",
        "iCloud同期を有効にすると、自分のプライベートデータベースを使って記録を同期します。WatchにはペアリングしたiPhoneから転送します。サポートにログを送るときは、識別情報などが含まれていないか確認し、必要な範囲だけを共有してください。",
      ],
    ],
    apple: "Apple：iPhoneのバッテリーとパフォーマンス",
  },
  en: {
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
  "zh-Hans": {
    title: "从一份日志开始，记录电池变化。",
    callout: "找不到日志或无法导入？",
    help: "生成分析数据可能需要一些时间。如果批量导入失败，请尝试逐个导入。iCloud 同步需要 iOS 或 iPadOS 17 及以上版本。部分功能因应用和系统版本而异。",
    topics: [
      {
        title: "让电脑帮你收集日志",
        paragraphs: [
          "Mac 或 Windows 配套应用会收集每日分析日志。打开手机应用，就能批量接收。首次完成系统信任设置和二维码配对后，手机会负责分析和记录。没有电脑也可以手动导入。",
          "在“设置”→“高级设置”中开启默认关闭的“当前电池”。应用会沿用已有的电脑配对，在单独的标签页中以表格显示含义已确认的读数，如循环次数、充电状态和电压。含义或单位尚未确定的内部容量值等会单独列在详情中。打开“显示详细信息”还可以查看这些内部值和通道信息。电脑版也有单独的“当前电池”标签页，概览顶部列出已配对的设备。手机会显示机型名称。如果多台电脑读取同一设备，应用会合并相同的读数，仅按电脑对比不同的字段，并分别保留采集时间和状态。打开应用期间会刷新数据，只有发生变化的值才会加密传输。读数不会保存到历史、电池记录或 iCloud。无法读取的字段和过期的数值会分别标明。",
          "移动版 4.2.0 可从 App Store 下载，MochiLog Mac 和 Windows 版 1.0.11 可从 GitHub 下载。Windows 仅支持 Windows 11。首次通过 USB 建立信任时，请使用“Apple 设备”或 Apple 官方的传统版 iTunes。收集每日日志时需要解锁设备。受系统和连接状况影响，获取当前读数也可能失败。当前读数与每日日志和 Apple 官方诊断的含义不同。",
        ],
      },
      {
        title: "选择适合你的自动收集方式",
        paragraphs: [
          "在“设置”→“自动日志收集”中，你可以分别开关电脑连接和“设备内采集”。后者是默认关闭的实验功能，使用兼容的本地 VPN 或反射器路径连接本机诊断服务。你可以选择从已认证且更新至最新版的电脑传入本机的系统配对信息，或导入 RPPairing 文件。使用前需要完成系统信任设置，并具备兼容的连接路径。设备内采集需要 iOS 或 iPadOS 17 及以上版本。系统版本为 27 或更高时，也可以在本机完成首次配对，需要开启开发者模式。从 4.0.0 测试版 1050 起，设备保持解锁并连接 VPN 时，即使应用不在前台，也会在系统允许时尝试采集。完整的文件将在下次打开应用时分析并记录。执行时间和间隔无法保证。按日期保存的诊断日志会记录系统后台唤醒、任务开始、完成和中断情况。各功能的日志文件开头会注明格式和应用版本。",
          "从 4.0.0 测试版 1051 起，“设置”→“调试”→“运行日志”会集中显示按日期整理的设备日志、从电脑收到的日志和保存设置。即使已关闭设备内采集或电脑连接，也能查看已保存的日志。在 iPad 上，日志会在设置右侧的详情栏打开。",
          "从 4.0.0 测试版 1054 起，你可以按日期浏览错误日志，也可以搜索错误消息。在宽屏 iPad 上，列表和详情会并排显示。运行日志可以按日期、设备和功能查看。长日志可通过正文上方的控件翻页，或直接跳到首页和末页。复制和分享时仍会包含全文。打开或刷新查看器不会启动日志收集或传输。Mac 0.2.26 和 Windows 0.1.24 也改进了大文件的加载。",
          "4.0.0 测试版 1055 可以识别已完整保存到本机的日志，恢复导入，避免重复下载同一文件。Mac 0.2.27 和 Windows 0.1.25 优先处理较新的日志，并单独重试无法读取的文件。运行日志中可查看失败原因、重试时间和从保存到导入的进度。现有配对仍然有效。",
          "在 4.0.0 测试版 1058 中，轻点首页的“选择”即可勾选多条电池记录，确认数量后再删除。你也可以全选或取消全选。确认期间在其他设备上更改过的记录会被跳过。开启 iCloud 同步后，删除操作也会同步到其他设备。",
          "从 4.0.0 测试版 1057 起，搭配 Mac 0.2.29 或 Windows 0.1.27 时，手机会将当前局域网连接地址加密发送给电脑。即使 VPN 等导致传输来源 IP 与诊断地址不同，电脑也会使用现有系统配对信息验证候选地址后收集日志，无需重新配对。获取失败和等待重试的任务会显示状态和数量，不会标记为完成。多台电脑之间的历史记录交换和与旧版本的通信仍然可用。",
          "VPN 由其他应用提供。仅扫描 MochiLog 的二维码无法建立 Apple 系统信任。我们不保证首次设置可完全无线完成，也不保证关闭开发者模式后仍能使用或能在后台采集。两种方式收到的日志会进入同一导入队列，避免重复记录。",
          "确认两台设备都已开启 iCloud 同步并使用同一 Apple 账户后，还能查看与同一台电脑配对的其他设备的当前电池读数。电脑端默认关闭自动检查更新，你可以在首次提示或设置中开启。这些功能需要 MochiLog 4.0.0（1041）及以上版本，搭配 Mac 0.2.20 或 Windows 0.1.17 及以上版本。",
        ],
      },
      {
        title: "共享日志，保留来源设备信息",
        paragraphs: [
          "在开发中的多设备共享功能中，与同一台电脑配对的 iPhone 和 iPad 只有在双方均已开启 iCloud 同步并确认使用同一 Apple 账户时，才能加密接收对方的日志。即使有三四台设备，也会逐一确认接收方。同步已关闭、账户不同或尚未确认时不会共享。如果来源设备很久没有打开应用，共享会暂停，等待确认。电脑上已删除的日志无法恢复。",
          "应用会保留来源设备的唯一标识符，避免重复传输和记录。即使其他设备已收到日志，仍会保留等待传给来源设备的副本。日志收集与当前电池读数的获取相互独立。",
          "使用多设备共享时，请更新到 MochiLog 4.0.0 测试版 1052 及以上版本，并使用 Mac 0.2.25 或 Windows 0.1.23 及以上版本。如果日志没有机型信息，应用会从已认证的来源设备确认机型。经确认存在机型错误的旧记录会得到更正，同时保留日期、记录 ID 和实测值。无需重新配对。",
        ],
      },
    ],
    sections: [
      [
        "容量是日志记录的估算值",
        "mAh（毫安时）是衡量电池电荷容量的单位。MochiLog 显示日志记录的容量及其与设计容量的比值。记录时的估算值会随温度、使用情况和系统校正而波动。这些读数并非比“设置”更准确的官方诊断。",
      ],
      [
        "累计使用 100% 的电量算一次循环",
        "例如，连续两天每天用掉 50% 的电量，合计就算一次循环。循环次数与插入充电器的次数不同。判断是否需要更换电池时，还应考虑实际续航和 Apple 的诊断结果。",
      ],
      [
        "持续记录同一台设备",
        "保存不同日期的日志，可以减少单日波动的影响，更容易看出长期趋势。受日志格式和所含字段的限制，部分数值可能无法读取。",
      ],
      [
        "自行选择如何同步和共享",
        "开启 iCloud 同步后，记录会通过你的私有数据库同步。Apple Watch 的记录由已配对的 iPhone 传送。向支持团队发送日志前，请检查其中是否含有身份标识等信息，仅分享必要的内容。",
      ],
    ],
    apple: "Apple：iPhone 电池和性能",
  },
  "zh-Hant": {
    title: "從一份日誌開始，記下電池的變化。",
    callout: "找不到日誌或無法匯入嗎？",
    help: "產生分析資料可能需要一些時間。若一次匯入多個檔案失敗，請試著逐一匯入。iCloud 同步需要 iOS 或 iPadOS 17 以上版本。部分功能因 App 與系統版本而異。",
    topics: [
      {
        title: "讓電腦幫你收集日誌",
        paragraphs: [
          "Mac 或 Windows 配套應用程式會收集每日分析日誌。開啟手機 App，就能一次接收多份日誌。完成初次系統信任設定與 QR 碼配對後，就能交給手機分析並記錄。沒有電腦也可以手動匯入。",
          "前往「設定」→「進階設定」，開啟預設關閉的「目前電池」。App 會沿用現有的電腦配對，在獨立的標籤頁中以表格顯示已確認意義的讀數，例如循環次數、充電狀態與電壓。意義或單位尚未確定的內部容量值等會另外列在詳細資料中。開啟「顯示詳細資訊」還可以查看這些內部數值與通道資訊。電腦版也有獨立的「目前電池」標籤頁，概覽頂端會列出已配對的裝置。手機會顯示機型名稱。若多部電腦讀取同一部裝置，App 會合併相同的讀數，僅依電腦比較不同的欄位，並分別保留擷取時間與狀態。App 開啟期間會更新資料，只有變動的數值才會加密傳送。讀數不會存入歷史紀錄、電池紀錄或 iCloud。無法讀取的欄位和過期的數值會分別標示。",
          "行動版 4.2.0 可從 App Store 下載，MochiLog Mac 和 Windows 版 1.0.11 可從 GitHub 下載。Windows 僅支援 Windows 11。初次透過 USB 建立信任時，請使用「Apple 裝置」或 Apple 官方的傳統版 iTunes。收集每日日誌時需要解鎖裝置。受系統與連線狀況影響，擷取目前的讀數也可能失敗。這些讀數與每日日誌及 Apple 官方診斷的意義不同。",
        ],
      },
      {
        title: "選擇適合你的自動收集方式",
        paragraphs: [
          "在「設定」→「自動日誌收集」中，你可以分別開關電腦連線和「裝置內擷取」。後者是預設關閉的實驗功能，透過相容的本機 VPN 或反射器路徑連接本機診斷服務。你可以選擇從已驗證且更新至最新版的電腦傳入本機的系統配對資訊，或匯入 RPPairing 檔案。使用前需要完成系統信任設定，並具備相容的連線路徑。裝置內擷取需要 iOS 或 iPadOS 17 以上版本。系統版本為 27 或以上時，也能在本機完成初次配對，需要開啟開發者模式。從 4.0.0 測試版 1050 起，裝置保持解鎖並連接 VPN 時，即使 App 不在前景，也會在系統允許時嘗試擷取。完整的檔案會在下次開啟 App 時分析並記錄。執行時間與間隔無法保證。依日期儲存的診斷日誌會記下系統背景喚醒、工作開始、完成與中斷的情形。各功能的日誌檔案開頭會註明格式與 App 版本。",
          "從 4.0.0 測試版 1051 起，「設定」→「偵錯」→「運作日誌」會集中顯示依日期整理的裝置日誌、從電腦收到的日誌與儲存設定。即使關閉裝置內擷取或電腦連線，也能查看已儲存的日誌。在 iPad 上，日誌會在設定右側的詳細資料欄開啟。",
          "從 4.0.0 測試版 1054 起，你可以依日期瀏覽錯誤日誌，也可以搜尋錯誤訊息。在較寬的 iPad 螢幕上，清單與詳細資料會並排顯示。運作日誌可依日期、裝置和功能查看。較長的日誌可以透過內文上方的控制項翻頁，或直接跳到第一頁和最後一頁。複製與分享時仍會包含全文。開啟或重新整理檢視畫面不會啟動日誌收集或傳輸。Mac 0.2.26 與 Windows 0.1.24 也改善了大型檔案的載入方式。",
          "4.0.0 測試版 1055 能辨識已完整儲存到本機的日誌，恢復匯入，避免重複下載同一個檔案。Mac 0.2.27 和 Windows 0.1.25 優先處理較新的日誌，並個別重試無法讀取的檔案。運作日誌可查看失敗原因、重試時間和從儲存到匯入的進度。原有配對仍然有效。",
          "在 4.0.0 測試版 1058 中，點一下首頁的「選取」即可勾選多筆電池紀錄，確認數量後再刪除。你也可以全選或取消全選。確認期間在其他裝置上變更過的紀錄會略過。開啟 iCloud 同步後，刪除操作也會同步到其他裝置。",
          "從 4.0.0 測試版 1057 起，搭配 Mac 0.2.29 或 Windows 0.1.27 時，手機會將目前的區域網路連線位址加密傳送給電腦。即使 VPN 等因素導致傳輸來源 IP 與診斷位址不同，電腦仍會使用既有的系統配對資訊驗證候選位址後收集日誌，無須重新配對。擷取失敗與等待重試的工作會顯示狀態和數量，不會標記為完成。多部電腦之間的歷史紀錄交換及與舊版的通訊也會保留。",
          "VPN 由其他 App 提供。只掃描 MochiLog 的 QR 碼無法建立 Apple 系統信任。我們不保證初始設定能完全透過無線方式完成，也不保證關閉開發者模式後仍能使用或能在背景擷取。兩種方式收到的日誌會進入同一個匯入佇列，避免重複記錄。",
          "確認兩部裝置都已開啟 iCloud 同步並使用同一個 Apple 帳號後，還能查看與同一部電腦配對的其他裝置目前的電池讀數。電腦版預設關閉自動檢查更新，你可以在初次提示或設定中開啟。這些功能需要 MochiLog 4.0.0（1041）以上版本，搭配 Mac 0.2.20 或 Windows 0.1.17 以上版本。",
        ],
      },
      {
        title: "共享日誌，保留來源裝置資訊",
        paragraphs: [
          "在開發中的多裝置共享功能中，與同一部電腦配對的 iPhone 和 iPad 只有在雙方均已開啟 iCloud 同步且確認使用同一個 Apple 帳號時，才能加密接收對方的日誌。即使有三、四部裝置，也會逐一確認接收端。同步已關閉、帳號不同或尚未確認時不會共享。若來源裝置已有一段時間未開啟 App，共享就會暫停，等待確認。電腦上已刪除的日誌無法復原。",
          "App 會保留來源裝置的唯一識別碼，避免重複傳送與記錄。即使其他裝置已收到日誌，仍會保留等待傳給來源裝置的副本。日誌收集與目前電池讀數的擷取各自獨立運作。",
          "使用多裝置共享時，請更新至 MochiLog 4.0.0 測試版 1052 以上版本，並使用 Mac 0.2.25 或 Windows 0.1.23 以上版本。若日誌未提供機型資訊，App 會從已驗證的來源裝置確認機型。經確認有機型錯誤的舊紀錄會獲得更正，同時保留日期、紀錄 ID 和實測值。無須重新配對。",
        ],
      },
    ],
    sections: [
      [
        "容量是日誌記下的估計值",
        "mAh（毫安培小時）是衡量電池電荷容量的單位。MochiLog 顯示日誌記下的容量及其與設計容量的比值。當時的估計值會隨溫度、使用情形與系統校正而變動。這些讀數並非比「設定」更準確的官方診斷。",
      ],
      [
        "累計使用 100% 的電量算一次循環",
        "例如，連續兩天每天用掉 50% 的電量，合計就算一次循環。循環次數和插上充電器的次數不同。判斷是否需要更換電池時，還應考量實際續航時間和 Apple 的診斷結果。",
      ],
      [
        "持續記錄同一部裝置",
        "儲存不同日期的日誌，可以減少單日波動的影響，更容易看出長期趨勢。受日誌格式與所含欄位的限制，部分數值可能無法讀取。",
      ],
      [
        "自行選擇如何同步與分享",
        "開啟 iCloud 同步後，紀錄會透過你的私人資料庫同步。Apple Watch 的紀錄由已配對的 iPhone 傳送。將日誌寄給支援團隊前，請檢查其中是否含有識別資訊，只分享必要的內容。",
      ],
    ],
    apple: "Apple：iPhone 電池與效能",
  },
} satisfies Record<Locale, unknown>;
