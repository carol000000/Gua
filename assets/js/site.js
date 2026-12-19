/*
 * 全站設定（唯一需要常常改的 JS 檔）
 * ------------------------------------------------------------
 * - 新增文章：把 .md 放進 /content/posts/，再到下面 posts 加一筆
 * - 新增筆記：把 .md 放進 /content/notes/，再到下面 notes 加一筆
 *   （group 會變成側欄裡的分類）
 * - 新增「其他」頁面：在 nav 的「其他」children 加一筆
 */
window.SITE = {
  title: "青呱 GUA",
  logo: "/images/mark.png",
  repo: "https://github.com/carol000000/gua", // 用來產生「在 GitHub 上編輯」連結
  sidebarLimit: 5, // 側欄的「文章心得」最多列幾篇，其他的看「全部 N 篇」
  perPage: 10,     // 文章心得 / 筆記 列表一頁幾篇

  // 側欄 / 頂欄的順序
  nav: [
    { title: "首頁", href: "/" },
    { title: "朋友們", href: "/friends/" },
    { title: "文章心得", href: "/posts/", collection: "posts" },
    { title: "筆記", href: "/notes/", collection: "notes" },
    {
      title: "其他",
      href: "/other/",
      children: [
        { title: "圖片與漫畫", href: "/other/comics.html" },
        { title: "Discord Bot", href: "/other/dcbot.html" },
        { title: "PDF 文件", href: "/other/pdf.html" },
      ],
    },
  ],

  // PDF 文件：檔案放進 /pdf/，再在這裡加一筆
  // 打開某一份：/other/pdf.html?id=xxx（文章裡也可以用這個網址連過去）
  pdfs: [
    {
      id: "116-special-admission",
      title: "116 特殊玄才公開備審-資工",
      file: "/pdf/116特殊選才公開備審-資工-點陣.pdf",
      date: "2026-12-13",
      desc: "公開備審，僅供參考",
    },
  ],

  // 自訂表情：文章裡寫 <名稱> 就會變成圖片，名稱可以自己改（中文也可以）
  emoji: {
    a001: "/images/a001.png",
    a002: "/images/a002.png",
    a003: "/images/a003.png",
    a004: "/images/a004.png",
    a005: "/images/a005.png",
    a006: "/images/a006.png",
    a007: "/images/a007.png",
    a008: "/images/a008.png",
    a009: "/images/a009.jpg",
    a010: "/images/a010.png",
    a011: "/images/a011.png",
    a012: "/images/a012.png",
    a013: "/images/a013.png",
    a014: "/images/a014.png", //cry
    a015: "/images/a015.png",
    a016: "/images/a016.png",
    gua: "/images/mark.png",
    run:"/images/Run-away0000.png",
    trpd:"/images/trpd.png",
  },

  // 不在選單上的頁面，要讓側欄亮哪一項
  aliases: {
    "/other/comic.html": "/other/comics.html",
  },

  // 文章心得（新的放最上面）
  posts: [
    {
      id: "hello-blog",
      title: "呱",
      date: "2026-11-14",
      desc: "動機",
      tags: ["???"],
    },
    {
      id: "my-yt",        
      title: "我的Youtube",
      date: "2026-11-15",
      desc: "頻道的起源",
      tags: ["心得", "YouTube"],
      cover: "/images/yt_profile.jpg",
    },
     {
      id: "university-application-guide",        
      title: "JAVA入門到女裝 從特選到陌路",
      date: "2026-11-21",
      desc: "特選好好玩，嗚嗚嗚我落榜了不玩了(?",
      tags: ["特殊選才", "心得"],
      cover: "/images/Run-away0000.png",
      pinned: true,
    },
    {
      id: "university-application-AS",        
      title: "面試心得｜亞洲",
      date: "2026-11-21",
      desc: "亞洲資工特選",
      tags: ["特殊選才", "心得","面試"],
    },
    {
      id: "university-application-FCU",        
      title: "面試心得｜逢甲",
      date: "2026-12-04",
      desc: "逢甲資工特選",
      tags: ["特殊選才", "心得","面試"],
      cover:"/images/cfu-food.jpg",
    },
    {
      id: "university-application-PU",        
      title: "面試心得｜靜宜",
      date: "2026-12-05",
      desc: "靜宜資工特選",
      tags: ["特殊選才", "心得","面試"],
      cover:"/images/pu-000.jpg",
    },
    {
      id: "university-application-tku",        
      title: "面試心得｜淡江",
      date: "2026-12-06",
      desc: "淡江資工特選",
      tags: ["特殊選才", "心得","面試"],
      cover:"/images/tku000.jpg",
    },
  ],

  // 筆記（group = 側欄分類）
  notes: [
    {
      id: "how-to-write",
      title: "新增文章",
      date: "2026-11-14",
      desc: "新增文章的步驟。",
      group: "不知道丟哪",
    },
    {
      id: "gua-os",
      title: "GuaOS",
      date: "2026-11-15",
      desc: "把做OS的過程和認識到的東西寫下來",
      group: "專案的記錄",
    },
  ],
};
