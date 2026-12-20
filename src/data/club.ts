// All content lives here so it can be swapped for live CMS / API data.
// Squad, fixtures and news are ILLUSTRATIVE sample data for this concept.

export type Bi = { en: string; ar: string }

export const honours: { year: string; title: Bi; tier: 'continental' | 'global' | 'domestic' | 'final' }[] = [
  { year: '2025', title: { en: 'FIFA African–Asian–Pacific Cup', ar: 'كأس أفريقيا وآسيا والمحيط الهادئ (فيفا)' }, tier: 'global' },
  { year: '2025', title: { en: 'CAF Super Cup', ar: 'كأس السوبر الأفريقي' }, tier: 'continental' },
  { year: '2025', title: { en: 'CAF Champions League', ar: 'دوري أبطال أفريقيا' }, tier: 'continental' },
  { year: '2024', title: { en: 'Egypt Cup', ar: 'كأس مصر' }, tier: 'domestic' },
  { year: '2020', title: { en: 'CAF Confederation Cup — Finalist', ar: 'وصيف كأس الكونفدرالية' }, tier: 'final' },
]

export const timeline: { year: string; title: Bi; body: Bi }[] = [
  {
    year: '2008',
    title: { en: 'Founded in Asyut', ar: 'التأسيس في أسيوط' },
    body: { en: 'The club is born as Al Assiouty Sport, rising through the Egyptian divisions.', ar: 'تأسس النادي باسم الأسيوطي سبورت وبدأ الصعود عبر درجات الكرة المصرية.' },
  },
  {
    year: '2018',
    title: { en: 'Pyramids FC', ar: 'بيراميدز' },
    body: { en: 'A new name, a new home in Cairo and a new ambition: to compete for everything.', ar: 'اسم جديد، وبيت جديد في القاهرة، وطموح واحد: المنافسة على كل شيء.' },
  },
  {
    year: '2020',
    title: { en: 'First continental final', ar: 'أول نهائي قاري' },
    body: { en: 'Pyramids reach the CAF Confederation Cup final — Africa takes notice.', ar: 'الوصول لنهائي الكونفدرالية الأفريقية — وأفريقيا كلها انتبهت.' },
  },
  {
    year: '2024',
    title: { en: 'Egypt Cup winners', ar: 'أبطال كأس مصر' },
    body: { en: 'The first major domestic trophy arrives.', ar: 'أول بطولة محلية كبرى تدخل الخزينة.' },
  },
  {
    year: '2025',
    title: { en: 'Kings of Africa', ar: 'ملوك أفريقيا' },
    body: { en: 'Champions League (3–2 agg. vs Mamelodi Sundowns), CAF Super Cup (1–0 vs RS Berkane) and a first FIFA title.', ar: 'دوري الأبطال (3–2 مجموع مباراتين أمام صن داونز)، السوبر الأفريقي (1–0 أمام بركان) وأول لقب تحت مظلة فيفا.' },
  },
]

export type Position = 'GK' | 'DF' | 'MF' | 'FW'
export const squad: { name: Bi; pos: Position; nat: string; flag: string }[] = [
  { name: { en: 'Ahmed El Shenawy', ar: 'أحمد الشناوي' }, pos: 'GK', nat: 'EGY', flag: '🇪🇬' },
  { name: { en: 'Mahmoud Gad', ar: 'محمود جاد' }, pos: 'GK', nat: 'EGY', flag: '🇪🇬' },
  { name: { en: 'Mohamed Chibi', ar: 'محمد الشيبي' }, pos: 'DF', nat: 'MAR', flag: '🇲🇦' },
  { name: { en: 'Ahmed Samy', ar: 'أحمد سامي' }, pos: 'DF', nat: 'EGY', flag: '🇪🇬' },
  { name: { en: 'Osama Galal', ar: 'أسامة جلال' }, pos: 'DF', nat: 'EGY', flag: '🇪🇬' },
  { name: { en: 'Mohamed Hamdy', ar: 'محمد حمدي' }, pos: 'DF', nat: 'EGY', flag: '🇪🇬' },
  { name: { en: 'Blati Touré', ar: 'بلاتي توريه' }, pos: 'MF', nat: 'BFA', flag: '🇧🇫' },
  { name: { en: 'Walid El Karti', ar: 'وليد الكرتي' }, pos: 'MF', nat: 'MAR', flag: '🇲🇦' },
  { name: { en: 'Mohanad Lasheen', ar: 'مهند لاشين' }, pos: 'MF', nat: 'EGY', flag: '🇪🇬' },
  { name: { en: 'Ramadan Sobhi', ar: 'رمضان صبحي' }, pos: 'MF', nat: 'EGY', flag: '🇪🇬' },
  { name: { en: 'Fiston Mayele', ar: 'فيستون مايلي' }, pos: 'FW', nat: 'COD', flag: '🇨🇩' },
  { name: { en: 'Mostafa Fathi', ar: 'مصطفى فتحي' }, pos: 'FW', nat: 'EGY', flag: '🇪🇬' },
  { name: { en: 'Ibrahim Adel', ar: 'إبراهيم عادل' }, pos: 'FW', nat: 'EGY', flag: '🇪🇬' },
]

