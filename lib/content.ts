// =============================================================================
// AceSport bilingual content + mock data.
// All visible strings live here keyed by language ("vi" | "en").
// Data arrays (news, events, standings, gallery, honors) are SAMPLE data for
// the internal company portal. Replace with real entries from your sports
// committee. Photos use picsum.photos seeds as placeholders. <!-- mock -->
// =============================================================================

export type Lang = "vi" | "en";

export interface Bilingual {
  vi: string;
  en: string;
}

// ---- UI strings -------------------------------------------------------------

export const ui = {
  brand: { vi: "AceSport", en: "AceSport" },
  tagline: {
    vi: "Hạnh Phúc và Thịnh Vượng",
    en: "Happiness & Prosperity",
  },
  nav: {
    home: { vi: "Trang chủ", en: "Home" },
    about: { vi: "Giới thiệu", en: "About" },
    news: { vi: "Tin tức", en: "News" },
    schedule: { vi: "Lịch & Giải đấu", en: "Schedule" },
    gallery: { vi: "Thư viện ảnh", en: "Gallery" },
    honors: { vi: "Vinh danh", en: "Honors" },
  },
  hero: {
    eyebrow: {
      vi: "Phong trào thể thao nội bộ",
      en: "Internal sports movement",
    },
    headline_lead: { vi: "Khỏe để cống hiến,", en: "Stronger together," },
    headline_accent: { vi: "gắn kết để vươn xa", en: "winning together" },
    sub: {
      vi: "Sân chơi chung của toàn thể nhân viên: rèn sức khỏe, gắn kết đồng đội, lan tỏa tinh thần Hạnh Phúc và Thịnh Vượng.",
      en: "The shared arena for all staff: build fitness, connect teammates, live our spirit of Happiness and Prosperity.",
    },
    cta_primary: { vi: "Xem lịch thi đấu", en: "View schedule" },
    cta_secondary: { vi: "Tìm hiểu phong trào", en: "Explore the movement" },
  },
  home: {
    explore_title: { vi: "Khám phá AceSport", en: "Explore AceSport" },
    explore_intro: {
      vi: "Mọi hoạt động thể thao của công ty, gói gọn trong vài cú nhấp chuột.",
      en: "Everything our company sports program does, a few clicks away.",
    },
    latest_title: { vi: "Tin mới nhất", en: "Latest news" },
    latest_cta: { vi: "Xem tất cả tin tức", en: "View all news" },
    cards: [
      {
        href: "/tin-tuc",
        title: { vi: "Tin tức & thông báo", en: "News & announcements" },
        desc: {
          vi: "Cập nhật hoạt động, kết quả và sự kiện mới nhất.",
          en: "The latest activities, results, and events.",
        },
        seed: "acesport-card-news",
      },
      {
        href: "/lich-thi-dau",
        title: { vi: "Lịch & giải đấu", en: "Schedule & tournaments" },
        desc: {
          vi: "Lịch thi đấu, buổi tập và bảng xếp hạng nội bộ.",
          en: "Match schedules, training, and internal standings.",
        },
        seed: "acesport-card-schedule",
      },
      {
        href: "/thu-vien-anh",
        title: { vi: "Thư viện ảnh", en: "Photo gallery" },
        desc: {
          vi: "Khoảnh khắc đáng nhớ trên sân tập và sàn đấu.",
          en: "Memorable frames from the field and the court.",
        },
        seed: "acesport-card-gallery",
      },
      {
        href: "/vinh-danh",
        title: { vi: "Vinh danh", en: "Honors" },
        desc: {
          vi: "Tôn vinh các vận động viên và đội nhóm xuất sắc.",
          en: "Celebrating our standout athletes and teams.",
        },
        seed: "acesport-card-honors",
      },
    ] as { href: string; title: Bilingual; desc: Bilingual; seed: string }[],
  },
  about: {
    title: {
      vi: "Một công ty khỏe mạnh là một công ty hạnh phúc",
      en: "A healthy company is a happy company",
    },
    body: {
      vi: "AceSport là chương trình thể thao thường niên của công ty, nơi mọi phòng ban cùng tập luyện, thi đấu và cổ vũ cho nhau. Mục tiêu của chúng tôi rất đơn giản: mỗi nhân viên khỏe mạnh hơn, mỗi đội nhóm gắn kết hơn.",
      en: "AceSport is the company's year-round sports program where every department trains, competes, and cheers together. Our goal is simple: every employee fitter, every team closer.",
    },
    stats: [
      { value: "12", label: { vi: "Bộ môn thể thao", en: "Sports disciplines" } },
      { value: "8", label: { vi: "Phòng ban tham gia", en: "Departments joined" } },
      { value: "640", label: { vi: "Vận động viên", en: "Active members" } },
      { value: "24", label: { vi: "Giải đấu mỗi năm", en: "Events per year" } },
    ] as { value: string; label: Bilingual }[],
  },
  news: {
    title: { vi: "Tin tức & thông báo", en: "News & announcements" },
    intro: {
      vi: "Cập nhật mới nhất về các hoạt động, kết quả và sự kiện sắp tới của phong trào.",
      en: "The latest on activities, results, and upcoming events across the movement.",
    },
    read: { vi: "Đọc tiếp", en: "Read more" },
  },
  schedule: {
    title: { vi: "Lịch & giải đấu", en: "Schedule & tournaments" },
    intro: {
      vi: "Các trận đấu và buổi tập sắp diễn ra, kèm bảng xếp hạng giải bóng đá nội bộ.",
      en: "Upcoming matches and training sessions, plus the internal football standings.",
    },
    upcoming: { vi: "Sắp diễn ra", en: "Upcoming" },
    standings_title: { vi: "BXH bóng đá nội bộ", en: "Football standings" },
    col_team: { vi: "Đội", en: "Team" },
    col_played: { vi: "Trận", en: "P" },
    col_points: { vi: "Điểm", en: "Pts" },
  },
  gallery: {
    title: { vi: "Khoảnh khắc AceSport", en: "AceSport moments" },
    intro: {
      vi: "Những hình ảnh đáng nhớ từ sân tập và sàn đấu của các đồng nghiệp.",
      en: "Memorable frames from our colleagues on the field and the court.",
    },
  },
  honors: {
    title: { vi: "Vinh danh vận động viên", en: "Honoring our athletes" },
    intro: {
      vi: "Những cá nhân và đội nhóm đã truyền cảm hứng trong mùa giải vừa qua.",
      en: "The individuals and teams who inspired us this past season.",
    },
  },
  footer: {
    blurb: {
      vi: "Phong trào thể thao nội bộ của công ty. Vì một tập thể khỏe mạnh, gắn kết và thịnh vượng.",
      en: "The company's internal sports movement. For a workforce that is healthy, connected, and prosperous.",
    },
    contact: { vi: "Ban tổ chức", en: "Organizing committee" },
    rights: {
      vi: "Lưu hành nội bộ. Mọi thắc mắc xin liên hệ Ban Truyền thông & Phong trào.",
      en: "For internal use. Please contact the Communications & Engagement team.",
    },
    lang_label: { vi: "Ngôn ngữ", en: "Language" },
  },
} as const;

