const translations = {
  "zh-Hant": {
    appName: "星星存摺", brandTag: "每一份努力，都值得被看見", skip: "跳至主要內容", language: "語言",
    navHome: "首頁", navSupport: "使用支援", navPrivacy: "隱私權",
    heroEyebrow: "給每個家庭的溫柔鼓勵工具", heroTitle: "把孩子的每一點進步，收藏成看得見的星星", heroBody: "設定鼓勵事件、累積貼紙、兌換約定好的獎勵，讓好行為被清楚記錄，也讓陪伴變得更有成就感。", getSupport: "查看使用支援", readPrivacy: "閱讀隱私權政策",
    trustNoAds: "無廣告與第三方追蹤", trustLocal: "免費版資料保留在裝置上", trustFamily: "完整版規劃支援家庭同步",
    featureEyebrow: "簡單、清楚、一起參與", featureTitle: "不是打分數，而是把鼓勵變成共同記憶", featureOneTitle: "記錄每一次好表現", featureOneBody: "自由設定事件與貼紙數，保留日期、原因及記錄者。", featureTwoTitle: "一起期待獎勵", featureTwoBody: "設定可兌換的獎勵與所需貼紙，兌換紀錄清楚可查。", featureThreeTitle: "為家庭同步做好準備", featureThreeBody: "完整版將透過 Apple iCloud，在授權的家庭成員之間同步。",
    privacyEyebrow: "以家庭隱私為核心", privacyTitle: "孩子的紀錄，不應成為廣告資料", privacyBody: "星星存摺不放置第三方廣告、不建立廣告識別檔，也不販售個人資料。", privacyButton: "查看完整政策",
    supportEyebrow: "使用支援", supportTitle: "我們來一起解決", supportLead: "以下整理星星存摺最常見的操作問題。正式客服信箱將於 App 上架前公布。", contactTitle: "聯絡開發者", contactPending: "客服信箱準備中。App 正式上架前會在此處及 App 內同步公布。", faqTitle: "常見問題",
    requirementsEyebrow: "系統需求", requirementsTitle: "支援 iPhone 與 iPad", requirementsBody: "需要 iOS 17 或 iPadOS 17 以上版本。支援繁體中文、簡體中文、英文、日文與韓文。",
    policyEyebrow: "隱私權政策", policyTitle: "你的家庭紀錄，由你掌握", policyLead: "本政策說明星星存摺如何處理裝置資料、照片、購買與未來的 iCloud 同步。", updatedLabel: "生效日期", onThisPage: "本頁內容", footerTag: "為家庭收藏每一次成長",
    faqs: [
      ["免費版可以使用哪些功能？", "免費版可建立 1 位孩子、2 位記錄者，以及各 3 個鼓勵事件與兌換獎勵。所有主要畫面都能使用，鎖定的進階功能會清楚標示。"],
      ["購買完整版後會永久有效嗎？", "是。完整版採一次買斷，不是訂閱。實際售價與優惠以 App Store 購買畫面顯示為準。"],
      ["換手機後如何恢復完整版？", "使用原本購買時的 Apple 帳號，在 App 的完整版頁面點選「恢復購買」即可。"],
      ["我的資料目前儲存在哪裡？", "免費版資料只保留在目前裝置。完整版的 iCloud 同步功能啟用後，資料會存放在使用者自己的 Apple iCloud 帳號中。"],
      ["四位數密碼安全嗎？", "密碼不會以明文保存。App 會加入隨機資料後雜湊，並存放於這台裝置的 Apple Keychain；開發者無法讀取密碼。"],
      ["如何刪除孩子或其他資料？", "孩子、鼓勵事件與獎勵可以在設定頁面刪除；紀錄也可在 App 內管理。刪除 App 會移除只存在本機的資料。"],
      ["家長可以使用不同 Apple 帳號一起管理嗎？", "這是完整版家庭同步的目標功能。正式版本將以明確邀請與接受流程分享，未受邀的人無法查看家庭資料。"]
    ],
    policies: [
      ["overview", "1. 政策範圍", "本政策適用於星星存摺（以下稱「本 App」）。本 App 由家長、監護人或其他照顧者管理，用來記錄孩子的鼓勵貼紙與獎勵兌換。<strong>我們不販售個人資料、不投放第三方廣告，也不使用跨 App 追蹤技術。</strong>"],
      ["data", "2. App 處理的資料", "依照你使用的功能，本 App 可能處理：<ul><li>孩子的名稱、圖示、由你選擇的大頭照</li><li>記錄者名稱與角色圖示</li><li>鼓勵事件、貼紙數量、獎勵、備註與日期時間</li><li>購買完整版的交易狀態</li></ul>這些內容由使用者主動輸入，用於提供 App 功能。"],
      ["storage", "3. 本機儲存與 iCloud", "免費版資料儲存在目前裝置。完整版的同步功能啟用後，資料會透過 Apple CloudKit 存放在使用者自己的 iCloud 私有資料庫；開發者不經營保存家庭紀錄的自有伺服器，也無法直接瀏覽你的私人 CloudKit 內容。跨帳號分享只會在管理者主動邀請、對方接受後進行。"],
      ["photos", "4. 照片", "只有在你主動選擇大頭照時，本 App 才會取得你選取的照片。照片用於孩子頭像，不會作為廣告用途，也不會由開發者另行上傳至自有伺服器。"],
      ["purchases", "5. 購買資料", "完整版購買由 Apple App Store 處理。本 App 透過 StoreKit 確認是否擁有有效購買權益，不會取得完整信用卡號或付款資料。Apple 對交易資料的處理受 Apple 自身政策約束。"],
      ["security", "6. 安全措施", "四位數存摺密碼會加入隨機鹽值後雜湊，並存放於 Apple Keychain，設定為僅限這台裝置在解鎖時存取。任何系統都無法保證絕對安全，但我們會採用 Apple 平台提供的安全機制降低風險。"],
      ["children", "7. 兒童隱私", "本 App 是提供成人管理家庭鼓勵紀錄的工具，不要求孩子建立帳號，也不直接向孩子蒐集聯絡資料。家長或監護人應決定要輸入哪些孩子資料，並避免加入不必要的敏感內容。"],
      ["retention", "8. 保存與刪除", "你可以在 App 內刪除孩子、事件、獎勵與相關紀錄。移除 App 會刪除只存在裝置上的資料；若已啟用 iCloud，同步資料仍可能保留於你的 iCloud，直到你在 App 或 iCloud 中刪除。部分購買紀錄會依 Apple 規則保留。"],
      ["changes", "9. 政策更新與聯絡", "功能或法規變更時，我們可能更新本政策，並在本頁標示新的生效日期。正式客服信箱將於 App 上架前公布；在此之前，本網站為政策與支援資訊的最新來源。"]
    ]
  },
  "zh-Hans": {
    appName: "星星奖励册", brandTag: "每一份努力，都值得被看见", skip: "跳至主要内容", language: "语言",
    navHome: "首页", navSupport: "使用支持", navPrivacy: "隐私政策",
    heroEyebrow: "给每个家庭的温柔鼓励工具", heroTitle: "把孩子的每一点进步，收藏成看得见的星星", heroBody: "设置鼓励事件、积累贴纸、兑换约定好的奖励，让好行为被清楚记录，也让陪伴更有成就感。", getSupport: "查看使用支持", readPrivacy: "阅读隐私政策",
    trustNoAds: "无广告和第三方跟踪", trustLocal: "免费版数据保存在设备上", trustFamily: "完整版计划支持家庭同步",
    featureEyebrow: "简单、清楚、共同参与", featureTitle: "不是给孩子打分，而是把鼓励变成共同回忆", featureOneTitle: "记录每一次好表现", featureOneBody: "自由设置事件和贴纸数量，保留日期、原因与记录者。", featureTwoTitle: "一起期待奖励", featureTwoBody: "设置可兑换的奖励和所需贴纸，兑换记录清楚可查。", featureThreeTitle: "为家庭同步做好准备", featureThreeBody: "完整版将通过 Apple iCloud 在获授权的家庭成员之间同步。",
    privacyEyebrow: "以家庭隐私为核心", privacyTitle: "孩子的记录，不应该成为广告数据", privacyBody: "星星奖励册不放置第三方广告，不建立广告识别档案，也不会出售个人数据。", privacyButton: "查看完整政策",
    supportEyebrow: "使用支持", supportTitle: "我们来一起解决", supportLead: "这里整理了星星奖励册最常见的操作问题。正式客服邮箱将在 App 上架前公布。", contactTitle: "联系开发者", contactPending: "客服邮箱正在准备中。App 正式上架前会在这里和 App 内同步公布。", faqTitle: "常见问题",
    requirementsEyebrow: "系统要求", requirementsTitle: "支持 iPhone 和 iPad", requirementsBody: "需要 iOS 17 或 iPadOS 17 及以上版本。支持繁体中文、简体中文、英文、日文和韩文。",
    policyEyebrow: "隐私政策", policyTitle: "家庭记录，由你掌握", policyLead: "本政策说明星星奖励册如何处理设备数据、照片、购买以及未来的 iCloud 同步。", updatedLabel: "生效日期", onThisPage: "本页内容", footerTag: "为家庭收藏每一次成长",
    faqs: [
      ["免费版可以使用哪些功能？", "免费版可建立 1 位孩子、2 位记录者，以及各 3 个鼓励事件和兑换奖励。所有主要页面都能使用，锁定的进阶功能会清楚标示。"],
      ["购买完整版后会永久有效吗？", "是。完整版为一次买断，不是订阅。实际售价和优惠以 App Store 购买页面显示为准。"],
      ["更换手机后如何恢复完整版？", "使用购买时的 Apple 账户，在 App 的完整版页面点按“恢复购买”即可。"],
      ["我的数据目前保存在哪里？", "免费版数据只保存在当前设备。完整版的 iCloud 同步启用后，数据会保存在用户自己的 Apple iCloud 账户中。"],
      ["四位数密码安全吗？", "密码不会以明文保存。App 会加入随机数据后进行哈希处理，并存放在本机 Apple Keychain 中；开发者无法读取密码。"],
      ["如何删除孩子或其他数据？", "孩子、鼓励事件和奖励可在设置页面删除，记录也能在 App 内管理。删除 App 会移除仅保存在本机的数据。"],
      ["家长可以使用不同 Apple 账户共同管理吗？", "这是完整版家庭同步的目标功能。正式版本将通过明确的邀请和接受流程分享，未获邀请的人无法查看家庭数据。"]
    ],
    policies: [
      ["overview", "1. 政策范围", "本政策适用于星星奖励册（以下简称“本 App”）。本 App 由家长、监护人或其他照顾者管理，用于记录孩子的鼓励贴纸和奖励兑换。<strong>我们不会出售个人数据，不投放第三方广告，也不使用跨 App 跟踪技术。</strong>"],
      ["data", "2. App 处理的数据", "根据你使用的功能，本 App 可能处理：<ul><li>孩子的名称、图标以及由你选择的头像照片</li><li>记录者名称与角色图标</li><li>鼓励事件、贴纸数量、奖励、备注及日期时间</li><li>购买完整版的交易状态</li></ul>这些内容由用户主动输入，仅用于提供 App 功能。"],
      ["storage", "3. 本地存储与 iCloud", "免费版数据保存在当前设备。完整版同步启用后，数据将通过 Apple CloudKit 存放在用户自己的 iCloud 私有数据库中。开发者不运营保存家庭记录的自有服务器，也无法直接浏览你的私人 CloudKit 内容。跨账户共享只会在管理员主动邀请且对方接受后进行。"],
      ["photos", "4. 照片", "只有在你主动选择头像时，本 App 才会取得你选中的照片。照片仅用于孩子头像，不会用于广告，也不会由开发者另行上传到自有服务器。"],
      ["purchases", "5. 购买数据", "完整版购买由 Apple App Store 处理。本 App 通过 StoreKit 确认是否拥有有效购买权益，不会取得完整信用卡号或付款信息。Apple 对交易数据的处理受其自身政策约束。"],
      ["security", "6. 安全措施", "四位数密码会加入随机盐值后进行哈希处理，并存放于 Apple Keychain，仅限这台设备在解锁时访问。任何系统都无法保证绝对安全，但我们会采用 Apple 平台提供的安全机制降低风险。"],
      ["children", "7. 儿童隐私", "本 App 是供成年人管理家庭鼓励记录的工具，不要求孩子建立账户，也不直接向孩子收集联系方式。家长或监护人应决定输入哪些孩子数据，并避免加入不必要的敏感内容。"],
      ["retention", "8. 保存与删除", "你可以在 App 内删除孩子、事件、奖励和相关记录。移除 App 会删除仅存在设备上的数据；如已启用 iCloud，同步数据可能继续保留在你的 iCloud 中，直到你在 App 或 iCloud 中删除。部分购买记录会依 Apple 规则保留。"],
      ["changes", "9. 政策更新与联系", "功能或法规变化时，我们可能更新本政策，并在本页标示新的生效日期。正式客服邮箱将在 App 上架前公布；在此之前，本网站是政策与支持信息的最新来源。"]
    ]
  },
  en: {
    appName: "Sticker Star", brandTag: "Every effort deserves to be noticed", skip: "Skip to main content", language: "Language",
    navHome: "Home", navSupport: "Support", navPrivacy: "Privacy",
    heroEyebrow: "A kinder way for families to encourage growth", heroTitle: "Turn every little step forward into a star you can see", heroBody: "Create encouragement events, collect stickers, and redeem agreed rewards—so positive moments are remembered and progress feels worth celebrating.", getSupport: "Get support", readPrivacy: "Read our privacy policy",
    trustNoAds: "No ads or third-party tracking", trustLocal: "Free-plan data stays on your device", trustFamily: "Family sync planned for Full Version",
    featureEyebrow: "Simple, clear, and shared", featureTitle: "Not a scorecard—just a meaningful record of encouragement", featureOneTitle: "Celebrate positive moments", featureOneBody: "Choose the event and sticker amount, with the date, reason, and recorder kept together.", featureTwoTitle: "Look forward to rewards", featureTwoBody: "Set rewards and sticker costs, then keep every redemption easy to review.", featureThreeTitle: "Ready for family sync", featureThreeBody: "Full Version will use Apple iCloud to sync between family members you authorize.",
    privacyEyebrow: "Designed around family privacy", privacyTitle: "A child’s progress should never become advertising data", privacyBody: "Sticker Star has no third-party ads, builds no advertising profile, and does not sell personal information.", privacyButton: "View full policy",
    supportEyebrow: "Support", supportTitle: "Let’s sort it out together", supportLead: "Here are answers to the questions families ask most often. Our official support email will be added before the App launches.", contactTitle: "Contact the developer", contactPending: "Our support inbox is being prepared. We’ll publish it here and inside the App before release.", faqTitle: "Frequently asked questions",
    requirementsEyebrow: "Requirements", requirementsTitle: "Made for iPhone and iPad", requirementsBody: "Requires iOS 17 or iPadOS 17 or later. Available in Traditional Chinese, Simplified Chinese, English, Japanese, and Korean.",
    policyEyebrow: "Privacy Policy", policyTitle: "Your family records stay in your hands", policyLead: "This policy explains how Sticker Star handles on-device data, photos, purchases, and future iCloud sync.", updatedLabel: "Effective", onThisPage: "On this page", footerTag: "Keeping every step of family growth close",
    faqs: [
      ["What can I do with the free version?", "The free plan supports 1 child, 2 recorders, 3 encouragement events, and 3 rewards. All main screens remain usable, while advanced locked features are clearly marked."],
      ["Is Full Version a lifetime purchase?", "Yes. Full Version is a one-time purchase, not a subscription. The current price and any offer are always shown on the App Store purchase sheet."],
      ["How do I restore Full Version on a new phone?", "Sign in with the Apple Account used for the original purchase, open the Full Version screen, and choose Restore Purchases."],
      ["Where is my data stored?", "Free-plan data stays on the current device. Once iCloud sync launches for Full Version, synced records will be stored in the user’s own Apple iCloud account."],
      ["How is my four-digit PIN protected?", "The PIN is never stored as plain text. It is salted, hashed, and saved in Apple Keychain for this device only. The developer cannot read it."],
      ["How can I delete a child or other data?", "Children, encouragement events, and rewards can be removed in Settings, and records can be managed in the App. Deleting the App removes data that exists only on the device."],
      ["Can caregivers with different Apple Accounts share a family?", "That is the goal of Full Version family sync. Sharing will require a clear invitation and acceptance; people who are not invited cannot access the family’s records."]
    ],
    policies: [
      ["overview", "1. Scope", "This policy applies to Sticker Star (the “App”), a tool managed by parents, guardians, or other caregivers to record encouragement stickers and reward redemptions. <strong>We do not sell personal information, show third-party advertising, or use cross-app tracking.</strong>"],
      ["data", "2. Data handled by the App", "Depending on the features you use, the App may handle:<ul><li>A child’s name, icon, and an avatar photo you choose</li><li>Recorder names and role icons</li><li>Encouragement events, sticker amounts, rewards, notes, dates, and times</li><li>The entitlement status of a Full Version purchase</li></ul>You provide this content to use the App’s features."],
      ["storage", "3. On-device storage and iCloud", "Free-plan data is stored on the current device. When Full Version sync is enabled, data will be stored through Apple CloudKit in the user’s own private iCloud database. The developer does not operate a separate server that stores family records and cannot directly browse private CloudKit content. Cross-account sharing occurs only after an administrator sends an invitation and the recipient accepts it."],
      ["photos", "4. Photos", "The App accesses a photo only when you deliberately choose it as an avatar. It is used for the child’s profile, not advertising, and is not separately uploaded to a developer-operated server."],
      ["purchases", "5. Purchases", "Apple processes Full Version purchases through the App Store. The App uses StoreKit to verify entitlement status and does not receive full card numbers or payment credentials. Apple handles transaction data under its own policies."],
      ["security", "6. Security", "A four-digit ledger PIN is salted and hashed, then stored in Apple Keychain with device-only, unlocked-device access. No system can guarantee absolute security, but we use Apple platform protections to reduce risk."],
      ["children", "7. Children’s privacy", "The App is a caregiver-managed tool. It does not require a child to create an account and does not directly ask children for contact information. Parents and guardians decide what child information to enter and should avoid unnecessary sensitive details."],
      ["retention", "8. Retention and deletion", "You can remove children, events, rewards, and related records in the App. Deleting the App removes data stored only on that device. If iCloud is enabled, synced data may remain in your iCloud until it is deleted through the App or iCloud. Apple may retain certain purchase records under its rules."],
      ["changes", "9. Updates and contact", "We may update this policy when features or laws change and will show the new effective date here. An official support email will be published before the App launches. Until then, this site is the latest source for policy and support information."]
    ]
  },
  ja: {
    appName: "ごほうび帳", brandTag: "がんばった気持ちを、ちゃんと見つける", skip: "本文へ移動", language: "言語",
    navHome: "ホーム", navSupport: "サポート", navPrivacy: "プライバシー",
    heroEyebrow: "家族で使える、やさしい応援ツール", heroTitle: "小さながんばりを、目に見える星として残そう", heroBody: "ほめたい出来事を登録し、シールをためて、約束したごほうびと交換。できたことがきちんと記録に残るから、親子で成長を喜べます。", getSupport: "使い方・サポート", readPrivacy: "プライバシーポリシー",
    trustNoAds: "広告・第三者トラッキングなし", trustLocal: "無料版のデータは端末内に保存", trustFamily: "完全版では家族共有に対応予定",
    featureEyebrow: "かんたん、分かりやすい、家族で使える", featureTitle: "点数をつけるのではなく、応援した時間を残すために", featureOneTitle: "できたことをその場で記録", featureOneBody: "出来事とシール枚数を選び、日時・理由・記録した人をまとめて残せます。", featureTwoTitle: "ごほうびを一緒に楽しみに", featureTwoBody: "ごほうびと必要なシール数を設定。交換した履歴もいつでも確認できます。", featureThreeTitle: "家族での同期にも対応予定", featureThreeBody: "完全版では Apple iCloud を使い、許可した家族の間で同期できる予定です。",
    privacyEyebrow: "家族のプライバシーを大切に", privacyTitle: "子どもの成長記録を、広告データにしない", privacyBody: "ごほうび帳には第三者広告や広告目的のプロフィール作成はなく、個人情報を販売することもありません。", privacyButton: "ポリシーをすべて読む",
    supportEyebrow: "サポート", supportTitle: "困ったときはこちら", supportLead: "ごほうび帳について、よくあるご質問をまとめました。正式なお問い合わせ先は App の公開前にご案内します。", contactTitle: "開発者へのお問い合わせ", contactPending: "現在、サポート用メールアドレスを準備しています。App の公開前に、このページと App 内でお知らせします。", faqTitle: "よくあるご質問",
    requirementsEyebrow: "動作環境", requirementsTitle: "iPhone・iPad に対応", requirementsBody: "iOS 17／iPadOS 17 以降が必要です。繁体字中国語、簡体字中国語、英語、日本語、韓国語に対応しています。",
    policyEyebrow: "プライバシーポリシー", policyTitle: "家族の記録は、家族の手元に", policyLead: "端末内のデータ、写真、購入情報、今後提供予定の iCloud 同期についてご説明します。", updatedLabel: "施行日", onThisPage: "目次", footerTag: "家族の成長を、一つずつ大切に",
    faqs: [
      ["無料版では何ができますか？", "お子さま1人、記録する人2人、ほめる出来事3件、ごほうび3件まで登録できます。基本画面はそのまま使え、完全版限定の機能には分かりやすく表示が付きます。"],
      ["完全版は買い切りですか？", "はい。月額・年額のサブスクリプションではなく、一度の購入で利用できます。価格やキャンペーンは App Store の購入画面でご確認ください。"],
      ["機種変更後に購入を復元するには？", "購入時と同じ Apple Account でサインインし、完全版の画面から「購入を復元」を選んでください。"],
      ["データはどこに保存されますか？", "無料版のデータは現在の端末内に保存されます。完全版で iCloud 同期が提供された後は、同期するデータが利用者ご自身の Apple iCloud に保存されます。"],
      ["4桁の暗証番号は安全ですか？", "暗証番号をそのまま保存することはありません。ランダムな値を加えてハッシュ化し、この端末専用の Apple Keychain に保存します。開発者が暗証番号を読むことはできません。"],
      ["子どもや記録を削除するには？", "お子さま、ほめる出来事、ごほうびは設定画面から削除でき、履歴も App 内で管理できます。App を削除すると、端末内だけにあるデータも削除されます。"],
      ["異なる Apple Account の家族とも共有できますか？", "完全版の家族同期で対応する予定です。共有には招待と承認が必要で、招待されていない人が家族の記録を見ることはできません。"]
    ],
    policies: [
      ["overview", "1. このポリシーについて", "本ポリシーは、ごほうび帳（以下「本 App」）に適用されます。本 App は、保護者やお子さまを見守る方が、応援シールとごほうび交換を記録するためのツールです。<strong>個人情報の販売、第三者広告、App をまたぐトラッキングは行いません。</strong>"],
      ["data", "2. App で取り扱うデータ", "利用する機能に応じて、次の情報を取り扱います。<ul><li>お子さまの名前、アイコン、選択したプロフィール写真</li><li>記録する人の名前とアイコン</li><li>ほめる出来事、シール数、ごほうび、メモ、日時</li><li>完全版を購入済みかどうか</li></ul>いずれも App の機能を利用するために、利用者が入力・選択する情報です。"],
      ["storage", "3. 端末内の保存と iCloud", "無料版のデータは現在の端末内に保存されます。完全版の同期を有効にした場合、Apple CloudKit を通じて、利用者ご自身の iCloud プライベートデータベースに保存されます。開発者は家族の記録を保管する独自サーバーを運営せず、非公開の CloudKit データを直接閲覧できません。別の Apple Account との共有は、管理者が招待し、相手が承認した場合に限られます。"],
      ["photos", "4. 写真", "プロフィール写真として利用者が自分で選んだ場合に限り、その写真へアクセスします。写真はお子さまのプロフィール表示に使用し、広告には利用しません。また、開発者の独自サーバーへ別途アップロードすることもありません。"],
      ["purchases", "5. 購入情報", "完全版の購入処理は Apple App Store が行います。本 App は StoreKit を使って購入権利の有無を確認しますが、クレジットカード番号などの決済情報は受け取りません。取引データは Apple のポリシーに基づいて処理されます。"],
      ["security", "6. セキュリティ", "4桁の暗証番号は、ランダムなソルトを加えてハッシュ化し、端末のロック解除時のみ利用できる、この端末専用の Apple Keychain に保存します。絶対的な安全を保証できる仕組みはありませんが、Apple プラットフォームの保護機能を用いてリスクの低減に努めます。"],
      ["children", "7. お子さまのプライバシー", "本 App は大人が管理する家庭向けツールです。お子さま自身のアカウント作成は不要で、お子さまへ連絡先情報を直接求めることもありません。入力する情報は保護者が判断し、不要な機微情報は登録しないようにしてください。"],
      ["retention", "8. 保存期間と削除", "お子さま、出来事、ごほうび、関連する履歴は App 内で削除できます。App を削除すると、端末内だけに保存されたデータも削除されます。iCloud 同期を有効にしている場合は、App または iCloud から削除するまで iCloud 上に残ることがあります。購入記録の一部は Apple の規定により保持されます。"],
      ["changes", "9. 改定とお問い合わせ", "機能や法令の変更に合わせて、本ポリシーを改定する場合があります。改定時はこのページに新しい施行日を表示します。正式なサポート用メールアドレスは App 公開前にご案内します。それまでは、本サイトの内容が最新のサポート・ポリシー情報となります。"]
    ]
  },
  ko: {
    appName: "칭찬 스티커북", brandTag: "아이의 노력을 하나도 놓치지 않도록", skip: "본문으로 이동", language: "언어",
    navHome: "홈", navSupport: "도움말", navPrivacy: "개인정보 처리방침",
    heroEyebrow: "가족을 위한 따뜻한 칭찬 도구", heroTitle: "아이의 작은 성장을 눈에 보이는 별로 모아 보세요", heroBody: "칭찬할 일을 정하고 스티커를 모아 약속한 보상으로 교환해 보세요. 좋은 행동은 또렷하게 남고, 가족은 성장의 기쁨을 함께 나눌 수 있어요.", getSupport: "도움말 보기", readPrivacy: "개인정보 처리방침 보기",
    trustNoAds: "광고 및 제3자 추적 없음", trustLocal: "무료 버전 데이터는 기기에 저장", trustFamily: "정식 버전에 가족 동기화 제공 예정",
    featureEyebrow: "쉽고 명확하게, 온 가족이 함께", featureTitle: "점수를 매기는 대신, 응원의 순간을 함께 기억하세요", featureOneTitle: "좋은 모습을 바로 기록", featureOneBody: "칭찬할 일과 스티커 수를 정하고 날짜, 이유, 기록한 사람까지 함께 남길 수 있어요.", featureTwoTitle: "보상을 함께 기다리는 즐거움", featureTwoBody: "보상과 필요한 스티커 수를 정하고, 교환 내역도 언제든 확인할 수 있어요.", featureThreeTitle: "가족 동기화 준비", featureThreeBody: "정식 버전은 Apple iCloud를 통해 허용된 가족 구성원끼리 동기화할 예정이에요.",
    privacyEyebrow: "가족의 개인정보를 가장 먼저", privacyTitle: "아이의 성장 기록은 광고 데이터가 아니니까요", privacyBody: "칭찬 스티커북에는 제3자 광고나 광고 프로필이 없으며 개인정보를 판매하지 않아요.", privacyButton: "전체 방침 보기",
    supportEyebrow: "도움말", supportTitle: "함께 해결해 드릴게요", supportLead: "칭찬 스티커북을 사용하며 자주 궁금해하시는 내용을 모았어요. 공식 문의 이메일은 App 출시 전에 안내할 예정이에요.", contactTitle: "개발자에게 문의", contactPending: "지원 이메일을 준비하고 있어요. App 출시 전에 이 페이지와 App 안에서 함께 안내할게요.", faqTitle: "자주 묻는 질문",
    requirementsEyebrow: "시스템 요구 사항", requirementsTitle: "iPhone과 iPad 지원", requirementsBody: "iOS 17 또는 iPadOS 17 이상이 필요해요. 번체 중국어, 간체 중국어, 영어, 일본어, 한국어를 지원해요.",
    policyEyebrow: "개인정보 처리방침", policyTitle: "가족의 기록은 가족이 관리해요", policyLead: "기기 내 데이터, 사진, 구매 정보, 향후 제공할 iCloud 동기화의 처리 방식을 안내합니다.", updatedLabel: "시행일", onThisPage: "목차", footerTag: "가족의 성장을 하나씩 소중하게",
    faqs: [
      ["무료 버전에서는 무엇을 할 수 있나요?", "아이 1명, 기록자 2명, 칭찬 항목 3개, 보상 3개까지 등록할 수 있어요. 주요 화면은 모두 이용할 수 있고, 정식 버전 전용 기능은 잠금 표시로 쉽게 구분돼요."],
      ["정식 버전은 평생 이용할 수 있나요?", "네. 구독이 아닌 1회 구매 방식이에요. 실제 가격과 할인은 App Store 구매 화면에서 확인해 주세요."],
      ["새 휴대폰에서 구매를 복원하려면 어떻게 하나요?", "처음 구매한 Apple Account로 로그인한 다음, 정식 버전 화면에서 ‘구매 복원’을 선택해 주세요."],
      ["데이터는 어디에 저장되나요?", "무료 버전의 데이터는 현재 기기에만 저장돼요. 정식 버전의 iCloud 동기화가 제공되면 동기화 데이터는 사용자 본인의 Apple iCloud 계정에 저장돼요."],
      ["4자리 비밀번호는 안전하게 보관되나요?", "비밀번호 원문은 저장하지 않아요. 무작위 값을 더해 해시 처리한 뒤 이 기기 전용 Apple Keychain에 보관하며, 개발자는 비밀번호를 읽을 수 없어요."],
      ["아이 또는 다른 데이터를 삭제하려면 어떻게 하나요?", "설정에서 아이, 칭찬 항목, 보상을 삭제하고 App 안에서 기록을 관리할 수 있어요. App을 삭제하면 기기에만 있던 데이터도 함께 삭제돼요."],
      ["서로 다른 Apple Account를 쓰는 보호자도 함께 관리할 수 있나요?", "정식 버전 가족 동기화에서 제공할 예정이에요. 공유하려면 초대와 수락이 필요하며, 초대받지 않은 사람은 가족 기록을 볼 수 없어요."]
    ],
    policies: [
      ["overview", "1. 적용 범위", "이 방침은 칭찬 스티커북(이하 ‘App’)에 적용됩니다. 이 App은 부모, 보호자 또는 돌봄 제공자가 아이의 칭찬 스티커와 보상 교환을 기록하는 도구입니다. <strong>개인정보를 판매하거나 제3자 광고를 표시하지 않으며, App 간 추적 기술도 사용하지 않습니다.</strong>"],
      ["data", "2. App에서 처리하는 데이터", "사용하는 기능에 따라 다음 정보를 처리할 수 있어요.<ul><li>아이의 이름, 아이콘, 사용자가 선택한 프로필 사진</li><li>기록자의 이름과 역할 아이콘</li><li>칭찬 항목, 스티커 수, 보상, 메모, 날짜와 시간</li><li>정식 버전 구매 권한 상태</li></ul>이 정보는 사용자가 App 기능을 이용하기 위해 직접 입력하거나 선택합니다."],
      ["storage", "3. 기기 저장 및 iCloud", "무료 버전 데이터는 현재 기기에 저장됩니다. 정식 버전 동기화를 켜면 Apple CloudKit을 통해 사용자 본인의 iCloud 비공개 데이터베이스에 저장됩니다. 개발자는 가족 기록을 보관하는 별도 서버를 운영하지 않으며 비공개 CloudKit 내용을 직접 열람할 수 없습니다. 다른 Apple Account와의 공유는 관리자가 초대하고 상대방이 수락한 경우에만 이뤄집니다."],
      ["photos", "4. 사진", "사용자가 프로필 사진을 직접 선택할 때만 해당 사진에 접근합니다. 사진은 아이 프로필 표시에만 사용하며 광고에 이용하지 않고, 개발자가 운영하는 별도 서버로 업로드하지 않습니다."],
      ["purchases", "5. 구매 정보", "정식 버전 결제는 Apple App Store에서 처리합니다. App은 StoreKit으로 유효한 구매 권한만 확인하며 전체 카드 번호나 결제 인증 정보를 받지 않습니다. 거래 데이터는 Apple의 정책에 따라 처리됩니다."],
      ["security", "6. 보안", "4자리 비밀번호는 무작위 솔트를 더해 해시 처리한 뒤, 기기가 잠금 해제된 경우에만 접근 가능한 이 기기 전용 Apple Keychain에 저장합니다. 어떤 시스템도 완벽한 보안을 보장할 수는 없지만 Apple 플랫폼의 보호 기능을 활용해 위험을 줄입니다."],
      ["children", "7. 아동 개인정보", "이 App은 성인이 관리하는 가족용 도구입니다. 아이가 별도 계정을 만들 필요가 없고 아이에게 연락처를 직접 요구하지도 않습니다. 어떤 아이 정보를 입력할지는 부모 또는 보호자가 결정하며 불필요한 민감 정보는 입력하지 않는 것이 좋아요."],
      ["retention", "8. 보관 및 삭제", "App 안에서 아이, 칭찬 항목, 보상, 관련 기록을 삭제할 수 있습니다. App을 삭제하면 기기에만 저장된 데이터도 삭제됩니다. iCloud를 사용 중이라면 App 또는 iCloud에서 삭제할 때까지 동기화 데이터가 iCloud에 남을 수 있습니다. 일부 구매 기록은 Apple 규정에 따라 보관됩니다."],
      ["changes", "9. 방침 변경 및 문의", "기능이나 법률이 바뀌면 이 방침을 업데이트하고 새로운 시행일을 이 페이지에 표시할 수 있습니다. 공식 지원 이메일은 App 출시 전에 공개할 예정입니다. 그전까지는 이 웹사이트가 정책 및 지원 정보의 최신 출처입니다."]
    ]
  }
};

