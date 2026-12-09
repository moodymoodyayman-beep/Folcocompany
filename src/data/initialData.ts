import { Product, CompanySettings, QuoteRequest } from '../types';

export const initialCompanySettings: CompanySettings = {
  companyNameAr: 'شركة فولكو',
  companyNameEn: 'Folco Company',
  taglineAr: 'شركة متخصصة في صناعة وتركيب وتوريد الأبواب الأوتوماتيكية والأبواب الحديد والأبواب القزاز والأبواب الألومنيوم بجميع انواعها وأبواب الطوارئ',
  taglineEn: 'Specialized in manufacturing, installation and supply of automatic doors, iron doors, glass doors, aluminum doors of all kinds and emergency doors',
  phone: '+966 50 499 1022',
  whatsapp: '+966 50 499 1022',
  email: 'info@folco-sa.com',
  addressAr: 'الدمام، المملكة العربية السعودية',
  addressEn: 'Dammam, Kingdom of Saudi Arabia',
  workingHoursAr: 'السبت - الخميس: 8:00 صباحاً - 8:00 مساءً',
  workingHoursEn: 'Saturday - Thursday: 8:00 AM - 8:00 PM',
  commercialRegister: '7036969645',
  vatNumber: '314261120500003',
  iban: 'SA9610000001400023694204',
  bankName: 'SNB - Saudi National Bank',
  swiftCode: 'NCBKSAJE',
};

