/* ==========================================================
   data.js：更新作業はほぼここだけ
   作品・リンク・プロフィールの文言はここを書き換える
   ※ 文字列は "" で囲む。各項目の最後のカンマ「,」を消さないこと
   ========================================================== */

/* ---------- アクセス解析（Googleアナリティクス4） ---------- */
const GA_ID = "G-E4RSK9F4NV";
// GA4の「測定ID」を入れる。"G-XXXXXXXXXX" のままだと計測は送信されない。

/* ---------- アクセス解析（Microsoft Clarity） ---------- */
const CLARITY_ID = "zxyp8tj0pw";
// ClarityのプロジェクトIDを入れる。空のままだと読み込まれない。

/* ---------- 画像 ----------
   images/ に決まった名前で置くと自動で表示される。なければアタリ表示。
     ヒーロー      … images/hero.jpg（横長推奨）
     イラスト      … images/illust01.jpg 〜 illust08.jpg（連番2桁）
   ※ ファイル名は小文字で。GitHub Pagesは大文字・小文字を区別する。 */
const IMAGE_DIR = "images";
const IMAGE_EXTS = ["jpg", "png", "webp"];

/* ---------- サイトの基本情報 ---------- */
const SITE = {
  name: "神威さつき",
  core: "2000年代の\nエロゲの遺伝子を、\nWeb小説に。",
  tagline: "絵を描いたり小説書いたり猫吸ったりする人。",
  heroPosition: "62% 30%",
};

/* ---------- 作品（代表2作＋カクヨム誘導） ---------- */
const WORKS_LEAD = "世に出さなかった同人ゲーム企画を元にした小説を書いてます。";
const WORKS = [
  {
    title: "Clover　― 日々を、あなたの隣で ―",
    genre: "ラブコメ",
    note: "連載中",
    hook: "何気ない日常の積み重ねが、少しずつ形を変えていく話。",
    image: "images/clover.png",
    url: "https://kakuyomu.jp/works/2912051605552059623",
    id: "clover",
  },
  {
    title: "Metronome　― 想いは、音になる ―",
    genre: "青春群像劇",
    note: "全99話・完結済み",
    hook: "音楽に想いを重ねる若者たちの、青春群像劇。",
    image: "images/metronome.png",
    url: "https://kakuyomu.jp/works/2912051602912396923",
    id: "metronome",
  },
];
const WORKS_MORE = {
  label: "ほかの作品・短編はカクヨムで",
  url: "https://kakuyomu.jp/users/kamuisatsuki",
  id: "kakuyomu-works",
};

/* ---------- イラスト ---------- */
const ILLUST_COUNT = 6; // images/illust01〜 の表示枠数
const ILLUST_MORE = {
  label: "イラストはPixivで",
  url: "https://www.pixiv.net/users/407290",
  id: "pixiv-illust",
};

/* ---------- プロフィール ---------- */
const PROFILE = [
  { label: "職業", text: "広告制作業デザイナー（週末イラストレーター）" },
  { label: "誕生日", text: "3月29日" },
  { label: "好きなもの", text: "うちの猫、おいしいもの、新しいガジェット" },
  { label: "よく遊んでるゲーム", text: "FGO、グラブル、モンハン、マブガル" },
  { label: "趣味", text: "ロードバイクでのポタリング（TREK Emonda SL5）、サイクルロードレース観戦、お絵描き、小説執筆" },
  { label: "作業環境", text: "Windows 11 / Ryzen 7 5700X / RAM 32GB / Radeon RX 9060 XT、XP-PEN Artist 15.6 Pro、CLIP STUDIO PAINT・Illustrator・Photoshop" },
  { label: "職務経歴", text: "コンシューマー系ゲーム開発、美少女ゲーム開発、その他印刷物・WEB・広告運用" },
];

/* ---------- リンク（文字表示） ---------- */
const LINKS = [
  { label: "X（旧Twitter）", url: "https://x.com/kamuisatsuki", id: "x" },
  { label: "Pixiv", url: "https://www.pixiv.net/users/407290", id: "pixiv" },
  { label: "カクヨム", url: "https://kakuyomu.jp/users/kamuisatsuki", id: "kakuyomu" },
  { label: "小説家になろう", url: "https://mypage.syosetu.com/1734868/", id: "narou" },
  { label: "Misskey.io", url: "https://misskey.io/@kamuisatsuki", id: "misskey" },
  { label: "Bluesky", url: "https://bsky.app/profile/kamuisatsuki.bsky.social", id: "bluesky" },
  { label: "マシュマロ", url: "https://marshmallow-qa.com/kamuisatsuki", id: "marshmallow" },
  { label: "FANBOX", url: "https://kamuisatsuki.fanbox.cc/", id: "fanbox" },
];
