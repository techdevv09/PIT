import type { CategoryId, Question } from '../types/game';

export const QUESTIONS: Question[] = [
  // ───────── GENERAL KNOWLEDGE (زانیاری گشتی) ─────────
  {
    id: 'gen-1',
    category: 'general',
    question: 'چەند ڕەنگ لە پەلکەزێڕینەدا هەیە؟',
    options: ['٥ ڕەنگ', '٦ ڕەنگ', '٧ ڕەنگ', '٨ ڕەنگ'],
    correctIndex: 2,
  },
  {
    id: 'gen-2',
    category: 'general',
    question: 'نەورۆز، جەژنی نەتەوەیی کورد، لە کام ڕۆژەدا یاد دەکرێتەوە؟',
    options: ['١٠ی ئازار', '٢١ی ئازار', '١ی نیسان', '١٥ی شوبات'],
    correctIndex: 1,
  },
  {
    id: 'gen-3',
    category: 'general',
    question: 'کام کانزایە لە پلەی گەرمی ئاسایی ژووردا بە شێوەی شلەیە؟',
    options: ['زێڕ', 'جیوە', 'ئاسن', 'مس'],
    correctIndex: 1,
  },
  {
    id: 'gen-4',
    category: 'general',
    question: 'هەر خولەکێک لە کاتژمێردا چەند چرکەیە؟',
    options: ['٣٠ چرکە', '٤٥ چرکە', '٦٠ چرکە', '١٠٠ چرکە'],
    correctIndex: 2,
  },
  {
    id: 'gen-5',
    category: 'general',
    question: 'کێ مۆنالیزای کێشاوە؟',
    options: ['ڤان گۆخ', 'پابلۆ پیکاسۆ', 'لیۆناردۆ داڤینچی', 'مایکڵ ئەنجیلۆ'],
    correctIndex: 2,
  },
  {
    id: 'gen-6',
    category: 'general',
    question: 'ساڵێکی پڕ (ساڵی کبیسە) چەند ڕۆژی تێدایە؟',
    options: ['٣٦٤ ڕۆژ', '٣٦٥ ڕۆژ', '٣٦٦ ڕۆژ', '٣٦٧ ڕۆژ'],
    correctIndex: 2,
  },
  {
    id: 'gen-7',
    category: 'general',
    question: 'بەناوبانگترین قەڵای مێژوویی ناو شاری هەولێر تەمەنی بە نزیکەیی چەند ساڵە؟',
    options: ['٥٠٠ ساڵ', '١٥٠٠ ساڵ', '٣٠٠٠ ساڵ', 'زیاتر لە ٦٠٠٠ ساڵ'],
    correctIndex: 3,
  },
  {
    id: 'gen-8',
    category: 'general',
    question: 'لە کام وڵاتەدا یەکەمجار یارییەکانی ئۆڵۆمپیاد سەری هەڵدا؟',
    options: ['ئیتاڵیا', 'یۆنان', 'میسر', 'فەڕەنسا'],
    correctIndex: 1,
  },
  {
    id: 'gen-9',
    category: 'general',
    question: 'کام زمانە زۆرترین کەس وەک زمانی دایک لە جیهاندا قسەی پێ دەکات؟',
    options: ['ئینگلیزی', 'چینی ماندەرین', 'ئیسپانی', 'عەرەبی'],
    correctIndex: 1,
  },
  {
    id: 'gen-10',
    category: 'general',
    question: 'تیشکی خۆر بۆ ئەوەی بگاتە سەر زەوی نزیکەی چەند کاتی دەوێت؟',
    options: ['٨ چرکە', '٨ خولەک', '١ کاتژمێر', '١ ڕۆژ'],
    correctIndex: 1,
  },
  {
    id: 'gen-11',
    category: 'general',
    question: 'کام ئەندامی لەشی مرۆڤ بە گەورەترین ئەندامی دەرەکی دادەنرێت؟',
    options: ['دڵ', 'جگەر', 'پێست', 'مێشک'],
    correctIndex: 2,
  },
  {
    id: 'gen-12',
    category: 'general',
    question: 'ڕەنگی خۆر لەناو ئاڵای کوردستاندا چییە؟',
    options: ['سپی', 'زەرد', 'سوور', 'سەوز'],
    correctIndex: 1,
  },

  // ───────── FOOD & DRINKS (خواردن و خواردنەوە) ─────────
  {
    id: 'food-1',
    category: 'food',
    question: 'لە چێشتخانەی کوردیدا، «یاپراخ» یان «دۆڵمە» بە چ گەڵایەک دەپێچرێتەوە؟',
    options: ['گەڵای چنار', 'گەڵای مێو و سڵق', 'گەڵای دارەبەن', 'گەڵای زەیتوون'],
    correctIndex: 1,
  },
  {
    id: 'food-2',
    category: 'food',
    question: 'ماددەی سەرەکی بۆ دروستکردنی خواردنی «سوشی» ژاپۆنی چییە؟',
    options: ['نان', 'مەکەرۆنی', 'برنج', 'پەتاتە'],
    correctIndex: 2,
  },
  {
    id: 'food-3',
    category: 'food',
    question: 'خواردنەوەی بەناوبانگی کوردی «دۆ» لە چییەوە دروست دەکرێت؟',
    options: ['شیر و لیمۆ', 'ماست و ئاو و خوێ', 'شەربەتی هەنار', 'قەزوان و شەکر'],
    correctIndex: 1,
  },
  {
    id: 'food-4',
    category: 'food',
    question: 'چۆکلاتە بە شێوەی سەرەکی لە دەنکی کام ڕووەکە دروست دەکرێت؟',
    options: ['قاوە', 'کاکاو', 'ڤانیلیا', 'بادەم'],
    correctIndex: 1,
  },
  {
    id: 'food-5',
    category: 'food',
    question: 'پیتزا بە ڕەچەڵەک هی کام وڵاتە؟',
    options: ['فەڕەنسا', 'یۆنان', 'ئیتاڵیا', 'ئەمریکا'],
    correctIndex: 2,
  },
  {
    id: 'food-6',
    category: 'food',
    question: 'شاری «هەڵەبجە» لە کوردستاندا زۆر بەناوبانگە بە کام میوەیە؟',
    options: ['مۆز', 'هەنار', 'پرتەقاڵ', 'خورما'],
    correctIndex: 1,
  },
  {
    id: 'food-7',
    category: 'food',
    question: 'کام بەهاراتە بە گرانبەهاترین بەهاراتی جیهان ناسراوە؟',
    options: ['بیبەری ڕەش', 'زەردەچەوە', 'زەعفەران', 'دارچین'],
    correctIndex: 2,
  },
  {
    id: 'food-8',
    category: 'food',
    question: '«گوێز و شەکر و ئارد» تێکەڵەی کام شیرینیە بەناوبانگەی سلێمانییە؟',
    options: ['بەقڵاوە', 'گەزۆ', 'کونافە', 'زلابیا'],
    correctIndex: 1,
  },
  {
    id: 'food-9',
    category: 'food',
    question: 'پێکهاتەی سەرەکی خواردنی «حومموس» چییە؟',
    options: ['نیسک', 'فاسۆلیا', 'نۆک', 'باقڵە'],
    correctIndex: 2,
  },
  {
    id: 'food-10',
    category: 'food',
    question: 'کام خواردنەوەیە لە گەڵای ڕووەکی «کامیلیا سینێنسیس» دروست دەکرێت؟',
    options: ['قاوە', 'چا', 'شەربەت', 'کۆکۆ'],
    correctIndex: 1,
  },
  {
    id: 'food-11',
    category: 'food',
    question: 'لە کام وڵاتەدا «تاكۆ» خواردنێکی نەریتی زۆر بەناوبانگە؟',
    options: ['بەرازیل', 'مەکسیک', 'ئیسپانیا', 'ئەرجەنتین'],
    correctIndex: 1,
  },
  {
    id: 'food-12',
    category: 'food',
    question: 'قاوەی بەناوبانگی کوردی «قەزوان» لە چی دەگیرێت؟',
    options: ['بەری داری بەڕوو', 'بەری داری دارەبەن', 'دەنکی بادەم', 'تۆوی کەتان'],
    correctIndex: 1,
  },

  // ───────── ANIMALS (ئاژەڵان) ─────────
  {
    id: 'ani-1',
    category: 'animals',
    question: 'خێراترین ئاژەڵی وشکانی لە جیهاندا کامەیە؟',
    options: ['شێر', 'پڵنگی خێرا (چیتا)', 'ئەسپ', 'ئاسک'],
    correctIndex: 1,
  },
  {
    id: 'ani-2',
    category: 'animals',
    question: 'گەورەترین ئاژەڵ کە هەرگیز لەسەر زەوی ژیاوە کامەیە؟',
    options: ['فیلی ئەفریقی', 'دایناسۆڕی تی-ڕێکس', 'نەهەنگی شین', 'زەڕافە'],
    correctIndex: 2,
  },
  {
    id: 'ani-3',
    category: 'animals',
    question: 'هەشتپێ (ئۆکتۆپەس) چەند دڵی هەیە؟',
    options: ['١ دڵ', '٢ دڵ', '٣ دڵ', '٤ دڵ'],
    correctIndex: 2,
  },
  {
    id: 'ani-4',
    category: 'animals',
    question: 'کام باڵندە دەتوانێت بەرەو دواوە بفڕێت؟',
    options: ['هەڵۆ', 'پەنگوین', 'باڵندەی مەگەرە (هامینگبێرد)', 'کۆتر'],
    correctIndex: 2,
  },
  {
    id: 'ani-5',
    category: 'animals',
    question: 'تاکە شیردەر کە دەتوانێت بفڕێت کامەیە؟',
    options: ['شەمشەمەکوێرە', 'سمۆرەی باڵدار', 'نەعامە', 'کەنغەر'],
    correctIndex: 0,
  },
  {
    id: 'ani-6',
    category: 'animals',
    question: 'زەڕافە بە نزیکەیی زمانی چەند سانتیمەتر درێژە؟',
    options: ['١٥ سم', '٢٥ سم', '٤٥ بۆ ٥٠ سم', '١ مەتر'],
    correctIndex: 2,
  },
  {
    id: 'ani-7',
    category: 'animals',
    question: 'پڵنگی زاگرۆس کە لە چیاکانی کوردستاندا دەژی بە چ ناوێکیش ناسراوە؟',
    options: ['پڵنگی بەفر', 'پڵنگی فارسی', 'جۆری چیتا', 'شێری کێوی'],
    correctIndex: 1,
  },
  {
    id: 'ani-8',
    category: 'animals',
    question: 'بەچکەی ورچ بە ئینگلیزی و بە کوردی پێی دەگوترێت چی؟',
    options: ['گوێلک', 'بەرخ', 'کەروێشک', 'کوڕەورچ / بێچووەورچ'],
    correctIndex: 3,
  },
  {
    id: 'ani-9',
    category: 'animals',
    question: 'کام ئاژەڵە ڕەنگی زمانەکەی شینە یان وەنەوشەیی تۆخە؟',
    options: ['گورگ', 'زەڕافە', 'کەرکەدەن', 'کێوی'],
    correctIndex: 1,
  },
  {
    id: 'ani-10',
    category: 'animals',
    question: 'خاوترین شیردەری وشکانی لە جیهاندا کامەیە؟',
    options: ['کیسەڵ', 'تەمبەڵ (سلۆس)', 'کووالا', 'ورچی پاندا'],
    correctIndex: 1,
  },
  {
    id: 'ani-11',
    category: 'animals',
    question: 'جاڵجاڵۆکە چەند قاچی هەیە؟',
    options: ['٦ قاچ', '٨ قاچ', '١٠ قاچ', '١٢ قاچ'],
    correctIndex: 1,
  },
  {
    id: 'ani-12',
    category: 'animals',
    question: 'پاندا گەورەکان بە زۆری چی دەخۆن؟',
    options: ['ماسی', 'مۆز', 'دارە بامبۆ', 'هەنگوین'],
    correctIndex: 2,
  },

  // ───────── NATURE (سروشت) ─────────
  {
    id: 'nat-1',
    category: 'nature',
    question: 'گەورەترین دارستانی بارانی لە جیهاندا کامەیە؟',
    options: ['دارستانی کۆنگۆ', 'دارستانی ئەمازۆن', 'دارستانی بۆریال', 'دارستانی دێنتری'],
    correctIndex: 1,
  },
  {
    id: 'nat-2',
    category: 'nature',
    question: 'درەختی سەرەکی چیاکانی کوردستان و زاگرۆس کام جۆرە دارەیە؟',
    options: ['دار خورما', 'دار بەڕوو', 'دار مۆز', 'دار بامبۆ'],
    correctIndex: 1,
  },
  {
    id: 'nat-3',
    category: 'nature',
    question: 'درێژترین ڕووبار لە جیهاندا (زۆرجار لەگەڵ ئەمازۆن هاوکێش دەکرێت) کامەیە؟',
    options: ['دجلە', 'نیل', 'میسیسیپی', 'دانوب'],
    correctIndex: 1,
  },
  {
    id: 'nat-4',
    category: 'nature',
    question: 'ئاوی دەریا بۆچی سوێرە؟',
    options: ['بە هۆی ماسییەکانەوە', 'بە هۆی خوێ و کانزای بەردەکانەوە', 'بە هۆی تیشکی خۆرەوە', 'بە هۆی بارانەوە'],
    correctIndex: 1,
  },
  {
    id: 'nat-5',
    category: 'nature',
    question: 'بەرزترین تاڤگەی جیهان (تاڤگەی ئەنجێل) لە کام وڵاتەدایە؟',
    options: ['بەرازیل', 'ڤەنزوێلا', 'کەنەدا', 'نەرویج'],
    correctIndex: 1,
  },
  {
    id: 'nat-6',
    category: 'nature',
    question: 'کام جۆرە دارە بە درێژترین درەختی جیهان دادەنرێت؟',
    options: ['چنار', 'سێکویا / ڕێدوود', 'بەڕوو', 'سنەوبەر'],
    correctIndex: 1,
  },
  {
    id: 'nat-7',
    category: 'nature',
    question: 'تاڤگەی بەناوبانگی «گەلی عەلی بەگ» دەکەوێتە کام پارێزگای هەرێمی کوردستان؟',
    options: ['سلێمانی', 'هەولێر', 'دهۆک', 'هەڵەبجە'],
    correctIndex: 1,
  },
  {
    id: 'nat-8',
    category: 'nature',
    question: 'کام دیاردەیە دەبێتە هۆی دروستبوونی «فۆتۆسینتیسس» (ڕۆشنەپێکهاتن) لە ڕووەکدا؟',
    options: ['با و بەفر', 'تیشکی خۆر، ئاو و دوانەئۆکسیدی کاربۆن', 'خاک و ئاگر', 'خۆڵەمێش و لم'],
    correctIndex: 1,
  },
  {
    id: 'nat-9',
    category: 'nature',
    question: 'گەورەترین بیابانی گەرم لە جیهاندا کامەیە؟',
    options: ['بیابانی گۆبی', 'بیابانی سەحارای ئەفریقا', 'بیابانی ئەرەبی', 'بیابانی کەلەهاری'],
    correctIndex: 1,
  },
  {
    id: 'nat-10',
    category: 'nature',
    question: 'کام گولە دوای هەموو باڵاکردنێک بە ڕووی خۆردا دەسووڕێتەوە؟',
    options: ['گوڵی نێرگز', 'گوڵەبەڕۆژە', 'گوڵاڵە سوورە', 'یاسەمین'],
    correctIndex: 1,
  },
  {
    id: 'nat-11',
    category: 'nature',
    question: 'زیادبوونی دووکەڵی ئۆتۆمبێل و کارگەکان زیاتر دەبێتە هۆی چی؟',
    options: ['ساردبوونی زەوی', 'گەرمبوونی زەوی و پیسبوونی هەوا', 'زیادبوونی دارستان', 'کەمبوونی خوێی دەریا'],
    correctIndex: 1,
  },
  {
    id: 'nat-12',
    category: 'nature',
    question: 'دەریاچەی «وان» بە چی تایبەتمەندە؟',
    options: ['گەورەترین دەریاچەی باکووری کوردستانە', 'بچووکترین گۆمە', 'ئاوەکەی تەواو وشک بووە', 'لە ئەوروپادایە'],
    correctIndex: 0,
  },

  // ───────── HISTORY (مێژوو) ─────────
  {
    id: 'his-1',
    category: 'history',
    question: 'ئیمپراتۆریەتی «ماد» کە بە باپیرە گەورەی کورد دادەنرێت لە چ سەدەیەکدا دامەزرا؟',
    options: ['سەدەی ٧ی پێش زایین', 'سەدەی ٢ی زایینی', 'سەدەی ١٠ی زایینی', 'سەدەی ١ی زایینی'],
    correctIndex: 0,
  },
  {
    id: 'his-2',
    category: 'history',
    question: 'سەڵاحەدینی ئەیوبی کە فەرماندەیەکی کورد بوو، خەڵکی کام بنەماڵە و شار بوو؟',
    options: ['سلێمانی', 'دۆین و تکریت', 'بەغدا', 'بەسرە'],
    correctIndex: 1,
  },
  {
    id: 'his-3',
    category: 'history',
    question: 'هەرەمە بەناوبانگەکانی جیزە لە کام وڵاتەدا دروست کراون؟',
    options: ['مەکسیک', 'میسر', 'یۆنان', 'ئێران'],
    correctIndex: 1,
  },
  {
    id: 'his-4',
    category: 'history',
    question: 'لە چ ساڵێکدا کەشتیی «تایتانیک» نقوم بوو؟',
    options: ['١٩٠٢', '١٩١٢', '١٩٢٤', '١٩٣٥'],
    correctIndex: 1,
  },
  {
    id: 'his-5',
    category: 'history',
    question: 'داهێنەری چاپخانەی مۆدێرن لە ئەوروپا کێ بوو؟',
    options: ['ئەلبەرت ئەنیشتاین', 'یۆهانس گوتنبێرگ', 'ئیسحاق نیوتن', 'گالیلیۆ'],
    correctIndex: 1,
  },
  {
    id: 'his-6',
    category: 'history',
    question: 'کۆماری مەهاباد لە چ ساڵێکدا دامەزرا؟',
    options: ['١٩٣٢', '١٩٤٦', '١٩٥٨', '١٩٧٠'],
    correctIndex: 1,
  },
  {
    id: 'his-7',
    category: 'history',
    question: 'کام شارە بە یەکێک لە کۆنترین شارستانیەتەکانی نێوان دوو ڕووبار (میزۆپۆتامیا) ناسراوە؟',
    options: ['بابل', 'نیویۆرک', 'بەرلین', 'تۆکیۆ'],
    correctIndex: 0,
  },
  {
    id: 'his-8',
    category: 'history',
    question: 'یەکەم مرۆڤ کە پێی نایە سەر مانگ لە ساڵی ١٩٦٩ کێ بوو؟',
    options: ['یوری گاگارین', 'نیل ئارمسترۆنگ', 'ئالەن شێپارد', 'بەز ئەڵدرین'],
    correctIndex: 1,
  },
  {
    id: 'his-9',
    category: 'history',
    question: 'شاری سلێمانی لە ساڵی ١٧٨٤ لەلایەن کێوە دامەزرا؟',
    options: ['ئەحمەدی خانی', 'ئیبراهیم پاشای بابان', 'شێخ مەحمود', 'مەحوی'],
    correctIndex: 1,
  },
  {
    id: 'his-10',
    category: 'history',
    question: 'جەنگی جیهانیی دووەم لە چ ساڵێکدا کۆتایی هات؟',
    options: ['١٩١٨', '١٩٣٩', '١٩٤٥', '١٩٥٠'],
    correctIndex: 2,
  },
  {
    id: 'his-11',
    category: 'history',
    question: 'شوورای مەزنی چین بە شێوەی سەرەکی بۆ چ مەبەستێک دروست کرا؟',
    options: ['بۆ گەشتیاری', 'بۆ بەرگری لە هێرشی دوژمن', 'بۆ گواستنەوەی ئاو', 'بۆ بازرگانی دەریایی'],
    correctIndex: 1,
  },
  {
    id: 'his-12',
    category: 'history',
    question: 'شەرەفنامە، بەناوبانگترین کتێبی مێژوویی کوردی، نووسینی کێیە؟',
    options: ['شەرەفخانی بەدلیسی', 'ئەحمەدی خانی', 'مەلای جزیری', 'پیرەمێرد'],
    correctIndex: 0,
  },

  // ───────── SCIENCE (زانست) ─────────
  {
    id: 'sci-1',
    category: 'science',
    question: 'ئاو لە پلەی گەرمی چەند سیلیزیدا دەکوڵێت؟',
    options: ['٥٠ پلە', '٨٠ پلە', '١٠٠ پلە', '١٢٠ پلە'],
    correctIndex: 2,
  },
  {
    id: 'sci-2',
    category: 'science',
    question: 'کام هەسارە بە «هەسارە سوورەکە» ناسراوە؟',
    options: ['ڤینوس', 'مەریخ', 'مشتەری', 'عوتارد'],
    correctIndex: 1,
  },
  {
    id: 'sci-3',
    category: 'science',
    question: 'هێمای کیمیایی توخمی ئۆکسجین چییە؟',
    options: ['H', 'O', 'C', 'N'],
    correctIndex: 1,
  },
  {
    id: 'sci-4',
    category: 'science',
    question: 'کام گازە زۆرترین ڕێژەی بەرگەهەوای زەوی پێکدەهێنێت؟',
    options: ['ئۆکسجین', 'نایترۆجین', 'دوانەئۆکسیدی کاربۆن', 'هایدرۆجین'],
    correctIndex: 1,
  },
  {
    id: 'sci-5',
    category: 'science',
    question: 'کێ یاسای کێشکردنی زەوی (گراڤیتی) دۆزییەوە؟',
    options: ['ئەلبەرت ئەنیشتاین', 'ئیسحاق نیوتن', 'نیکۆلا تێسلا', 'تۆماس ئەدیسۆن'],
    correctIndex: 1,
  },
  {
    id: 'sci-6',
    category: 'science',
    question: 'لەشی مرۆڤی پێگەیشتوو بە نزیکەیی چەند ئێسکی تێدایە؟',
    options: ['١٠٦ ئێسک', '١٥٦ ئێسک', '٢٠٦ ئێسک', '٣٠٠ ئێسک'],
    correctIndex: 2,
  },
  {
    id: 'sci-7',
    category: 'science',
    question: 'گەورەترین هەسارە لە کۆمەڵەی خۆردا کامەیە؟',
    options: ['زەوی', 'مشتەری', 'زوحەل', 'نیپتۆن'],
    correctIndex: 1,
  },
  {
    id: 'sci-8',
    category: 'science',
    question: 'ئەو بەشەی خانە کە بە «وێستگەی وزە» ناسراوە چییە؟',
    options: ['ناوک', 'مایتۆکۆندریا', 'پەردەی خانە', 'ڕایبۆسۆم'],
    correctIndex: 1,
  },
  {
    id: 'sci-9',
    category: 'science',
    question: 'سەخترین ماددەی سروشتی لەسەر زەوی کامەیە؟',
    options: ['ئاسن', 'زێڕ', 'ئەڵماس', 'سەنگ'],
    correctIndex: 2,
  },
  {
    id: 'sci-10',
    category: 'science',
    question: 'دەنگ لە کام ناوەندەدا خێراتر دەڕوات؟',
    options: ['لە هەوادا', 'لە ئاودا', 'لە ناو ماددەی ڕەقدا (وەک ئاسن)', 'لە بۆشاییدا'],
    correctIndex: 2,
  },
  {
    id: 'sci-11',
    category: 'science',
    question: 'ڤیتامین D بە شێوەی سەرەکی لە ڕێگەی چییەوە لە جەستەدا دروست دەبێت؟',
    options: ['تیشکی خۆر', 'ئاو خواردنەوە', 'وەرزش', 'خەوی درێژ'],
    correctIndex: 0,
  },
  {
    id: 'sci-12',
    category: 'science',
    question: 'هێمای کیمیایی «H2O» هی کام ماددەیە؟',
    options: ['خوێ', 'شەکر', 'ئاو', 'هەوا'],
    correctIndex: 2,
  },

  // ───────── GEOGRAPHY (جوگرافیا) ─────────
  {
    id: 'geo-1',
    category: 'geography',
    question: 'بەرزترین لوتکەچیای جیهان کامەیە؟',
    options: ['کەی توو', 'ئێڤرێست', 'ئەلب', 'زنجیرەچیای زاگرۆس'],
    correctIndex: 1,
  },
  {
    id: 'geo-2',
    category: 'geography',
    question: 'پایتەختی ژاپۆن کام شارەیە؟',
    options: ['سیئۆل', 'تۆکیۆ', 'پەکین', 'ئۆساکا'],
    correctIndex: 1,
  },
  {
    id: 'geo-3',
    category: 'geography',
    question: 'کام چیا بەرزترین چیای هەرێمی کوردستانە؟',
    options: ['ئەزمەڕ', 'سەفین', 'هەڵگورد (چێخی دەرێ)', 'پیرەمەگروون'],
    correctIndex: 2,
  },
  {
    id: 'geo-4',
    category: 'geography',
    question: 'گەورەترین زەریای جیهان کامەیە؟',
    options: ['ئەتڵەسی', 'هیندی', 'ئارام (پاسیفیک)', 'جەمسەری باکوور'],
    correctIndex: 2,
  },
  {
    id: 'geo-5',
    category: 'geography',
    question: 'گەورەترین کیشوەری جیهان لە ڕووی ڕووبەرەوە کامەیە؟',
    options: ['ئەفریقا', 'ئاسیا', 'ئەوروپا', 'ئەمریکای باکوور'],
    correctIndex: 1,
  },
  {
    id: 'geo-6',
    category: 'geography',
    question: 'پایتەختی فەڕەنسا کام شارەیە؟',
    options: ['ڕۆما', 'مەدرید', 'پاریس', 'لەندەن'],
    correctIndex: 2,
  },
  {
    id: 'geo-7',
    category: 'geography',
    question: 'کام ڕووبارە بە بەردەم شاری بەغدادا تێدەپەڕێت؟',
    options: ['نیل', 'دجلە', 'سیروان', 'زاب'],
    correctIndex: 1,
  },
  {
    id: 'geo-8',
    category: 'geography',
    question: 'وڵاتی «ئوسترالیا» هەم وڵاتە هەم چییە؟',
    options: ['زەریا', 'کیشوەر', 'بیابان', 'چیا'],
    correctIndex: 1,
  },
  {
    id: 'geo-9',
    category: 'geography',
    question: 'پایتەختی هەرێمی کوردستان کام شارەیە؟',
    options: ['دهۆک', 'هەولێر', 'سلێمانی', 'کەرکوک'],
    correctIndex: 1,
  },
  {
    id: 'geo-10',
    category: 'geography',
    question: 'دەوڵەتی «ئەرجەنتین» دەکەوێتە کام کیشوەرەوە؟',
    options: ['ئەوروپا', 'ئاسیا', 'ئەمریکای باشوور', 'ئەفریقا'],
    correctIndex: 2,
  },
  {
    id: 'geo-11',
    category: 'geography',
    question: 'کام وڵاتە زۆرترین دوورگەی هەیە لە جیهاندا؟',
    options: ['سوید', 'میسر', 'ئەڵمانیا', 'پۆڵەندا'],
    correctIndex: 0,
  },
  {
    id: 'geo-12',
    category: 'geography',
    question: 'دەریای «سوور» لە نێوان کام دوو کیشوەردایە؟',
    options: ['ئەوروپا و ئاسیا', 'ئەفریقا و ئاسیا', 'ئەمریکا و ئەوروپا', 'ئوسترالیا و ئاسیا'],
    correctIndex: 1,
  },

  // ───────── SPORTS (وەرزش) ─────────
  {
    id: 'spo-1',
    category: 'sports',
    question: 'لە یاری تۆپی پێدا هەر تیپێک چەند یاریزانی لەناو یاریگادا هەیە؟',
    options: ['٩ یاریزان', '١٠ یاریزان', '١١ یاریزان', '١٢ یاریزان'],
    correctIndex: 2,
  },
  {
    id: 'spo-2',
    category: 'sports',
    question: 'جامی جیهانی تۆپی پێ (مۆندیال) هەر چەند ساڵ جارێک بەڕێوەدەچێت؟',
    options: ['٢ ساڵ', '٣ ساڵ', '٤ ساڵ', '٥ ساڵ'],
    correctIndex: 2,
  },
  {
    id: 'spo-3',
    category: 'sports',
    question: 'کام وڵاتە زۆرترین جار جامی جیهانی تۆپی پێی بردووەتەوە؟',
    options: ['ئەڵمانیا', 'بەرازیل', 'ئیتاڵیا', 'ئەرجەنتین'],
    correctIndex: 1,
  },
  {
    id: 'spo-4',
    category: 'sports',
    question: 'ماوەی فەرمیی هەر گێمێکی یاری تۆپی پێ چەند خولەکە؟',
    options: ['٣٠ خولەک', '٤٠ خولەک', '٤٥ خولەک', '٦٠ خولەک'],
    correctIndex: 2,
  },
  {
    id: 'spo-5',
    category: 'sports',
    question: 'لە یاری باسکەدا، لێدانی سەرکەوتوو لە دەرەوەی کەوانە چەند خاڵە؟',
    options: ['١ خاڵ', '٢ خاڵ', '٣ خاڵ', '٤ خاڵ'],
    correctIndex: 2,
  },
  {
    id: 'spo-6',
    category: 'sports',
    question: 'چەند ئەڵقە لەسەر ئاڵای ئۆڵۆمپیاددا هەیە؟',
    options: ['٣ ئەڵقە', '٤ ئەڵقە', '٥ ئەڵقە', '٦ ئەڵقە'],
    correctIndex: 2,
  },
  {
    id: 'spo-7',
    category: 'sports',
    question: 'کام یارییە بە «شای یارییەکان» ناسراوە و بە تۆپ و ڕاکێت دەکرێت؟',
    options: ['گۆڵف', 'تێنس', 'شەترەنج', 'مەلەوانی'],
    correctIndex: 1,
  },
  {
    id: 'spo-8',
    category: 'sports',
    question: 'لیۆنێل مێسی بە لەگەڵ کام هەڵبژاردەیە جامی جیهانی ٢٠٢٢ی بردەوە؟',
    options: ['ئیسپانیا', 'بەرازیل', 'ئەرجەنتین', 'فەڕەنسا'],
    correctIndex: 2,
  },
  {
    id: 'spo-9',
    category: 'sports',
    question: 'یاری شەترەنج لەسەر تەختەیەک دەکرێت کە چەند چوارگۆشەی هەیە؟',
    options: ['٣٦ چوارگۆشە', '٤٩ چوارگۆشە', '٦٤ چوارگۆشە', '٨١ چوارگۆشە'],
    correctIndex: 2,
  },
  {
    id: 'spo-10',
    category: 'sports',
    question: 'درێژی پێشبڕکێی ماراسۆن بە نزیکەیی چەند کیلۆمەترە؟',
    options: ['١٠ کیلۆمەتر', '٢١ کیلۆمەتر', '٤٢.٢ کیلۆمەتر', '٦٠ کیلۆمەتر'],
    correctIndex: 2,
  },
  {
    id: 'spo-11',
    category: 'sports',
    question: 'یانەی ڕیاڵ مەدرید هی کام وڵاتە؟',
    options: ['ئیتاڵیا', 'ئیسپانیا', 'پورتوگال', 'ئینگلتەرا'],
    correctIndex: 1,
  },
  {
    id: 'spo-12',
    category: 'sports',
    question: 'کام کارت ناوبژیوانی تۆپی پێ بەکاردەهێنێت بۆ دەرکردنی یاریزان لە یاریگا؟',
    options: ['کارتی شین', 'کارتی سەوز', 'کارتی سوور', 'کارتی سپی'],
    correctIndex: 2,
  },

  // ───────── TECHNOLOGY (تەکنەلۆژیا) ─────────
  {
    id: 'tec-1',
    category: 'technology',
    question: 'مۆبایلی «ئایفۆن» لەلایەن کام کۆمپانیایەوە دروست دەکرێت؟',
    options: ['سامسۆنگ', 'ئەپڵ', 'مایکرۆسۆفت', 'گووگڵ'],
    correctIndex: 1,
  },
  {
    id: 'tec-2',
    category: 'technology',
    question: 'کورتکراوەی «CPU» لە کۆمپیوتەردا بە مانای چییە؟',
    options: ['یەکەی ناوەندیی پرۆسێسکردن', 'بیرگەی کاتی', 'ئامێری چاپکردن', 'پەردەی پیشاندان'],
    correctIndex: 0,
  },
  {
    id: 'tec-3',
    category: 'technology',
    question: 'یەک کیلۆبایت لە زۆربەی سیستەمە دیجیتاڵییەکاندا چەند بایتە؟',
    options: ['٥١٢ بایت', '١٠٢٤ بایت', '٢٠٤٨ بایت', '٥٠٠٠ بایت'],
    correctIndex: 1,
  },
  {
    id: 'tec-4',
    category: 'technology',
    question: 'کام تۆڕی کۆمەڵایەتییە لۆگۆکەی باڵندەیەک بوو پێش ئەوەی بگۆڕێت بۆ X؟',
    options: ['ئینستاگرام', 'فەیسبووک', 'تویتەر', 'سناپچات'],
    correctIndex: 2,
  },
  {
    id: 'tec-5',
    category: 'technology',
    question: 'کام بزوێنەری گەڕان زۆرترین بەکارهێنەری هەیە لە جیهاندا؟',
    options: ['گووگڵ', 'یاهوو', 'بینگ', 'داک داک گۆ'],
    correctIndex: 0,
  },
  {
    id: 'tec-6',
    category: 'technology',
    question: 'تەکنەلۆژیای بێ تەل بۆ پەیوەندیی نزیکی نێوان مۆبایل و بیستۆک چییە؟',
    options: ['GPS', 'Bluetooth (بلووتووس)', 'HDMI', 'USB'],
    correctIndex: 1,
  },
  {
    id: 'tec-7',
    category: 'technology',
    question: 'زمانی «HTML» بە شێوەی سەرەکی بۆ چ مەبەستێک بەکاردێت؟',
    options: ['دروستکردنی پێکهاتەی وێبسایت', 'کێشانی ئەنیمەیشن', 'دروستکردنی موزیک', 'پشکنینی پاتری'],
    correctIndex: 0,
  },
  {
    id: 'tec-8',
    category: 'technology',
    question: 'دامەزرێنەری سەرەکی کۆمپانیای مایکرۆسۆفت کێیە؟',
    options: ['ستیڤ جۆبز', 'بیڵ گەیتس', 'مارک زاکەربێرگ', 'جێف بێزۆس'],
    correctIndex: 1,
  },
  {
    id: 'tec-9',
    category: 'technology',
    question: 'پاتری مۆبایلە زیرەکەکان بە زۆری لە کام جۆرەن؟',
    options: ['ئاسن-نیکڵ', 'لیتیۆم-ئایۆن', 'کاربۆن-زینک', 'جیوە'],
    correctIndex: 1,
  },
  {
    id: 'tec-10',
    category: 'technology',
    question: 'سیستەمی «GPS» بە شێوەی سەرەکی بۆ چی بەکاردێت؟',
    options: ['تەلەفۆنکردن', 'دیاریکردنی شوێن و نەخشە', 'کامیرا', 'پەیوەندیکردنی ئینفرارێد'],
    correctIndex: 1,
  },
  {
    id: 'tec-11',
    category: 'technology',
    question: 'کام پێوەری کێبڵ بۆ گواستنەوەی وێنە و دەنگ بۆ تەلەفزیۆن بەکاردێت؟',
    options: ['HDMI', 'AUX', 'SIM', 'RAM'],
    correctIndex: 0,
  },
  {
    id: 'tec-12',
    category: 'technology',
    question: 'کۆمەڵێک لە پرۆگرامەکان کە دەتوانن مۆبایل بپارێزن لە ڤایرۆس پێیان دەگوترێت چی؟',
    options: ['ئەنتی ڤایرۆس', 'کێبڵ', 'دیسپڵەی', 'براوزەر'],
    correctIndex: 0,
  },

  // ───────── ENTERTAINMENT (کات بەسەربردن و هونەر) ─────────
  {
    id: 'ent-1',
    category: 'entertainment',
    question: 'گیتارێکی ئاسایی کلاسیک یان ئەکوستیک چەند تەلی (سیمی) هەیە؟',
    options: ['٤ تەل', '٥ تەل', '٦ تەل', '٨ تەل'],
    correctIndex: 2,
  },
  {
    id: 'ent-2',
    category: 'entertainment',
    question: 'ئامێری مۆسیقای «تەمبوور» لە کلتووری کوردیدا ئامێرێکی چۆنە؟',
    options: ['باڵداری فووپێکراو', 'ژێدار', 'لێدان (کوبین)', 'ئەلیکترۆنی'],
    correctIndex: 1,
  },
  {
    id: 'ent-3',
    category: 'entertainment',
    question: 'شاکاری ئەدەبیی «مەم و زین» بەرهەمی کام شاعیری مەزنی کوردە؟',
    options: ['نالی', 'ئەحمەدی خانی', 'گۆران', 'هێمن'],
    correctIndex: 1,
  },
  {
    id: 'ent-4',
    category: 'entertainment',
    question: 'لە کام شاری ئەوروپادا فێستیڤاڵی سینەمایی «کان» بەڕێوەدەچێت؟',
    options: ['لەندەن', 'بەرلین', 'کان (فەڕەنسا)', 'ڕۆما'],
    correctIndex: 2,
  },
  {
    id: 'ent-5',
    category: 'entertainment',
    question: 'هەڵبەستی بەناوبانگی کوردی «نەورۆز» (ئەم ڕۆژی ساڵی تازەیە...) هی کێیە؟',
    options: ['شێرکۆ بێکەس', 'پیرەمێرد', 'مەحوی', 'قانع'],
    correctIndex: 1,
  },
  {
    id: 'ent-6',
    category: 'entertainment',
    question: 'لە فیلمە ئەنیمەیشنەکەی «لایەن کینگ»، ناوی پاڵەوانی شێرە گەنجەکە چییە؟',
    options: ['سیمبا', 'سکەر', 'موفاسا', 'تیمۆن'],
    correctIndex: 0,
  },
  {
    id: 'ent-7',
    category: 'entertainment',
    question: 'پایتەختی بەرهەمهێنانی فیلمی سینەمایی لە ئەمریکا (هۆڵیوود) لە کام شارەیە؟',
    options: ['چیکاگۆ', 'لۆس ئەنجلۆس', 'مایامی', 'بۆستن'],
    correctIndex: 1,
  },
  {
    id: 'ent-8',
    category: 'entertainment',
    question: 'هونەرمەند «حەسەن زیرەک» خەڵکی کام شاری کوردستان بوو؟',
    options: ['بۆکان', 'هەولێر', 'دهۆک', 'وان'],
    correctIndex: 0,
  },
  {
    id: 'ent-9',
    category: 'entertainment',
    question: 'کلیلی ڕەش و سپییەکانی پیانۆیەکی ستاندارد بە گشتی چەند کلیلە؟',
    options: ['٦٦ کلیل', '٧٦ کلیل', '٨٨ کلیل', '١٠٤ کلیل'],
    correctIndex: 2,
  },
  {
    id: 'ent-10',
    category: 'entertainment',
    question: 'بەرزترین خەڵاتی سینەمایی ئەمریکی چییە کە پەیکەرێکی زێڕینە؟',
    options: ['خەڵاتی گڕامی', 'خەڵاتی ئۆسکار', 'خەڵاتی نۆبڵ', 'خەڵاتی ئێمی'],
    correctIndex: 1,
  },
  {
    id: 'ent-11',
    category: 'entertainment',
    question: 'سەرەتای ڕۆمانی «هاری پۆتەر» لەلایەن کام نووسەرەوە نووسراوە؟',
    options: ['جەی کەی ڕۆلینگ', 'تۆڵکین', 'ئاگاتا کریستی', 'شێکسپیر'],
    correctIndex: 0,
  },
  {
    id: 'ent-12',
    category: 'entertainment',
    question: 'هەڵپەڕکێی کوردی چۆن ئەنجام دەدرێت؟',
    options: ['بە تاک', 'بە دەستگرتنی بەکۆمەڵ لە بازنە یان ڕیزدا', 'تەنها بە گۆرانی بێ مۆسیقا', 'بە دانیشتن'],
    correctIndex: 1,
  },
];