export const initialProducts: Product[] = [
  {
    id: 'prod-1',
    nameAr: 'أبواب سحب زجاجية أوتوماتيكية ذكية',
    nameEn: 'Smart Automatic Glass Sliding Doors',
    category: 'automatic_doors',
    descriptionAr: 'أنظمة أبواب زجاجية أوتوماتيكية حساسة للحركة، مصممة للمداخل التجارية والفنادق والمجمعات في الدمام لضمان انسيابية الحركة العالية وكفاءة تكييف الهواء.',
    descriptionEn: 'Motion-sensor automatic glass sliding door systems designed for commercial entrances, hotels, and complexes in Dammam ensuring smooth traffic flow and HVAC efficiency.',
    specsAr: [
      'محرك ألماني فائق الهدوء وعالي التحمل',
      'زجاج سيكوريت مقوى سُمك 12 مم',
      'حساسات حركة أمان مزدوجة مضادة للاصطدام',
      'إطار من الستانلس ستيل المقاوم للصدأ 304'
    ],
    specsEn: [
      'German engineered ultra-quiet heavy-duty motor',
      '12mm tempered safety glass',
      'Dual anti-collision safety motion sensors',
      'Grade 304 stainless steel frame'
    ],
    colorsAr: ['ستانلس ستيل فضي لامع', 'أسود مطفي', 'ذهبي مصقول'],
    colorsEn: ['Polished Stainless Steel', 'Matte Black', 'Brushed Gold'],
    images: ['/src/assets/images/category_automatic_doors_1796833566732.jpg'],
    startingPriceSar: 4500,
    isFeatured: true,
    isVisible: true,
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'prod-2',
    nameAr: 'واجهات زجاجية هيكلية (Structural Glazing)',
    nameEn: 'Structural Glass Facades & Curtain Walls',
    category: 'glass',
    descriptionAr: 'واجهات زجاجية خارجية للمباني والأبراج التجارية، توفر عزلاً حرارياً ممتازاً ضد مناخ الدمام ومقاومة عالية لأشعة الشمس والرياح.',
    descriptionEn: 'Exterior structural glass facades for commercial towers and buildings, offering exceptional thermal insulation against Dammam climate and high wind load resistance.',
    specsAr: [
      'زجاج مزدوج مظلل وعازل للحرارة والصوت (Double Glazed)',
      'هيكل تثبيت خفي من الألومنيوم المقاوم',
      'معامل عزل حراري منخفض مطابق للمواصفات السعودية',
      'ضمان ضد تسرب المياه والهواء لمدة 10 سنوات'
    ],
    specsEn: [
      'Double glazed solar-control insulated glass',
      'Concealed heavy-duty aluminum sub-structure',
      'Low U-value thermal insulation complying with SASO',
      '10-year warranty against air & water leakage'
    ],
    colorsAr: ['أزرق عاكس', 'فضي عاكس', 'شفاف فائق النقاوة', 'برونزي'],
    colorsEn: ['Reflective Blue', 'Reflective Silver', 'Ultra Clear', 'Bronze'],
    images: ['/src/assets/images/category_glass_facades_1796833568458.jpg'],
    startingPriceSar: 380,
    isFeatured: true,
    isVisible: true,
    createdAt: '2026-01-12T11:00:00Z',
  },
  {
    id: 'prod-3',
    nameAr: 'قطاعات ألمنتال عازلة للحرارة (Thermal Break)',
    nameEn: 'Thermal Break Aluminum Windows & Doors',
    category: 'aluminum',
    descriptionAr: 'نوافذ وأبواب ألمنتال قطاعات ثيرمال بريك أوروبية المنسأ، مصممة خصيصاً للمنازل الفاخرة والمشاريع بالمنطقة الشرقية لتحقيق أقصى توفير للطاقة.',
    descriptionEn: 'European-standard thermal break aluminum windows and sliding doors, specially engineered for luxury villas and projects in the Eastern Province for maximum energy efficiency.',
    specsAr: [
      'قطاعات عازلة للحرارة بفضل حواجز البوليمر',
      'إكسسوارات إيطالية أصلية تحمل حتى 300 كجم',
      'منظومة إحكام ثلاثية ضد الغبار والأتربة',
      'طلاء بودرة حراري مقاوم للأشعة فوق البنفسجية'
    ],
    specsEn: [
      'Thermal break profiles with polyamide barrier strips',
      'Original Italian hardware supporting up to 300kg',
      'Triple sealing system against dust and sandstorms',
      'UV-resistant electrostatic powder coating'
    ],
    colorsAr: ['أبيض لؤلؤي', 'رمادي داكن (أنثراسايت)', 'خشبي مطبوع', 'أسود مطفي'],
    colorsEn: ['Pearl White', 'Anthracite Grey', 'Wood Grain Finish', 'Matte Black'],
    images: ['/src/assets/images/category_aluminum_systems_1796833566424.jpg'],
    startingPriceSar: 650,
    isFeatured: true,
    isVisible: true,
    createdAt: '2026-01-15T09:30:00Z',
  },
  {
    id: 'prod-4',
    nameAr: 'بوابات حديدية وقواطع ليزر ديكورية',
    nameEn: 'Custom Laser-Cut Steel Gates & Metalwork',
    category: 'iron_steel',
    descriptionAr: 'بوابات خارجية وأسوار وسواتر حديدية مصممة بأحدث تقنيات القطع بالليزر CNC، مع طلاء أساس مجلفن مقاوم للصدأ وملائم للأجواء الساحلية.',
    descriptionEn: 'Exterior gates, fences, and steel screens fabricated using CNC laser-cutting technology, featuring galvanized anti-rust priming suited for coastal environments.',
    specsAr: [
      'ألواح فولاذية سميكة مقصوصة بالليزر بدقة فائقة',
      'معالجة ضد الصدأ بالمعالجة الحرارية والجلفنة',
      'إمكانية دمج محركات فتح أوتوماتيكية للسيارات',
      'تصاميم هندسية وكلاسيكية حسب الطلب'
    ],
    specsEn: [
      'High-precision CNC laser cut thick steel plates',
      'Hot-dip galvanized anti-corrosion treatment',
      'Compatible with automated vehicular gate operators',
      'Custom geometric and classical artistic designs'
    ],
    colorsAr: ['أسود فاحم', 'برونزي عتيق', 'رمادي معدني', 'ذهبي عتيق'],
    colorsEn: ['Jet Black', 'Antique Bronze', 'Metallic Grey', 'Antique Gold'],
    images: ['/src/assets/images/category_iron_steel_1796833566482.jpg'],
    startingPriceSar: 2800,
    isFeatured: true,
    isVisible: true,
    createdAt: '2026-01-18T14:15:00Z',
  },
  {
    id: 'prod-5',
    nameAr: 'أبواب رولينج شัตر أوتوماتيكية للمحلات والفلل',
    nameEn: 'Automatic Rolling Shutters for Shops & Villas',
    category: 'automatic_doors',
    descriptionAr: 'أبواب معدنية رولينج شัตر كهربائية للتحكم بمداخل الكراجات والمحلات التجارية، متوفرة بشرائح صلبة أو مخرطة للإضاءة والرؤية.',
    descriptionEn: 'Electric rolling shutter doors for garage entrances and retail shops, available in solid or perforated slats for ventilation and visibility.',
    specsAr: [
      'محرك أنبوبي أو جانبي قوي مع مفتاح تحكم عن بُعد',
      'شرائح ألومنيوم محشوّة بمادة الفوم العازل للصوت',
      'نظام أمان يدوي عند انقطاع التيار الكهربائي',
      'طلاء مقاوم للخدوش والعوامل الجوية'
    ],
    specsEn: [
      'Powerful side/tubular motor with wireless remotes',
      'Foam-insulated acoustic aluminum slats',
      'Manual override mechanism for power outages',
      'Weather and scratch-resistant finish'
    ],
    colorsAr: ['بيج فاتح', 'رمادي صناعي', 'أبيض ناصع', 'خشبي'],
    colorsEn: ['Light Beige', 'Industrial Grey', 'Pure White', 'Wood Finish'],
    images: ['/src/assets/images/category_automatic_doors_1796833566732.jpg'],
    startingPriceSar: 3200,
    isFeatured: false,
    isVisible: true,
    createdAt: '2026-01-20T12:00:00Z',
  },
  {
    id: 'prod-6',
    nameAr: 'درابزين زجاجي للمطالع والشرفات',
    nameEn: 'Frameless Glass Balustrades & Railings',
    category: 'glass',
    descriptionAr: 'درابزين زجاجي سيكوريت لادراج الفلل والمناور والشرفات الخارجية، يمنح مظهرًا جمالياً رحباً وشفافاً مع متانة عالية.',
    descriptionEn: 'Frameless toughened glass railings for villa staircases, balconies, and terraces, offering spacious modern aesthetics and superior structural integrity.',
    specsAr: [
      'زجاج مزدوج معالج (Laminated Tempered) سُمك 16 مم',
      'قواعد تثبيت من الألومنيوم أو الستانلس ستيل المخفي',
      'حواف زجاجية مصقولة ومصقولة بعناية فائقة',
      'مطابق لكود البناء السعودي لسلامة الشرفات'
    ],
    specsEn: [
      '16mm laminated tempered safety glass',
      'Concealed aluminum or stainless steel base channels',
      'Precision polished smooth glass edges',
      'Fully compliant with Saudi Building Code for balconies'
    ],
    colorsAr: ['ستانلس ستيل مصقول', 'أسود مطفي', 'ألومنيوم طبيعي'],
    colorsEn: ['Brushed Stainless Steel', 'Matte Black', 'Natural Aluminum'],
    images: ['/src/assets/images/category_glass_facades_1796833568458.jpg'],
    startingPriceSar: 550,
    isFeatured: false,
    isVisible: true,
    createdAt: '2026-01-22T15:20:00Z',
  }
];