// ---- Sample data ------------------------------------------------------------

export interface NewsItem {
  id: string;
  category: Bilingual;
  date: Bilingual;
  title: Bilingual;
  excerpt: Bilingual;
  seed: string; // picsum seed -> replace with real photo
  featured?: boolean;
}

export const newsItems: NewsItem[] = [
  {
    id: "kickoff",
    category: { vi: "Sự kiện", en: "Event" },
    date: { vi: "20 tháng 6, 2026", en: "Jun 20, 2026" },
    title: {
      vi: "Khai mạc Đại hội Thể thao AceSport 2026",
      en: "AceSport Games 2026 officially kicks off",
    },
    excerpt: {
      vi: "Hơn 600 cán bộ nhân viên cùng diễu hành và tranh tài ở 12 bộ môn trong ngày hội thể thao lớn nhất năm.",
      en: "Over 600 staff marched and competed across 12 disciplines in the biggest sports day of the year.",
    },
    seed: "acesport-opening-ceremony",
    featured: true,
  },
  {
    id: "running",
    category: { vi: "Chạy bộ", en: "Running" },
    date: { vi: "14 tháng 6, 2026", en: "Jun 14, 2026" },
    title: {
      vi: "Thử thách chạy bộ 100km gây quỹ thành công",
      en: "100km charity running challenge hits its goal",
    },
    excerpt: {
      vi: "Tập thể nhân viên hoàn thành mục tiêu cộng dồn quãng đường để đóng góp cho quỹ thiện nguyện công ty.",
      en: "Colleagues pooled their kilometers to fund the company charity initiative.",
    },
    seed: "acesport-running-team",
  },
  {
    id: "badminton",
    category: { vi: "Cầu lông", en: "Badminton" },
    date: { vi: "8 tháng 6, 2026", en: "Jun 8, 2026" },
    title: {
      vi: "Khai trương sân cầu lông mới tại trụ sở",
      en: "New badminton court opens at headquarters",
    },
    excerpt: {
      vi: "Hai sân tiêu chuẩn được đưa vào sử dụng, mở cửa cho nhân viên đăng ký tập luyện sau giờ làm.",
      en: "Two regulation courts are now open for after-work bookings by all staff.",
    },
    seed: "acesport-badminton-court",
  },
  {
    id: "yoga",
    category: { vi: "Sức khỏe", en: "Wellness" },
    date: { vi: "1 tháng 6, 2026", en: "Jun 1, 2026" },
    title: {
      vi: "Lớp yoga buổi sáng thu hút phòng ban",
      en: "Morning yoga sessions draw the whole office",
    },
    excerpt: {
      vi: "Chương trình yoga 30 phút trước giờ làm giúp nhân viên giảm căng thẳng và bắt đầu ngày mới tỉnh táo.",
      en: "A 30-minute pre-work routine helps staff de-stress and start the day clear-headed.",
    },
    seed: "acesport-morning-yoga",
  },
];

