import React from "react";

export const locales = ["ja", "en", "zh-Hans", "zh-Hant"] as const;
export type Locale = (typeof locales)[number];

export const languageNames = {
  ja: { label: "日本語", name: "日本語", og: "ja_JP" },
  en: { label: "EN", name: "EN (English)", og: "en_US" },
  "zh-Hans": { label: "简体", name: "简体中文", og: "zh_CN" },
  "zh-Hant": { label: "繁體", name: "繁體中文", og: "zh_TW" },
} satisfies Record<Locale, { label: string; name: string; og: string }>;

export const translations = {
  ja: {
    common: {
      homeLink: "トップページに戻る",
      language: "表示言語",
      mainNav: "メインナビゲーション",
      mobileNav: "モバイルナビゲーション",
      footer: "フッター",
      notFound: "ページが見つかりません。",
      back: "トップへ戻る",
      appName: "MochiLog",
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      support: "サポート",
      contactUs: "お問い合わせ",
      contactEmail: "support@mochilog.ryuya-dev.net",
    },
    privacy: {
      title: "MochiLog プライバシーポリシー",
      sectionTitles: [
        "取り扱うデータ",
        "任意の同期・転送",
        "お問い合わせ",
        "保存と削除",
        "外部サービスと変更",
        "連絡先",
      ],
      archive:
        "MochiLog 4.3.0、Mac・Windows版 1.0.11以降では、原本ログを圧縮して各端末内に保管できます。保管した原本ログはiCloudバックアップの対象外です。設定から保管のオン・オフ、保管期間と容量上限の変更、個別削除、ZIP形式でのエクスポートができます。",
      content: "MochiLogとMac・Windows連携アプリでのデータの扱いを説明します。",
      sections: {
        s1: "MochiLogは、利用者が読み込んだiPhone・iPad・Apple Watchの解析ログを端末内で処理し、バッテリー記録、機種、日付、容量、製品リージョン、端末を区別する識別子などを保存します。元の解析ログには、これら以外の端末情報や利用状況が含まれる場合があります。設定と記録は原則として利用者の端末内に保存します。開発者へ解析ログや記録が自動送信されることはありません。",
        s2: [
          "iCloud同期を有効にすると、記録は利用者のiCloudプライベートデータベースを通じて同じApple Accountの端末間で同期されます。Apple Watchアプリには記録が転送されます。エクスポート、ファイル共有、インポートは利用者が選択した内容で実行されます。",
          "iOS/iPadOS 27・macOS 27向けMac連携ベータ版では、ペアリングしたMacがロック解除中の端末から解析ログを収集・一時保存し、同じローカルネットワーク上のMochiLogへ暗号化して送ります。Macと端末はペアリング情報、転送結果、診断情報を交換します。Mac連携で開発者のサーバーへログは送信しません。Macアプリの更新確認ではGitHubに接続し、接続先にIPアドレスなどの通信情報が伝わる場合があります。 Windows 11向け連携アルファ版も、ペアリングしたPCから暗号化してMochiLogへ転送します。",
          "現在のバッテリー表示を有効にした場合、ペアリング済みPCが端末の診断サービスから現在の充放電回数・容量、APIが返す製造情報・バッテリー識別情報・状態フラグなどを取得し、暗号化してスマホアプリへ転送します。この現在値はメモリ内だけで保持し、履歴・バッテリー記録・iCloud・サポート用診断ログには保存しません。設定は既定でオフです。日次解析ログの収集・保管とは別の処理です。",
          "PCログ共有では、同じPCとペアリングした端末の双方でiCloud同期がオンで、同じApple Accountと確認できた場合に限り、他の端末のログも暗号化して受信できます。照合にはアプリ固有のCloudKitユーザーIDから生成したハッシュを使用し、Apple ID・メールアドレス・元のユーザーIDはPCへ送信しません。このハッシュはアカウントを照合する識別情報であり、匿名化の保証ではありません。許可はPCのメモリ内で期限付きで保持し、同期オフやアカウント変更を通知します。端末が通信できない場合、PCへの通知は即時には届かず、直前の許可が最大15分残る場合があります。記録の元端末の個体IDは保持し、開発者のサーバーへログは送信しません。利用者が設定したTailscaleなどのVPN経由で通信する場合、そのサービスの条件とデータの扱いも適用されます。",
          "端末内取得は任意の実験機能で、ローカルVPN／リフレクター経由で自分の端末の診断サービスに認証して接続します。OSペアリング情報は端末専用Keychainに保持し、明示的な操作で認証済みPCから暗号化して引き継ぐか、利用者がファイルを読み込みます。開発者のサーバーへ鍵や解析ログは送信しません。解析待ちの一時ファイルは成功後に削除します。同じPCを利用する別端末の現在値も、双方のiCloud同期がオン・同じApple Accountと確認できた場合だけ共有し、値自体は履歴・iCloud・診断ログに保存しません。PCの自動更新確認は初期状態でオフで、有効にするとGitHubに接続します。利用するVPNサービスのデータの扱いも適用されます。",
        ],
        s3: "問い合わせメールを送信した場合、開発者は入力されたニックネーム、メールアドレス、本文、添付ファイルを受け取ります。PC連携専用サポートでは、利用者が送信操作をしたときに端末・MacまたはWindows PCのOS/アプリ版、機種、転送状態、個体識別子、エラーや直近の診断イベントを添付します。診断イベントにはファイル名やパスなどが含まれる場合があります。送信前に内容を確認してください。メールの送受信には利用者と開発者のメール事業者が関わります。問い合わせ情報は対応と必要な記録のために保持し、削除依頼には法令上必要な保存を除き対応します。",
        s4: "端末内の記録はアプリの削除機能で削除できます。iCloud同期をオフにしても、すでにiCloudや別の端末に保存された記録は自動削除されません。Mac側の転送待ちログやペアリング情報はMacのApplication Supportに保存され、アプリ本体を削除するだけでは消えない場合があります。Macのデータを削除したい場合はサポートへお問い合わせください。端末の再インストール、OSのバックアップ、iCloudの設定により残るデータや復元できるデータは異なります。 Mac・Windows側ではスマホの受領確認後、転送用の元ログを既定ですぐ削除します。保管を選ぶと送信済みログを既定で最大500MB・1か月（変更可能）保存し、書き出し・手動再送・削除ができます。未受領の転送待ちログは自動整理と手動削除の対象外です。",
        s5: "MochiLogは広告、追跡用SDK、第三者向けの利用状況解析SDKを使用しません。App Store版の任意の寄付にはAppleのStoreKitを使用します。Webサイトの配信にはCloudflareを使用し、サイトへのアクセス時にIPアドレスなどの通信情報がサービス提供者に処理される場合があります。4.1.0以降では、機種名・標準容量などの機種データを更新できます。更新時の接続先はmochilog.ryuya-dev.net（Cloudflare）およびGitHubです。自動確認は初期状態でオンで、設定からオフにでき、手動確認も可能です。この通信には記録・解析ログ・個体識別子を含めませんが、接続先にはIPアドレスなど通常の通信情報が伝わる場合があります。検証済みの機種データは端末内に保存してオフラインでも利用します。本ポリシーを変更した場合はWebサイトとアプリ内の文書を更新し、更新日を示します。",
        s6: "本ポリシーに関するお問い合わせ、サポートメールの削除依頼は support@mochilog.ryuya-dev.net へご連絡ください。",
      },
      date: "改定日：2026年12月19日",
    },
    terms: {
      title: "MochiLog 利用規約",
      intro: "MochiLogとMac・Windows連携アプリの利用条件です。",
      articles: [
        {
          id: 1,
          title: "対象と診断結果",
          paragraphs: [
            "本規約はMochiLogおよびMac連携用のMochiLog Macに適用されます。バッテリーの数値・診断結果は解析ログと機種別の参考値に基づく推計であり、正確性や修理判断への適合性は保証しません。Appleの公式診断サービスではありません。開発者の責任は、適用法令で認められる範囲に限られます。 MochiLog Windowsのアルファ版にも適用されます。",
          ],
        },
        {
          id: 2,
          title: "PC連携ベータ",
          paragraphs: [
            "Mac連携はiOS/iPadOS 27とmacOS 27以降を対象とする開発中の機能です。初回ペアリング、同じローカルネットワーク、端末のロック解除などの条件が必要です。OSの変更、接続状態、ログの生成状況によって取得や転送が失敗することがあります。重要な記録は利用者自身でバックアップしてください。 Windows連携アルファ版はWindows 11とiOS/iPadOS 27を対象とし、同様に初回ペアリング、端末のロック解除、接続などの条件があります。 現在のバッテリー表示は任意のベータ機能です。取得項目・意味・更新頻度は端末とOS・接続状況で異なり、日次ログとの一致、常時取得、ロック中の取得を保証しません。この表示は履歴の代わりではなく、Appleの公式診断ではありません。 端末内取得はiOS/iPadOS 17以降の実験機能です。27以降の端末内初回ペアリングにはDeveloper Modeが必要です。4.0.0ベータ1050以降は、ロック解除中かつVPN接続中に、OSが許可するタイミングでアプリ非表示中の取得も試みます。取得したファイルは次回前面表示時に解析・記録します。時刻・間隔・毎日の実行は保証しません。対応するVPN／リフレクター経路と初期OS信頼設定が必要です。PC連携とは別々に切り替えられます。初回設定の完全無線化、Developer Modeオフ、バックグラウンドや常時の取得は保証しません。",
          ],
        },
        {
          id: 3,
          title: "寄付と返金",
          paragraphs: [
            "App Store版では、Appleのアプリ内課金による任意の寄付を提供する場合があります。AltStore PAL版とMacアプリではこの課金機能を提供しません。寄付は中核機能の利用条件ではありません。購入、キャンセル、返金はAppleの適用条件と法令に従います。返金を希望する場合はAppleの購入履歴から申請してください。",
          ],
        },
        {
          id: 4,
          title: "ライセンスと禁止事項",
          paragraphs: [
            "MochiLogのソースコードと同梱の第三者コンポーネントには、それぞれのオープンソースライセンスが適用されます。本規約はそれらのライセンスで認められた複製、改変、解析、再配布の権利を制限しません。利用者は、法令に違反する行為やサービス・他者の端末の正常な利用を妨げる行為をしてはなりません。",
          ],
        },
        {
          id: 5,
          title: "規約の変更",
          paragraphs: [
            "機能や法令の変更に応じて本規約を改定する場合があります。変更後の内容と改定日はWebサイトおよびアプリ内に表示します。",
          ],
        },
        {
          id: 6,
          title: "準拠法と連絡先",
          paragraphs: [
            "本規約には日本法を適用します。ただし、居住地の強行法規による消費者の権利は妨げません。お問い合わせは support@mochilog.ryuya-dev.net へお願いします。",
            "改定日：2026年10月9日",
          ],
        },
      ],
    },
  },
  en: {
    common: {
      homeLink: "Back to Home",
      language: "Language",
      mainNav: "Main navigation",
      mobileNav: "Mobile navigation",
      footer: "Footer",
      notFound: "This page could not be found.",
      back: "Back to home",
      appName: "MochiLog",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      support: "Support",
      contactUs: "Contact Us",
      contactEmail: "support@mochilog.ryuya-dev.net",
    },
    privacy: {
      title: "MochiLog Privacy Policy",
      sectionTitles: [
        "Data processed",
        "Optional sync and transfer",
        "Support requests",
        "Storage and deletion",
        "External services and changes",
        "Contact",
      ],
      archive:
        "Starting with MochiLog 4.3.0 and version 1.0.11 for Mac and Windows, you can keep compressed copies of original logs on each device. These copies are excluded from iCloud Backup. In Settings, you can turn retention on or off, adjust the retention period and storage limit, delete individual logs, or export them as a ZIP file.",
      content: "This policy explains how MochiLog and its Mac and Windows companions handle data.",
      sections: {
        s1: "MochiLog processes iPhone, iPad, and Apple Watch analytics logs selected by the user on the device. It stores battery records, model, date, capacity, product region, and identifiers used to distinguish physical devices. Original analytics logs may contain other device and usage information. Settings and records are generally stored on the user’s device. Analytics logs and records are not automatically sent to the developer.",
        s2: [
          "If iCloud sync is enabled, records are synchronized through the user’s private iCloud database between devices using the same Apple Account. Records may be sent to the paired Apple Watch app. Exports, file sharing, and imports use data selected by the user.",
          "In the Mac transfer beta for iOS/iPadOS 27 and macOS 27, a paired Mac collects and temporarily stores analytics logs while the mobile device is unlocked, then sends them in encrypted form to MochiLog on the same local network. The Mac and mobile device exchange pairing data, transfer status, and diagnostics. Mac transfer does not send logs to a developer server. The Mac app contacts GitHub to check for updates; GitHub may receive network information such as the IP address. The Windows 11 companion alpha also sends logs from a paired PC to MochiLog using encrypted transfer.",
          "If Live Battery is enabled, a paired computer reads current cycle count, capacity and all returned battery fields (including manufacturing metadata, battery identifiers and flags) from the device diagnostics service and sends them encrypted to the mobile app. These current values are held only in memory and are not stored as history, battery records, iCloud data or support diagnostic logs. The setting is off by default. This is separate from collection and retention of daily Analytics files.",
          "PC log sharing can deliver another device’s logs encrypted only when both devices are paired with the same computer, have iCloud sync enabled, and the same Apple Account is confirmed. Matching uses a hash derived from an app-scoped CloudKit user ID; the Apple ID, email and original user ID are not sent to the computer. This hash is an account-matching identifier, not a guarantee of anonymity. Consent is held temporarily in computer memory and revoked when sync is disabled or the account changes. If a device cannot communicate, revocation is not immediate and the last consent may remain for up to 15 minutes. Records retain the source device’s identity. Logs are not sent to a developer server. If communication uses a VPN such as Tailscale configured by the user, that service’s terms and data handling also apply.",
          "Optional on-device acquisition authenticates to this device’s diagnostic service through a local VPN/reflector route. OS pairing credentials are held in device-only Keychain and explicitly reused over an encrypted authenticated PC connection or imported by the user. Keys and analytics files are not sent to a developer server. Staged files are removed after successful import. Current readings from another device using the same PC are shared only with confirmed iCloud sync enabled on both devices and the same Apple Account; readings are not saved to history, iCloud or diagnostic logs. PC automatic update checks are off by default and connect to GitHub when enabled. The data practices of your VPN service also apply.",
        ],
        s3: "If the user sends a support email, the developer receives the nickname, email address, message, and attachments supplied. Companion support attaches OS and app versions, model, transfer status, device identifiers, errors, and recent diagnostic events from the mobile device and Mac or Windows PC when the user sends the email. Events may include filenames or file paths. Review the email before sending it. The user’s and developer’s email providers process the message. Support information is retained as needed to handle the request and keep necessary records; deletion requests are honored except where retention is required by law.",
        s4: "Records on the mobile device can be deleted with the app’s deletion controls. Turning off iCloud sync does not automatically delete records already stored in iCloud or on another device. Pending logs and pairing information on the Mac are stored in Application Support and may remain after deleting only the app. Contact support for help deleting Mac data. Reinstallation, OS backups, and iCloud settings affect what remains or can be restored. By default, the Mac and Windows companions delete the transfer copy of a raw log after the mobile app acknowledges it. If retention is enabled, acknowledged logs are kept up to 500 MB and one month by default (both adjustable), and can be exported, manually resent, or deleted. Pending unacknowledged logs are excluded from automatic cleanup and manual deletion.",
        s5: "MochiLog does not use advertising, tracking SDKs, or third-party usage analytics SDKs. Optional tips in the App Store version use Apple StoreKit. Cloudflare serves the website and may process network information such as IP addresses when the site is visited. Since version 4.1.0, MochiLog can update device reference data such as model names and standard capacities. It contacts mochilog.ryuya-dev.net (Cloudflare) and GitHub for these updates. Automatic checks are on by default and can be disabled in settings; manual checks are also available. Requests do not include records, analytics logs or physical device identifiers, but these services may receive normal network information such as the IP address. Verified reference data is cached on the device for offline use. If this policy changes, the website and in-app documents will be updated with the revision date.",
        s6: "For policy questions or requests to delete support emails, contact support@mochilog.ryuya-dev.net.",
      },
      date: "Revised: 2026-12-19",
    },
    terms: {
      title: "MochiLog Terms of Use",
      intro: "These terms govern MochiLog and its Mac and Windows companions.",
      articles: [
        {
          id: 1,
          title: "Scope and results",
          paragraphs: [
            "These terms apply to MochiLog and its Mac companion, MochiLog Mac. Battery figures and diagnostic results are estimates based on analytics logs and model reference values. Their accuracy or suitability for repair decisions is not guaranteed. The apps are not official Apple diagnostic services. The developer’s liability is limited only to the extent permitted by applicable law. They also apply to the MochiLog Windows companion alpha.",
          ],
        },
        {
          id: 2,
          title: "Companion transfer beta",
          paragraphs: [
            "Mac transfer is an in-development feature for iOS/iPadOS 27 and macOS 27 or later. It requires conditions such as initial pairing, a shared local network, and an unlocked mobile device. Collection or transfer may fail because of OS changes, connectivity, or whether logs exist. Keep your own backup of important records. The Windows companion alpha supports Windows 11 and iOS/iPadOS 27 and likewise requires initial pairing, an unlocked device, and connectivity. Live Battery is an optional beta feature. Available fields, their meaning and refresh frequency depend on device, OS and connectivity. Matching daily logs, continuous availability and locked-device acquisition are not guaranteed. The display is not a substitute for history or an official Apple diagnosis. On-device acquisition is experimental and requires iOS/iPadOS 17 or later, a compatible VPN/reflector route and initial OS trust. Initial pairing entirely on the device requires 27 or later and Developer Mode. From 4.0.0 beta 1050, collection can also be attempted while the app is not displayed, when the device is unlocked, its VPN is connected, and iOS permits execution. Files are analyzed and recorded when the app next becomes visible. Timing, intervals and daily execution are not guaranteed. It is independently configurable from PC transfer. Fully wireless initial setup, Developer Mode-off operation, background or continuous acquisition are not guaranteed.",
          ],
        },
        {
          id: 3,
          title: "Tips and refunds",
          paragraphs: [
            "The App Store version may offer optional tips through Apple In-App Purchase. This payment feature is not offered in the AltStore PAL version or Mac app. Tips are not required for core features. Purchases, cancellations, and refunds are governed by Apple’s applicable terms and law. Request a refund through your Apple purchase history.",
          ],
        },
        {
          id: 4,
          title: "Licenses and prohibited conduct",
          paragraphs: [
            "MochiLog source code and bundled third-party components are governed by their respective open-source licenses. These terms do not limit rights to copy, modify, inspect, or redistribute granted by those licenses. Do not violate the law or interfere with services or another person’s device.",
          ],
        },
        {
          id: 5,
          title: "Changes",
          paragraphs: [
            "These terms may be revised to reflect changes in features or law. The revised terms and date will appear on the website and in the app.",
          ],
        },
        {
          id: 6,
          title: "Law and contact",
          paragraphs: [
            "Japanese law governs these terms, without limiting mandatory consumer rights in your place of residence. Contact support@mochilog.ryuya-dev.net with questions.",
            "Revised: 2026-10-09",
          ],
        },
      ],
    },
  },
  "zh-Hans": {
    common: {
      homeLink: "返回首页",
      appName: "MochiLog",
      privacy: "隐私政策",
      terms: "使用条款",
      support: "支持",
      contactUs: "联系我们",
      contactEmail: "support@mochilog.ryuya-dev.net",
      language: "显示语言",
      mainNav: "主导航",
      mobileNav: "移动端导航",
      footer: "页脚",
      notFound: "找不到这个页面。",
      back: "返回首页",
    },
    privacy: {
      title: "MochiLog 隐私政策",
      content: "本政策说明 MochiLog 及其 Mac 和 Windows 配套应用如何处理数据。",
      sectionTitles: [
        "处理的数据",
        "可选的同步与传输",
        "支持请求",
        "存储与删除",
        "外部服务与政策变更",
        "联系方式",
      ],
      sections: {
        s1: "MochiLog 在设备上处理你导入的 iPhone、iPad 和 Apple Watch 分析日志，保存电池记录、机型、日期、容量、产品销售地区和用于区分不同设备的标识符等。原始日志还可能包含其他设备信息和使用情况。设置和记录通常保存在你的设备上。应用不会自动将分析日志或记录发送给开发者。",
        s2: [
          "开启 iCloud 同步后，记录会通过你的 iCloud 私有数据库在使用同一 Apple 账户的设备之间同步。记录也可传送到已配对的 Apple Watch 应用。导出、文件共享和导入均按你的选择进行。",
          "适用于 iOS、iPadOS 27 和 macOS 27 的 Mac 传输测试版会在移动设备解锁时，通过已配对的 Mac 收集并暂存分析日志，再加密发送给同一局域网中的 MochiLog。双方会交换配对信息、传输状态和诊断信息。日志不会发送到开发者的服务器。Mac 应用会连接 GitHub 检查更新，GitHub 可能收到 IP 地址等网络信息。Windows 11 配套应用的 Alpha 版也会从已配对的电脑向 MochiLog 加密传输日志。",
          "开启“当前电池”后，已配对的电脑会从设备诊断服务读取当前循环次数、容量以及接口返回的制造信息、电池标识符和状态标记等，再加密发送到手机应用。这些读数仅保留在内存中，不会存入历史记录、电池记录、iCloud 或用于支持的诊断日志。此功能默认关闭，与每日分析日志的收集和保管相互独立。",
          "只有两台设备与同一台电脑配对、均已开启 iCloud 同步并确认使用同一 Apple 账户时，才可以通过电脑加密共享另一台设备的日志。比对时使用由此应用专属的 CloudKit 用户 ID 生成的哈希值，电脑不会收到 Apple ID、电子邮件地址或原始用户 ID。哈希值用于识别账户，不能保证匿名。授权暂存在电脑内存中，关闭同步或更换账户时会通知电脑撤销授权。若设备无法通信，原授权最多可能再保留 15 分钟。记录会保留来源设备的标识符，日志不会发送到开发者的服务器。如果使用自行配置的 Tailscale 等 VPN，还需遵循相应服务的条款和数据处理规则。",
          "可选的“设备内采集”是实验功能，通过本地 VPN 或反射器连接本机诊断服务并验证身份。系统配对凭据保存在仅限本机使用的钥匙串中。你可以主动选择从已认证的电脑加密传入凭据，或自行导入文件。密钥和分析日志不会发送到开发者的服务器。导入成功后会删除临时文件。共享同一台电脑上其他设备的当前读数也需要确认双方都已开启 iCloud 同步并使用同一 Apple 账户。读数不会存入历史记录、iCloud 或诊断日志。电脑端默认关闭自动检查更新，开启后会连接 GitHub。",
        ],
        s3: "发送支持邮件时，开发者会收到你提供的昵称、电子邮件地址、正文和附件。通过电脑连接功能的专用支持渠道发送邮件时，应用会附上移动设备和 Mac 或 Windows 电脑的系统及应用版本、机型、传输状态、设备标识符、错误和近期诊断事件。事件可能包含文件名或路径，请在发送前检查。你和开发者的邮件服务商都会处理邮件。我们会保留处理请求和必要记录所需的信息。除法律要求保留的内容外，你可以要求删除这些信息。",
        s4: "你可以使用应用内的删除功能移除本机记录。关闭 iCloud 同步不会自动删除已存入 iCloud 或其他设备的记录。Mac 上的待传日志和配对信息存放在 Application Support 中，仅删除应用可能无法清除这些数据。如需协助删除 Mac 数据，请联系支持团队。重新安装、系统备份和 iCloud 设置都会影响数据的保留与恢复。默认情况下，Mac 和 Windows 应用会在移动端确认接收后立即删除用于传输的日志副本。若选择保留，已确认接收的日志默认最多保存 1 个月、占用 500 MB，两项限制均可调整。你可以导出、手动重发或删除这些日志。尚未确认接收的待传日志不会被自动清理，也不能手动删除。",
        s5: "MochiLog 不投放广告，也不使用跟踪或第三方使用情况分析 SDK。App Store 版的自愿打赏使用 Apple 的 StoreKit。网站由 Cloudflare 提供分发服务，访问时可能会处理 IP 地址等网络信息。从 4.1.0 起，MochiLog 支持更新机型名称、标准容量等机型数据。更新时会连接 mochilog.ryuya-dev.net（Cloudflare）和 GitHub。自动检查默认开启，你可以在设置中关闭或手动检查。请求不包含记录、分析日志或设备标识符，但上述服务可能收到 IP 地址等常规网络信息。通过验证的机型数据会缓存在本机，供离线使用。政策变更时，我们会更新网站和应用内的文档，并注明修订日期。",
        s6: "如对本政策有疑问，或希望删除支持邮件，请联系 support@mochilog.ryuya-dev.net。",
      },
      archive:
        "从 MochiLog 4.3.0 以及 Mac 和 Windows 版 1.0.11 起，你可以将原始日志压缩后保存在各自的设备上。这些日志不包含在 iCloud 备份中。你可以在设置中开启或关闭保留功能、调整保留期限和容量上限、逐条删除日志，或导出为 ZIP 文件。",
      date: "修订日期：2026-12-19",
    },
    terms: {
      title: "MochiLog 使用条款",
      intro: "本条款适用于 MochiLog 及其 Mac 和 Windows 配套应用。",
      articles: [
        {
          id: 1,
          title: "适用范围与诊断结果",
          paragraphs: [
            "本条款适用于 MochiLog、MochiLog Mac 和 MochiLog Windows Alpha 版。电池读数与诊断结果是根据分析日志和机型参考值作出的估算，不保证准确，也不保证适合作为维修决策的依据。这些应用不提供 Apple 官方诊断服务。开发者仅在适用法律允许的范围内限制其责任。",
          ],
        },
        {
          id: 2,
          title: "电脑传输测试版",
          paragraphs: [
            "Mac 传输功能仍在开发中，适用于 iOS 或 iPadOS 27 和 macOS 27 及以上版本。使用时需要完成首次配对、连接同一局域网并解锁移动设备。系统变更、连接状况或日志尚未生成都可能导致收集或传输失败。请自行备份重要记录。Windows 配套应用 Alpha 版适用于 Windows 11 和 iOS 或 iPadOS 27，同样需要首次配对、解锁设备并保持连接。",
            "“当前电池”是可选的测试功能。可用字段、含义和刷新频率因设备、系统和连接状况而异。我们不保证读数与每日日志一致，也不保证能持续或在锁屏时获取读数。此功能不能替代历史记录或 Apple 官方诊断。",
            "“设备内采集”是适用于 iOS 或 iPadOS 17 及以上版本的实验功能，需要兼容的 VPN 或反射器路径和初始系统信任设置。完全在设备上完成首次配对需要系统版本 27 或更高版本，并开启开发者模式。从 4.0.0 测试版 1050 起，设备保持解锁并连接 VPN 时，应用即使未在屏幕上显示，也会在系统允许时尝试采集。文件会在下次打开应用时分析并记录。我们不保证执行时间、间隔或每天都能执行。此功能和电脑传输可分别开关。我们不保证首次设置可完全无线完成，也不保证关闭开发者模式后仍能使用、能在后台采集或持续采集。",
          ],
        },
        {
          id: 3,
          title: "打赏与退款",
          paragraphs: [
            "App Store 版可能通过 Apple 的应用内购买提供自愿打赏。AltStore PAL 版和 Mac 应用不提供此付款功能。使用核心功能无需打赏。购买、取消和退款须遵守 Apple 的适用条款及有关法律。如需退款，请通过 Apple 购买记录提出申请。",
          ],
        },
        {
          id: 4,
          title: "许可与禁止行为",
          paragraphs: [
            "MochiLog 源代码和随附的第三方组件分别适用各自的开源许可证。本条款不限制这些许可证授予的复制、修改、分析和再分发权利。请勿违反法律法规，也不得妨碍服务或他人设备的正常使用。",
          ],
        },
        {
          id: 5,
          title: "条款变更",
          paragraphs: [
            "我们可能因功能或法律变化修订本条款，并在网站和应用内公布修订后的内容与日期。",
          ],
        },
        {
          id: 6,
          title: "适用法律与联系方式",
          paragraphs: [
            "本条款适用日本法律，不影响你依据居住地强制性法律规定享有的消费者权利。如有疑问，请联系 support@mochilog.ryuya-dev.net。",
            "修订日期：2026-10-09",
          ],
        },
      ],
    },
  },
  "zh-Hant": {
    common: {
      homeLink: "返回首頁",
      appName: "MochiLog",
      privacy: "隱私權政策",
      terms: "使用條款",
      support: "支援",
      contactUs: "聯絡我們",
      contactEmail: "support@mochilog.ryuya-dev.net",
      language: "顯示語言",
      mainNav: "主要導覽",
      mobileNav: "行動版導覽",
      footer: "頁尾",
      notFound: "找不到這個頁面。",
      back: "返回首頁",
    },
    privacy: {
      title: "MochiLog 隱私權政策",
      content: "本政策說明 MochiLog 及其 Mac 和 Windows 配套應用程式如何處理資料。",
      sectionTitles: [
        "處理的資料",
        "選用的同步與傳輸功能",
        "支援請求",
        "儲存與刪除",
        "外部服務與政策變更",
        "聯絡方式",
      ],
      sections: {
        s1: "MochiLog 在裝置上處理你匯入的 iPhone、iPad 與 Apple Watch 分析日誌，儲存電池紀錄、機型、日期、容量、產品銷售地區及用於區分不同裝置的識別碼等。原始日誌可能還包含其他裝置資訊與使用情形。設定與紀錄通常儲存在你的裝置上。App 不會自動將分析日誌或紀錄傳送給開發者。",
        s2: [
          "開啟 iCloud 同步後，紀錄會透過你的 iCloud 私人資料庫，在使用同一個 Apple 帳號的裝置之間同步。紀錄也可傳送到已配對的 Apple Watch App。匯出、檔案分享與匯入均依你的選擇進行。",
          "適用於 iOS、iPadOS 27 及 macOS 27 的 Mac 傳輸測試版會在行動裝置解鎖時，透過已配對的 Mac 收集並暫存分析日誌，再加密傳送給同一區域網路上的 MochiLog。雙方會交換配對資訊、傳輸狀態與診斷資訊。日誌不會傳送到開發者的伺服器。Mac App 會連線至 GitHub 檢查更新，GitHub 可能收到 IP 位址等網路資訊。Windows 11 配套應用程式的 Alpha 版也會從已配對的電腦將日誌加密傳送至 MochiLog。",
          "開啟「目前電池」後，已配對的電腦會從裝置診斷服務讀取目前的循環次數、容量，以及介面傳回的製造資訊、電池識別碼與狀態旗標等，再加密傳送到手機 App。這些讀數僅保留在記憶體中，不會存入歷史紀錄、電池紀錄、iCloud 或用於支援的診斷日誌。這項功能預設關閉，與每日分析日誌的收集和保留各自獨立。",
          "只有兩部裝置與同一部電腦配對、都已開啟 iCloud 同步且確認使用同一個 Apple 帳號時，才能透過電腦加密共享另一部裝置的日誌。比對時使用由此 App 專屬的 CloudKit 使用者 ID 產生的雜湊值，電腦不會收到 Apple ID、電子郵件地址或原始使用者 ID。雜湊值用來識別帳號，無法保證匿名。授權暫存在電腦記憶體中，關閉同步或更換帳號時會通知電腦撤銷授權。若裝置無法通訊，原授權最多可能再保留 15 分鐘。紀錄會保留來源裝置的識別碼，日誌不會傳送到開發者的伺服器。使用自行設定的 Tailscale 等 VPN 時，也適用該服務的條款與資料處理方式。",
          "選用的「裝置內擷取」是實驗功能，透過本機 VPN 或反射器連接本機診斷服務並驗證身分。系統配對憑證儲存在僅限本機使用的鑰匙圈中。你可以主動選擇從已驗證的電腦加密傳入憑證，或自行匯入檔案。金鑰與分析日誌不會傳送到開發者的伺服器。匯入成功後會刪除暫存檔。共享同一部電腦上其他裝置的即時讀數，也必須確認雙方都已開啟 iCloud 同步並使用同一個 Apple 帳號。讀數不會存入歷史紀錄、iCloud 或診斷日誌。電腦版預設關閉自動檢查更新，開啟後會連線至 GitHub。",
        ],
        s3: "寄送支援郵件時，開發者會收到你提供的暱稱、電子郵件地址、內文與附件。透過電腦連線功能的專用支援管道寄信時，App 會附上行動裝置及 Mac 或 Windows 電腦的系統與應用程式版本、機型、傳輸狀態、裝置識別碼、錯誤及近期診斷事件。事件可能包含檔名或路徑，請在寄出前檢查。你和開發者的電子郵件服務供應商都會處理郵件。我們會保留處理請求與保存必要紀錄所需的資訊。除法律要求保留的內容外，你可以要求刪除這些資訊。",
        s4: "你可以使用 App 內的刪除功能移除本機紀錄。關閉 iCloud 同步不會自動刪除已儲存在 iCloud 或其他裝置上的紀錄。Mac 上待傳送的日誌與配對資訊存放在 Application Support 中，僅移除 App 可能無法清除這些資料。如需協助刪除 Mac 資料，請聯絡支援團隊。重新安裝、系統備份與 iCloud 設定都會影響資料的保留與復原。Mac 和 Windows 應用程式預設會在行動裝置確認收到後立即刪除用於傳輸的日誌副本。若選擇保留，已確認收到的日誌預設最多保留 1 個月、占用 500 MB，兩項限制都可以調整。你可以匯出、手動重傳或刪除這些日誌。尚未確認收到的待傳日誌不會被自動清理，也無法手動刪除。",
        s5: "MochiLog 不刊登廣告，也不使用追蹤或第三方使用情形分析 SDK。App Store 版的自願贊助使用 Apple 的 StoreKit。網站由 Cloudflare 提供內容傳遞服務，瀏覽時可能會處理 IP 位址等網路資訊。從 4.1.0 起，MochiLog 支援更新機型名稱、標準容量等機型資料。更新時會連線至 mochilog.ryuya-dev.net（Cloudflare）與 GitHub。自動檢查預設開啟，你可以在設定中關閉或手動檢查。請求不包含紀錄、分析日誌或裝置識別碼，但上述服務可能收到 IP 位址等一般網路資訊。通過驗證的機型資料會快取在本機，供離線使用。政策變更時，我們會更新網站與 App 內的文件，並註明修訂日期。",
        s6: "如對本政策有疑問，或希望刪除支援郵件，請聯絡 support@mochilog.ryuya-dev.net。",
      },
      archive:
        "從 MochiLog 4.3.0 以及 Mac 和 Windows 版 1.0.11 起，你可以將原始日誌壓縮後儲存在各自的裝置上。這些日誌不包含在 iCloud 備份中。你可以在設定中開啟或關閉保留功能、調整保留期限與容量上限、逐筆刪除日誌，或匯出為 ZIP 檔案。",
      date: "修訂日期：2026-12-19",
    },
    terms: {
      title: "MochiLog 使用條款",
      intro: "本條款適用於 MochiLog 及其 Mac 和 Windows 配套應用程式。",
      articles: [
        {
          id: 1,
          title: "適用範圍與診斷結果",
          paragraphs: [
            "本條款適用於 MochiLog、MochiLog Mac 與 MochiLog Windows Alpha 版。電池讀數與診斷結果是依分析日誌和機型參考值所做的估算，不保證準確，也不保證適合作為維修決策的依據。這些應用程式不提供 Apple 官方診斷服務。開發者僅在適用法律允許的範圍內限制其責任。",
          ],
        },
        {
          id: 2,
          title: "電腦傳輸測試版",
          paragraphs: [
            "Mac 傳輸功能仍在開發中，適用於 iOS 或 iPadOS 27 和 macOS 27 以上版本。使用時必須完成初次配對、連接同一區域網路並解鎖行動裝置。系統變更、連線狀況或尚未產生日誌都可能導致收集或傳輸失敗。請自行備份重要紀錄。Windows 配套應用程式 Alpha 版適用於 Windows 11 和 iOS 或 iPadOS 27，同樣需要初次配對、解鎖裝置並保持連線。",
            "「目前電池」是可選用的測試功能。可用欄位、意義與更新頻率因裝置、系統及連線狀況而異。我們不保證讀數與每日日誌一致，也不保證能持續或在鎖定時取得讀數。這項功能無法取代歷史紀錄或 Apple 官方診斷。",
            "「裝置內擷取」是適用於 iOS 或 iPadOS 17 以上版本的實驗功能，需要相容的 VPN 或反射器路徑與初始系統信任設定。完全在裝置上進行初次配對需要系統版本 27 或以上，並開啟開發者模式。從 4.0.0 測試版 1050 起，裝置保持解鎖並連接 VPN 時，即使未顯示 App 畫面，也會在系統允許時嘗試擷取。檔案會在下次開啟 App 時分析並記錄。我們不保證執行時間、間隔或每天都能執行。這項功能與電腦傳輸可以分別開關。我們不保證初始設定能完全透過無線方式完成，也不保證關閉開發者模式後仍能使用、能在背景擷取或持續擷取。",
          ],
        },
        {
          id: 3,
          title: "贊助與退款",
          paragraphs: [
            "App Store 版可能透過 Apple 的 App 內購買提供自願贊助。AltStore PAL 版和 Mac App 不提供此付款功能。使用核心功能無須贊助。購買、取消與退款須遵守 Apple 的適用條款及相關法律。如需退款，請透過 Apple 購買紀錄提出申請。",
          ],
        },
        {
          id: 4,
          title: "授權與禁止行為",
          paragraphs: [
            "MochiLog 原始碼及隨附的第三方元件各自適用其開放原始碼授權條款。本條款不限制這些授權所允許的複製、修改、分析及再散布權利。請勿違反法令或妨礙服務及他人裝置的正常使用。",
          ],
        },
        {
          id: 5,
          title: "條款變更",
          paragraphs: [
            "我們可能因功能或法律變更修訂本條款，並在網站與 App 內公布修訂後的內容及日期。",
          ],
        },
        {
          id: 6,
          title: "準據法與聯絡方式",
          paragraphs: [
            "本條款適用日本法律，不影響你依居住地強制性法規享有的消費者權利。如有疑問，請聯絡 support@mochilog.ryuya-dev.net。",
            "修訂日期：2026-10-09",
          ],
        },
      ],
    },
  },
} satisfies Record<Locale, unknown>;

export const LocaleContext = React.createContext<{
  locale: Locale;
  t: (typeof translations)[Locale];
}>({ locale: "ja", t: translations.ja });

export function useLocaleContext() {
  return React.useContext(LocaleContext);
}