export const initialQuoteRequests: QuoteRequest[] = [
  {
    id: 'quote-101',
    referenceNumber: 'FOLCO-8492',
    clientName: 'م. عبدالله القحطاني',
    phone: '+966501234567',
    city: 'الدمام - حي الشاطئ',
    projectType: 'residential',
    items: [
      {
        productId: 'prod-1',
        product: initialProducts[0],
        quantity: 2,
        approxWidth: '3.2 متر',
        approxHeight: '2.4 متر',
        notes: 'مدخل رئيسي للفيلا مع حساسات حركة ذكية'
      },
      {
        productId: 'prod-3',
        product: initialProducts[2],
        quantity: 12,
        approxWidth: '1.8م × 2.0م',
        notes: 'نوافذ غرف النوم قطاعات ثيرمال بريك'
      }
    ],
    additionalNotes: 'أرجو زيارة الموقع بالدمام لأخذ القياسات بدقة وتقديم العرض النهائي.',
    status: 'new',
    adminNotes: 'تم الاتصال بالعميل، وسيتم جدولة المعاينة قريباً.',
    createdAt: '2026-12-08T14:30:00Z'
  },
  {
    id: 'quote-102',
    referenceNumber: 'FOLCO-8488',
    clientName: 'شركة البناء الحديث للمقاولات',
    phone: '+966559876543',
    city: 'الخبر - طريق الملك عبدالعزيز',
    projectType: 'commercial',
    items: [
      {
        productId: 'prod-2',
        product: initialProducts[1],
        quantity: 1,
        approxWidth: '15م عرض',
        approxHeight: '8م ارتفاع',
        notes: 'واجهة المعرض التجاري بالكامل زجاج عاكس'
      }
    ],
    additionalNotes: 'مشروع تجاري جديد، نطلب كتالوج الأسعار وعينة المواد.',
    status: 'under_review',
    adminNotes: 'تم إرسال جدول الكميات الأولي للمهندس المسؤول.',
    createdAt: '2026-12-07T11:15:00Z'
  }
];