const supported = Object.keys(translations);
const params = new URLSearchParams(location.search);
const browserLanguage = navigator.language.startsWith("zh-CN") || navigator.language.startsWith("zh-SG") ? "zh-Hans" : navigator.language.startsWith("zh") ? "zh-Hant" : navigator.language.split("-")[0];
let language = params.get("lang") || localStorage.getItem("stickerstar-language") || browserLanguage;
if (!supported.includes(language)) language = "en";

const requestedLocalPage = location.protocol === "file:" ? params.get("page") : null;
const page = ["home", "support", "privacy"].includes(requestedLocalPage) ? requestedLocalPage : (document.body.dataset.page || "home");
const pageElement = document.getElementById(`${page}-page`) || document.getElementById("home-page");
pageElement.classList.add("active");
document.querySelector(`[data-nav="${page}"]`)?.classList.add("active");

if (location.protocol === "file:") {
  document.querySelectorAll('a[href="/"], a[href="/support"], a[href="/privacy"]').forEach((link) => {
    const target = link.getAttribute("href") === "/" ? "home" : link.getAttribute("href").slice(1);
    const localUrl = new URL(location.href);
    localUrl.searchParams.set("page", target);
    if (params.get("lang")) localUrl.searchParams.set("lang", params.get("lang"));
    link.href = localUrl.href;
  });
}