export const fixtures: { comp: Bi; home: boolean; opp: Bi; date: string; venue: Bi; result?: string }[] = [
  { comp: { en: 'Egyptian Premier League', ar: 'الدوري المصري' }, home: true, opp: { en: 'Zamalek', ar: 'الزمالك' }, date: '2026-12-27T19:00:00+02:00', venue: { en: '30 June Stadium, Cairo', ar: 'استاد 30 يونيو، القاهرة' } },
  { comp: { en: 'CAF Champions League', ar: 'دوري أبطال أفريقيا' }, home: false, opp: { en: 'Espérance de Tunis', ar: 'الترجي التونسي' }, date: '2027-01-09T20:00:00+02:00', venue: { en: 'Radès, Tunis', ar: 'رادس، تونس' } },
  { comp: { en: 'Egyptian Premier League', ar: 'الدوري المصري' }, home: true, opp: { en: 'Al Masry', ar: 'المصري' }, date: '2027-01-16T17:00:00+02:00', venue: { en: '30 June Stadium, Cairo', ar: 'استاد 30 يونيو، القاهرة' } },
  { comp: { en: 'Egyptian Premier League', ar: 'الدوري المصري' }, home: false, opp: { en: 'Ceramica Cleopatra', ar: 'سيراميكا كليوباترا' }, date: '2026-12-14T19:00:00+02:00', venue: { en: 'Cairo', ar: 'القاهرة' }, result: '2–0' },
  { comp: { en: 'CAF Champions League', ar: 'دوري أبطال أفريقيا' }, home: true, opp: { en: 'Simba SC', ar: 'سيمبا' }, date: '2026-12-06T20:00:00+02:00', venue: { en: '30 June Stadium, Cairo', ar: 'استاد 30 يونيو، القاهرة' }, result: '3–1' },
  { comp: { en: 'Egyptian Premier League', ar: 'الدوري المصري' }, home: true, opp: { en: 'Smouha', ar: 'سموحة' }, date: '2026-11-29T17:00:00+02:00', venue: { en: '30 June Stadium, Cairo', ar: 'استاد 30 يونيو، القاهرة' }, result: '1–1' },
]

export const news: { tag: Bi; title: Bi; date: string; tone: 'sky' | 'gold' | 'navy' }[] = [
  { tag: { en: 'History', ar: 'تاريخ' }, title: { en: 'Kings of Africa: inside the night Cairo crowned a new champion', ar: 'ملوك أفريقيا: من داخل الليلة التي توّجت فيها القاهرة بطلاً جديداً' }, date: '2025-06-01', tone: 'gold' },
  { tag: { en: 'Super Cup', ar: 'السوبر' }, title: { en: 'Late winner seals a first CAF Super Cup against RS Berkane', ar: 'هدف قاتل يحسم أول سوبر أفريقي أمام نهضة بركان' }, date: '2025-10-18', tone: 'sky' },
  { tag: { en: 'Interview', ar: 'حوار' }, title: { en: 'Jurčić: “The standard is now the trophy, every season”', ar: 'يورتشيتش: "المعيار الآن هو البطولة، كل موسم"' }, date: '2025-10-20', tone: 'navy' },
  { tag: { en: 'Academy', ar: 'الأكاديمية' }, title: { en: 'Pathway to the first team: the next generation steps up', ar: 'الطريق للفريق الأول: الجيل القادم يتقدم' }, date: '2026-11-30', tone: 'sky' },
]

export const stats: { value: number; suffix?: string; label: Bi }[] = [
  { value: 2008, label: { en: 'Founded', ar: 'سنة التأسيس' } },
  { value: 3, label: { en: 'Trophies in 2025', ar: 'بطولات في 2025' } },
  { value: 2, label: { en: 'Continental titles', ar: 'لقب قاري' } },
  { value: 1, label: { en: 'FIFA title', ar: 'لقب فيفا' } },
]