export const QUESTIONS_BY_ID: Record<string, Question> = QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<string, Question>
);

export function getQuestionsByCategories(categoryIds: CategoryId[]): Question[] {
  const set = new Set(categoryIds);
  return QUESTIONS.filter((q) => set.has(q.category));
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds a unique question queue of size `totalTurns` prioritizing even balance
 * across all selected categories with zero duplicates while pool allows.
 */
export function buildQuestionQueue(
  categoryIds: CategoryId[],
  totalTurns: number
): string[] {
  if (categoryIds.length === 0 || totalTurns <= 0) return [];

  const buckets = new Map<CategoryId, Question[]>();
  for (const id of categoryIds) {
    const catQuestions = QUESTIONS.filter((q) => q.category === id);
    if (catQuestions.length > 0) {
      buckets.set(id, shuffleArray(catQuestions));
    }
  }

  const orderedCats = shuffleArray([...buckets.keys()]);
  const queue: string[] = [];
  let cursor = 0;

  while (queue.length < totalTurns) {
    let picked = false;
    for (let attempt = 0; attempt < orderedCats.length; attempt += 1) {
      const cat = orderedCats[(cursor + attempt) % orderedCats.length];
      const bucket = buckets.get(cat);
      if (bucket && bucket.length > 0) {
        const next = bucket.pop()!;
        queue.push(next.id);
        cursor = (cursor + attempt + 1) % orderedCats.length;
        picked = true;
        break;
      }
    }
    if (!picked) {
      // Fallback only if user configures more turns than total questions available
      const allPool = shuffleArray(getQuestionsByCategories(categoryIds));
      if (allPool.length === 0) break;
      for (const q of allPool) {
        if (queue.length >= totalTurns) break;
        queue.push(q.id);
      }
    }
  }

  return queue;
}
