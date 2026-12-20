// All content lives here so it can be swapped for a CMS or API later.
// Honours, timeline and news are real events. Fixtures are illustrative sample data.

export type Bi = { en: string; ar: string }

export const honours: { year: string; title: Bi; detail: Bi; win: boolean }[] = [
  {
    year: '2025',
    title: { en: 'CAF Champions League', ar: 'دوري أبطال أفريقيا' },
    detail: { en: '3–2 on aggregate against Mamelodi Sundowns', ar: '\u20663–2\u2069 في مجموع المباراتين أمام صن داونز' },
    win: true,
  },
  {
    year: '2025',
    title: { en: 'CAF Super Cup', ar: 'كأس السوبر الأفريقي' },
    detail: { en: '1–0 against RS Berkane in Cairo', ar: '\u20661–0\u2069 أمام نهضة بركان في القاهرة' },
    win: true,
  },
  {
    year: '2025',
    title: { en: 'FIFA African–Asian–Pacific Cup', ar: 'كأس أفريقيا وآسيا والمحيط الهادئ' },
    detail: { en: 'First FIFA title, part of the Intercontinental Cup', ar: 'أول لقب تحت مظلة فيفا ضمن كأس القارات للأندية' },
    win: true,
  },
  {
    year: '2024',
    title: { en: 'Egypt Cup', ar: 'كأس مصر' },
    detail: { en: 'First major domestic trophy', ar: 'أول بطولة محلية كبرى' },
    win: true,
  },
  {
    year: '2020',
    title: { en: 'CAF Confederation Cup', ar: 'كأس الكونفدرالية الأفريقية' },
    detail: { en: 'Runners-up, the club’s first continental final', ar: 'الوصافة في أول نهائي قاري للنادي' },
    win: false,
  },
]

export const timeline: { year: string; title: Bi; body: Bi }[] = [
  {
    year: '2008',
    title: { en: 'Founded in Asyut', ar: 'التأسيس في أسيوط' },
    body: { en: 'The club starts as Al Assiouty Sport and climbs through the Egyptian divisions.', ar: 'بدأ النادي باسم الأسيوطي سبورت وصعد عبر درجات الكرة المصرية.' },
  },
  {
    year: '2018',
    title: { en: 'Pyramids FC', ar: 'بيراميدز' },
    body: { en: 'A new name and a move to Cairo.', ar: 'اسم جديد وانتقال إلى القاهرة.' },
  },
  {
    year: '2020',
    title: { en: 'First continental final', ar: 'أول نهائي قاري' },
    body: { en: 'Runners-up in the CAF Confederation Cup.', ar: 'وصيف كأس الكونفدرالية الأفريقية.' },
  },
  {
    year: '2024',
    title: { en: 'Egypt Cup winners', ar: 'أبطال كأس مصر' },
    body: { en: 'The first major domestic trophy.', ar: 'أول بطولة محلية كبرى.' },
  },
  {
    year: '2025',
    title: { en: 'Champions of Africa', ar: 'أبطال أفريقيا' },
    body: {
      en: 'CAF Champions League, CAF Super Cup and a first FIFA title, under head coach Krunoslav Jurčić.',
      ar: 'دوري أبطال أفريقيا وكأس السوبر الأفريقي وأول لقب تحت مظلة فيفا، مع المدير الفني كرونوسلاف يورتشيتش.',
    },
  },
]

export type Position = 'GK' | 'DF' | 'MF' | 'FW'

/** Only players with a licensed photo are listed (see public/photos/CREDITS.md). */
export const squad: { name: Bi; pos: Position; nat: Bi; photo: string }[] = [
  { name: { en: 'Ahmed El Shenawy', ar: 'أحمد الشناوي' }, pos: 'GK', nat: { en: 'Egypt', ar: 'مصر' }, photo: 'shenawy' },
  { name: { en: 'Mohamed Chibi', ar: 'محمد الشيبي' }, pos: 'DF', nat: { en: 'Morocco', ar: 'المغرب' }, photo: 'chibi' },
  { name: { en: 'Blati Touré', ar: 'بلاتي توريه' }, pos: 'MF', nat: { en: 'Burkina Faso', ar: 'بوركينا فاسو' }, photo: 'toure' },
  { name: { en: 'Mohanad Lasheen', ar: 'مهند لاشين' }, pos: 'MF', nat: { en: 'Egypt', ar: 'مصر' }, photo: 'lasheen' },
  { name: { en: 'Ibrahim Adel', ar: 'إبراهيم عادل' }, pos: 'FW', nat: { en: 'Egypt', ar: 'مصر' }, photo: 'adel' },
]