function render() {
  const t = translations[language];
  document.documentElement.lang = language;
  document.getElementById("language").value = language;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (typeof t[key] === "string") node.textContent = t[key];
  });
  const titles = { home: t.appName, support: t.navSupport, privacy: t.navPrivacy };
  document.title = `${titles[page] || t.appName}｜${t.appName}`;
  renderFaqs(t.faqs);
  renderPolicy(t.policies);
}

function renderFaqs(items) {
  const list = document.getElementById("faq-list");
  list.innerHTML = "";
  items.forEach(([question, answer], index) => {
    const item = document.createElement("div");
    item.className = "faq-item";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = question;
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", `faq-answer-${index}`);
    const content = document.createElement("div");
    content.className = "faq-answer";
    content.id = `faq-answer-${index}`;
    content.textContent = answer;
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      content.classList.toggle("open", !open);
    });
    item.append(button, content);
    list.append(item);
  });
}

function renderPolicy(items) {
  const content = document.getElementById("policy-content");
  const nav = document.getElementById("policy-nav");
  content.innerHTML = "";
  nav.innerHTML = "";
  items.forEach(([id, title, body]) => {
    const section = document.createElement("section");
    section.id = id;
    section.innerHTML = `<h2>${title}</h2><div>${body}</div>`;
    content.append(section);
    const link = document.createElement("a");
    link.href = `#${id}`;
    link.textContent = title;
    nav.append(link);
  });
}

document.getElementById("language").addEventListener("change", (event) => {
  language = event.target.value;
  localStorage.setItem("stickerstar-language", language);
  const url = new URL(location.href);
  url.searchParams.set("lang", language);
  history.replaceState({}, "", url);
  render();
});

render();
