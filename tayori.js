// ミミセカからの便り — 新しいものを上に足す。date は YYYY-MM-DD、kind は「イベント」「お知らせ」「更新」のどれか。
// app はどのアプリ・サービスの話か（"シア"／"ルペ"／"エンスケ"／null＝ブランド全体）。body は 1〜2 文。URL があれば link に。
// 写真を添えるなら photo（photo/ 配下・横 1600px）と photoAlt（目を閉じた人にも伝わる説明・必須）、あれば caption。写真は便りのページにだけ出ます。
// このファイルだけ書き換えれば、トップと便りのページの両方に出ます。
// 頁の言語で項目を選ぶ。en が無いエントリは日本語のまま出る（翻訳待ちでも壊れない）
// 同じ日付が 2 本並ぶと記事の id が衝突し、トップからのリンクが先頭にしか飛ばない。
// 読み込み時に一度だけ、記事ごとの印を決めておく（同じ日の 2 本目以降は -2, -3…）。
window.TAYORI_ANCHOR = (list) => {
  const seen = {};
  for (const it of list) {
    const n = (seen[it.date] = (seen[it.date] || 0) + 1);
    it.anchor = n === 1 ? it.date : it.date + '-' + n;
  }
  return list;
};

window.TAYORI_L = (it) =>
  ((document.documentElement.lang || 'ja').toLowerCase().startsWith('en') && it.en)
    ? Object.assign({}, it, it.en) : it;