export const fixtures: { comp: Bi; home: boolean; opp: Bi; date: string; venue: Bi; result?: string }[] = [
  { comp: { en: 'Egyptian Premier League', ar: 'الدوري المصري' }, home: true, opp: { en: 'Zamalek', ar: 'الزمالك' }, date: '2026-12-27T19:00:00+02:00', venue: { en: '30 June Stadium, Cairo', ar: 'استاد 30 يونيو، القاهرة' } },
  { comp: { en: 'CAF Champions League', ar: 'دوري أبطال أفريقيا' }, home: false, opp: { en: 'Espérance de Tunis', ar: 'الترجي التونسي' }, date: '2027-01-09T20:00:00+02:00', venue: { en: 'Radès, Tunis', ar: 'رادس، تونس' } },
  { comp: { en: 'Egyptian Premier League', ar: 'الدوري المصري' }, home: true, opp: { en: 'Al Masry', ar: 'المصري' }, date: '2027-01-16T17:00:00+02:00', venue: { en: '30 June Stadium, Cairo', ar: 'استاد 30 يونيو، القاهرة' } },
  { comp: { en: 'Egyptian Premier League', ar: 'الدوري المصري' }, home: false, opp: { en: 'Ceramica Cleopatra', ar: 'سيراميكا كليوباترا' }, date: '2026-12-14T19:00:00+02:00', venue: { en: 'Cairo', ar: 'القاهرة' }, result: '2–0' },
  { comp: { en: 'CAF Champions League', ar: 'دوري أبطال أفريقيا' }, home: true, opp: { en: 'Simba SC', ar: 'سيمبا' }, date: '2026-12-06T20:00:00+02:00', venue: { en: '30 June Stadium, Cairo', ar: 'استاد 30 يونيو، القاهرة' }, result: '3–1' },
  { comp: { en: 'Egyptian Premier League', ar: 'الدوري المصري' }, home: true, opp: { en: 'Smouha', ar: 'سموحة' }, date: '2026-11-29T17:00:00+02:00', venue: { en: '30 June Stadium, Cairo', ar: 'استاد 30 يونيو، القاهرة' }, result: '1–1' },
]

/** Real events only, linked to the published report. */
export const news: { cat: Bi; title: Bi; date: string; url: string }[] = [
  {
    cat: { en: 'CAF Super Cup', ar: 'السوبر الأفريقي' },
    title: { en: 'Pyramids win a first CAF Super Cup, 1–0 against RS Berkane', ar: 'بيراميدز يتوج بأول سوبر أفريقي بالفوز على نهضة بركان \u20661–0\u2069' },
    date: '2025-10-18',
    url: 'https://www.cafonline.com/en/caf-super-cup/news/pyramids-fc-make-history-with-maiden-totalenergies-caf-super-cup-triumph/',
  },
  {
    cat: { en: 'FIFA', ar: 'فيفا' },
    title: { en: 'Mayele hat-trick brings a first FIFA title', ar: 'هاتريك مايلي يمنح النادي أول لقب تحت مظلة فيفا' },
    date: '2025',
    url: 'https://www.cafonline.com/news/mayele-hat-trick-fires-pyramids-to-first-fifa-title-and-a-place-in-december-s-challenger-cup/',
  },
  {
    cat: { en: 'Champions League', ar: 'دوري الأبطال' },
    title: { en: 'Champions of Africa after a 2–1 win over Mamelodi Sundowns in Cairo', ar: 'أبطال أفريقيا بعد الفوز على صن داونز \u20662–1\u2069 في القاهرة' },
    date: '2025-06-01',
    url: 'https://www.cafonline.com/caf-champions-league/news/pyramids-to-face-berkane-in-caf-super-cup-after-historic-champions-league-win/',
  },
]
