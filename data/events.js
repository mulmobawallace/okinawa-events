// =============================================================
//  イベントデータ
//  新しいイベントはこの配列に1件ずつ追加してください。
//
//  id        : 重複しない英数字
//  title     : イベント名
//  start/end : 開催期間（YYYY-MM-DD）。1日だけなら同じ日付
//  dateText  : 日付をそのまま表示したい場合（「例年1月中旬」など）。省略可
//  status    : "confirmed"（日程発表済み） / "tentative"（予定・例年の情報）
//  area      : "北部" | "中部" | "南部" | "那覇" | "離島" | "県内各地"
//  city      : 市町村
//  venue     : 会場
//  lat/lng   : 会場の緯度・経度（地図のピン）。わからなければ書かない（地図に出ないだけで一覧には出る）
//              国土地理院の住所検索 https://msearch.gsi.go.jp/address-search/AddressSearch?q=住所 などで調べる
//  price     : "無料" | "有料" | "一部有料" | "要確認"
//  age       : 対象年齢のメモ（省略可）
//  tags      : 祭り / イルミネーション / 体験 / 花 / 伝統文化 / 動物 / 花火 / スポーツ / 国際交流
//  summary   : 1〜2行の紹介
//  url       : 情報元・公式サイト
// =============================================================
window.EVENTS = [
  {
    id: "kodomonokuni-aki-2026",
    lat: 26.32698, lng: 127.8026,
    title: "沖縄こどもの国 秋の感謝祭 2026",
    start: "2026-11-01", end: "2026-11-30",
    status: "confirmed",
    area: "中部", city: "沖縄市", venue: "沖縄こどもの国",
    price: "要確認",
    tags: ["動物", "体験"],
    summary: "クイズラリーやナイトズーなど、1か月間いろいろな企画がある秋のイベント。",
    url: "https://www.okzm.jp/event/5373/"
  },
  {
    id: "koza-sports-2026",
    title: "コザスポーツフェス2026",
    start: "2026-11-07", end: "2026-11-07",
    status: "confirmed",
    area: "中部", city: "沖縄市", venue: "沖縄市内（詳細は公式で確認）",
    price: "要確認",
    tags: ["スポーツ", "体験"],
    summary: "親子でスポーツ体験ができ、キングスの試合観戦もあるイベント。",
    url: "https://iko-yo.net/events?prefecture_ids%5B%5D=47"
  },
  {
    id: "chimugukuru-nanjo-2026",
    title: "親子ちむぐくるふれあいフェス2026 in 南城市",
    start: "2026-11-08", end: "2026-11-08",
    status: "confirmed",
    area: "南部", city: "南城市", venue: "南城市内（詳細は公式で確認）",
    price: "無料",
    tags: ["祭り", "体験"],
    summary: "入場無料の親子向けふれあいイベント。",
    url: "https://iko-yo.net/events?prefecture_ids%5B%5D=47"
  },
  {
    id: "jica-festival-2026",
    lat: 26.23841, lng: 127.72912,
    title: "おきなわ国際協力・交流フェスティバル2026",
    start: "2026-11-15", end: "2026-11-15",
    status: "confirmed",
    area: "中部", city: "浦添市", venue: "JICA沖縄",
    price: "無料",
    tags: ["国際交流", "祭り"],
    summary: "パレードや展示で世界の文化にふれられるお祭り。子どもの社会科見学にもぴったり。",
    url: "https://www.walkerplus.com/event/ar1047e619422/"
  },
  {
    id: "inochi-omatsuri-2026",
    lat: 26.32698, lng: 127.8026,
    title: "まるっとつながる〜いのちのおまつり",
    start: "2026-11-15", end: "2026-11-15",
    status: "confirmed",
    area: "中部", city: "沖縄市", venue: "沖縄こどもの国 水とみどりの広場",
    price: "要確認",
    tags: ["祭り", "体験"],
    summary: "沖縄こどもの国の広場で開かれる、いのちをテーマにしたお祭り。",
    url: "https://iko-yo.net/events?prefecture_ids%5B%5D=47"
  },
  {
    id: "bios-ran-aki-2026",
    lat: 26.42143, lng: 127.79575,
    title: "らんの花祭り・秋",
    start: "2026-09-12", end: "2026-11-30",
    status: "confirmed",
    area: "中部", city: "うるま市", venue: "ビオスの丘",
    price: "有料",
    tags: ["花"],
    summary: "約1万輪のらんが咲く秋の花まつり。園内はボートや動物とのふれあいも楽しめる。",
    url: "https://www.walkerplus.com/event/ar1047e611347/"
  },
  {
    id: "ashibinaa-winter-2026",
    lat: 26.15812, lng: 127.65518,
    title: "Winter Elegance 2026-2027",
    start: "2026-11-01", end: "2027-02-14",
    status: "confirmed",
    area: "南部", city: "豊見城市", venue: "沖縄アウトレットモール あしびなー",
    price: "無料",
    tags: ["イルミネーション"],
    summary: "青と白を基調にしたイルミネーション。お買い物ついでに気軽に見られる。",
    url: "https://www.walkerplus.com/event/ar1047e124203/"
  },
  {
    id: "renaissance-christmas-2026",
    title: "Blue Lagoon Christmas 2026",
    start: "2026-11-01", end: "2027-02-28",
    status: "confirmed",
    area: "北部", city: "恩納村", venue: "ルネッサンス リゾート オキナワ",
    price: "無料",
    tags: ["イルミネーション"],
    summary: "リゾートホテルのクリスマスイルミネーション。見学は入場無料。",
    url: "https://www.walkerplus.com/event/ar1047e208815/"
  },
  {
    id: "southeast-botanical-illumi-2026",
    lat: 26.37602, lng: 127.80677,
    title: "東南植物楽園 イルミネーション",
    start: "2026-10-24", end: "2027-05-23",
    status: "confirmed",
    area: "中部", city: "沖縄市", venue: "東南植物楽園",
    price: "有料",
    age: "3歳以下は無料（4〜14歳は小人料金）",
    tags: ["イルミネーション", "花"],
    summary: "南国の植物を彩る県内最大級のイルミネーション。光でできた巨大ジンベエザメやレーザーショーも。点灯は17時から。",
    url: "https://www.southeast-botanical.jp/illumination/"
  },
  {
    id: "southeast-botanical-xmas-2026",
    lat: 26.37602, lng: 127.80677,
    title: "東南植物楽園 クリスマス・年末年始 Special Night 2026-2027",
    start: "2026-12-19", end: "2027-01-11",
    dateText: "2026年12月19日〜2027年1月3日、1月9日〜11日",
    status: "confirmed",
    area: "中部", city: "沖縄市", venue: "東南植物楽園",
    price: "有料",
    age: "3歳以下は無料（期間中は1DAY料金）",
    tags: ["イルミネーション", "花火"],
    summary: "イルミネーションに加えて、炎と光のステージショーなどがある冬の特別期間。12/24〜27は花火とレーザーショーも。",
    url: "https://www.southeast-botanical.jp/christmas_newyear/"
  },
  {
    id: "urasoe-xmas-tree-2026",
    lat: 26.24935, lng: 127.72033,
    title: "ワークショップ「クリスマスツリーを作ろう！」",
    start: "2026-12-12", end: "2026-12-12",
    status: "confirmed",
    area: "中部", city: "浦添市", venue: "浦添市美術館 実習室2",
    price: "要確認",
    age: "10歳以下は保護者同伴",
    tags: ["体験"],
    summary: "工作キットを使ってクリスマスツリーを作る親子向けワークショップ。",
    url: "https://www.walkerplus.com/event/ar1047e621267/"
  },
  {
    id: "kodomonokuni-xmas-2026",
    lat: 26.32698, lng: 127.8026,
    title: "第31回 沖縄こどもの国 クリスマスファンタジー",
    start: "2026-12-19", end: "2026-12-31",
    status: "confirmed",
    area: "中部", city: "沖縄市", venue: "沖縄こどもの国",
    price: "一部有料",
    age: "中学生以下は入場無料（保護者同伴）。期間中は13時開園",
    tags: ["イルミネーション", "動物", "祭り"],
    summary: "夜の園内がイルミネーションで彩られる冬の恒例イベント。レーザーショーや降雪ショーも。12/31は年越しカウントダウン。",
    url: "https://www.xmas-fantasy.com/"
  },
  {
    id: "shurijo-shinshun-2027",
    lat: 26.21755, lng: 127.71705,
    title: "首里城公園 新春の宴",
    start: "2027-01-01", end: "2027-01-03",
    dateText: "例年1月1日〜3日",
    status: "tentative",
    area: "那覇", city: "那覇市", venue: "首里城公園",
    price: "一部有料",
    tags: ["伝統文化", "祭り"],
    summary: "琉球王国の正月儀式の再現や琉球芸能が見られるお正月行事。2027年の開催は公式で確認。",
    url: "https://visitokinawajapan.com/discover/events/shurijo-castle-new-year-celebration"
  },
  {
    id: "yaedake-sakura-2027",
    title: "第49回 もとぶ八重岳桜まつり",
    start: "2027-01-16", end: "2027-01-31",
    status: "confirmed",
    area: "北部", city: "本部町", venue: "八重岳、八重岳桜の森公園ほか",
    price: "無料",
    tags: ["花", "祭り"],
    summary: "日本一早い桜まつりのひとつ。約7,000本の寒緋桜が山道を彩る。期間中は無料シャトルバスあり。",
    url: "https://www.town.motobu.okinawa.jp/doc/2026111700026/"
  },
  {
    id: "ran-expo-2027",
    lat: 26.69378, lng: 127.87837,
    title: "第39回 沖縄国際洋蘭博覧会",
    start: "2027-01-23", end: "2027-01-31",
    status: "confirmed",
    area: "北部", city: "本部町", venue: "海洋博公園 美ら島植物園（熱帯ドリームセンター）",
    price: "有料",
    age: "中学生以下は入館無料",
    tags: ["花"],
    summary: "世界のらんが集まる、日本でいちばん歴史の長いラン展。美ら海水族館とあわせて1日遊べる。",
    url: "https://oki-park.jp/kaiyohaku/newsrelease/detail/11333"
  },
  {
    id: "hana-shoku-2027",
    lat: 26.20296, lng: 127.67518,
    title: "おきなわ花と食のフェスティバル2027",
    start: "2027-01-30", end: "2027-01-31",
    status: "confirmed",
    area: "那覇", city: "那覇市", venue: "奥武山公園（例年の会場。2027年は公式で確認）",
    price: "要確認",
    tags: ["花", "祭り"],
    summary: "県産の花と食が集まるお祭り。広い公園で子どもも遊びやすい。",
    url: "https://hana-shoku.okinawa/"
  },
  {
    id: "nakijin-sakura-2027",
    lat: 26.69105, lng: 127.93018,
    title: "第20回 今帰仁グスク桜まつり",
    start: "2027-01-30", end: "2027-02-07",
    status: "confirmed",
    area: "北部", city: "今帰仁村", venue: "今帰仁城跡（世界遺産）",
    price: "有料",
    tags: ["花", "伝統文化", "祭り"],
    summary: "世界遺産のグスクに咲く寒緋桜。夜はライトアップも。",
    url: "https://www.nakijinson.jp/news.php?id=332"
  },
  {
    id: "nago-sakura-2027",
    lat: 26.58949, lng: 127.99658,
    title: "名護さくら祭り",
    start: "2027-01-30", end: "2027-01-31",
    dateText: "1月30日・31日（予定）",
    status: "tentative",
    area: "北部", city: "名護市", venue: "名護中央公園",
    price: "無料",
    tags: ["花", "祭り"],
    summary: "桜の下でステージや出店が楽しめる名護の恒例まつり。",
    url: "https://go-go-okinawa.com/3367/"
  },
  {
    id: "kaiensai-2027",
    lat: 26.28132, lng: 127.73509,
    title: "第24回 琉球海炎祭2027",
    start: "2027-04-17", end: "2027-04-17",
    status: "confirmed",
    area: "中部", city: "宜野湾市", venue: "ぎのわん海浜公園（プリンス ぎのわん トロピカルビーチ）",
    price: "有料",
    age: "大きな音が苦手な子はイヤーマフがあると安心",
    tags: ["花火"],
    summary: "日本一早い夏の花火大会。約1万発の花火が音楽とシンクロ。15時開場・19時開演予定。チケットは12/25から早割先行、1/16から一般発売。",
    url: "https://ryukyushimpo.jp/prtimes/entry-5634385.html"
  },
  {
    id: "shima-zenbu-2027",
    title: "島ぜんぶでお〜きな祭 沖縄国際文化祭2027",
    start: "2027-04-24", end: "2027-04-25",
    status: "tentative",
    area: "県内各地", city: "県内各所", venue: "県内各所",
    price: "一部有料",
    tags: ["祭り"],
    summary: "お笑い・映画・音楽のステージやパレードがある、県内最大級の文化祭。",
    url: "https://go-go-okinawa.com/3367/"
  },
  {
    id: "naha-hari-2027",
    title: "第53回 那覇ハーリー",
    start: "2027-05-03", end: "2027-05-05",
    dateText: "5月3日〜5日（予定）",
    status: "tentative",
    area: "那覇", city: "那覇市", venue: "那覇市内（会場変更を検討中）",
    price: "無料",
    tags: ["伝統文化", "祭り"],
    summary: "爬竜船（ハーリー）レースと出店でにぎわう、ゴールデンウィーク恒例のお祭り。",
    url: "https://go-go-okinawa.com/3367/"
  },
  {
    id: "teda-lantern-night-2026",
    title: "てだこランタンナイト2026",
    start: "2026-12-05", end: "2026-12-05",
    status: "confirmed",
    area: "中部", city: "浦添市", venue: "浦添城跡 浦添ようどれ前芝生広場（雨天時は浦添市多目的屋内運動場）",
    price: "無料",
    tags: ["祭り", "体験"],
    summary: "スカイランタン打ち上げやステージ、キッチンカーが集まる夜のイベント（入場無料、ランタンは有料）。",
    url: "https://yeg-tedakolantern.com/"
  },
  {
    id: "ryukyu-lantern-murasakimura-2026",
    lat: 26.40698, lng: 127.71948,
    title: "琉球ランタンフェスティバル2026-2027",
    start: "2026-12-01", end: "2027-03-31",
    status: "confirmed",
    area: "中部", city: "読谷村", venue: "体験王国むら咲むら",
    price: "有料",
    age: "未就学児は無料（小学生・中高生は子ども料金）",
    tags: ["イルミネーション", "伝統文化"],
    summary: "琉球の街並みを再現したテーマパークがランタンの灯りに包まれる夜のイベント。開催は17:30〜22:00。",
    url: "https://murasakimura.com/"
  },
  {
    id: "kodomo-sports-fes-2026",
    lat: 26.28132, lng: 127.73509,
    title: "こどもスポーツフェスティバル2026",
    start: "2026-12-13", end: "2026-12-13",
    status: "confirmed",
    area: "中部", city: "宜野湾市", venue: "ユニオンですからドーム宜野湾",
    price: "要確認",
    age: "主に4歳〜小学3年生（未就学児も参加可）",
    tags: ["スポーツ", "体験"],
    summary: "いろいろな運動遊びやスポーツを体験できる子ども向けのイベント（10〜17時）。",
    url: "https://kodomo.kenkou-island.com/"
  },
  {
    id: "ehon-world-okinawa-2026",
    lat: 26.18703, lng: 127.68121,
    title: "絵本ワールドinおきなわ2026",
    start: "2026-12-19", end: "2026-12-20",
    status: "confirmed",
    area: "南部", city: "豊見城市", venue: "おきなわ工芸の杜",
    price: "一部有料",
    age: "入場無料。ワークショップの一部は有料・事前申込あり",
    tags: ["体験"],
    summary: "絵本の読み聞かせやトーク、工作ワークショップが楽しめる親子向けイベント（10:00〜16:30）。",
    url: "https://happy-mama-yyy.com/lp/ehon-world-in-okinawa2026/"
  },
  {
    id: "bios-shogatsu-2027",
    lat: 26.42143, lng: 127.79575,
    title: "ビオスの丘 お正月あそび（凧揚げ・凧作り・昔のおもちゃ）",
    start: "2026-12-31", end: "2027-01-03",
    status: "confirmed",
    area: "中部", city: "うるま市", venue: "ビオスの丘",
    price: "有料",
    age: "入園料が必要（小人は4歳〜小学生）。凧揚げ・おもちゃ遊びは無料、凧作りは1,000円",
    tags: ["伝統文化", "体験"],
    summary: "凧揚げや凧作り、懐かしいおもちゃ遊びができるお正月限定イベント。12/12〜1/11は年末年始の花の展示も。",
    url: "https://www.bios-hill.co.jp/19441/"
  },
  {
    id: "nishihara-hatagashira-2026",
    title: "【中止】西原町旗頭グランプリ2026（西原さわふじマルシェ）",
    start: "2026-12-13", end: "2026-12-13",
    dateText: "12月13日(日) 16時〜19時（雨天中止）",
    status: "confirmed",
    area: "中部", city: "西原町", venue: "西原さわふじマルシェ（詳細は公式で確認）",
    price: "要確認",
    tags: ["祭り", "伝統文化"],
    summary: "雨の予報のため中止になりました。当日は西原さわふじマルシェ内の西原劇場で、旗頭の頭の部分（トゥールー）が展示されました。",
    url: "https://www.instagram.com/nishihara_okinawa/p/Dg1Zx3NIIfU/"
  },
  {
    id: "kodomonokuni-kuina-2026",
    lat: 26.32698, lng: 127.8026,
    title: "ヤンバルクイナとっておき観察デー",
    start: "2026-12-20", end: "2026-12-20",
    status: "confirmed",
    area: "中部", city: "沖縄市", venue: "沖縄こどもの国 鳥舎（琉球弧エリア）",
    price: "一部有料",
    age: "参加無料（入園料は別。12/19〜31は特別料金で、中学生以下は無料・保護者同伴）",
    tags: ["動物", "体験"],
    summary: "クイズラリーに参加するとヤンバルクイナの限定公開を観察できる（13〜16時、15時から特別ガイド）。",
    url: "https://www.okzm.jp/event/5500/"
  },
  {
    id: "kodomonokuni-xmas-zoo-2026",
    lat: 26.32698, lng: 127.8026,
    title: "動物たちへメリークリスマZoo",
    start: "2026-12-25", end: "2026-12-25",
    status: "confirmed",
    area: "中部", city: "沖縄市", venue: "沖縄こどもの国 動物センターZOOスクールほか",
    price: "一部有料",
    age: "プレゼント作りは500円・各回定員10名で要申込。獣舎でのプレゼントは無料で誰でも参加可（入園料は別）",
    tags: ["動物", "体験"],
    summary: "動物たちへのクリスマスプレゼントを作ったり、獣舎で動物に贈る様子を見たりできるクリスマス企画。",
    url: "https://www.okzm.jp/event/5502/"
  },
  {
    id: "itoman-peaceful-illumi-2026",
    lat: 26.1303, lng: 127.65136,
    title: "糸満ピースフルイルミネーション2026 〜光の王国〜",
    start: "2026-12-05", end: "2027-01-11",
    status: "confirmed",
    area: "南部", city: "糸満市", venue: "美々ビーチいとまん",
    price: "有料",
    age: "子ども料金は4歳〜中学生（当日500円・前売り300円）",
    tags: ["イルミネーション", "祭り"],
    summary: "「琉球」がテーマのビーチのイルミネーション（18〜22時、12/24・25は24時まで）。光の謎解き（子ども200円）やクリスマスの抽選会、大晦日のカウントダウンも。",
    url: "https://www.instagram.com/itoman_peaceful_hikarinosekai/p/DfoTYSXg86v/"
  },
  {
    id: "urasoe-kouki-festival-2026",
    title: "KOUKI FESTIVAL2026〜大きなクリスマスパーティー〜",
    start: "2026-12-19", end: "2026-12-19",
    status: "confirmed",
    area: "中部", city: "浦添市", venue: "経塚公園",
    price: "要確認",
    tags: ["祭り"],
    summary: "子どもも大人も楽しめる公園のクリスマスパーティー（正午〜15時、雨天中止）。",
    url: "https://www.city.urasoe.lg.jp/doc/2026112600073/"
  },
  {
    id: "urasoe-shinshun-rekishinomichi-2027",
    title: "新春の歴史の道を歩く（浦添グスク〜首里城）",
    start: "2027-01-03", end: "2027-01-03",
    status: "confirmed",
    area: "中部", city: "浦添市", venue: "集合：浦添グスク・ようどれ館 駐車場",
    price: "有料",
    age: "参加料500円（大人・子ども）。定員50人・要申込（12/24 17時締切）",
    tags: ["伝統文化", "体験"],
    summary: "歴史ガイドの解説を聞きながら、浦添グスクから首里城まで新春の歴史の道を歩く（8:15〜12:15）。",
    url: "https://www.city.urasoe.lg.jp/doc/2026120200036/"
  },
  {
    id: "urasoe-shokugyo-taiken-2027",
    title: "職業体験イベント（浦添市・浦添市教育委員会 後援）",
    start: "2027-01-16", end: "2027-01-16",
    status: "confirmed",
    area: "中部", city: "浦添市", venue: "アイム・ユニバースてだこホール 市民交流室",
    price: "無料",
    age: "小学4〜6年生。事前予約制",
    tags: ["体験"],
    summary: "いろいろな仕事を体験できる小学生向けのイベント（13:00〜15:55）。申し込みは浦添市の投稿にあるフォームから。",
    url: "https://www.instagram.com/urasoecity/p/DgeKs5th7z0/"
  },
  {
    id: "kimutaka-ryujin-mix-2027",
    title: "〜劇場版〜 KIMUTAKA-RYUJIN mix",
    start: "2027-01-30", end: "2027-01-30",
    status: "confirmed",
    area: "中部", city: "うるま市", venue: "うるま市石川会館",
    price: "有料",
    age: "S席4,500円・一般席3,500円・高校生以下2,500円",
    tags: ["伝統文化"],
    summary: "うるま市の中高生が演じる「肝高の阿麻和利」ともう1チームによる合同ステージ。13時と18時の2回公演。",
    url: "https://www.instagram.com/ryujin_0909/p/Dek5U1BGIjN/"
  },
  {
    id: "kimutaka-sotsugyo-2027",
    title: "現代版組踊「肝高の阿麻和利」卒業公演2027",
    start: "2027-03-13", end: "2027-03-14",
    status: "confirmed",
    area: "中部", city: "うるま市", venue: "うるま市民芸術劇場 響ホール",
    price: "有料",
    age: "大人3,000円・高校生以下2,000円。未就学児はひざの上なら無料。全席指定",
    tags: ["伝統文化"],
    summary: "うるま市の中高生が演じる現代版組踊の卒業公演。2日間で4回公演（3/14夜の回は完売）。",
    url: "https://www.instagram.com/kimutaka_no_amawari/p/DgbtTpVN5qi/"
  },
  {
    id: "urasoe-esports-gomi-2026",
    lat: 26.24844, lng: 127.72203,
    title: "eスポGOMI with 琉球コラソン 浦添ファイナル",
    start: "2026-12-20", end: "2026-12-20",
    status: "confirmed",
    area: "中部", city: "浦添市", venue: "浦添市社会福祉センター 大研修室",
    price: "無料",
    age: "参加者募集中（申し込み方法は詳細ページで確認）",
    tags: ["スポーツ", "体験"],
    summary: "ごみ拾いでポイントを競い、「ぷよぷよ」のeスポーツ対戦も楽しめるイベント（10:30〜13:30）。主催は琉球コラソン。",
    url: "https://www.instagram.com/urasoecity/p/DgwI14WlbVA/"
  },
  {
    id: "jica-shinshun-sports-2027",
    lat: 26.23841, lng: 127.72912,
    title: "2027 新春スポーツ交流会",
    start: "2027-01-24", end: "2027-01-24",
    status: "confirmed",
    area: "中部", city: "浦添市", venue: "JICA沖縄センター 体育館",
    price: "有料",
    age: "子ども（4歳〜中学生）500円。中学生以下は保護者同伴。要申込",
    tags: ["スポーツ", "国際交流"],
    summary: "大人も子どもも外国の人も一緒に楽しむミニ運動会（10:30〜正午）。体育館シューズを持参。",
    url: "https://www.instagram.com/urasoecity/p/DgzP91aMoqr/"
  },
  {
    id: "higashikaigan-yachimun-2027",
    title: "第5回 東海岸やちむん市",
    start: "2027-01-31", end: "2027-01-31",
    status: "confirmed",
    area: "中部", city: "西原町", venue: "西原さわふじマルシェ",
    price: "要確認",
    tags: ["伝統文化"],
    summary: "西原・与那原・中城・北中城の12の窯元が集まるやちむん（焼き物）の市（11〜16時）。キッチンカーや抽選会も。",
    url: "https://www.instagram.com/nishihara_okinawa/p/DgotrozoZMd/"
  },
  {
    id: "urasoe-shiyakusho-kanshasai-2026",
    lat: 26.24617, lng: 127.72253,
    title: "浦添市役所通り会 大感謝祭＆チャリティーフリーマーケット",
    start: "2026-12-19", end: "2026-12-19",
    status: "confirmed",
    area: "中部", city: "浦添市", venue: "浦添市役所 中央広場",
    price: "要確認",
    tags: ["祭り", "体験"],
    summary: "ステージや飲食ブース、70店以上のフリーマーケット、抽選会のほか、働く車の体験会もある（10〜17時）。",
    url: "https://www.instagram.com/urasoecity/p/Dg6OSGbhnpI/"
  },
  {
    id: "job-kids-okinawa-2026-12",
    lat: 26.31237, lng: 127.89666,
    title: "ジョブキッズ沖縄（子どもの職業体験イベント）",
    start: "2026-12-19", end: "2026-12-20",
    status: "confirmed",
    area: "中部", city: "うるま市", venue: "うるま市きむたかホール",
    price: "一部有料",
    age: "有料ブース・無料ブースあり。くわしい内容は主催の投稿で確認",
    tags: ["体験"],
    summary: "県内の事業者が出店し、飲食・美容・重機などいろいろな仕事を子どもが体験できるイベント。",
    url: "https://www.instagram.com/job_kids_okinawa/p/Dg98qQEB9DJ/"
  },
  {
    id: "meguriba-nishihara-2027",
    title: "めぐりば！Vol.1（親子で楽しめるイベント）",
    start: "2027-01-11", end: "2027-01-11",
    status: "confirmed",
    area: "中部", city: "西原町", venue: "西原さわふじマルシェ",
    price: "無料",
    age: "入場無料。託児スペースあり",
    tags: ["祭り", "体験"],
    summary: "西原さわふじマルシェで開かれる親子向けイベントの第1回。内容は主催の発表で順次公開。",
    url: "https://www.instagram.com/tane.event_okinawa/reel/Dg96EASystj/"
  },
  {
    id: "kaiyohaku-enjoy-marathon-2027",
    title: "海洋博公園エンジョイマラソン2027",
    start: "2027-01-17", end: "2027-01-17",
    status: "confirmed",
    area: "北部", city: "本部町", venue: "海洋博公園",
    price: "有料",
    age: "子ども（小学生〜高校生）1,000円、未就学児は無料（保護者同伴）。事前申込制で12/18締切、定員1,200人",
    tags: ["スポーツ"],
    summary: "家族や友だちと気軽に走れる3.75kmのマラソン。ベビーカーや仮装での参加も多い。",
    url: "https://ryukyushimpo.jp/play/entry-5538204.html"
  },
  {
    id: "hokubu-kaido-meguri-2027",
    title: "花咲く春の北部街道巡り2027",
    start: "2027-01-16", end: "2027-01-31",
    status: "confirmed",
    area: "北部", city: "本部町", venue: "本部町内・海洋博公園",
    price: "無料",
    tags: ["花", "体験"],
    summary: "本部町と海洋博公園を巡ってポイントを集めると抽選で賞品が当たる周遊イベント。桜まつりや洋蘭博とあわせて楽しめる。",
    url: "https://ryukyushimpo.jp/play/entry-5538204.html"
  }
];