export interface EventItem {
  id: string;
  day: string;
  month: Bilingual;
  sport: Bilingual;
  title: Bilingual;
  time: string;
  place: Bilingual;
}

export const events: EventItem[] = [
  {
    id: "e1",
    day: "28",
    month: { vi: "TH6", en: "JUN" },
    sport: { vi: "Bóng đá", en: "Football" },
    title: { vi: "Bán kết: Kỹ thuật vs Kinh doanh", en: "Semifinal: Engineering vs Sales" },
    time: "17:30",
    place: { vi: "Sân bóng số 1", en: "Pitch No. 1" },
  },
  {
    id: "e2",
    day: "30",
    month: { vi: "TH6", en: "JUN" },
    sport: { vi: "Cầu lông", en: "Badminton" },
    title: { vi: "Vòng bảng đôi nam nữ", en: "Mixed doubles group stage" },
    time: "18:00",
    place: { vi: "Nhà thi đấu tầng 2", en: "Level 2 sports hall" },
  },
  {
    id: "e3",
    day: "03",
    month: { vi: "TH7", en: "JUL" },
    sport: { vi: "Chạy bộ", en: "Running" },
    title: { vi: "Buổi tập chung cự ly 5km", en: "Group 5km training run" },
    time: "06:00",
    place: { vi: "Công viên ven sông", en: "Riverside park" },
  },
  {
    id: "e4",
    day: "05",
    month: { vi: "TH7", en: "JUL" },
    sport: { vi: "Bóng đá", en: "Football" },
    title: { vi: "Chung kết Cúp AceSport", en: "AceSport Cup final" },
    time: "17:30",
    place: { vi: "Sân bóng số 1", en: "Pitch No. 1" },
  },
];

export interface StandingRow {
  team: Bilingual;
  played: number;
  points: number;
}

export const standings: StandingRow[] = [
  { team: { vi: "Kỹ thuật FC", en: "Engineering FC" }, played: 6, points: 15 },
  { team: { vi: "Kinh doanh United", en: "Sales United" }, played: 6, points: 13 },
  { team: { vi: "Vận hành City", en: "Operations City" }, played: 6, points: 9 },
  { team: { vi: "Nhân sự Rovers", en: "People Rovers" }, played: 6, points: 7 },
  { team: { vi: "Tài chính Athletic", en: "Finance Athletic" }, played: 6, points: 4 },
];

export interface GalleryImage {
  seed: string;
  alt: Bilingual;
  span: "tall" | "wide" | "normal";
}

export const galleryImages: GalleryImage[] = [
  {
    seed: "acesport-football-action",
    alt: { vi: "Pha tranh bóng trong trận chung kết", en: "A tackle during the final match" },
    span: "tall",
  },
  {
    seed: "acesport-team-cheer",
    alt: { vi: "Đồng đội ăn mừng chiến thắng", en: "Teammates celebrating a win" },
    span: "normal",
  },
  {
    seed: "acesport-badminton-smash",
    alt: { vi: "Cú đập cầu dứt điểm", en: "A finishing badminton smash" },
    span: "normal",
  },
  {
    seed: "acesport-finish-line",
    alt: { vi: "Về đích trên đường chạy", en: "Crossing the running finish line" },
    span: "wide",
  },
  {
    seed: "acesport-trophy-lift",
    alt: { vi: "Nâng cao chiếc cúp vô địch", en: "Lifting the champions trophy" },
    span: "normal",
  },
];

export interface Honor {
  id: string;
  name: Bilingual;
  team: Bilingual;
  achievement: Bilingual;
  seed: string;
}

export const honors: Honor[] = [
  {
    id: "h1",
    name: { vi: "Nguyễn Minh Quân", en: "Nguyen Minh Quan" },
    team: { vi: "Kỹ thuật FC", en: "Engineering FC" },
    achievement: {
      vi: "Vua phá lưới giải bóng đá nội bộ",
      en: "Top scorer, internal football league",
    },
    seed: "acesport-athlete-quan",
  },
  {
    id: "h2",
    name: { vi: "Trần Thu Hà", en: "Tran Thu Ha" },
    team: { vi: "Marketing", en: "Marketing" },
    achievement: {
      vi: "Vô địch đơn nữ cầu lông 2026",
      en: "Women's singles badminton champion 2026",
    },
    seed: "acesport-athlete-ha",
  },
  {
    id: "h3",
    name: { vi: "Đội Vận hành City", en: "Operations City" },
    team: { vi: "Phòng Vận hành", en: "Operations dept." },
    achievement: {
      vi: "Tinh thần thể thao xuất sắc nhất mùa giải",
      en: "Best team spirit of the season",
    },
    seed: "acesport-team-operations",
  },
];