window.TAYORI = [
  {
    date: "2027-01-02",
    kind: "お知らせ",
    app: "シア",
    title: "シアが、iPad と iPhone Duo の広い画面に対応します",
    body: "次のアップデート 1.4.2 で、シアが iPad と iPhone Duo の広い画面に合わせた並びになります。写真と文章が左右に並び、Duo は開くと見開きになります。半分開いて机に置けば、上の面に写真、下の面にいま読まれている文が出ます。いまは App Store の審査を待っているところです。公開したら、この便りでお知らせします。",
    en: {
      kind: "Notice", app: "Scia",
      title: "Scia is coming to iPad and iPhone Duo",
      body: "With the next update, 1.4.2, Scia lays itself out for the wider screens of iPad and iPhone Duo. Photo and words sit side by side, and an opened Duo becomes a two-page spread. Set it half open on a table, and the photo stands on the upper half while the line being read shows on the lower. The update is waiting for App Store review now; we will post here when it is out."
    }
  },
  {
    date: "2026-12-20",
    kind: "お知らせ",
    app: "エンスケ",
    title: "飲み会の幹事を手伝う「エンスケ」をはじめました",
    body: "日程、お店、会費。幹事がひとりで抱えがちな段取りを、まとめて引き受けるサービスです。参加する人は、お酒やアレルギーのほかに、車いすや補助犬、見え方や聞こえ方のことも、幹事にだけそっと伝えられます。だれもが気がねなく「行きます」と言える場にしたくて、つくりました。無料で、ログインはいりません。",
    link: "https://ensuke.mimiseka.jp",
    en: {
      kind: "Notice", app: "Ensuke",
      title: "Ensuke: a helper for drinking-party organizers",
      body: "Dates, the venue, the fee — Ensuke takes on the arrangements an organizer usually carries alone. Besides drinks and allergies, guests can quietly let the organizer know about a wheelchair, an assistance dog, or how they see or hear. We made it so that everyone can say “I’ll come” without hesitation. Free, no sign-in, and in Japanese for now."
    }
  },
  {
    date: "2026-12-15",
    kind: "更新",
    app: "シア",
    title: "「今日のお題」が、毎日ひとつ届きます",
    body: "シア 1.4 から、ホームに「今日のお題」が出ます。冬の朝の音、ふわふわしたもの。音や手ざわり、温度や香りから探すお題です。お題で撮った写真は、対話もそのお題から始まります。設定で、毎日決まった時刻に知らせることもできます。",
    link: "scia/theme.html",
    en: {
      kind: "Update", app: "Scia",
      title: "Today’s theme: one a day",
      body: "From Scia 1.4, Home shows a theme for the day — the sounds of a winter morning, something fluffy — to find by sound, touch, warmth or scent. A photo taken for a theme starts its conversation from that theme, and you can have the theme arrive at a set time each day. The themes are in Japanese, so the card appears when the app is displayed in Japanese."
    }
  },
  {
    date: "2026-12-04",
    kind: "お知らせ",
    app: "シア",
    title: "多言語音声を、OpenAI から ElevenLabs の声に移します",
    body: "OpenAI の音声合成の提供が 1 月で終わるため、多言語音声を ElevenLabs の声に切り替えます。先にサーバーの側で切り替え、そのあいだは選んでいた声に近い声で読みます。次のアップデートで声の一覧が新しくなるので、そのとき「朗読の声をえらぶ」から選び直してください。これまでに作った章の音声は、いまの声のまま聴けます。",
    link: "scia/voice.html#h-voice",
    en: {
      kind: "Notice", app: "Scia",
      title: "The multilingual voices are moving from OpenAI to ElevenLabs",
      body: "OpenAI is ending its text-to-speech service in January, so the multilingual voices are moving to ElevenLabs. We switch on our servers first; until the next update, Scia reads with the closest match to the voice you chose. The next update brings a new list of voices — please choose again then, from Choose the reading voice. Chapters you have already made keep the voice they were read in."
    }
  },
  {
    date: "2026-10-24",
    kind: "お知らせ",
    app: "シア",
    title: "使い方に、声・本・英語の三つの頁を加えました",
    body: "聴きやすい声と速さの選び方、選んだ章を一冊の本にする方法、物語を英語に訳して聴く方法を、それぞれ 1 ページにまとめました。「アプリの外から」には、写真アプリの共有から説明をつける方法も足しています。",
    link: "scia/howto.html",
    en: {
      kind: "Notice", app: "Scia",
      title: "Three new guides: the voice, books, and English",
      body: "One page each on choosing a voice and pace that suit you, binding chapters into a book, and translating a story into English to listen to. “From outside the app” now also covers adding a description from the Photos share sheet."
    }
  },
  {
    date: "2026-10-24",
    kind: "お知らせ",
    app: "シア",
    title: "使い方に「アプリの外から」を加えました",
    body: "ホーム画面のウィジェット「今日の1枚」と、コントロールセンターやロック画面、アクションボタン、背面タップから開く「写真を撮る」。iPhone のほうにシアを置く方法を、1 ページにまとめました。",
    link: "scia/outside.html",
    en: {
      kind: "Notice", app: "Scia",
      title: "A new guide: from outside the app",
      body: "The Today’s Photo widget for the Home Screen, and Take a Photo from Control Centre, the Lock Screen, the Action button or Back Tap. One page on keeping Scia on the iPhone itself."
    }
  },
  {
    date: "2026-10-24",
    kind: "更新",
    app: "シア",
    title: "シア 1.3 で、手紙が届くようになりました",
    body: "一日に一通は、あの日のあなたから。月に一通は、シアから。写真の説明の話し方も「ていねい」と「やさしい」から選べます。App Store でアップデートしてお使いください。",
    link: "scia/letters.html",
    en: {
      kind: "Update", app: "Scia",
      title: "Scia 1.3: letters now arrive",
      body: "One a day, from the you of another day. One a month, from Scia. And the description written into each photo now has a choice of tone: polite or friendly. Update from the App Store to start."
    }
  },
  {
    date: "2026-10-07",
    kind: "お知らせ",
    app: "シア",
    title: "次のアップデートで、手紙が届くようになります",
    body: "一日に一通は、あの日のあなたから。月に一通は、シアから。あわせて、写真の説明の話し方を「ていねい」と「やさしい」から選べるようになります。App Store での公開は近日です。",
    link: "scia/letters.html",
    en: {
      kind: "Notice", app: "Scia",
      title: "In the next update, letters start arriving",
      body: "One a day, from the you of another day. One a month, from Scia. And the description written into each photo gets a choice of tone: polite or friendly. Coming soon on the App Store."
    }
  },
  {
    date: "2026-10-06",
    kind: "お知らせ",
    app: null,
    title: "サイトに英語版を加えました",
    body: "すべてのページに英語版を用意しました。どのページでも、右上から切り替えられます。",
    link: "en/index.html",
    en: {
      kind: "Notice", app: null,
      title: "The site is now available in English",
      body: "Every page now has an English version. You can switch between the two from the top right of any page.",
      link: "index.html"
    }
  },
  {
    date: "2026-10-06",
    kind: "お知らせ",
    app: "シア",
    title: "使い方に「写真に言葉をつける」を加えました",
    body: "VoiceOver でお使いの方へ。撮るか選ぶかで写真に説明がつき、カメラロールから言葉で探せるようになるまでを、1 ページにまとめました。",
    link: "scia/caption.html",
    en: {
      kind: "Notice", app: "Scia",
      title: "A new guide: giving a photograph words",
      body: "For people using VoiceOver. One page on how taking or choosing a photo gives it a description, and how to find it again by a word."
    }
  },
  {
    date: "2026-09-20",
    kind: "お知らせ",
    app: "シア",
    title: "App Store に、アクセシビリティ情報を掲載しました",
    body: "VoiceOver、文字の拡大、コントラスト、字幕など、実際に確認できた項目だけを申告しています。確認中の項目は正直に未対応としています。",
    link: null,
    en: {
      kind: "Notice", app: "Scia",
      title: "Accessibility information is now on the App Store",
      body: "VoiceOver, larger text, contrast, captions — we declare only the items we have actually confirmed. Anything still being checked is listed honestly as unsupported."
    }
  },
  {
    date: "2026-09-19",
    kind: "お知らせ",
    app: "シア",
    title: "「ミミセカ シア」を App Store で公開しました",
    body: "写真と話す、書かない日記。撮った一枚とすこし話すだけで、日記になり、物語になり、声で聴けます。無料ではじめられます。",
    link: "https://apps.apple.com/jp/app/id6760955583",
    en: {
      kind: "Notice", app: "Scia",
      title: "“MimiSeka Scia” is out on the App Store",
      body: "Talk with a photograph; a diary you never write. Say a little about the one you took, and it becomes a diary, then a story, and it can be listened to. Free to start."
    }
  },
  {
    date: "2026-09-13",
    kind: "お知らせ",
    app: null,
    title: "クラウドファンディングを終えました",
    body: "7 月から 9 月まで、CAMPFIRE で挑戦しました。目標には遠く及びませんでしたが、支えてくださった方々、言葉をくださった方々に、ありがとうございます。ここで得た経験を糧に、つくり続けます。",
    link: "https://camp-fire.jp/projects/956373/view",
    en: {
      kind: "Notice", app: null,
      title: "Our crowdfunding campaign has ended",
      body: "We ran it on CAMPFIRE from July to September. We fell well short of the goal, but to everyone who supported us and everyone who sent us words — thank you. We will keep building on what we learned here."
    }
  },
  {
    date: "2026-07-01",
    kind: "イベント",
    app: null,
    title: "渋谷 QWS「CROSS STAGE」に出展しました",
    body: "来場者の一言——「説明の描写がよくなっているだけで、物語じゃないよね」——が、写真と話す機能の出発点になりました。",
    link: null,
    photo: "photo/crossstage-2026-07.jpg",
    photoAlt: "展示ブースのパネル。上にミミセカのロゴと「耳から世界を体験する」の文字、まわりに写真が数枚ピンで留めてある。「物語にしたら、その一枚は特別に思えた？」と書かれた表に、来場者が貼った赤と青の丸いシールが並び、「特別に思えた」の欄に集まっている。手前はやわらかくぼけて、奥に来場者の後ろ姿。",
    caption: "来場者のシールは「物語にしたら、特別に思えた」に集まりました。",
    en: {
      kind: "Event", app: null,
      title: "We exhibited at SHIBUYA QWS “CROSS STAGE”",
      body: "A remark from one visitor — “the description has just got better at describing; it isn\u2019t a story, is it?” — became the starting point for talking with a photograph.",
      photoAlt: "A panel at an exhibition booth. The MimiSeka logo sits at the top with the words “experiencing the world through the ears”, and photographs are pinned around it. On a chart asking “once it became a story, did that photo feel special?”, visitors have added red and blue dot stickers, gathered in the column for “it felt special”. The foreground is softly out of focus; behind, visitors are seen from the back.",
      caption: "The visitors\u2019 stickers gathered on “once it became a story, it felt special”."
    }
  }
];

window.TAYORI_ANCHOR(window.TAYORI);
