export interface AgendaItem {
  /** 開始時刻（24 時間表記 "HH:MM"） */
  start: string;
  /** 終了時刻（24 時間表記）。開場など終わりのない項目は省略 */
  end?: string;
  title: string;
  titleJa?: string;
  track?: string;
  speakerNames: string[];
  moderatorNames?: string[];
  notice?: string;
  noticeJa?: string;
  watchUrl?: string;
}

export const AGENDA_ITEMS: AgendaItem[] = [
  {
    start: "09:00",
    title: "Registration & Exhibition Booths Open",
    titleJa: "受付・展示ブース開場",
    track: "Opening",
    speakerNames: [],
    notice: "Register, grab your kit, and dive into our exhibitor booths!",
    noticeJa: "受付・キット配布後、展示ブースをお楽しみください。",
  },
  {
    start: "10:30",
    end: "10:35",
    title: "Welcome Note",
    titleJa: "ウェルカムノート",
    track: "Keynote",
    speakerNames: ["Mai Furukawa"],
  },
  {
    start: "10:35",
    end: "11:00",
    title:
      "Scaling the Internet of Value with XRP: Building the Next Global Financial Infrastructure",
    titleJa:
      "XRPで描くインターネット・オブ・バリューの拡大：次世代グローバル金融インフラの構築",
    track: "Fireside",
    speakerNames: ["Markus Infanger"],
    moderatorNames: ["Dave McCombs"],
  },
  {
    start: "11:05",
    end: "11:35",
    title:
      "The Future of Money: How Stablecoins, and Tokenized Deposits Are Reshaping the Global Financial System",
    titleJa: "マネーの未来：ステーブルコインとトークン化預金が変える世界金融",
    track: "Panel",
    speakerNames: [
      "Tomohiko Kondo",
      "Seihaku Yoshida",
      "Noritaka Okabe",
      "Tatsuya Yamada",
    ],
    moderatorNames: ["Ryo Sakai"],
  },
  {
    start: "11:40",
    end: "11:55",
    title: "When Capital Commits",
    titleJa: "When Capital Commits",
    track: "Keynote",
    speakerNames: ["Meg Nakamura"],
  },
  {
    start: "11:55",
    end: "12:25",
    title:
      "Institutional Blockchain Adoption : From Pilot to Production: How Banks Are Building the Next Financial Infrastructure with Blockchain",
    titleJa:
      "機関のブロックチェーン採用：パイロットから本番へ——銀行が構築する次世代金融インフラ",
    track: "Panel",
    speakerNames: ["Hirokuni Onozawa", "Ryo Kato", "Go Makino"],
    moderatorNames: ["Noriaki Yagi"],
  },
  {
    start: "12:30",
    end: "13:00",
    title:
      "Connecting Japan and Global Capital: The Future of Web3 Investment and Expansion",
    titleJa: "日本と世界資本をつなぐ：Web3投資とグローバル展開の未来",
    track: "Panel",
    speakerNames: ["SungMo Park", "Meg Nakamura", "Takuya Sugiyama"],
    moderatorNames: ["Yusuke Takezawa"],
  },
  {
    start: "13:00",
    end: "13:25",
    title:
      "Tokenized Payments for the Tourism Economy: Real-World Implementation",
    titleJa: "観光経済のトークン決済：実装の現場",
    track: "Panel",
    speakerNames: ["Takafumi Shimoyama", "Toshinari Shinohara"],
    moderatorNames: ["Mai Furukawa"],
  },
  {
    start: "13:25",
    end: "13:35",
    title: "The Future of RLUSD as Envisioned by SBI VC Trade",
    titleJa: "SBIVCトレードが描くRLUSDの未来",
    track: "Keynote",
    speakerNames: ["Tomohiko Kondo"],
  },
  {
    start: "13:35",
    end: "13:45",
    title:
      "International Cooperation in Digital Assets: Strengthening U.S.–Japan Collaboration",
    titleJa: "デジタル資産の国際協力：日米連携の強化",
    track: "Fireside",
    speakerNames: ["Cody Carbone"],
    moderatorNames: ["Hinza Asif"],
  },
  {
    start: "13:50",
    end: "14:10",
    title: "International Element Exchange: A Datavault AI Technology",
    titleJa: "国際元素取引：Datavault AI テクノロジー",
    track: "Keynote",
    speakerNames: ["Nathaniel T. Bradley"],
  },
  {
    start: "14:15",
    end: "14:45",
    title:
      "The Institutional Future of RWA Tokenization through Security Tokens",
    titleJa: "セキュリティトークンによるRWAトークン化の機関投資家向け未来",
    track: "Panel",
    speakerNames: ["Taisuke Isono", "Eiji Kobayashi", "Masa Kikuchi"],
    moderatorNames: ["Eri Ishiyama"],
  },
  {
    start: "14:50",
    end: "15:00",
    title: "Growing the XRPL Ecosystem",
    titleJa: "XRPLエコシステムの成長",
    track: "Keynote",
    speakerNames: ["Christina Chan"],
  },
  {
    start: "15:05",
    end: "15:30",
    title:
      "Building on XRPL: Global Developers and the Next Wave of Blockchain Innovation",
    titleJa:
      "XRPL上で構築する：グローバル開発者と次のブロックチェーン・イノベーション",
    track: "Panel",
    speakerNames: [
      "J. Ayo Akinyele",
      "Panos Mekras",
      "Sebastian Valdez",
      "Robert Kiuru",
    ],
    moderatorNames: ["Cyrus Cruz"],
  },
  {
    start: "15:35",
    end: "15:45",
    title: "Doppler Finance: Powering Institutional Adoption on XRPL",
    titleJa: "Doppler Finance：XRPLにおける機関投資家向け採用",
    track: "Keynote",
    speakerNames: ["Rox Park"],
  },
  {
    start: "15:50",
    end: "16:20",
    title:
      "From Real Assets to Digital Infrastructure: How Institutions Are Building the Next Financial System",
    titleJa:
      "リアルアセットからデジタルインフラへ：機関投資家が構築する次の金融システム",
    track: "Panel",
    speakerNames: ["Ken Kawai", "Yoshimasa Satoh", "Seiichi Kawamura"],
    moderatorNames: ["Fumihiro Arasawa"],
  },
  {
    start: "16:25",
    end: "16:35",
    title: "The Internet of Value for the Agentic Economy",
    titleJa: "エージェント経済のためのインターネット・オブ・バリュー",
    track: "Keynote",
    speakerNames: ["Alexis Sirkia", "Steven Zeiler"],
  },
  {
    start: "16:40",
    end: "17:10",
    title: "Japan’s XRPL Ecosystem: Local Innovation and Global Opportunities",
    titleJa: "日本のXRPLエコシステム：ローカルイノベーションとグローバル機会",
    track: "Panel",
    speakerNames: [
      "Ai Kosuke",
      "Ikkei Matsuda",
      "Sojun Katsura",
      "Jean Zhu",
      "Yusuke Hirota",
    ],
    moderatorNames: ["Tatsuya Kohrogi"],
  },
  {
    start: "17:15",
    end: "17:23",
    title:
      "Introducing the Endowed Chair for Blockchain Innovation at the University of Tokyo",
    titleJa: "東京大学ブロックチェーンイノベーション寄付講座 活動紹介",
    track: "Keynote",
    speakerNames: ["Kyohei Shibano"],
  },
  {
    start: "17:23",
    end: "17:35",
    title: "XRP Tokyo 2026: Our Journey Ahead",
    titleJa: "XRP Tokyo 2026：これからの展望",
    track: "Closing Remarks",
    speakerNames: ["Mai Furukawa", "Hinza Asif"],
  },
  {
    start: "19:00",
    end: "21:00",
    title: "VIP After Party at 6th Floor, Happo-en",
    titleJa: "VIPアフターパーティー（八芳園6階）",
    track: "Private Event",
    speakerNames: [],
    notice: "Invitation only.",
    noticeJa: "招待制",
  },
];
