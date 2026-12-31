/**
 * AGORA Demlik & Demlik Nokta - Kendi Kendine Yeterli Veri Deposu ve 101-999 Kod Motoru
 * Kaynaklar: config.json, teas.json (30 tekli köken), blends.json (15 dünya harmanı)
 * Otomatik üretilmiştir ve kaynak JSON dosyalarıyla birebir eşleştiği doğrulanmıştır.
 */

export const CONFIG = {
  "project": "AGORA Demlik",
  "schema_version": "1.0.0",
  "countries": [
    {
      "code": "AR",
      "name_tr": "Arjantin",
      "continent": "Güney Amerika"
    },
    {
      "code": "CN",
      "name_tr": "Çin",
      "continent": "Asya"
    },
    {
      "code": "EC",
      "name_tr": "Ekvador",
      "continent": "Güney Amerika"
    },
    {
      "code": "EG",
      "name_tr": "Mısır",
      "continent": "Afrika"
    },
    {
      "code": "ET",
      "name_tr": "Etiyopya",
      "continent": "Afrika"
    },
    {
      "code": "GR",
      "name_tr": "Yunanistan",
      "continent": "Avrupa"
    },
    {
      "code": "IN",
      "name_tr": "Hindistan",
      "continent": "Asya"
    },
    {
      "code": "IR",
      "name_tr": "İran",
      "continent": "Asya"
    },
    {
      "code": "JP",
      "name_tr": "Japonya",
      "continent": "Asya"
    },
    {
      "code": "KE",
      "name_tr": "Kenya",
      "continent": "Afrika"
    },
    {
      "code": "KR",
      "name_tr": "Güney Kore",
      "continent": "Asya"
    },
    {
      "code": "LK",
      "name_tr": "Sri Lanka",
      "continent": "Asya"
    },
    {
      "code": "MA",
      "name_tr": "Fas",
      "continent": "Afrika"
    },
    {
      "code": "SD",
      "name_tr": "Sudan",
      "continent": "Afrika"
    },
    {
      "code": "TH",
      "name_tr": "Tayland",
      "continent": "Asya"
    },
    {
      "code": "TR",
      "name_tr": "Türkiye",
      "continent": "Asya"
    },
    {
      "code": "TW",
      "name_tr": "Tayvan",
      "continent": "Asya"
    },
    {
      "code": "ZA",
      "name_tr": "Güney Afrika",
      "continent": "Afrika"
    }
  ],
  "gates": [
    {
      "id": "kendime-geleyim",
      "label_ton_a": "Kendime geleyim",
      "label_ton_c": "Odak",
      "order": 1,
      "blend_ids": [
        "blend-02",
        "blend-05",
        "blend-06",
        "blend-15"
      ],
      "evening_behavior": "dim_group",
      "note": "Tamamı kafeinli olduğundan 16.00 sonrası modda kapı topluca kısılabilir."
    },
    {
      "id": "biraz-durayim",
      "label_ton_a": "Biraz durayım",
      "label_ton_c": "Denge",
      "order": 2,
      "blend_ids": [
        "blend-01",
        "blend-04",
        "blend-13",
        "blend-14"
      ],
      "evening_behavior": "highlight",
      "note": "Tamamı 16.00 sonrası uygun etiketli harmanlardan oluşur."
    },
    {
      "id": "farkli-bir-sey",
      "label_ton_a": "Farklı bir şey olsun",
      "label_ton_c": "Keşif",
      "order": 3,
      "blend_ids": [
        "blend-03",
        "blend-07",
        "blend-08",
        "blend-09"
      ],
      "evening_behavior": "mixed",
      "note": "Sıra dışı dünya eşleşmelerini bir araya getirir."
    },
    {
      "id": "keyif-yapalim",
      "label_ton_a": "Keyif yapalım",
      "label_ton_c": "Ferahlık",
      "order": 4,
      "blend_ids": [
        "blend-10",
        "blend-11",
        "blend-12"
      ],
      "evening_behavior": "mixed",
      "note": "Sohbet, ferahlık ve kendine ayrılan molaları kapsar."
    }
  ],
  "caffeine_thresholds": {
    "unit": "mg_per_200ml",
    "sifir": {
      "min": 0,
      "max": 2,
      "label": "0-2 mg"
    },
    "dusuk": {
      "min_exclusive": 2,
      "max": 20,
      "label": ">2-20 mg"
    },
    "orta": {
      "min_exclusive": 20,
      "max": 45,
      "label": ">20-45 mg"
    },
    "yuksek": {
      "min_exclusive": 45,
      "max": null,
      "label": ">45 mg"
    }
  },
  "evening_mode": {
    "start": "16:00",
    "manual_preview": true,
    "override_label": "16.00+ Önizleme"
  },
  "labels_tr": {
    "category": {
      "gercek_cay": "Gerçek Çay",
      "kafeinli_botanik": "Kafeinli Botanik İnfüzyon",
      "tisane": "Bitki, Meyve ve Baharat (Tisane)"
    },
    "caffeine_level": {
      "sifir": "Kafeinsiz (0)",
      "dusuk": "Düşük Kafein",
      "orta": "Orta",
      "yuksek": "Yüksek Odak"
    },
    "serve_modes": {
      "sicak": "Sıcak",
      "buzlu": "Buzlu"
    },
    "filters": {
      "after_16_friendly": "16.00 Sonrası Uygun",
      "pregnancy_friendly": "Hamilelik Dostu",
      "caution_note": "İçerik ve Uyarı Notu"
    },
    "brew_step_types": {
      "rinse": "Ön Durulama",
      "bloom": "Ön Islatma",
      "steep": "Demleme"
    },
    "taste_axes": {
      "govde": "Gövde",
      "ferahlik": "Ferahlık",
      "tatlilik": "Tatlılık",
      "asidite_baharat": "Asidite / Baharat"
    }
  },
  "custom_code_range": {
    "min": 101,
    "max": 999,
    "type": "numeric"
  },
  "palette": {
    "day": {
      "bg": "#F6F2EA",
      "surface": "#EDE6D8",
      "surface_border_required": true,
      "surface_border_px": 1,
      "surface_border_color": "#D5CBB8",
      "text": "#1F1B18",
      "cta": "#A64A29",
      "cta_text": "#F6F2EA",
      "secondary_green": "#2E473B",
      "rules": [
        "Yüzey (#EDE6D8) ile ana zemin (#F6F2EA) ayrımı için 1 px görünür kenarlık zorunludur.",
        "Koyu oolong yeşili (#2E473B) yalnızca açık zeminlerde kullanılır; #A64A29 ile doğrudan üst üste veya #1F1B18 üstünde kullanılmaz.",
        "Ana vurgu CTA (#A64A29) üzerinde yalnızca açık metin (#F6F2EA) kullanılır."
      ]
    },
    "evening": {
      "bg": "#1F1B18",
      "surface": "#2A2420",
      "surface_border_required": true,
      "surface_border_px": 1,
      "surface_border_color": "#3F3731",
      "text": "#F6F2EA",
      "cta": "#D97752",
      "cta_text": "#1F1B18",
      "secondary_green": "#6F9F84",
      "rules": [
        "Akşam modunda CTA (#D97752) üzerinde koyu metin (#1F1B18) zorunludur.",
        "İkincil yeşil (#6F9F84) koyu zemin (#1F1B18) ve kart yüzeyi (#2A2420) üzerinde WCAG AA kontrastını sağlar."
      ]
    }
  },
  "typography": {
    "html_lang": "tr",
    "subsets": [
      "latin",
      "latin-ext"
    ],
    "display": {
      "family": "Fraunces",
      "weights": [
        500,
        600,
        700
      ],
      "wonk_axis": "default"
    },
    "body": {
      "family": "Plus Jakarta Sans",
      "weights": [
        400,
        500,
        600,
        700
      ]
    },
    "mono": {
      "family": "JetBrains Mono",
      "weights": [
        500,
        600
      ]
    }
  },
  "prototype_scope": {
    "v1": [
      "16.00_modu_manuel_onizleme",
      "qr_dem_karti",
      "dunya_haritam"
    ],
    "deferred": [
      "hediye_kod"
    ],
    "deferred_notes": {
      "hediye_kod": "Ödeme ve backend altyapısı gerektirdiğinden gelecek faza bırakıldı."
    }
  }
};

export const TEAS = [
  {
    "id": "tea-01",
    "name": "Japon Sencha",
    "type": "Gerçek Çay (Camellia sinensis - Buharda İşlenmiş Yeşil Çay)",
    "origin_country": "Japonya (JP)",
    "short_story": "18. yüzyılda Kyoto'da Nagatani Soen'in yaprakları tavada kavurmak yerine buharla durdurmasıyla doğan sencha, Japonya'da çayı törensel duvarların dışına çıkarıp günlük sohbet masalarına taşıdı. Bugün Japon evlerinde ve küçük çay odalarında misafire ilk uzatılan fincan hâlâ sencha'dır.",
    "taste_notes": [
      "Taze biçilmiş çimen",
      "Umami",
      "Hafif yosunsu tazelik",
      "Tatlı bitkisel bitiş"
    ],
    "brew_temp_c": 75,
    "brew_time_min": 2,
    "caffeine_level": "orta",
    "active_effect": "Doğal kafein (fincan başı ortalama 25-35 mg) ile L-teanin amino asidini birlikte taşır; EGCG başta olmak üzere yüksek kateşin içerir ve dikkat sürdürmeye yardımcı sakin bir uyanıklık profili sunar.",
    "category": "gercek_cay",
    "country_code": "JP",
    "caffeine_mg_min": 25,
    "caffeine_mg_max": 35,
    "after_16_friendly": false,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Orta düzey kafein içerir; kafein hassasiyeti olanların akşam saatlerinde ve gebelikte günlük sınırı gözeterek hekime danışması önerilir.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 5,
      "tatlilik": 2,
      "asidite_baharat": 2
    },
    "dose_g_per_200ml": 2.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-10",
      "tea-19",
      "tea-22",
      "tea-28",
      "tea-02"
    ]
  },
  {
    "id": "tea-02",
    "name": "Çin Bai Mu Dan (Beyaz Şakayık)",
    "type": "Gerçek Çay (Camellia sinensis - Güneşte Soldurulmuş Beyaz Çay)",
    "origin_country": "Çin (CN)",
    "short_story": "Fujian eyaletinin Fuding tepelerinde bir tomurcuk ve iki genç yaprağın birlikte toplanıp neredeyse hiç dokunulmadan güneşte kurutulmasıyla elde edilir. Çin çay evlerinde gürültülü tartışmaların değil, uzun öğleden sonra sohbetlerinin zarif eşlikçisi olarak bilinir.",
    "taste_notes": [
      "Beyaz çiçek",
      "Taze kayısı",
      "Hafif bal",
      "Yumuşak saman"
    ],
    "brew_temp_c": 80,
    "brew_time_min": 3.5,
    "caffeine_level": "dusuk",
    "active_effect": "Fincan başı yaklaşık 15-30 mg kafeinle düşük uyarıcı yük taşır; minimal işleme sayesinde korunan L-teanin ve kateşinler hafif zihinsel berraklık verir.",
    "category": "gercek_cay",
    "country_code": "CN",
    "caffeine_mg_min": 15,
    "caffeine_mg_max": 30,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Düşük kafein içerir; gebelik ve emzirme döneminde günlük toplam kafein sınırının hekimle değerlendirilmesi önerilir.",
    "taste_scores": {
      "govde": 1,
      "ferahlik": 3,
      "tatlilik": 4,
      "asidite_baharat": 1
    },
    "dose_g_per_200ml": 2.0,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-18",
      "tea-29",
      "tea-01",
      "tea-22",
      "tea-14"
    ]
  },
  {
    "id": "tea-03",
    "name": "Tayvan Yüksek Dağ Oolong'u (Alishan)",
    "type": "Gerçek Çay (Camellia sinensis - Yarı Okside Çay)",
    "origin_country": "Tayvan (TW)",
    "short_story": "Tayvan'ın 1.000 metre üzerindeki sisli Alishan yamaçlarında yetişen oolong, yarı oksidasyon ve yuvarlama tekniğiyle fincan fincan açılan bir karaktere kavuşur. Tayvan sokaklarında ve parklarında yaşlıların küçük kil demliklerle saatlerce demleyip paylaştığı 'lao ren cha' geleneğinin merkezindedir.",
    "taste_notes": [
      "Kremamsı süt dokusu",
      "Orkide",
      "Olgun şeftali",
      "Tereyağlı çiçeksi bitiş"
    ],
    "brew_temp_c": 90,
    "brew_time_min": 3,
    "caffeine_level": "orta",
    "active_effect": "Orta düzey kafein (yaklaşık 30-50 mg) ile L-teanin dengesi kurar; yarı oksidasyonda oluşan teaflavin ve kateşin kombinasyonu ani çarpıntı yaratmadan dengeli zihinsel açıklık sağlar.",
    "category": "gercek_cay",
    "country_code": "TW",
    "caffeine_mg_min": 30,
    "caffeine_mg_max": 50,
    "after_16_friendly": false,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Orta düzey kafein içerir; akşam geç saatlerde ve gebelikte günlük 200 mg kafein sınırını gözetmek önerilir.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 4,
      "tatlilik": 3,
      "asidite_baharat": 1
    },
    "dose_g_per_200ml": 3.0,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-19",
      "tea-29",
      "tea-21",
      "tea-26",
      "tea-08"
    ]
  },
  {
    "id": "tea-04",
    "name": "Hint Assam",
    "type": "Gerçek Çay (Camellia sinensis var. assamica - Tam Okside Siyah Çay)",
    "origin_country": "Hindistan (IN)",
    "short_story": "Brahmaputra Nehri vadisinin nemli ovasında büyüyen geniş yapraklı Assam, 19. yüzyıldan bu yana hem Hint tren istasyonlarındaki toprak bardak 'chai' tezgâhlarının hem de dünyanın kahvaltı sofralarının omurgası oldu. Kalabalık meydanlarda satıcının yüksekten döktüğü baharatlı çayların gövdesi Assam'dan gelir.",
    "taste_notes": [
      "Kavrulmuş malt",
      "Kuru hurma",
      "Koyu karamel",
      "Belirgin canlı tanen"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 3.5,
    "caffeine_level": "yuksek",
    "active_effect": "Fincan başı ortalama 50-70 mg kafeinle yüksek uyarıcı etki sunar; tam oksidasyonla oluşan teaflavin ve tearubigin polifenolleri dolgun tat ve canlı odaklanma destekler.",
    "category": "gercek_cay",
    "country_code": "IN",
    "caffeine_mg_min": 50,
    "caffeine_mg_max": 70,
    "after_16_friendly": false,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [
      "Demir emilimini baskılayabilir (tanen içeriği)"
    ],
    "caution_note": "Yüksek kafein içerir; hipertansiyon, uyku sorunu veya kafein hassasiyeti olanlar ile gebelikte dikkatli tüketim önerilir.",
    "taste_scores": {
      "govde": 5,
      "ferahlik": 1,
      "tatlilik": 3,
      "asidite_baharat": 3
    },
    "dose_g_per_200ml": 2.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-20",
      "tea-21",
      "tea-24",
      "tea-15",
      "tea-13"
    ]
  },
  {
    "id": "tea-05",
    "name": "Japon Hojicha",
    "type": "Gerçek Çay (Camellia sinensis - Kömürde Kavrulmuş Yeşil Çay)",
    "origin_country": "Japonya (JP)",
    "short_story": "1920'lerde Kyoto'lu bir çay tüccarının elde kalan yaprak ve sapları kömür ateşinde kavurmasıyla ortaya çıkan hojicha, sokaklara yayılan kavruk kokusuyla dükkânların önüne müşteri çeken bir mahalle davetine dönüştü. Japonya'da çocuklar ve yaşlılar dahil herkesin akşam yemeği sonrası paylaştığı gündelik çaydır.",
    "taste_notes": [
      "Kavrulmuş fındık",
      "Karamel",
      "Hafif odunsu duman",
      "Sıfıra yakın burukluk"
    ],
    "brew_temp_c": 85,
    "brew_time_min": 1.5,
    "caffeine_level": "dusuk",
    "active_effect": "Yüksek ısılı kavurma işlemi kateşinleri ve kafeini belirgin ölçüde azaltır (fincan başı yaklaşık 7-15 mg); Maillard tepkimesiyle oluşan pirazin bileşikleri gevşetici, kavruk bir koku profili üretir.",
    "category": "gercek_cay",
    "country_code": "JP",
    "caffeine_mg_min": 7,
    "caffeine_mg_max": 15,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Düşük kafein içerir; gebelik ve emzirme döneminde günlük toplam kafein sınırının gözetilmesi önerilir.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 2,
      "tatlilik": 4,
      "asidite_baharat": 2
    },
    "dose_g_per_200ml": 2.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-12",
      "tea-13",
      "tea-23",
      "tea-17",
      "tea-20"
    ]
  },
  {
    "id": "tea-06",
    "name": "Kenya Mor Çayı (TRFK 306)",
    "type": "Gerçek Çay (Camellia sinensis var. assamica - Antosiyaninli Özel Kültivar)",
    "origin_country": "Kenya (KE)",
    "short_story": "Kenya Çay Araştırma Vakfı'nın (TRFK) Nandi Tepeleri'ndeki yoğun ekvator güneşine karşı 25 yılda geliştirdiği mor yapraklı TRFK 306 kültivarı, çay dünyasının en genç üçüncü dalga keşiflerinden biridir. Küçük çiftçi kooperatiflerinin hasat şenliklerinde limonla rengi değiştirilerek ikram edilir.",
    "taste_notes": [
      "Kırmızı erik",
      "Yaban mersini kabuğu",
      "Hafif odunsu tatlılık",
      "Düşük burukluk"
    ],
    "brew_temp_c": 88,
    "brew_time_min": 3,
    "caffeine_level": "dusuk",
    "active_effect": "Kuru ağırlığının yaklaşık %1,5'i oranında antosiyanin ve nadir GHG polifenolü içerir; standart siyah ve yeşil çaylara kıyasla düşük kafeinlidir (fincan başı yaklaşık 7-17 mg) ve asidik ortamda rengi menekşeden yakuta döner.",
    "category": "gercek_cay",
    "country_code": "KE",
    "caffeine_mg_min": 7,
    "caffeine_mg_max": 17,
    "after_16_friendly": true,
    "pregnancy_friendly": true,
    "allergens": [],
    "interactions": [],
    "caution_note": "Çok düşük kafein içerir; ACOG/NHS günlük 200 mg kafein sınırı içinde ölçülü tüketimi destekler.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 4,
      "tatlilik": 3,
      "asidite_baharat": 3
    },
    "dose_g_per_200ml": 2.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-22",
      "tea-27",
      "tea-16",
      "tea-28",
      "tea-29"
    ]
  },
  {
    "id": "tea-07",
    "name": "Çin Yunnan Shou Pu-erh",
    "type": "Gerçek Çay (Camellia sinensis var. assamica - Mikrobiyal Fermente Koyu Çay)",
    "origin_country": "Çin (CN)",
    "short_story": "Tarihî Çay-At Yolu boyunca Tibet'e taşınan sıkıştırılmış çay keklerinin nemli yolculukta olgunlaşmasından esinlenen Shou Pu-erh, 1970'lerde geliştirilen kontrollü 'Wo Dui' ıslak yığın fermantasyonuyla üretilir. Yunnan'daki çay pazarlarında tek bir kek etrafında toplanıp on demleme boyunca sohbet etmek köklü bir adettir.",
    "taste_notes": [
      "Yağmur sonrası orman toprağı",
      "Kuru hurma",
      "Bitter kakao",
      "Kadifemsi dolgun bitiş"
    ],
    "brew_temp_c": 98,
    "brew_time_min": 3.5,
    "caffeine_level": "orta",
    "active_effect": "Mikrobiyal fermantasyon kateşinleri koyu renkli teabrownin polimerlerine dönüştürerek mideyi yormayan yumuşak bir içim oluşturur; orta düzey kafein (yaklaşık 30-55 mg) dengeli bir canlılık verir.",
    "category": "gercek_cay",
    "country_code": "CN",
    "caffeine_mg_min": 30,
    "caffeine_mg_max": 55,
    "after_16_friendly": false,
    "pregnancy_friendly": false,
    "allergens": [
      "Küf hassasiyeti (fermente çay)"
    ],
    "interactions": [],
    "caution_note": "Orta düzey kafein içerir; fermente yapısı nedeniyle küf hassasiyeti yüksek kişilerde ve gebelikte dikkatle tüketilmesi önerilir.",
    "taste_scores": {
      "govde": 5,
      "ferahlik": 1,
      "tatlilik": 3,
      "asidite_baharat": 2
    },
    "dose_g_per_200ml": 3.0,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-23",
      "tea-24",
      "tea-13",
      "tea-20",
      "tea-21"
    ]
  },
  {
    "id": "tea-08",
    "name": "Hint Darjeeling (Second Flush)",
    "type": "Gerçek Çay (Camellia sinensis - Yaz Hasadı Siyah Çay)",
    "origin_country": "Hindistan (IN)",
    "short_story": "Himalaya eteklerindeki sisli bahçelerde mayıs-haziran aylarında toplanan Second Flush Darjeeling, 'çayların şampanyası' diye anılır. Meşhur misket üzümü (muscatel) aroması, küçük yaprak pirelerinin yaprakları ısırmasıyla bitkinin salgıladığı doğal savunma uçucularından doğar.",
    "taste_notes": [
      "Misket üzümü (muscatel)",
      "Olgun şeftali",
      "Gül yaprağı",
      "Parlak ve zarif tanen"
    ],
    "brew_temp_c": 88,
    "brew_time_min": 3,
    "caffeine_level": "orta",
    "active_effect": "Linalool ve geraniol gibi aromatik terpenlerin yanında orta düzey kafein (yaklaşık 35-50 mg) ile teaflavinler içerir; ağırlaştırmadan zihni toparlayan parlak bir uyarıcı etki sunar.",
    "category": "gercek_cay",
    "country_code": "IN",
    "caffeine_mg_min": 35,
    "caffeine_mg_max": 50,
    "after_16_friendly": false,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Orta düzey kafein içerir; kafein hassasiyeti olanların akşam saatlerinden kaçınması ve gebelikte günlük sınırın gözetilmesi önerilir.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 4,
      "tatlilik": 3,
      "asidite_baharat": 2
    },
    "dose_g_per_200ml": 2.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-29",
      "tea-26",
      "tea-03",
      "tea-22",
      "tea-21"
    ]
  },
  {
    "id": "tea-09",
    "name": "Japon Genmaicha",
    "type": "Gerçek Çay ve Tahıl Harmanı (Yeşil Çay + Kavrulmuş Esmer Pirinç)",
    "origin_country": "Japonya (JP)",
    "short_story": "Bir zamanlar pahalı yeşil çayı çoğaltmak için kavrulmuş esmer pirinçle karıştırılan Genmaicha, Japonya'da 'halkın çayı' olarak ün kazandı. Bazı pirinç taneleri kavrulurken patlayıp beyaz çiçeğe benzediği için çay evlerinde 'patlamış mısır çayı' diye de anılır ve herkesin masasında yer bulur.",
    "taste_notes": [
      "Kavrulmuş pirinç",
      "Patlamış mısır",
      "Taze yeşil yaprak",
      "Yumuşak tuzlu-tatlı denge"
    ],
    "brew_temp_c": 80,
    "brew_time_min": 2,
    "caffeine_level": "dusuk",
    "active_effect": "Karışımın yaklaşık yarısı kafeinsiz kavrulmuş esmer pirinçten oluştuğu için kafein yükü standart yeşil çaydan belirgin biçimde düşüktür (yaklaşık 15-25 mg); L-teanin ile yumuşak bir odaklanma sağlar.",
    "category": "gercek_cay",
    "country_code": "JP",
    "caffeine_mg_min": 15,
    "caffeine_mg_max": 25,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Düşük kafein içerir; gebelik ve emzirme döneminde toplam kafein alımının hekimle değerlendirilmesi önerilir.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 3,
      "tatlilik": 3,
      "asidite_baharat": 1
    },
    "dose_g_per_200ml": 3.0,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-30",
      "tea-23",
      "tea-15",
      "tea-19",
      "tea-22"
    ]
  },
  {
    "id": "tea-10",
    "name": "Güney Amerika Yerba Matesi",
    "type": "Kafeinli Botanik İnfüzyon (Ilex paraguariensis - Çobanpüskülü Ailesi)",
    "origin_country": "Arjantin (AR)",
    "short_story": "Guarani yerlilerinden günümüze taşınan mate, Güney Amerika'da tek başına değil 'ronda de mate' denen çemberde içilir. 'Cebador' adlı kişi su kabağını demleyip metal pipetle (bombilla) sırayla herkese uzatır; çemberi bozmadan sohbet etmek meydan kültürünün temel kuralıdır.",
    "taste_notes": [
      "Yeşil ot",
      "Hafif isli odun",
      "Bitkisel burukluk",
      "Topraksı derinlik"
    ],
    "brew_temp_c": 75,
    "brew_time_min": 3,
    "caffeine_level": "yuksek",
    "active_effect": "Yüksek doğal kafein (fincan başı yaklaşık 60-85 mg), teobromin ve klorojenik asit içerir; merkezi sinir sisteminde adenozin reseptörlerini bloke ederek güçlü ve uzun süreli uyanıklık verir.",
    "category": "kafeinli_botanik",
    "country_code": "AR",
    "caffeine_mg_min": 60,
    "caffeine_mg_max": 85,
    "after_16_friendly": false,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Yüksek kafein içerir; hipertansiyon, uyku sorunu veya kafein hassasiyeti olanlar ile gebelik ve emzirme dönemindekiler için önerilmez.",
    "taste_scores": {
      "govde": 4,
      "ferahlik": 3,
      "tatlilik": 1,
      "asidite_baharat": 3
    },
    "dose_g_per_200ml": 3.0,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-01",
      "tea-19",
      "tea-28",
      "tea-22",
      "tea-21"
    ]
  },
  {
    "id": "tea-11",
    "name": "Ekvador Amazon Guayusa'sı",
    "type": "Kafeinli Botanik İnfüzyon (Ilex guayusa - Amazon Yaprağı)",
    "origin_country": "Ekvador (EC)",
    "short_story": "Ekvador Amazonları'ndaki Kichwa toplulukları her sabah gün doğmadan 03.00-04.00 sularında ateş etrafında toplanıp 'Runa Tuparina' ritüelinde toprak kaplarda kaynatılan guayusa içer. Aileler bu çemberde gece gördükleri rüyaları yorumlar ve günün işlerini paylaşır.",
    "taste_notes": [
      "Yumuşak yeşil yaprak",
      "Hafif tatlı çimen",
      "Sıfır burukluk",
      "Temiz bitkisel bitiş"
    ],
    "brew_temp_c": 92,
    "brew_time_min": 4.5,
    "caffeine_level": "yuksek",
    "active_effect": "Kuru ağırlıkça %1-3 oranında yüksek kafeinin yanında teobromin, klorojenik asit ve serbest amino asitler barındırır; düşük tanen içeriği sayesinde acılaşmadan kesintisiz zihinsel uyanıklık sağlar.",
    "category": "kafeinli_botanik",
    "country_code": "EC",
    "caffeine_mg_min": 60,
    "caffeine_mg_max": 80,
    "after_16_friendly": false,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Yüksek kafein içerir; kalp ritmi veya tansiyon sorunu olanlar ile gebelik ve emzirme dönemindekiler için önerilmez.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 4,
      "tatlilik": 2,
      "asidite_baharat": 1
    },
    "dose_g_per_200ml": 2.5,
    "sources": [
      "01_cay_katalogu.md",
      "US FDA GRAS",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-28",
      "tea-21",
      "tea-19",
      "tea-15",
      "tea-22"
    ]
  },
  {
    "id": "tea-12",
    "name": "Etiyopya Cascara (Kahve Kirazı Kabuğu)",
    "type": "Kafeinli Meyve Kabuğu İnfüzyonu (Coffea arabica - Kurutulmuş Meyve Eti)",
    "origin_country": "Etiyopya (ET)",
    "short_story": "Kahve çekirdeğini saran kırmızı meyve kabuklarının güneşte kurutulmasıyla elde edilen cascara, Etiyopya'da 'Hashara' adıyla yüzyıllardır misafirlere ikram edilir. Avrupa Gıda Güvenliği Otoritesi'nin (EFSA) 2022'de geleneksel gıda onayı verdiği bu ileri dönüşüm hazinesi kahve ile çayın kesişim noktasıdır.",
    "taste_notes": [
      "Kuru vişne",
      "Demirhindi",
      "Kuşburnu",
      "Esmer şeker tatlılığı"
    ],
    "brew_temp_c": 93,
    "brew_time_min": 5,
    "caffeine_level": "dusuk",
    "active_effect": "Fincan başı yaklaşık 20-35 mg kafein ile kahveden çok daha yumuşak bir uyarım verir; yüksek klorojenik asit ve meyve polifenolleriyle antioksidan kapasitesi güçlüdür.",
    "category": "kafeinli_botanik",
    "country_code": "ET",
    "caffeine_mg_min": 20,
    "caffeine_mg_max": 35,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Düşük kafein içerir; gebelik için özel klinik veri sınırlı olduğundan gebelikte hekime danışılması önerilir.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 3,
      "tatlilik": 4,
      "asidite_baharat": 4
    },
    "dose_g_per_200ml": 3.5,
    "sources": [
      "01_cay_katalogu.md",
      "EFSA",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-05",
      "tea-13",
      "tea-17",
      "tea-20",
      "tea-21"
    ]
  },
  {
    "id": "tea-13",
    "name": "Ekvador Kakao Kabuğu",
    "type": "Botanik Kabuk İnfüzyonu (Theobroma cacao - Kavrulmuş Çekirdek Kabuğu)",
    "origin_country": "Ekvador (EC)",
    "short_story": "Ekvador'un aromatik Arriba Nacional kakao çekirdekleri kavrulup ayrıştırıldığında geriye kalan ince kabuklar, And eteklerindeki köylerde israf edilmeden demlenip sabah sofralarında paylaşılır. Şeker ve yağ eklemeden sıcak çikolata kokusu veren döngüsel bir tarım mirasıdır.",
    "taste_notes": [
      "Bitter çikolata",
      "Kavrulmuş fındık",
      "Kuru incir",
      "Sıcak kakao aroması"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 5,
    "caffeine_level": "dusuk",
    "active_effect": "Başlıca aktif alkaloidi teobromindir ve yalnızca eser miktarda kafein içerir; teobromin kafeine göre daha yumuşak, yavaş yükselen ve uzun süren bir zihinsel canlılık ile hafif damar gevşemesi destekler.",
    "category": "kafeinli_botanik",
    "country_code": "EC",
    "caffeine_mg_min": 3,
    "caffeine_mg_max": 10,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Eser kafein ve belirgin teobromin içerir; uyarıcı hassasiyeti olanlar ile gebelikte ölçülü tüketim için hekim görüşü önerilir.",
    "taste_scores": {
      "govde": 4,
      "ferahlik": 1,
      "tatlilik": 4,
      "asidite_baharat": 2
    },
    "dose_g_per_200ml": 3.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-12",
      "tea-05",
      "tea-17",
      "tea-20",
      "tea-23"
    ]
  },
  {
    "id": "tea-14",
    "name": "Anadolu Ihlamuru",
    "type": "Bitki Çayı (Tisane - Tilia cordata / platyphyllos Çiçek ve Brakteleri)",
    "origin_country": "Türkiye (TR)",
    "short_story": "Osmanlı kahvehanelerinden bugünün mahalle kıraathanelerine kadar kış sohbetlerinin ortak kokusu olan ıhlamur, Anadolu'da yorgun düşen misafire sorgusuz demlenen ilk bardaktır. Haziran ayında çiçek açan ağaçların gölgesi, köylerde hâlâ doğal bir buluşma meydanıdır.",
    "taste_notes": [
      "Çiçek balı",
      "Yumuşak polen",
      "Hafif odunsu tatlılık",
      "İpeksi doku"
    ],
    "brew_temp_c": 90,
    "brew_time_min": 5,
    "caffeine_level": "sifir",
    "active_effect": "Tamamen kafeinsizdir; içerdiği müsilaj polisakkaritleri boğaz mukozasında yumuşatıcı bir tabaka oluştururken flavonoidler (kuersetin, kaempferol) ve uçucu yağlar geleneksel olarak hafif gevşemeyi destekler.",
    "category": "tisane",
    "country_code": "TR",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsizdir; EMA ıhlamur için gebelikte yeterli klinik veri bulunmadığını belirttiğinden gebelikte hekim onayı önerilir.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 3,
      "tatlilik": 4,
      "asidite_baharat": 1
    },
    "dose_g_per_200ml": 2.0,
    "sources": [
      "01_cay_katalogu.md",
      "EMA",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-15",
      "tea-18",
      "tea-21",
      "tea-25",
      "tea-29"
    ]
  },
  {
    "id": "tea-15",
    "name": "Uzak Doğu Zencefili",
    "type": "Kök İnfüzyonu (Tisane - Zingiber officinale Rizomu)",
    "origin_country": "Çin (CN)",
    "short_story": "İpek Yolu kervanlarının soğuk dağ geçitlerinde hem baharat hem sıcak içecek olarak taşıdığı zencefil, Doğu Asya çay evlerinde yağmurlu günlerde misafirin elini ısıtmak için taze dilimlenip demlenir. Binlerce yıllık ticaret ağlarının ortak mutfak dilidir.",
    "taste_notes": [
      "Keskin sıcak baharat",
      "Taze limon kabuğu alt tonu",
      "Hafif odunsu yakıcılık"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 6,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; ana biyoaktif bileşenleri gingerol ve kurutma sırasında oluşan şogaollerdir. Bu fenolik bileşikler TRPV1 ısı reseptörlerini uyararak içsel ısınma hissi verir ve mide boşalmasını destekleyen sindirim rahatlığı sunar.",
    "category": "tisane",
    "country_code": "CN",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [
      "Kan sulandırıcılar (antikoagülanlar)"
    ],
    "caution_note": "Kafeinsizdir; kan sulandırıcı ilaç kullananların ve yüksek doz tüketeceklerin hekime danışması önerilir.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 3,
      "tatlilik": 2,
      "asidite_baharat": 5
    },
    "dose_g_per_200ml": 2.0,
    "sources": [
      "01_cay_katalogu.md",
      "EMA",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-14",
      "tea-21",
      "tea-28",
      "tea-20",
      "tea-24"
    ]
  },
  {
    "id": "tea-16",
    "name": "Anadolu Kuşburnu",
    "type": "Meyve Çayı (Tisane - Rosa canina Yalancı Meyvesi)",
    "origin_country": "Türkiye (TR)",
    "short_story": "Gümüşhane'den Tokat'a Anadolu yaylalarında ilk sonbahar donunu yedikten sonra toplanan yaban gülü meyveleri, köy evlerinin sobalarında saatlerce demlenip komşularla paylaşılır. Kışın en sert günlerinde sohbet masasına canlı kırmızı rengini taşır.",
    "taste_notes": [
      "Ekşi kırmızı meyve",
      "Marmelatımsı tatlılık",
      "Hafif çiçeksi kabuk",
      "Canlı asidite"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 6,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; askorbik asit (C vitamini), karotenoidler (likopen, beta-karoten) ve polifenoller bakımından zengindir. Doğal organik asitleri tükürük salgısını uyararak ferah ve canlı bir damak hissi yaratır.",
    "category": "tisane",
    "country_code": "TR",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": true,
    "allergens": [],
    "interactions": [
      "Demir takviyeleri (yüksek dozda)"
    ],
    "caution_note": "Kafeinsizdir ve gıda dozunda ölçülü tüketimi destekler; yüksek doz takviye veya demir tedavisi durumunda hekime danışılması önerilir.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 4,
      "tatlilik": 3,
      "asidite_baharat": 5
    },
    "dose_g_per_200ml": 3.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-17",
      "tea-27",
      "tea-21",
      "tea-28",
      "tea-06"
    ]
  },
  {
    "id": "tea-17",
    "name": "Güney Afrika Rooibosu",
    "type": "Bitki Çayı (Tisane - Aspalathus linearis Okside İğne Yaprakları)",
    "origin_country": "Güney Afrika (ZA)",
    "short_story": "Yalnızca Güney Afrika'nın Cederberg dağlık bölgesinde yetişen rooibos, yüzyıllardır yerli Khoisan toplulukları tarafından toplanıp tahta tokmaklarla ezilerek güneşte fermente edilir. Bu kadim dağ bitkisi bugün Güney Afrika'da her evin akşam misafirine açılan kapısıdır.",
    "taste_notes": [
      "Doğal vanilya",
      "Bal",
      "Kırmızı sedir ağacı",
      "Sıfır burukluk"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 5.5,
    "caffeine_level": "sifir",
    "active_effect": "Doğal olarak kafeinsiz ve çok düşük tanenlidir; yalnızca rooibosa özgü aspalatin ve nothofagin polifenolleri güçlü antioksidan etkinlik gösterir ve demir emilimini siyah çay kadar baskılamaz.",
    "category": "tisane",
    "country_code": "ZA",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": true,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsiz ve düşük tanenli yapısıyla gıda dozunda ölçülü tüketimi destekler; düzenli ilaç kullananlarda hekim görüşü önerilir.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 2,
      "tatlilik": 5,
      "asidite_baharat": 1
    },
    "dose_g_per_200ml": 2.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-16",
      "tea-23",
      "tea-20",
      "tea-13",
      "tea-21"
    ]
  },
  {
    "id": "tea-18",
    "name": "Mısır Papatyası",
    "type": "Çiçek Çayı (Tisane - Matricaria chamomilla Çiçek Başları)",
    "origin_country": "Mısır (EG)",
    "short_story": "Nil Vadisi'nin güneşli alüvyon topraklarında yetişen Mısır papatyası, yoğun elma kokusuyla dünyanın en aranan papatya hasatlarından biridir. Antik Mısır'dan bu yana akşam saatlerinde yorgunluğu geride bırakmak için demlenen bu çiçekler, bugün Kahire'den İstanbul'a gece masalarının sakin eşlikçisidir.",
    "taste_notes": [
      "Taze yeşil elma",
      "Çiçek balı",
      "Yumuşak kuru ot",
      "Kadifemsi bitiş"
    ],
    "brew_temp_c": 92,
    "brew_time_min": 5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; yüksek oranda apigenin flavonoidi ve bisabolol uçucu yağı içerir. Apigenin beyindeki GABA-A reseptörlerine bağlanarak uyku hali yaratmadan hafif sakinleşme ve gevşeme mekanizmasını destekler.",
    "category": "tisane",
    "country_code": "EG",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [
      "Asteraceae (papatyagiller/kanarya otu)"
    ],
    "interactions": [
      "Kan sulandırıcılar (varfarin)"
    ],
    "caution_note": "Asteraceae alerjisinde çapraz reaksiyon riski taşır; kan sulandırıcılarla etkileşebileceğinden düzenli yüksek tüketimi gebelikte önerilmez.",
    "taste_scores": {
      "govde": 1,
      "ferahlik": 3,
      "tatlilik": 4,
      "asidite_baharat": 1
    },
    "dose_g_per_200ml": 2.0,
    "sources": [
      "01_cay_katalogu.md",
      "EMA",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-02",
      "tea-14",
      "tea-25",
      "tea-29",
      "tea-17"
    ]
  },
  {
    "id": "tea-19",
    "name": "Fas Nanesi (Naanaa)",
    "type": "Bitki Çayı (Tisane - Mentha spicata Yaprakları)",
    "origin_country": "Fas (MA)",
    "short_story": "Fas'ta misafire üç bardak naneli 'atay' sunmak değişmez bir konukseverlik yasasıdır; gümüş ibrikten yükseğe kaldırılarak dökülen çay köpürerek havalanır. Tuareg atasözü bu üç bardağı şöyle anlatır: ilki hayat kadar keskin, ikincisi aşk kadar güçlü, üçüncüsü huzur kadar yumuşak.",
    "taste_notes": [
      "Tatlı bahçe nanesi",
      "Serinletici yeşil yaprak",
      "Hafif limonumsu tazelik"
    ],
    "brew_temp_c": 88,
    "brew_time_min": 3.5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; nane yağının aksine mentol yerine tatlı L-karvon monoterpeni ile rosmarinik asit açısından zengindir. Keskin yakıcılık yaratmadan nefes açıcı ferahlık ve hafif sindirim konforu sunar.",
    "category": "tisane",
    "country_code": "MA",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsizdir; reflü veya mide yanmasını tetikleyebilir, gebelikte yoğun tüketim için hekime danışılması önerilir.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 5,
      "tatlilik": 3,
      "asidite_baharat": 2
    },
    "dose_g_per_200ml": 1.5,
    "sources": [
      "01_cay_katalogu.md",
      "EMA",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-03",
      "tea-28",
      "tea-01",
      "tea-10",
      "tea-22"
    ]
  },
  {
    "id": "tea-20",
    "name": "Seylan Tarçını",
    "type": "Kabuk Baharat İnfüzyonu (Tisane - Cinnamomum verum İç Kabuğu)",
    "origin_country": "Sri Lanka (LK)",
    "short_story": "Sri Lanka'nın nemli kıyılarında ince kâğıt katmanları gibi kıvrılarak kurutulan gerçek Seylan tarçını, antik baharat rotalarının en değerli takas mallarından biriydi. Akdeniz limanlarından Anadolu çarşılarına uzanan yolculuğu boyunca sıcak içeceklere misafirperverlik kokusu kattı.",
    "taste_notes": [
      "Tatlı sıcak baharat",
      "Hafif narenciye çiçeği",
      "Karanfil alt tonu",
      "Yumuşak odunsu bitiş"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; ana aromatik bileşeni sinnamaldehittir. Yaygın Çin (Cassia) tarçınının aksine karaciğer için riskli kumarin bileşiğini yalnızca eser düzeyde içerdiğinden düzenli tüketim için çok daha güvenli bir profildir.",
    "category": "tisane",
    "country_code": "LK",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": true,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsiz ve düşük kumarinli gerçek Seylan tarçınıdır; ölçülü çay dozunda tüketimi destekler, yüksek takviye dozlarında hekime danışılması önerilir.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 1,
      "tatlilik": 4,
      "asidite_baharat": 4
    },
    "dose_g_per_200ml": 1.5,
    "sources": [
      "01_cay_katalogu.md",
      "EFSA",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-04",
      "tea-21",
      "tea-23",
      "tea-17",
      "tea-15"
    ]
  },
  {
    "id": "tea-21",
    "name": "Anadolu Portakal Kabuğu",
    "type": "Narenciye Kabuğu İnfüzyonu (Tisane - Citrus sinensis Dış Kabuğu)",
    "origin_country": "Türkiye (TR)",
    "short_story": "Finike ve Çukurova bahçelerinin kış güneşiyle olgunlaşan portakallarından soyulup soba üstünde kurutulan kabuklar, Anadolu evlerinde çaydanlığa atılan en doğal aroma sırrıdır. Tek bir şerit kabuk, kış akşamı odanın havasını bahçeye çevirir.",
    "taste_notes": [
      "Parlak tatlı portakal",
      "Hafif kabuk acılığı",
      "Reçelimsi narenciye aroması"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 4.5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; kabuk yağlarında d-limonen terpeni, beyaz iç katmanda ise hesperidin bioflavonoidi barındırır. Uçucu limonen koku reseptörlerini hızla uyararak canlı ve açıcı bir duyusal etki yaratır.",
    "category": "tisane",
    "country_code": "TR",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": true,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsizdir; gıda dozunda ölçülü tüketimi destekler, narenciye hassasiyeti olanlarda dikkat önerilir.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 4,
      "tatlilik": 4,
      "asidite_baharat": 3
    },
    "dose_g_per_200ml": 2.0,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-04",
      "tea-20",
      "tea-11",
      "tea-28",
      "tea-17"
    ]
  },
  {
    "id": "tea-22",
    "name": "Güney Kore Yuzu Kabuğu (Yuja)",
    "type": "Narenciye Kabuğu İnfüzyonu (Tisane - Citrus junos Kabuğu)",
    "origin_country": "Güney Kore (KR)",
    "short_story": "Güney Kore'nin Goheung kıyılarında kış başında hasat edilen yuzu (yuja), limon, mandalina ve greyfurt arasında benzersiz bir kokuya sahiptir. Kore'de kış dönümünde ailelerin birlikte hazırladığı yujacha, komşularla kavanoz kavanoz paylaşılan bir mevsim geleneğidir.",
    "taste_notes": [
      "Aromatik mandalina-greyfurt",
      "Çiçeksi narenciye yağı",
      "Keskin parlak asidite"
    ],
    "brew_temp_c": 90,
    "brew_time_min": 4,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; yoğun limonen, gama-terpinen uçucu yağları, sitrik asit ve C vitamini içerir. Doğal asiditesi damağı temizlerken antosiyaninli çaylarla buluştuğunda pH düşüşüyle renk dönüşümü tetikler.",
    "category": "tisane",
    "country_code": "KR",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": true,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsizdir; gıda dozunda ölçülü tüketimi destekler, narenciye hassasiyeti olanlarda dikkat önerilir.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 5,
      "tatlilik": 3,
      "asidite_baharat": 5
    },
    "dose_g_per_200ml": 1.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ],
    "compatible_with": [
      "tea-06",
      "tea-01",
      "tea-28",
      "tea-19",
      "tea-08"
    ]
  },
  {
    "id": "tea-23",
    "name": "Japon Sobacha (Kavrulmuş Tatar Karabuğdayı)",
    "type": "Tahıl / Yalancı Tahıl İnfüzyonu (Tisane - Fagopyrum tataricum)",
    "origin_country": "Japonya (JP)",
    "short_story": "Japonya'nın dağlık Nagano ve Hokkaido bölgelerinde soba eriştesi yemeklerinin ardından fincanlara doldurulan kavrulmuş Tatar karabuğdayı, fırından yeni çıkmış kurabiye kokusuyla tanınır. Glütensiz ve kafeinsiz yapısıyla gün boyu su gibi paylaşılan bir sofra klasiğidir.",
    "taste_notes": [
      "Kavrulmuş fındık",
      "Tereyağlı bisküvi",
      "Kızarmış ekmek kabuğu",
      "Yumuşak tatlı bitiş"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 4,
    "caffeine_level": "sifir",
    "active_effect": "Doğal olarak kafeinsiz ve glütensizdir; sıradan karabuğdaydan kat kat fazla rutin bioflavonoidi içerir. Rutin damar bütünlüğünü ve antioksidan savunmayı destekleyen besin bileşeni olarak bilimsel literatürde öne çıkar.",
    "category": "tisane",
    "country_code": "JP",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": true,
    "allergens": [
      "Karabuğday (Fagopyrum)"
    ],
    "interactions": [],
    "caution_note": "Kafeinsiz ve glütensizdir; nadir ama ciddi karabuğday alerjisi olanların tüketmemesi önerilir.",
    "taste_scores": {
      "govde": 4,
      "ferahlik": 1,
      "tatlilik": 4,
      "asidite_baharat": 1
    },
    "dose_g_per_200ml": 3.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-07",
      "tea-24",
      "tea-17",
      "tea-20",
      "tea-05"
    ]
  },
  {
    "id": "tea-24",
    "name": "Hint Yeşil Kakulesi",
    "type": "Tohum Baharat İnfüzyonu (Tisane - Elettaria cardamomum)",
    "origin_country": "Hindistan (IN)",
    "short_story": "Hindistan'ın Malabar kıyısındaki 'Kakule Tepeleri'nden çıkıp Arap yarımadasından İskandinav fırınlarına kadar yayılan yeşil kakule, baharatların kraliçesi sayılır. Ortadoğu ve Güney Asya'da misafir geldiğinde havanlarda taze ezilen kakule sesi, sohbetin başlayacağını haber verir.",
    "taste_notes": [
      "Okaliptüs ferahlığı",
      "Tatlı reçine",
      "Limon kabuğu",
      "Sıcak baharat"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 4.5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; uçucu yağının ana bileşenleri 1,8-sineol (ökaliptol) ve alfa-terpinil asetattır. Bu aromatik bileşikler ferah nefes hissi verir ve yemek sonrası sindirim konforunu destekler.",
    "category": "tisane",
    "country_code": "IN",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": true,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsizdir; gıda dozunda ölçülü tüketimi destekler, safra taşı veya mide hassasiyeti olanlarda hekime danışılması önerilir.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 4,
      "tatlilik": 2,
      "asidite_baharat": 4
    },
    "dose_g_per_200ml": 1.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-07",
      "tea-23",
      "tea-04",
      "tea-20",
      "tea-15"
    ]
  },
  {
    "id": "tea-25",
    "name": "Yunanistan Olimpos Dağ Çayı (Sideritis)",
    "type": "Bitki Çayı (Tisane - Sideritis scardica Çiçekli Sapları)",
    "origin_country": "Yunanistan (GR)",
    "short_story": "Antik Agora'nın doğduğu Ege ve Balkan coğrafyasının kireçtaşı yamaçlarında yetişen 'tsai tou vounou' (dağ çayı), köy meydanlarındaki 'kafeneio' ocaklarında bütün saplarıyla demlenir. Yabancıya uzatılan bir fincan dağ çayı, Yunan kültüründeki 'philoxenia' yani konuk dostluğunun en yalın simgesidir.",
    "taste_notes": [
      "Yumuşak çam reçinesi",
      "Limon çiçeği",
      "Dağ kekiği alt tonu",
      "Ballı bitkisel bitiş"
    ],
    "brew_temp_c": 92,
    "brew_time_min": 5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; Avrupa İlaç Ajansı (EMA) monografında geleneksel bitkisel ürün olarak yer alır. Apigenin ve luteolin türevi flavonoidler ile verbaskozit (akteozit) polifenolleri içerir ve kafeinsiz zihinsel berraklık araştırmalarına konu oluyor.",
    "category": "tisane",
    "country_code": "GR",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsizdir; EMA Sideritis için gebelikte yeterli klinik veri bulunmadığını belirttiğinden gebelikte hekim onayı önerilir.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 3,
      "tatlilik": 3,
      "asidite_baharat": 2
    },
    "dose_g_per_200ml": 2.0,
    "sources": [
      "01_cay_katalogu.md",
      "EMA",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-26",
      "tea-14",
      "tea-18",
      "tea-21",
      "tea-29"
    ]
  },
  {
    "id": "tea-26",
    "name": "İran Horasan Safranı",
    "type": "Çiçek Stigma İnfüzyonu (Tisane - Crocus sativus Tepecikleri)",
    "origin_country": "İran (IR)",
    "short_story": "İran'ın Horasan yaylalarında sonbahar şafağında tek tek elle toplanan safran telleri, İran çayhanelerinin pirinç semaverlerinde altın sarısı bir ışık gibi açılır. Şiir okumalarının ve 'tarof' nezaketiyle uzayan avlu sohbetlerinin en kıymetli ikramıdır.",
    "taste_notes": [
      "Çiçek balı",
      "Sıcak kuru ot",
      "Hafif metalik baharat",
      "İpeksi aromatik uzunluk"
    ],
    "brew_temp_c": 88,
    "brew_time_min": 5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; suya altın rengini veren krosin karotenoidi ile kendine özgü kokusunu veren safranal aldehidini barındırır. Klinik çalışmalarda bu bileşenlerin ruh hali dengesini ve duyusal rahatlamayı destekleme potansiyeli inceleniyor.",
    "category": "tisane",
    "country_code": "IR",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsizdir; yüksek dozlarda rahim kasılmalarını uyarabileceğinden gebelikte önerilmez.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 2,
      "tatlilik": 4,
      "asidite_baharat": 3
    },
    "dose_g_per_200ml": 0.2,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-25",
      "tea-24",
      "tea-29",
      "tea-08",
      "tea-03"
    ]
  },
  {
    "id": "tea-27",
    "name": "Sudan Hibiskusu (Karkadeh)",
    "type": "Çiçek Kaliks İnfüzyonu (Tisane - Hibiscus sabdariffa)",
    "origin_country": "Sudan (SD)",
    "short_story": "Sudan ve Yukarı Mısır'ın güneşli ovalarında yetişen karkadeh, Hartum'dan Kahire'ye sokak satıcılarının cam sürahilerinde parlayan yakut rengi içecektir. Düğünlerde iyi şans dileğiyle kadeh gibi kaldırılır, sokak kahvelerinde tavla ve muhabbet masalarına serinlik taşır.",
    "taste_notes": [
      "Kızılcık",
      "Nar ekşisi",
      "Kırmızı orman meyveleri",
      "Keskin canlı asidite"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; yüksek yoğunlukta antosiyanin (delfinidin ve siyanidin glikozitleri) ile malik ve hibiskus organik asitleri içerir. Klinik literatürde antosiyaninlerin ACE enzimi üzerinden damar gevşetici ve hafif tansiyon düşürücü etkisi belgelenmiştir.",
    "category": "tisane",
    "country_code": "SD",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [
      "Tansiyon ilaçları (antihipertansifler)"
    ],
    "caution_note": "Tansiyonu hafifçe düşürebileceğinden tansiyon ilacı kullananlarda dikkat önerilir; hayvan verileri ve yetersiz insan verisi nedeniyle gebelikte önerilmez.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 5,
      "tatlilik": 2,
      "asidite_baharat": 5
    },
    "dose_g_per_200ml": 3.0,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-28",
      "tea-16",
      "tea-19",
      "tea-21",
      "tea-06"
    ]
  },
  {
    "id": "tea-28",
    "name": "Tayland Limon Otu (Takhrai)",
    "type": "Aromatik Sap İnfüzyonu (Tisane - Cymbopogon citratus)",
    "origin_country": "Tayland (TH)",
    "short_story": "Tayland sokak tezgâhlarında sıcak günlerin ardından buzlu ya da buharı tüterken sunulan 'Nam Takhrai', Güneydoğu Asya'nın mutfakla çay kültürünü birleştiren ferahlık iksiridir. Taze kesilmiş sapların buharı, kalabalık akşam pazarlarında serin bir nefes aralığı açar.",
    "taste_notes": [
      "Taze limon kabuğu",
      "Hafif zencefil tazeliği",
      "Yeşil ot",
      "Temiz kuru bitiş"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; karakteristik limon kokusunu veren yüksek oranlı sitral monoterpen aldehidi ve flavonoidler taşır. Sitral, keskin asitlik olmadan ferahlatıcı koku uyarımı ve hafif sindirim gevşemesi sunar.",
    "category": "tisane",
    "country_code": "TH",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsizdir; gebelikte yoğun tüketim için yeterli klinik veri olmadığından hekim görüşü önerilir.",
    "taste_scores": {
      "govde": 2,
      "ferahlik": 5,
      "tatlilik": 2,
      "asidite_baharat": 3
    },
    "dose_g_per_200ml": 2.0,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-27",
      "tea-11",
      "tea-21",
      "tea-15",
      "tea-19"
    ]
  },
  {
    "id": "tea-29",
    "name": "Anadolu Şam Gülü (Isparta Gülü)",
    "type": "Çiçek Taç Yaprağı İnfüzyonu (Tisane - Rosa damascena)",
    "origin_country": "Türkiye (TR)",
    "short_story": "Isparta'nın mayıs sabahlarında güneş yükselmeden toplanan Şam gülleri, Osmanlı saray şerbetlerinden Anadolu bayram ikramlarına kadar zarafetin ortak dilidir. Hasat vakti köylerde imeceyle toplanan yapraklar, kurutulup çay fincanlarına ince bir parfüm bırakır.",
    "taste_notes": [
      "Taze pembe gül",
      "Hafif ahududu",
      "Yumuşak tatlı çiçek",
      "Parfümsü zarif bitiş"
    ],
    "brew_temp_c": 85,
    "brew_time_min": 3.5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; sitronellol ve geraniol uçucu yağlarının yanı sıra gallik asit ve flavonoid polifenolleri içerir. Doğal çiçeksi uçucuları koku yoluyla yumuşak ve ferah bir duyusal etki oluşturur.",
    "category": "tisane",
    "country_code": "TR",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": true,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsizdir; gıda dozunda ölçülü tüketimi destekler, çiçek polenine hassas kişilerde dikkat önerilir.",
    "taste_scores": {
      "govde": 1,
      "ferahlik": 4,
      "tatlilik": 4,
      "asidite_baharat": 1
    },
    "dose_g_per_200ml": 1.5,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-08",
      "tea-02",
      "tea-03",
      "tea-14",
      "tea-26"
    ]
  },
  {
    "id": "tea-30",
    "name": "Hint Tulsi (Kutsal Fesleğen)",
    "type": "Bitki Çayı (Tisane - Ocimum tenuiflorum Yaprakları)",
    "origin_country": "Hindistan (IN)",
    "short_story": "Hindistan'da pek çok evin avlusunun tam ortasına dikilen tulsi, ailenin ve misafirlerin günlük selamlaştığı ortak bir yaşam noktasıdır. Ayurveda geleneğinde binlerce yıldır akşamüstü dinlenme ve zihin toplama çaylarının başrolünde yer alır.",
    "taste_notes": [
      "Tatlı fesleğen",
      "Karanfil baharatı",
      "Hafif karabiber",
      "Yumuşak nane alt tonu"
    ],
    "brew_temp_c": 95,
    "brew_time_min": 5,
    "caffeine_level": "sifir",
    "active_effect": "Kafeinsizdir; karanfil benzeri aromayı veren öjenol fenolik bileşiği, rosmarinik asit ve ursolik asit içerir. Kafein yükü eklemeden zihni toparlayan aromatik ve antioksidan bir bitki profili sunar.",
    "category": "tisane",
    "country_code": "IN",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "after_16_friendly": true,
    "pregnancy_friendly": false,
    "allergens": [],
    "interactions": [],
    "caution_note": "Kafeinsizdir; geleneksel literatür ve hayvan çalışmaları nedeniyle gebelikte ve emzirme döneminde önerilmez.",
    "taste_scores": {
      "govde": 3,
      "ferahlik": 3,
      "tatlilik": 2,
      "asidite_baharat": 4
    },
    "dose_g_per_200ml": 2.0,
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ],
    "compatible_with": [
      "tea-09",
      "tea-15",
      "tea-24",
      "tea-28",
      "tea-19"
    ]
  }
];

export const BLENDS = [
  {
    "id": "blend-01",
    "code": "01",
    "machine_key": "01",
    "display_code": "01 · TR·CN",
    "signature_name": "Sıcak Mola",
    "story_title": "Kervan Kışı",
    "gate_id": "biraz-durayim",
    "mood": "Halim yok",
    "qr_slug": "01-sicak-mola",
    "price_try": 135,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-14",
        "ratio_pct": 65
      },
      {
        "tea_id": "tea-15",
        "ratio_pct": 35
      }
    ],
    "taste_scores": {
      "govde": 2,
      "ferahlik": 3,
      "tatlilik": 4,
      "asidite_baharat": 4
    },
    "brew_temp_c": 92,
    "brew_time_min": 5,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 92,
        "time_min": 5,
        "tea_ids": [
          "tea-14",
          "tea-15"
        ],
        "note": "İnce cips zencefil ve ıhlamur aynı haznede 92 °C suda 5 dakika demlenir."
      }
    ],
    "brew_tech_note": "Sert zencefil rizomu 1-2 mm ince cips veya liyofilize dilim formunda harmanlanarak ıhlamurun hassas çiçek yağlarını haşlamadan 92°C'de 5 dakikada eşzamanlı demlenir.",
    "serve_modes": [
      "sicak"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "sifir",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "allergens": [],
    "filters": {
      "after_16_friendly": true,
      "pregnancy_friendly": false,
      "caution_note": "Zencefil hafif antiplatelet etkisiyle kan sulandırıcı (antikoagülan) ilaçlarla etkileşebilir; EMA ıhlamur için gebelikte yeterli klinik veri bulunmadığını belirttiğinden gebelikte hekim onayı önerilir."
    },
    "active_effect": "Ihlamurdaki müsilaj polisakkaritleri ve flavonoidler boğazda yumuşatıcı bir tabaka oluşturup gevşemeyi desteklerken, zencefildeki gingerol ve şogaoller TRPV1 ısı reseptörlerini uyararak içten ısınma ve mide rahatlığı sağlar.",
    "sensory_feel": "Boğazı ipek gibi saran ballı çiçek yumuşaklığının ardından göğse yayılan tatlı, sıcak bir baharat kıpırtısı bırakır.",
    "short_story": "Osmanlı kahvehanelerinde soğuk günlerde misafire uzatılan Anadolu ıhlamuru (TR), İpek Yolu kervanlarının dağ geçitlerinde paylaştığı Uzak Doğu zencefiliyle (CN) aynı demlikte buluşur. İki kadim kış ritüeli, yorgun bedeni kafeine yaslanmadan toparlayan ortak bir meydan molası kurar.",
    "story_20s": "Osmanlı kahvehanelerinin kış klasiği Anadolu ıhlamuru, İpek Yolu kervanlarının taşıdığı Uzak Doğu zencefiliyle aynı demlikte buluşuyor. Ballı çiçek yumuşaklığının ardından gelen sıcak baharat, kafeine yaslanmadan yorgunluğu geride bırakmaya yardımcı oluyor.",
    "card_summary": "Anadolu ıhlamurunun çiçek balı yumuşaklığı, Uzak Doğu zencefilinin sıcak baharatıyla dengelenir. Kafeinsiz yapısıyla günün her saatinde yorgunluğu geride bırakmak isteyenler için.",
    "sources": [
      "01_cay_katalogu.md",
      "EMA",
      "NIH/PubMed"
    ]
  },
  {
    "id": "blend-02",
    "code": "02",
    "machine_key": "02",
    "display_code": "02 · AR·JP",
    "signature_name": "Yeşil Şarj",
    "story_title": "Ronda Kyoto",
    "gate_id": "kendime-geleyim",
    "mood": "Uyanmam lazım",
    "qr_slug": "02-yesil-sarj",
    "price_try": 145,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-10",
        "ratio_pct": 75
      },
      {
        "tea_id": "tea-01",
        "ratio_pct": 25
      }
    ],
    "taste_scores": {
      "govde": 4,
      "ferahlik": 4,
      "tatlilik": 2,
      "asidite_baharat": 2
    },
    "brew_temp_c": 75,
    "brew_time_min": 2.5,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 75,
        "time_min": 2.5,
        "tea_ids": [
          "tea-10",
          "tea-01"
        ],
        "note": "Mate ve sencha acılaşmaması için 75 °C sabit sıcaklıkta 2,5 dakika demlenir."
      }
    ],
    "brew_tech_note": "Hem mate hem sencha 80°C üzerinde hızla acılaşan yapraklardır; otomat 75°C sabit su sıcaklığı kullanır, paket üründe 2,5 dakikayı aşmayan demleme önerilir.",
    "serve_modes": [
      "sicak",
      "buzlu"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "yuksek",
    "caffeine_mg_min": 51,
    "caffeine_mg_max": 73,
    "allergens": [],
    "filters": {
      "after_16_friendly": false,
      "pregnancy_friendly": false,
      "caution_note": "Yüksek kafein içerir (fincan başı yaklaşık 55-75 mg); kafein hassasiyeti, hipertansiyon veya uyku sorunu olanlar ile gebelik/emzirme dönemindekiler için uygun değildir."
    },
    "active_effect": "Mate'deki yüksek kafein ve teobromin adenozin reseptörlerini bloke ederek güçlü uyanıklık üretirken, Japon sencha'sındaki L-teanin bu uyarımı dengeleyerek çarpıntısız, berrak ve sürdürülebilir dikkat destekler.",
    "sensory_feel": "İlk yudumda taze yeşil yaprak diriliğiyle zihni açar, ardından topraksı ve uzun süreli, titretmeyen bir enerji dalgası yayar.",
    "short_story": "Güney Amerika'nın elden ele dönen 'ronda de mate' sohbet çemberi (AR), Kyoto'nun günlük misafir çayı sencha (JP) ile buluşuyor. İki farklı kıtanın insanları uyanık tutan topluluk ritüeli, tek fincanda dengeli bir odaklanma aracına dönüşüyor.",
    "story_20s": "Arjantin'in elden ele dönen ronda de mate sohbet çemberi, Kyoto'nun günlük misafir çayı senchayla birleşiyor. Güçlü mate kafeini, senchadaki L-teaninle dengelenip taze yeşil yaprak diriliği sunuyor.",
    "card_summary": "Güney Amerika matesinin güçlü kafeini, Japon sencha'sındaki L-teanin ile çarpıntısız odağa dönüşür. Kahve gerginliği yaşamadan zihnini açmak isteyenler için.",
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ]
  },
  {
    "id": "blend-03",
    "code": "03",
    "machine_key": "03",
    "display_code": "03 · TR·ZA",
    "signature_name": "Kızıl Yayla",
    "story_title": "Kızıl Yayla",
    "gate_id": "farkli-bir-sey",
    "mood": "Şaşırt beni",
    "qr_slug": "03-kizil-yayla",
    "price_try": 140,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-16",
        "ratio_pct": 50
      },
      {
        "tea_id": "tea-17",
        "ratio_pct": 50
      }
    ],
    "taste_scores": {
      "govde": 3,
      "ferahlik": 4,
      "tatlilik": 4,
      "asidite_baharat": 4
    },
    "brew_temp_c": 95,
    "brew_time_min": 6,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 95,
        "time_min": 6,
        "tea_ids": [
          "tea-16",
          "tea-17"
        ],
        "note": "Çekirdeksiz kırık kuşburnu ve rooibos 95 °C suda 6 dakika tam renk ve tat için demlenir."
      }
    ],
    "brew_tech_note": "İki bitki de 95°C suyu sever; sert kuşburnu kabuğu 2-3 mm çekirdeksiz kırık formda harmanlanarak rooibos ile aynı 6 dakikalık sürede tam renk ve tat verir.",
    "serve_modes": [
      "sicak",
      "buzlu"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "sifir",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "allergens": [],
    "filters": {
      "after_16_friendly": true,
      "pregnancy_friendly": true,
      "caution_note": "Kafeinsiz ve düşük tanenli yapısıyla gıda dozunda (günde 1-2 fincan) gebelikte ölçülü tüketim için dosttur; yüksek doz kuşburnu takviyeleri veya demir tedavisi alanlar hekimine danışmalıdır."
    },
    "active_effect": "Kuşburnundaki askorbik asit ve karotenoidler canlı bir antioksidan ve organik asit profili kurarken, rooibosa özgü aspalatin polifenolü kafeinsiz ve düşük tanenli yapısıyla mideyi yormadan dengeli hidratasyon sunar.",
    "sensory_feel": "Damakta önce parlak, ekşi kırmızı meyve kıvılcımı çakar, hemen ardından bal ve vanilya çağrışımlı kadifemsi bir tatlılıkla yumuşar.",
    "short_story": "Anadolu yaylalarında ilk donla tatlanan yaban gülü kuşburnu (TR), Cederberg dağlarında Khoisan yerlilerinin yüzyıllardır fermente ettiği kızıl rooibos (ZA) ile eşleşir. İki kıtanın ateş başı kış hikâyesi, şekersiz ama meyve tatlılığında yakut bir fincanda birleşir.",
    "story_20s": "Anadolu yaylalarında ilk donla tatlanan kuşburnu, Güney Afrika Cederberg dağlarının kızıl rooibosuyla buluşuyor. Canlı kırmızı meyve ekşiliğiyle vanilya ve bal çağrışımlı yumuşaklık, şekersiz ve kafeinsiz bir keşif sunuyor.",
    "card_summary": "Anadolu kuşburnunun canlı ekşiliği, Güney Afrika rooibosunun doğal vanilya-bal sıcaklığıyla buluşur. Kafeinsiz, şekersiz ve ilk yudumda gülümseten bir keşif.",
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ]
  },
  {
    "id": "blend-04",
    "code": "04",
    "machine_key": "04",
    "display_code": "04 · EG·CN",
    "signature_name": "Sessize Al",
    "story_title": "Beyaz Avlu",
    "gate_id": "biraz-durayim",
    "mood": "Kafam çok dolu",
    "qr_slug": "04-sessize-al",
    "price_try": 145,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-18",
        "ratio_pct": 45
      },
      {
        "tea_id": "tea-02",
        "ratio_pct": 55
      }
    ],
    "taste_scores": {
      "govde": 1,
      "ferahlik": 3,
      "tatlilik": 4,
      "asidite_baharat": 1
    },
    "brew_temp_c": 82,
    "brew_time_min": 4,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 82,
        "time_min": 4,
        "tea_ids": [
          "tea-18",
          "tea-02"
        ],
        "note": "Bai Mu Dan'ın buruklaşmaması ve papatya uçucularının korunması için kapalı haznede 82 °C'de 4 dakika demlenir."
      }
    ],
    "brew_tech_note": "Bai Mu Dan 85°C üzerinde buruklaşabileceğinden demleme 82°C'de sabitlenir; papatya çiçekleri kapalı haznede 4 dakika tutularak bisabolol ve apigenin kaybı önlenir.",
    "serve_modes": [
      "sicak"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "dusuk",
    "caffeine_mg_min": 8,
    "caffeine_mg_max": 17,
    "allergens": [
      "Asteraceae (papatyagiller/kanarya otu)"
    ],
    "filters": {
      "after_16_friendly": true,
      "pregnancy_friendly": false,
      "caution_note": "Papatya Asteraceae (papatyagiller/kanarya otu) alerjisi olanlarda çapraz reaksiyon verebilir ve kumarin türevleri nedeniyle varfarin gibi kan sulandırıcılarla etkileşebilir; düzenli yüksek tüketim gebelikte önerilmez."
    },
    "active_effect": "Mısır papatyasındaki apigenin GABA-A reseptörleriyle etkileşerek gevşemeyi desteklerken, Bai Mu Dan beyaz çayındaki L-teanin ve çok düşük kafein (yaklaşık 10-15 mg) zihni uyuşturmadan berrak bir sakinlik kurar.",
    "sensory_feel": "Taze yeşil elma ve beyaz şakayık kokusu omuzları gevşetir; hafif, bulut gibi yumuşak bir içimle zihindeki gürültüyü susturur.",
    "short_story": "Nil Vadisi'nin güneşli tarlalarından gelen Mısır papatyası (EG), Fujian tepelerinde neredeyse hiç işlenmeden kurutulan Çin beyaz çayı Bai Mu Dan (CN) ile buluşur. İki sakinleştirici akşam geleneği, kalabalık bir günün ortasında sessiz bir avlu açar.",
    "story_20s": "Nil Vadisi'nin elma kokulu Mısır papatyası, Fujian tepelerinde minimal işlemden geçen Çin beyaz çayı Bai Mu Dan ile buluşuyor. Hafif ve yumuşak içimiyle günün gürültüsüne sessiz bir ara vermeye yardımcı oluyor.",
    "card_summary": "Mısır papatyasının elma-bal kokusu, Çin beyaz çayı Bai Mu Dan'ın ipeksi L-teanin sakinliğiyle birleşir. Uykunu getirmeden zihnini durulamak istediğinde.",
    "sources": [
      "01_cay_katalogu.md",
      "EMA",
      "NIH/PubMed"
    ]
  },
  {
    "id": "blend-05",
    "code": "05",
    "machine_key": "05",
    "display_code": "05 · TW·MA",
    "signature_name": "Geç Mesai",
    "story_title": "Üçüncü Bardak",
    "gate_id": "kendime-geleyim",
    "mood": "Gece mesaisi",
    "qr_slug": "05-gec-mesai",
    "price_try": 150,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-03",
        "ratio_pct": 75
      },
      {
        "tea_id": "tea-19",
        "ratio_pct": 25
      }
    ],
    "taste_scores": {
      "govde": 3,
      "ferahlik": 5,
      "tatlilik": 3,
      "asidite_baharat": 2
    },
    "brew_temp_c": 88,
    "brew_time_min": 3,
    "brew_steps": [
      {
        "step": 1,
        "type": "bloom",
        "temp_c": 88,
        "time_min": 0.25,
        "tea_ids": [
          "tea-03"
        ],
        "note": "Sıkı sarılı oolong yapraklarını açmak için 15 saniyelik sıcak ön ıslatma uygulanır."
      },
      {
        "step": 2,
        "type": "steep",
        "temp_c": 88,
        "time_min": 3,
        "tea_ids": [
          "tea-03",
          "tea-19"
        ],
        "note": "Ön ıslatmanın ardından oolong ve Fas nanesi 88 °C'de 3 dakika demlenir."
      }
    ],
    "brew_tech_note": "İki bitkinin sıcaklığı uyumludur; otomat sıkı sarılı oolong yapraklarını açmak için ilk 15 saniyede kısa bir sıcak ön ıslatma (bloom) yaptıktan sonra 88°C'de 3 dakika demler.",
    "serve_modes": [
      "sicak",
      "buzlu"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "orta",
    "caffeine_mg_min": 23,
    "caffeine_mg_max": 38,
    "allergens": [],
    "filters": {
      "after_16_friendly": false,
      "pregnancy_friendly": false,
      "caution_note": "Orta düzey kafein içerir (yaklaşık 25-40 mg) ve uyanık kalma amaçlıdır; nane alt yemek borusu kapağını gevşeterek reflü/mide yanmasını tetikleyebilir, gebelikte günlük 200 mg kafein sınırı gözetilmelidir."
    },
    "active_effect": "Tayvan oolong'undaki orta düzey kafein ve L-teanin ikilisi uzun süreli zihinsel dayanıklılık sağlarken, Fas nanesindeki L-karvon ve rosmarinik asit keskin mentol yakıcılığı olmadan nefes açıcı bir ferahlık verir.",
    "sensory_feel": "Kremamsı çiçeksi oolong gövdesinin üstünden esen tatlı bahçe nanesi rüzgârı, yorgun gözleri yormadan tazeler.",
    "short_story": "Tayvan parklarında saatlerce süren 'lao ren cha' oolong sohbetleri (TW), Fas'ta gümüş ibrikten köpürtülerek üç bardak ikram edilen 'atay' misafirperverliğiyle (MA) aynı masaya oturur. Gece çalışanlara yoldaşlık eden ferah bir zihin dostu ortaya çıkar.",
    "story_20s": "Tayvan parklarındaki uzun oolong sohbetleri, Fas'ta üç bardak ikram edilen naneli atay geleneğiyle buluşuyor. Kremamsı çiçek gövdesi ve tatlı bahçe nanesi, geç saatlere kalan çalışma masalarına ferah bir eşlik sunuyor.",
    "card_summary": "Tayvan oolong'unun kremamsı odak gücü, Fas nanesinin serin nefesiyle açılır. Geç saatlere kalan üretim ve çalışma masaları için dengeli uyanıklık.",
    "sources": [
      "01_cay_katalogu.md",
      "EMA",
      "NIH/PubMed",
      "ACOG/NHS"
    ]
  },
  {
    "id": "blend-06",
    "code": "06",
    "machine_key": "06",
    "display_code": "06 · IN·LK·TR",
    "signature_name": "Soba Başı",
    "story_title": "Liman Baharatı",
    "gate_id": "kendime-geleyim",
    "mood": "İçim üşüdü",
    "qr_slug": "06-soba-basi",
    "price_try": 140,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-04",
        "ratio_pct": 80
      },
      {
        "tea_id": "tea-20",
        "ratio_pct": 10
      },
      {
        "tea_id": "tea-21",
        "ratio_pct": 10
      }
    ],
    "taste_scores": {
      "govde": 5,
      "ferahlik": 2,
      "tatlilik": 4,
      "asidite_baharat": 4
    },
    "brew_temp_c": 95,
    "brew_time_min": 4,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 95,
        "time_min": 4,
        "tea_ids": [
          "tea-04",
          "tea-20",
          "tea-21"
        ],
        "note": "Assam'ın aşırı tanen salmaması için ince kırık Seylan tarçını ve portakal kabuğuyla 95 °C'de 4 dakika demlenir."
      }
    ],
    "brew_tech_note": "Assam'ın 4 dakikadan sonra aşırı tanen salmaması için Seylan tarçını ince kırık, portakal kabuğu ise düşük ısıda kurutulmuş ince şerit formunda harmanlanarak 95°C'de 4 dakikada tam aroma verir.",
    "serve_modes": [
      "sicak"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "yuksek",
    "caffeine_mg_min": 40,
    "caffeine_mg_max": 56,
    "allergens": [],
    "filters": {
      "after_16_friendly": false,
      "pregnancy_friendly": false,
      "caution_note": "Yüksek kafein içerir (yaklaşık 45-60 mg); gerçek Seylan tarçını düşük kumarinli olsa da yüksek kafein nedeniyle gebelikte ve akşam geç saatlerde tüketim sınırlandırılmalıdır."
    },
    "active_effect": "Assam'daki kafein ve teaflavinler güçlü bir canlılık ve dolgun gövde kurarken, düşük kumarinli Seylan tarçınındaki sinnamaldehit ile portakal kabuğundaki d-limonen ve hesperidin sıcak, aromatik bir uyarım ekler.",
    "sensory_feel": "Maltlı siyah çayın doyurucu ağırlığı, tatlı tarçın sıcaklığı ve parlak kış portakalı kokusuyla içini ısıtan bir battaniye hissi bırakır.",
    "short_story": "Hindistan tren istasyonlarının buharı tüten Assam 'chai' tezgâhları (IN), Sri Lanka'nın antik baharat limanlarından gelen Seylan tarçını (LK) ve Anadolu evlerinin soba üstü portakal kabuğuyla (TR) buluşur. Üç kıyı kültürünün kış sıcaklığı tek bardakta toplanır.",
    "story_20s": "Hint tren istasyonlarının Assam chai tezgâhları, Sri Lanka'nın Seylan tarçını ve Anadolu evlerinin soba üstü portakal kabuğuyla bir araya geliyor. Maltlı gövde ve kış baharatları, soğuk günlerde içi ısıtan güçlü bir fincan kuruyor.",
    "card_summary": "Dolgun Hint Assam maltı, düşük kumarinli Seylan tarçını ve Anadolu portakal kabuğuyla ısınır. Soğuk günlerde eli de içi de ısıtan güçlü bir kış harmanı.",
    "sources": [
      "01_cay_katalogu.md",
      "EFSA",
      "NIH/PubMed",
      "ACOG/NHS"
    ]
  },
  {
    "id": "blend-07",
    "code": "07",
    "machine_key": "07",
    "display_code": "07 · ET·JP·EC",
    "signature_name": "Kavşak",
    "story_title": "Üç Kıta Kavrum",
    "gate_id": "farkli-bir-sey",
    "mood": "İlham arıyorum",
    "qr_slug": "07-kavsak",
    "price_try": 155,
    "featured_demo": true,
    "ingredients": [
      {
        "tea_id": "tea-12",
        "ratio_pct": 50
      },
      {
        "tea_id": "tea-05",
        "ratio_pct": 30
      },
      {
        "tea_id": "tea-13",
        "ratio_pct": 20
      }
    ],
    "taste_scores": {
      "govde": 4,
      "ferahlik": 2,
      "tatlilik": 4,
      "asidite_baharat": 3
    },
    "brew_temp_c": 88,
    "brew_time_min": 4,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 94,
        "time_min": 2,
        "tea_ids": [
          "tea-12",
          "tea-13"
        ],
        "note": "Otomatta ilk aşamada cascara ve kakao kabuğu 94 °C suyla ön ekstraksiyona alınır."
      },
      {
        "step": 2,
        "type": "steep",
        "temp_c": 85,
        "time_min": 2,
        "tea_ids": [
          "tea-05",
          "tea-12",
          "tea-13"
        ],
        "note": "Su 85 °C'ye düşürülerek hojicha eklenir ve toplam 4 dakikada dengelenir."
      }
    ],
    "brew_tech_note": "Sıcaklık ve süre çakışması vardır: Hojicha kısa sürede açılırken cascara ve kakao kabuğu 93-95°C ister; otomatta iki aşamalı demleme (önce 94°C'de cascara-kakao, sonra 85°C'de hojicha), paket üründe ise 3 mm kırık cascara ve kakao ile 88°C'de 4 dakikalık denge kullanılır.",
    "serve_modes": [
      "sicak"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "dusuk",
    "caffeine_mg_min": 13,
    "caffeine_mg_max": 24,
    "allergens": [],
    "filters": {
      "after_16_friendly": true,
      "pregnancy_friendly": false,
      "caution_note": "Düşük kafein (yaklaşık 20-30 mg) ve teobromin içerir; EFSA cascara'yı geleneksel gıda olarak onaylasa da gebelik için özel klinik veri sınırlı olduğundan gebelikte hekim onayı önerilir."
    },
    "active_effect": "Cascara'daki klorojenik asit ve hafif kafein, kakao kabuğunun yumuşak uyarıcısı teobromin ve hojicha'nın kavurma kaynaklı aromatik pirazinleriyle birleşerek gerginlik yaratmayan, uzun soluklu bir zihinsel akış destekler.",
    "sensory_feel": "Kuru vişneli bitter çikolata ve kavrulmuş fındık notaları kahve ile çay arasında bambaşka bir üçüncü alan açar; ne kahve kadar sert ne klasik çay kadar alışıldık.",
    "short_story": "Etiyopya'da 'Hashara' adıyla ikram edilen kahve kirazı kabuğu (ET), Kyoto'nun kömür ateşinde kavrulan mahalle çayı hojicha (JP) ve Ekvador'un döngüsel tarım mirası kakao kabuğu (EC) aynı fincanda ilk kez karşılaşır. Üç kıtanın ileri dönüşüm ve kavurma zekâsı, alışılmış tat sınırlarını kırar.",
    "story_20s": "Etiyopya'nın kahve kirazı kabuğu cascara, Kyoto'da kömürde kavrulan hojicha ve Ekvador'un kakao kabuğu tek fincanda ilk kez buluşuyor. Kuru vişne, kavrulmuş fındık ve bitter kakao notaları kahveyle çayın arasında şaşırtıcı bir kavşak açıyor.",
    "card_summary": "Kahve kirazı kabuğu, kömürde kavrulmuş Japon yeşil çayı ve Ekvador kakao kabuğu tek fincanda. Kuru vişne, fındık ve bitter kakao notalarıyla kahveyle çayın şaşırtıcı kavşağı.",
    "sources": [
      "01_cay_katalogu.md",
      "EFSA",
      "NIH/PubMed"
    ]
  },
  {
    "id": "blend-08",
    "code": "08",
    "machine_key": "08",
    "display_code": "08 · KE·KR",
    "signature_name": "Mor Yuzu",
    "story_title": "Mor Hasat",
    "gate_id": "farkli-bir-sey",
    "mood": "Sıradanlıktan sıkıldım",
    "qr_slug": "08-mor-yuzu",
    "price_try": 160,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-06",
        "ratio_pct": 80
      },
      {
        "tea_id": "tea-22",
        "ratio_pct": 20
      }
    ],
    "taste_scores": {
      "govde": 2,
      "ferahlik": 5,
      "tatlilik": 3,
      "asidite_baharat": 4
    },
    "brew_temp_c": 88,
    "brew_time_min": 3,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 88,
        "time_min": 3,
        "tea_ids": [
          "tea-06",
          "tea-22"
        ],
        "note": "Antosiyanin verimini koruyup acılığı önlemek için 88 °C'de 3 dakika demlenir; freeze-dried yuzu pH düşüşüyle renk dönüşümünü başlatır."
      }
    ],
    "brew_tech_note": "Kenya mor çayında antosiyanin verimini koruyup acılığı önlemek için 88°C seçilir; Kore yuzu kabuğu dondurularak kurutulmuş (freeze-dried) mikro granül formda eklenerek 3 dakikada hızla sitrik asit salıp renk dönüşümünü başlatır.",
    "serve_modes": [
      "sicak",
      "buzlu"
    ],
    "color_change": {
      "enabled": true,
      "note": "Yuzu kabuğunun doğal asidiyle bardakta menekşeden parlak yakut pembesine dönüşüm gözlenir; karton otomat sunumunda kısa ev testi videosu/fotoğrafıyla gösterilir."
    },
    "caffeine_level": "dusuk",
    "caffeine_mg_min": 6,
    "caffeine_mg_max": 14,
    "allergens": [],
    "filters": {
      "after_16_friendly": true,
      "pregnancy_friendly": true,
      "caution_note": "Fincan başı yaklaşık 7-17 mg gibi çok düşük kafein içerir ve kısıtlı bitki barındırmaz; ACOG/NHS günlük 200 mg kafein sınırı içinde ölçülü tüketim için uygundur."
    },
    "active_effect": "Kenya mor çayındaki yüksek antosiyaninler ve nadir GHG polifenolü, yuzu kabuğundaki sitrik asit ve limonen terpeniyle birleşir; düşük pH antosiyanin pigmentlerini stabilize ederek bardağı göz önünde menekşeden parlak yakut pembesine çevirir.",
    "sensory_feel": "Göz önünde değişen yakut rengiyle merak uyandırır; erik, yaban mersini ve keskin aromatik narenciye patlamasıyla damağı tertemiz bırakır.",
    "short_story": "Kenya'nın yüksek Nandi Tepeleri'nde yoğun güneş altında moraran nadir TRFK 306 yaprakları (KE), Güney Kore'nin kış dönümünde kavanoz kavanoz paylaşılan yuzu meyvesiyle (KR) buluşur. Doğa bilimiyle gastronomiyi tek bardakta buluşturan canlı bir görsel şölen sunar.",
    "story_20s": "Kenya'nın Nandi Tepeleri'nde yetişen mor TRFK 306 yaprakları, Güney Kore'nin kış meyvesi yuzuyla buluşuyor. Yuzunun doğal asiditesi, mor çaydaki antosiyaninleri bardakta menekşeden parlak yakut pembesine çeviriyor.",
    "card_summary": "Antosiyanin zengini Kenya mor çayı, Kore yuzu kabuğunun doğal asidiyle bardakta menekşeden yakuta döner. Çok düşük kafeinli, canlı ve unutulmaz bir görsel deneyim.",
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ]
  },
  {
    "id": "blend-09",
    "code": "09",
    "machine_key": "09",
    "display_code": "09 · CN·JP·IN",
    "signature_name": "Yavaş Yudum",
    "story_title": "Çay-At Yolu",
    "gate_id": "farkli-bir-sey",
    "mood": "Derinleşmek istiyorum",
    "qr_slug": "09-yavas-yudum",
    "price_try": 155,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-07",
        "ratio_pct": 60
      },
      {
        "tea_id": "tea-23",
        "ratio_pct": 30
      },
      {
        "tea_id": "tea-24",
        "ratio_pct": 10
      }
    ],
    "taste_scores": {
      "govde": 5,
      "ferahlik": 3,
      "tatlilik": 3,
      "asidite_baharat": 4
    },
    "brew_temp_c": 98,
    "brew_time_min": 3.5,
    "brew_steps": [
      {
        "step": 1,
        "type": "rinse",
        "temp_c": 98,
        "time_min": 0.08,
        "tea_ids": [
          "tea-07"
        ],
        "note": "Pu-erh'in ince tozunu arındırmak için 5 saniyelik sıcak ön durulama uygulanır."
      },
      {
        "step": 2,
        "type": "steep",
        "temp_c": 98,
        "time_min": 3.5,
        "tea_ids": [
          "tea-07",
          "tea-23",
          "tea-24"
        ],
        "note": "Fermente Pu-erh, sobacha ve kırık yeşil kakule 98 °C'de 3,5 dakika demlenir."
      }
    ],
    "brew_tech_note": "Üç bileşen de kaynama noktasına yakın suyu sever; otomatta Pu-erh'in ince tozunu arındırmak için 5 saniyelik sıcak ön durulama uygulanır, kakule ise kırık tohum formunda harmanlanarak 3,5 dakikada tam açılır.",
    "serve_modes": [
      "sicak"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "orta",
    "caffeine_mg_min": 18,
    "caffeine_mg_max": 33,
    "allergens": [
      "Karabuğday (Fagopyrum)",
      "Küf hassasiyeti (fermente çay)"
    ],
    "filters": {
      "after_16_friendly": false,
      "pregnancy_friendly": false,
      "caution_note": "Orta kafein içerir; karabuğday (Fagopyrum) glütensiz olsa da nadir ama ciddi alerji potansiyeli taşır ve fermente Pu-erh küf hassasiyeti yüksek kişilerde dikkatle tüketilmelidir."
    },
    "active_effect": "Fermente Pu-erh'teki teabrownin polimerleri ve orta düzey kafein mideyi yormadan derin bir uyanıklık sunarken, Sobacha'daki rutin bioflavonoidi ve kakuledeki 1,8-sineol aromatik ferahlık ile sindirim konforu katar.",
    "sensory_feel": "Yağmur sonrası orman toprağı ve kavrulmuş fındık sıcaklığının içinden yükselen serin kakule dokunuşu, yavaş yavaş yudumlanan meditatif bir katman kurar.",
    "short_story": "Çin'in Çay-At Yolu'ndan gelen mikrobiyal fermente Yunnan Pu-erh'i (CN), Japon soba masalarının kavruk karabuğdayı (JP) ve Hindistan Malabar kıyısının taze ezilen yeşil kakulesiyle (IN) buluşur. Eski ticaret yollarının en beklenmedik üçlüsü tek fincanda derin bir diyalog açar.",
    "story_20s": "Çin Yunnan'ın fermente Shou Pu-erh'i, Japon soba masalarının kavrulmuş karabuğdayı ve Malabar kıyısının yeşil kakulesiyle buluşuyor. Topraksı derinlik, bisküvi sıcaklığı ve serin baharat yavaş içimli bir katman kuruyor.",
    "card_summary": "Fermente Yunnan Pu-erh, kavrulmuş Japon karabuğdayı ve Hint yeşil kakulesi. Topraksı derinlik, bisküvi sıcaklığı ve ferah baharatın kimsenin beklemediği uyumu.",
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ]
  },
  {
    "id": "blend-10",
    "code": "10",
    "machine_key": "10",
    "display_code": "10 · GR·IR",
    "signature_name": "Masa Dağılmasın",
    "story_title": "Agora İmza",
    "gate_id": "keyif-yapalim",
    "mood": "Sohbet uzasın",
    "qr_slug": "10-masa-dagilmasin",
    "price_try": 160,
    "featured_demo": true,
    "ingredients": [
      {
        "tea_id": "tea-25",
        "ratio_pct": 98
      },
      {
        "tea_id": "tea-26",
        "ratio_pct": 2
      }
    ],
    "taste_scores": {
      "govde": 2,
      "ferahlik": 3,
      "tatlilik": 4,
      "asidite_baharat": 3
    },
    "brew_temp_c": 90,
    "brew_time_min": 5,
    "brew_steps": [
      {
        "step": 1,
        "type": "bloom",
        "temp_c": 90,
        "time_min": 0.5,
        "tea_ids": [
          "tea-26"
        ],
        "note": "Safran telleri 30 saniyelik sıcak ön infüzyonla açılır."
      },
      {
        "step": 2,
        "type": "steep",
        "temp_c": 90,
        "time_min": 5,
        "tea_ids": [
          "tea-25",
          "tea-26"
        ],
        "note": "Sideritis sapları ve açılan safran 90 °C kapalı haznede 5 dakika demlenir."
      }
    ],
    "brew_tech_note": "Safranın hassas krosin ve safranal uçucularının kaynar suda kaybolmaması için su 90°C'de tutulur; otomatta safran telleri 30 saniyelik ön sıcak infüzyonla açılarak Sideritis saplarıyla 5 dakika kapalı demlenir.",
    "serve_modes": [
      "sicak"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "sifir",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "allergens": [],
    "filters": {
      "after_16_friendly": true,
      "pregnancy_friendly": false,
      "caution_note": "Safran yüksek dozlarda rahim kasılmalarını uyarabileceğinden gebelikte önerilmez; EMA Sideritis için de gebelik klinik verisinin yetersiz olduğunu belirtir."
    },
    "active_effect": "Olimpos dağ çayındaki apigenin, luteolin ve verbaskozit polifenolleri kafeinsiz berraklık sunarken, safrandaki krosin ve safranal bileşikleri klinik çalışmalarda ruh hali dengesi ve duyusal rahatlama ile ilişkilendirilir.",
    "sensory_feel": "Altın sarısı rengiyle gözü doyurur; dağ kekiği, çam çiçeği ve sıcak safran balının yumuşak buketi uzun sohbetlere eşlik eder.",
    "short_story": "AGORA Demlik'in adını aldığı Antik Yunan meydan kültürünün köy ocağı çayı Sideritis (GR), İran çayhanelerinin semaverde demlenen Horasan safranıyla (IR) bir araya gelir. Ege'nin 'philoxenia' konukseverliğiyle Doğu'nun şiir meclisi aynı masada buluşur.",
    "story_20s": "Antik Agora coğrafyasının Olimpos dağ çayı Sideritis, İran çayhanelerinin semaverde açılan Horasan safranıyla aynı fincanda buluşuyor. Altın sarısı rengi ve kafeinsiz yumuşak buketiyle geceye uzayan sohbetlere eşlik ediyor.",
    "card_summary": "Antik Agora coğrafyasının Olimpos dağ çayı, İran Horasan safranının altın ışıltısıyla buluşur. Kafeinsiz yapısıyla geceye sarkan uzun sohbetlerin imza çayı.",
    "sources": [
      "01_cay_katalogu.md",
      "EMA",
      "NIH/PubMed"
    ]
  },
  {
    "id": "blend-11",
    "code": "11",
    "machine_key": "11",
    "display_code": "11 · SD·TH",
    "signature_name": "Hafifle",
    "story_title": "Karkadeh Serini",
    "gate_id": "keyif-yapalim",
    "mood": "Üstümde ağırlık var",
    "qr_slug": "11-hafifle",
    "price_try": 135,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-27",
        "ratio_pct": 60
      },
      {
        "tea_id": "tea-28",
        "ratio_pct": 40
      }
    ],
    "taste_scores": {
      "govde": 3,
      "ferahlik": 5,
      "tatlilik": 2,
      "asidite_baharat": 5
    },
    "brew_temp_c": 95,
    "brew_time_min": 5,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 95,
        "time_min": 5,
        "tea_ids": [
          "tea-27",
          "tea-28"
        ],
        "note": "İnce kesim limon otu sapları ve hibiskus kaliksleri 95 °C'de 5 dakika eşzamanlı demlenir."
      }
    ],
    "brew_tech_note": "İki bitki de 95°C suyu sever; limon otunun lifli sapları 3-4 mm ince kesilerek hibiskus kaliksleriyle 5 dakikada eşzamanlı sitral ve antosiyanin salımına ulaşır.",
    "serve_modes": [
      "sicak",
      "buzlu"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "sifir",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "allergens": [],
    "filters": {
      "after_16_friendly": true,
      "pregnancy_friendly": false,
      "caution_note": "Hibiskus ACE inhibisyonu üzerinden tansiyonu hafifçe düşürebileceğinden tansiyon ilacı kullananlar veya düşük tansiyonu olanlar dikkatli olmalıdır; hayvan verileri ve yetersiz insan verisi nedeniyle gebelikte önerilmez."
    },
    "active_effect": "Hibiskus kalikslerindeki yoğun antosiyaninler ve organik asitler güçlü antioksidan ve keskin tazeleyici etki yaratırken, Tayland limon otundaki sitral aldehidi sindirim hafifliği ve ferah koku uyarımı sunar.",
    "sensory_feel": "Yakut kırmızısı rengiyle daha ilk yudumda damağı uyandırır; nar ekşisi canlılığının ardından serin ve kuru bir limon otu tazeliğiyle ağırlığı atar.",
    "short_story": "Hartum ve Kahire'nin sokak kahvelerinde tavla masalarını canlandıran yakut renkli karkadeh (SD), Tayland gece pazarlarının buharı tüten limon otu çayıyla (TH) buluşur. İki sıcak iklimin yemek sonrası tazelenme sırrı tek bardakta birleşir.",
    "story_20s": "Hartum ve Kahire'nin yakut renkli karkadeh'i, Tayland gece pazarlarının limon otu çayıyla buluşuyor. Nar ekşisi canlılığı ve temiz narenciye ferahlığı, sıcak ya da buzlu içimde kafeinsiz bir hafiflik sunuyor.",
    "card_summary": "Sudan karkadeh'inin yakut kırmızısı canlılığı, Tayland limon otunun temiz narenciye ferahlığıyla buluşur. Sıcak ya da buzlu içilebilen, kafeinsiz hafiflik.",
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ]
  },
  {
    "id": "blend-12",
    "code": "12",
    "machine_key": "12",
    "display_code": "12 · IN·TR",
    "signature_name": "Mayıs Hasadı",
    "story_title": "Mayıs Hasadı",
    "gate_id": "keyif-yapalim",
    "mood": "Kendimi ödüllendirmek istiyorum",
    "qr_slug": "12-mayis-hasadi",
    "price_try": 155,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-08",
        "ratio_pct": 85
      },
      {
        "tea_id": "tea-29",
        "ratio_pct": 15
      }
    ],
    "taste_scores": {
      "govde": 2,
      "ferahlik": 4,
      "tatlilik": 4,
      "asidite_baharat": 2
    },
    "brew_temp_c": 88,
    "brew_time_min": 3,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 88,
        "time_min": 3,
        "tea_ids": [
          "tea-08",
          "tea-29"
        ],
        "note": "Muscatel ve geraniol uçucularını korumak için 88 °C sabit sıcaklıkta tam 3 dakika demlenir."
      }
    ],
    "brew_tech_note": "Darjeeling'in misket üzümü (muscatel) notalarıyla Şam gülünün hassas geraniol uçucularını yakmamak için 88°C sabit sıcaklık ve tam 3 dakikalık demleme süresi uygulanır.",
    "serve_modes": [
      "sicak",
      "buzlu"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "orta",
    "caffeine_mg_min": 30,
    "caffeine_mg_max": 43,
    "allergens": [],
    "filters": {
      "after_16_friendly": false,
      "pregnancy_friendly": false,
      "caution_note": "Orta düzey kafein içerir (yaklaşık 30-45 mg); kafein hassasiyeti olanlar akşam saatlerinden kaçınmalı, gebelikte günlük 200 mg kafein sınırı gözetilmelidir."
    },
    "active_effect": "Darjeeling Second Flush'ın doğal linalool-geraniol terpenleri ve orta düzey kafeini, Isparta gülündeki sitronellol ve geraniol uçucularıyla aynı aromatik eksende buluşarak ağırlaştırmadan berrak ve keyifli bir uyanıklık verir.",
    "sensory_feel": "Misket üzümü ve taze pembe gül taç yapraklarının ince parfümü, öğleden sonra molasını özel bir kutlamaya çevirir.",
    "short_story": "Himalaya eteklerinin 'çayların şampanyası' diye anılan yaz hasadı Darjeeling'i (IN), Isparta'da mayıs şafağında imeceyle toplanan Anadolu Şam gülüyle (TR) buluşur. İki zarif hasat geleneği, gün ortasında kendine ayıracağın rafine bir mola yaratır.",
    "story_20s": "Himalaya eteklerinin yaz hasadı Darjeeling'i, mayıs şafağında imeceyle toplanan Isparta Şam gülüyle buluşuyor. Ortak çiçek notaları, öğleden sonra molasını ince ve ferah bir kutlamaya çeviriyor.",
    "card_summary": "Himalaya eteklerinin misket üzümü notalı Darjeeling'i, Isparta Şam gülünün zarif kokusuyla buluşur. Öğleden sonrayı kutlamaya çeviren ince bir klasik.",
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed",
      "ACOG/NHS"
    ]
  },
  {
    "id": "blend-13",
    "code": "13",
    "machine_key": "13",
    "display_code": "13 · JP·ZA·LK",
    "signature_name": "Günü Kapat",
    "story_title": "Akşam Ocağı",
    "gate_id": "biraz-durayim",
    "mood": "Yavaşlamak istiyorum",
    "qr_slug": "13-gunu-kapat",
    "price_try": 145,
    "featured_demo": true,
    "ingredients": [
      {
        "tea_id": "tea-23",
        "ratio_pct": 45
      },
      {
        "tea_id": "tea-17",
        "ratio_pct": 40
      },
      {
        "tea_id": "tea-20",
        "ratio_pct": 15
      }
    ],
    "taste_scores": {
      "govde": 4,
      "ferahlik": 1,
      "tatlilik": 5,
      "asidite_baharat": 3
    },
    "brew_temp_c": 95,
    "brew_time_min": 5,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 95,
        "time_min": 5,
        "tea_ids": [
          "tea-23",
          "tea-17",
          "tea-20"
        ],
        "note": "Kafeinsiz ve düşük tanenli üç bileşen 95 °C'de 5 dakika acılaşmadan demlenir."
      }
    ],
    "brew_tech_note": "Üç bileşen de kafeinsiz ve düşük tanenlidir; 95°C'de 5 dakika demlendiğinde acılaşma riski olmadan kavruk, tatlı ve yuvarlak bir gövde verir.",
    "serve_modes": [
      "sicak"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "sifir",
    "caffeine_mg_min": 0,
    "caffeine_mg_max": 0,
    "allergens": [
      "Karabuğday (Fagopyrum)"
    ],
    "filters": {
      "after_16_friendly": true,
      "pregnancy_friendly": true,
      "caution_note": "Kafeinsiz, glütensiz ve düşük kumarinli gerçek Seylan tarçınıyla ölçülü çay dozunda gebelik dostudur; ancak nadir görülen karabuğday (Fagopyrum) alerjisi olanlar tüketmemelidir."
    },
    "active_effect": "Sobacha'daki yüksek rutin bioflavonoidi, rooibostaki aspalatin antioksidanı ve düşük kumarinli Seylan tarçınındaki sinnamaldehit birleşerek uyku düzenini bozmadan sıcak, şekersiz bir akşam dengesi sunar.",
    "sensory_feel": "Fırından yeni çıkmış fındıklı kurabiye, doğal vanilya ve yumuşak tarçın kokusuyla günü telaşsız kapatan sıcacık bir akşam ritüeli bırakır.",
    "short_story": "Japonya'nın dağ sofralarında yemek sonrası paylaşılan kavrulmuş karabuğdayı (JP), Güney Afrika Cederberg dağlarının akşam çayı rooibos (ZA) ve Sri Lanka'nın ince kıvrılmış Seylan tarçınıyla (LK) buluşur. Üç kıtanın yavaşlama kültürü tek bir akşam fincanında toplanır.",
    "story_20s": "Japonya'nın kavrulmuş karabuğdayı, Güney Afrika Cederberg dağlarının rooibosu ve Sri Lanka'nın Seylan tarçını aynı akşam fincanında toplanıyor. Fındıklı kurabiye ve doğal vanilya sıcaklığı, kafeinsiz ve şekersiz bir kapanış sunuyor.",
    "card_summary": "Kavrulmuş Japon karabuğdayının kurabiye sıcaklığı, Güney Afrika rooibosu ve Seylan tarçınıyla yumuşar. Kafeinsiz, şekersiz ve geceye huzurla geçiş sağlayan bir kapanış.",
    "sources": [
      "01_cay_katalogu.md",
      "EFSA",
      "NIH/PubMed",
      "ACOG/NHS"
    ]
  },
  {
    "id": "blend-14",
    "code": "14",
    "machine_key": "14",
    "display_code": "14 · JP·IN",
    "signature_name": "Sakin Odak",
    "story_title": "Avlu Pirinci",
    "gate_id": "biraz-durayim",
    "mood": "Kahvesiz odaklanmam lazım",
    "qr_slug": "14-sakin-odak",
    "price_try": 140,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-09",
        "ratio_pct": 70
      },
      {
        "tea_id": "tea-30",
        "ratio_pct": 30
      }
    ],
    "taste_scores": {
      "govde": 3,
      "ferahlik": 3,
      "tatlilik": 3,
      "asidite_baharat": 3
    },
    "brew_temp_c": 82,
    "brew_time_min": 3,
    "brew_steps": [
      {
        "step": 1,
        "type": "bloom",
        "temp_c": 92,
        "time_min": 0.5,
        "tea_ids": [
          "tea-30"
        ],
        "note": "Otomatta Tulsi yaprakları 92 °C suyla kısa ön infüzyona alınır."
      },
      {
        "step": 2,
        "type": "steep",
        "temp_c": 80,
        "time_min": 2.5,
        "tea_ids": [
          "tea-09",
          "tea-30"
        ],
        "note": "Genmaicha'yı yakmamak için 80 °C suyla devam edilir; paket üründe 82 °C'de 3 dakikada dengelenir."
      }
    ],
    "brew_tech_note": "Sıcaklık çakışması vardır: Genmaicha 85°C üstünde acılaşırken Tulsi daha sıcak su sever; otomatta Tulsi'ye 92°C kısa ön infüzyon sonrası 80°C suyla Genmaicha eklenir, paket üründe ince kesim Tulsi ile 82°C'de 3 dakikada dengelenir.",
    "serve_modes": [
      "sicak"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "dusuk",
    "caffeine_mg_min": 11,
    "caffeine_mg_max": 18,
    "allergens": [],
    "filters": {
      "after_16_friendly": true,
      "pregnancy_friendly": false,
      "caution_note": "Düşük kafein içerir (yaklaşık 15-20 mg); Tulsi (Ocimum tenuiflorum) geleneksel literatürde ve hayvan çalışmalarında rahim uyarıcı etki riski taşıdığından gebelikte ve emzirme döneminde önerilmez."
    },
    "active_effect": "Genmaicha'daki düşük kafein ve L-teanin ikilisi kahvedeki ani dalgalanma olmadan sakin bir dikkat kurarken, Hint Tulsi'sindeki öjenol ve rosmarinik asit zihni yormayan baharatlı bir aromatik destek sağlar.",
    "sensory_feel": "Kavrulmuş esmer pirincin sıcak, toplayıcı aroması; tatlı fesleğen ve karanfil kıvılcımıyla birleşerek dağılan dikkati sakinçe masaya döndürür.",
    "short_story": "Japonya'nın her kesimden insanı aynı sofrada buluşturan 'halkın çayı' Genmaicha (JP), Hindistan'da ev avlularının merkezinde büyüyen Tulsi yapraklarıyla (IN) eşleşir. Doğu ve Güney Asya'nın gündelik dinginlik alışkanlıkları çalışma masasına taşınır.",
    "story_20s": "Japonya'nın kavrulmuş pirinçli çayı Genmaicha, Hindistan ev avlularının klasik bitkisi Tulsi'yle buluşuyor. Düşük kafeinli sıcak tahıl kokusu, fesleğen ve karanfil notalarıyla sakin bir öğleden sonra odağı destekliyor.",
    "card_summary": "Kavrulmuş pirinçli Japon Genmaicha'sı, Hint Tulsi'sinin fesleğen-karanfil aromasıyla dengelenir. Kahvesiz, düşük kafeinli ve dingin bir öğleden sonra odağı.",
    "sources": [
      "01_cay_katalogu.md",
      "NIH/PubMed"
    ]
  },
  {
    "id": "blend-15",
    "code": "15",
    "machine_key": "15",
    "display_code": "15 · EC·TH·TR",
    "signature_name": "Temiz Başlangıç",
    "story_title": "Şafak Çemberi",
    "gate_id": "kendime-geleyim",
    "mood": "Sabahı yakalamam lazım",
    "qr_slug": "15-temiz-baslangic",
    "price_try": 150,
    "featured_demo": false,
    "ingredients": [
      {
        "tea_id": "tea-11",
        "ratio_pct": 75
      },
      {
        "tea_id": "tea-28",
        "ratio_pct": 15
      },
      {
        "tea_id": "tea-21",
        "ratio_pct": 10
      }
    ],
    "taste_scores": {
      "govde": 3,
      "ferahlik": 5,
      "tatlilik": 3,
      "asidite_baharat": 3
    },
    "brew_temp_c": 92,
    "brew_time_min": 4.5,
    "brew_steps": [
      {
        "step": 1,
        "type": "steep",
        "temp_c": 92,
        "time_min": 4.5,
        "tea_ids": [
          "tea-11",
          "tea-28",
          "tea-21"
        ],
        "note": "Düşük tanenli guayusa, ince kesim limon otu ve portakal kabuğu 92 °C'de 4,5 dakika tek aşamada demlenir."
      }
    ],
    "brew_tech_note": "Guayusa yüksek sıcaklıkta bile tanen acılığı üretmeyen nadir kafeinli yapraklardandır; ince kesim limon otu ve kurutulmuş portakal şeridiyle 92°C'de 4,5 dakikada tek aşamada sorunsuz demlenir.",
    "serve_modes": [
      "sicak",
      "buzlu"
    ],
    "color_change": {
      "enabled": false,
      "note": ""
    },
    "caffeine_level": "yuksek",
    "caffeine_mg_min": 45,
    "caffeine_mg_max": 60,
    "allergens": [],
    "filters": {
      "after_16_friendly": false,
      "pregnancy_friendly": false,
      "caution_note": "Yüksek kafein içerir (yaklaşık 60-80 mg); kafein hassasiyeti, kalp ritim veya tansiyon sorunu olanlar ile gebelik ve emzirme dönemindekiler için uygun değildir."
    },
    "active_effect": "Amazon guayusa'sındaki yüksek doğal kafein, teobromin ve klorojenik asit keskin ama buruksuz bir sabah uyanışı sağlarken, limon otundaki sitral ve portakal kabuğundaki d-limonen koku yoluyla ferahlık hissini pekiştirir.",
    "sensory_feel": "Sıfır buruklukla kayıp giden temiz yeşil gövde, taze limon otu ve parlak portakal kokusuyla güne güneş açmış gibi bir başlangıç yaptırır.",
    "short_story": "Ekvador Amazonları'nda Kichwa ailelerinin gün doğmadan ateş başında rüyalarını paylaştığı guayusa çemberi (EC), Tayland sokaklarının limon otu (TH) ve Akdeniz bahçelerinin portakal kabuğuyla (TR) birleşir. Dünyanın en eski şafak ritüeli modern sabahlara taşınır.",
    "story_20s": "Ekvador Amazonları'nın şafak ritüeli guayusa, Tayland limon otu ve Anadolu portakal kabuğuyla bir araya geliyor. Burukluksuz yüksek kafein ve parlak narenciye tazeliği güne berrak bir başlangıç yapıyor.",
    "card_summary": "Ekvador Amazon guayusa'sının buruksuz yüksek kafeini, Tayland limon otu ve Anadolu portakalıyla parlar. Güne hafif, ferah ve güçlü bir başlangıç yapmak için.",
    "sources": [
      "01_cay_katalogu.md",
      "US FDA GRAS",
      "NIH/PubMed",
      "ACOG/NHS"
    ]
  }
];

// --- Hızlı Arama İndeksleri ---
export const TEAS_BY_ID = Object.fromEntries(TEAS.map((t) => [t.id, t]));
export const TEA_INDEX_BY_ID = Object.fromEntries(TEAS.map((t, idx) => [t.id, idx]));
export const BLENDS_BY_ID = Object.fromEntries(BLENDS.map((b) => [b.id, b]));
export const BLENDS_BY_CODE = Object.fromEntries(BLENDS.map((b) => [b.code, b]));
export const COUNTRIES_BY_CODE = Object.fromEntries(CONFIG.countries.map((c) => [c.code, c]));
export const GATES = [...CONFIG.gates].sort((a, b) => a.order - b.order);

// --- 101-999 Çakışmasız Deterministik Kombinasyon Tabloları ---
// 1) 101-535 (435 kod): 30 kökenden tüm 2'li kombinasyonlar C(30,2) = 435 (birebir, sıfır çakışma)
// 2) 536-999 (464 kod): compatible_with grafiğindeki tüm bağlı/uyumlu 3'lü kombinasyonlar (459 bağlı üçlü + en uyumlu 5 düşük sıcaklık farkı üçlüsü = 464)

const PAIR_LIST = [];
const PAIR_KEY_TO_CODE = new Map();

for (let i = 0; i < TEAS.length; i++) {
  for (let j = i + 1; j < TEAS.length; j++) {
    const codeNum = 101 + PAIR_LIST.length;
    const codeStr = String(codeNum);
    PAIR_LIST.push([i, j]);
    PAIR_KEY_TO_CODE.set(`${i}-${j}`, codeStr);
  }
}

const COMP_SETS = TEAS.map(
  (t) => new Set((t.compatible_with || []).map((cid) => TEA_INDEX_BY_ID[cid]).filter((v) => v !== undefined))
);

function scoreTripleIndices(i, j, k) {
  const d_ij = (COMP_SETS[i].has(j) ? 1 : 0) + (COMP_SETS[j].has(i) ? 1 : 0);
  const d_ik = (COMP_SETS[i].has(k) ? 1 : 0) + (COMP_SETS[k].has(i) ? 1 : 0);
  const d_jk = (COMP_SETS[j].has(k) ? 1 : 0) + (COMP_SETS[k].has(j) ? 1 : 0);
  const undirectedEdges = (d_ij > 0 ? 1 : 0) + (d_ik > 0 ? 1 : 0) + (d_jk > 0 ? 1 : 0);
  const directedLinks = d_ij + d_ik + d_jk;
  const temps = [TEAS[i].brew_temp_c, TEAS[j].brew_temp_c, TEAS[k].brew_temp_c];
  const tempSpan = Math.max(...temps) - Math.min(...temps);
  return { undirectedEdges, directedLinks, tempSpan };
}

const ALL_CANDIDATE_TRIPLES = [];
for (let i = 0; i < TEAS.length; i++) {
  for (let j = i + 1; j < TEAS.length; j++) {
    for (let k = j + 1; k < TEAS.length; k++) {
      const sc = scoreTripleIndices(i, j, k);
      if (sc.undirectedEdges >= 2) {
        ALL_CANDIDATE_TRIPLES.push({
          indices: [i, j, k],
          edges: sc.undirectedEdges,
          directed: sc.directedLinks,
          tempSpan: sc.tempSpan
        });
      }
    }
  }
}

ALL_CANDIDATE_TRIPLES.sort((a, b) => {
  if (b.edges !== a.edges) return b.edges - a.edges;
  if (b.directed !== a.directed) return b.directed - a.directed;
  if (a.tempSpan !== b.tempSpan) return a.tempSpan - b.tempSpan;
  if (a.indices[0] !== b.indices[0]) return a.indices[0] - b.indices[0];
  if (a.indices[1] !== b.indices[1]) return a.indices[1] - b.indices[1];
  return a.indices[2] - b.indices[2];
});

// Yalnızca bağlı uyumlu üçlüleri (edges >= 2, toplam 459 adet) ve kalan 5 slotta çift yönlü + en düşük sıcaklık farkı olan 5 uyumlu üçlüyü (toplam 464) 536-999 aralığına ata
const APPROVED_TRIPLES = ALL_CANDIDATE_TRIPLES.slice(0, 464);
const TRIPLE_LIST = APPROVED_TRIPLES.map((item) => item.indices);
const TRIPLE_KEY_TO_CODE = new Map();
TRIPLE_LIST.forEach((triple, idx) => {
  const codeStr = String(536 + idx);
  TRIPLE_KEY_TO_CODE.set(`${triple[0]}-${triple[1]}-${triple[2]}`, codeStr);
});

export const CODE_ENGINE_STATS = {
  pairCount: PAIR_LIST.length,
  pairRange: [101, 100 + PAIR_LIST.length],
  tripleCount: TRIPLE_LIST.length,
  tripleRange: [536, 535 + TRIPLE_LIST.length],
  connectedTriplesCovered: APPROVED_TRIPLES.filter((t) => t.edges >= 2).length
};

// Hazır 15 harmanın bileşen kümesi anahtarı -> hazır harman eşleşmesi
const PRESET_COMBO_MAP = new Map();
BLENDS.forEach((blend) => {
  const sortedIdx = blend.ingredients
    .map((ing) => TEA_INDEX_BY_ID[ing.tea_id])
    .sort((a, b) => a - b);
  PRESET_COMBO_MAP.set(sortedIdx.join("-"), blend);
});

/**
 * Seçilen çaylar için dozaj ağırlıklı dengeli varsayılan yüzdeleri (% toplamı = 100, 5'in katları) üretir.
 */
export function computeDefaultRatios(teas) {
  if (!teas || teas.length === 0) return [];
  if (teas.length === 1) return [100];

  const weights = teas.map((t) => {
    const baseDose = Math.max(0.3, Number(t.dose_g_per_200ml) || 2.0);
    const catBoost = t.category === "gercek_cay" || t.category === "kafeinli_botanik" ? 1.25 : 1.0;
    return baseDose * catBoost;
  });
  const totalW = weights.reduce((acc, w) => acc + w, 0);
  let rawPcts = weights.map((w) => Math.max(5, Math.round((w / totalW) * 20) * 5));

  // Safran gibi çok düşük gramajlı (<= 0.3g) bileşenleri dengeli tut
  teas.forEach((t, idx) => {
    if ((Number(t.dose_g_per_200ml) || 2.0) <= 0.3) {
      rawPcts[idx] = 5;
    }
  });

  let sum = rawPcts.reduce((a, b) => a + b, 0);
  // En yüksek ağırlıklı bileşen üzerinden toplamı tam 100'e sabitle
  let maxIdx = 0;
  for (let i = 1; i < weights.length; i++) {
    if (weights[i] > weights[maxIdx]) maxIdx = i;
  }
  rawPcts[maxIdx] += 100 - sum;
  if (rawPcts[maxIdx] < 5) {
    const equal = teas.length === 2 ? [55, 45] : [45, 35, 20];
    return equal;
  }
  return rawPcts;
}

function classifyCaffeine(mgMax, mgAvg) {
  if (mgMax <= 2) return "sifir";
  if (mgAvg <= 20) return "dusuk";
  if (mgAvg <= 45) return "orta";
  return "yuksek";
}

/**
 * 2 veya 3 tekli çay ID'sinden deterministik kod (101-999 veya yerel reçete için null) ve tam demleme profili üretir.
 */
export function buildCustomRecipe(teaIds, customRatios = null, customTitle = "") {
  const uniqueIds = [...new Set(teaIds)].filter((id) => TEAS_BY_ID[id]);
  if (uniqueIds.length < 2 || uniqueIds.length > 3) {
    return null;
  }

  // Kanonik sıralama (tea-01 .. tea-30 indeksine göre)
  const canonicalIds = [...uniqueIds].sort((a, b) => TEA_INDEX_BY_ID[a] - TEA_INDEX_BY_ID[b]);
  const indices = canonicalIds.map((id) => TEA_INDEX_BY_ID[id]);
  const key = indices.join("-");

  let code = null;
  let isLocalOnly = false;
  if (indices.length === 2) {
    code = PAIR_KEY_TO_CODE.get(key) || null;
  } else if (indices.length === 3) {
    code = TRIPLE_KEY_TO_CODE.get(key) || null;
    if (!code) {
      isLocalOnly = true;
    }
  }

  // Kullanıcının verdiği oranlar varsa kanonik sıraya eşle, yoksa deterministik varsayılan oranları kullan
  const teas = canonicalIds.map((id) => TEAS_BY_ID[id]);
  let ratios = null;
  if (Array.isArray(customRatios) && customRatios.length === uniqueIds.length) {
    const ratioById = Object.fromEntries(uniqueIds.map((id, i) => [id, Number(customRatios[i]) || 0]));
    const mapped = canonicalIds.map((id) => ratioById[id]);
    const rSum = mapped.reduce((a, b) => a + b, 0);
    if (rSum === 100 && mapped.every((v) => v >= 2)) {
      ratios = mapped;
    }
  }
  if (!ratios) {
    ratios = computeDefaultRatios(teas);
  }

  // Demleme mühendisliği: Hassas yeşil/beyaz yaprak koruması (<=82 °C yaprak varsa haşlanmayı önle)
  const weightedTemp = teas.reduce((acc, t, i) => acc + t.brew_temp_c * (ratios[i] / 100), 0);
  const minLeafTemp = Math.min(...teas.map((t) => t.brew_temp_c));
  const maxLeafTemp = Math.max(...teas.map((t) => t.brew_temp_c));
  const tempConflict = maxLeafTemp - minLeafTemp >= 10;

  let brewTempC = Math.round(weightedTemp);
  if (minLeafTemp <= 80 && brewTempC > minLeafTemp + 4) {
    brewTempC = minLeafTemp + 3;
  } else if (minLeafTemp <= 85 && brewTempC > minLeafTemp + 5) {
    brewTempC = minLeafTemp + 4;
  }

  const weightedTime = teas.reduce((acc, t, i) => acc + t.brew_time_min * (ratios[i] / 100), 0);
  const brewTimeMin = Math.max(1.5, Math.round(weightedTime * 2) / 2);

  // Kafein ve tat puanları
  const cafMin = Math.round(teas.reduce((acc, t, i) => acc + (t.caffeine_mg_min || 0) * (ratios[i] / 100), 0));
  const cafMax = Math.round(teas.reduce((acc, t, i) => acc + (t.caffeine_mg_max || 0) * (ratios[i] / 100), 0));
  const cafAvg = (cafMin + cafMax) / 2;
  const caffeineLevel = classifyCaffeine(cafMax, cafAvg);

  const tasteScores = {
    govde: Math.min(5, Math.max(1, Math.round(teas.reduce((a, t, i) => a + t.taste_scores.govde * (ratios[i] / 100), 0)))),
    ferahlik: Math.min(5, Math.max(1, Math.round(teas.reduce((a, t, i) => a + t.taste_scores.ferahlik * (ratios[i] / 100), 0)))),
    tatlilik: Math.min(5, Math.max(1, Math.round(teas.reduce((a, t, i) => a + t.taste_scores.tatlilik * (ratios[i] / 100), 0)))),
    asidite_baharat: Math.min(5, Math.max(1, Math.round(teas.reduce((a, t, i) => a + t.taste_scores.asidite_baharat * (ratios[i] / 100), 0))))
  };

  // Oran sırasına göre ülke kodları (tekrarsız)
  const orderedWithRatio = teas
    .map((t, idx) => ({ tea: t, ratio: ratios[idx] }))
    .sort((a, b) => b.ratio - a.ratio);

  const countryCodes = [];
  orderedWithRatio.forEach(({ tea }) => {
    if (!countryCodes.includes(tea.country_code)) {
      countryCodes.push(tea.country_code);
    }
  });

  const displayCode = code
    ? `${code} · ${countryCodes.join("·")}`
    : `ÖZEL · ${countryCodes.join("·")}`;

  const after16Friendly = cafMax <= 25 && teas.every((t) => t.after_16_friendly || (t.caffeine_mg_max || 0) <= 30);
  const pregnancyFriendly = teas.every((t) => t.pregnancy_friendly);
  const allergens = [...new Set(teas.flatMap((t) => t.allergens || []))];
  const cautionParts = [...new Set(teas.map((t) => t.caution_note).filter(Boolean))];

  // İki aşamalı demleme adımları (sıcaklık farkı >= 10 °C ise otomatta iki aşamalı ekstraksiyon)
  let brewSteps = [];
  if (tempConflict) {
    const highTeas = teas.filter((t) => t.brew_temp_c >= minLeafTemp + 8);
    const lowTeas = teas.filter((t) => t.brew_temp_c < minLeafTemp + 8);
    const highTemp = Math.min(95, Math.round(highTeas.reduce((a, t) => a + t.brew_temp_c, 0) / highTeas.length));
    const preTime = Math.max(1, Math.round((brewTimeMin * 0.4) * 2) / 2);
    const mainTime = Math.max(1.5, Math.round((brewTimeMin - preTime) * 2) / 2);
    brewSteps = [
      {
        step: 1,
        type: "bloom",
        temp_c: highTemp,
        time_min: preTime,
        tea_ids: highTeas.map((t) => t.id),
        note: `${highTeas.map((t) => t.name).join(" ve ")} ${highTemp} °C suyla ön ekstraksiyona alınır.`
      },
      {
        step: 2,
        type: "steep",
        temp_c: minLeafTemp + 2,
        time_min: mainTime,
        tea_ids: teas.map((t) => t.id),
        note: `Su ${minLeafTemp + 2} °C seviyesine dengelenip ${lowTeas.map((t) => t.name).join(" ve ")} eklenerek demleme tamamlanır.`
      }
    ];
  } else {
    brewSteps = [
      {
        step: 1,
        type: "steep",
        temp_c: brewTempC,
        time_min: brewTimeMin,
        tea_ids: teas.map((t) => t.id),
        note: `${teas.map((t) => t.name).join(", ")} tek haznede ${brewTempC} °C suda ${String(brewTimeMin).replace(".", ",")} dakika demlenir.`
      }
    ];
  }

  const hasPurpleTea = canonicalIds.includes("tea-06");
  const hasAcidicTrigger = canonicalIds.some((id) => ["tea-16", "tea-22", "tea-27"].includes(id));

  const cleanTitle = (customTitle || "").trim();
  const autoName = `${orderedWithRatio[0].tea.name.split(" (")[0]} & ${orderedWithRatio[1].tea.name.split(" (")[0]}`;

  const shortStory = teas
    .map((t) => `${COUNTRIES_BY_CODE[t.country_code]?.name_tr || t.country_code} kökenli ${t.name.split(" (")[0]}`)
    .join(", ") + " bir Agoralı reçetesinde aynı demlikte buluşuyor.";

  const matchedPreset = PRESET_COMBO_MAP.get(key) || null;

  return {
    id: code ? `custom-${code}` : `custom-local-${key}`,
    is_custom: true,
    is_local_only: isLocalOnly,
    local_only_notice: isLocalOnly
      ? "Yerel özel reçete: Otomat kodu için 2 köken veya uyumlu üçlü seç."
      : "",
    matched_preset: matchedPreset
      ? { code: matchedPreset.code, signature_name: matchedPreset.signature_name, display_code: matchedPreset.display_code }
      : null,
    code: code,
    machine_key: code,
    display_code: displayCode,
    signature_name: cleanTitle || "Agoralı Özel Dem",
    story_title: autoName,
    mood: "Kendi kurduğun dünya harmanı",
    price_try: teas.length === 3 ? 155 : 145,
    ingredients: teas.map((t, i) => ({
      tea_id: t.id,
      ratio_pct: ratios[i]
    })),
    country_codes: countryCodes,
    taste_scores: tasteScores,
    brew_temp_c: brewTempC,
    brew_time_min: brewTimeMin,
    brew_steps: brewSteps,
    brew_tech_note: tempConflict
      ? `Farklı demleme sıcaklığı isteyen yapraklar için otomatta iki aşamalı (${brewSteps[0].temp_c} °C -> ${brewSteps[1].temp_c} °C), evde ise ${brewTempC} °C dengeli demleme uygulanır.`
      : `Seçilen kökenlerin sıcaklık profilleri uyumludur; ${brewTempC} °C sabit suyla acılaşmadan tam aroma verir.`,
    serve_modes: cafMax === 0 || tasteScores.ferahlik >= 4 ? ["sicak", "buzlu"] : ["sicak"],
    color_change: {
      enabled: hasPurpleTea && hasAcidicTrigger,
      note:
        hasPurpleTea && hasAcidicTrigger
          ? "Kenya mor çayındaki antosiyaninler, eşlik eden doğal meyve asidiyle bardakta menekşeden yakut pembesine döner."
          : ""
    },
    caffeine_level: caffeineLevel,
    caffeine_mg_min: cafMin,
    caffeine_mg_max: cafMax,
    allergens,
    filters: {
      after_16_friendly: after16Friendly,
      pregnancy_friendly: pregnancyFriendly,
      caution_note: cautionParts.join(" ")
    },
    active_effect: teas.map((t) => `${t.name.split(" (")[0]}: ${t.taste_notes.slice(0, 2).join(", ")}`).join(" · "),
    sensory_feel: `${teas.flatMap((t) => t.taste_notes.slice(0, 2)).join(", ")} katmanlarıyla kendi damak dengene göre kurgulanmış kişisel fincan.`,
    short_story: shortStory,
    story_20s: `${shortStory} Seçtiğin yaprakların ideal sıcaklık dengesi ${brewTempC} °C olarak hesaplandı.`,
    card_summary: `${teas.map((t, i) => `%${ratios[i]} ${t.name.split(" (")[0]}`).join(" + ")} oranıyla kurgulanan kişisel Agoralı reçetesi.`,
    sources: [...new Set(teas.flatMap((t) => t.sources || []))]
  };
}

/**
 * Otomat veya URL üzerinden gelen herhangi bir sayısal kodu ("01"-"15" veya "101"-"999") çözümler.
 */
export function resolveCode(rawCode) {
  const cleaned = String(rawCode || "").trim();
  if (!/^\d{1,3}$/.test(cleaned)) {
    return { ok: false, reason: "format", message: "Yalnızca 0-9 rakamlardan oluşan bir Dem Kodu gir." };
  }

  // 1 veya 2 haneli hazır harman kontrolü (yalnızca "01"-"15" veya URL'den "1"-"15" normalize)
  if (cleaned.length <= 2) {
    const padded = cleaned.padStart(2, "0");
    if (padded === "00") {
      return { ok: false, reason: "reset", message: "Ekran sıfırlandı." };
    }
    const preset = BLENDS_BY_CODE[padded];
    if (preset) {
      return { ok: true, kind: "preset", code: padded, item: enrichPresetBlend(preset) };
    }
    return {
      ok: false,
      reason: "not_found_2digit",
      code: padded,
      message: `${padded} numaralı hazır harman yok. Hazır harmanlar: 01-15 · Özel harmanlar: 101-999.`
    };
  }

  // 3 haneli özel harman kontrolü (101-999)
  const num = Number(cleaned);
  if (num < 101 || num > 999) {
    return {
      ok: false,
      reason: "out_of_range",
      code: cleaned,
      message: `${cleaned} geçerli bir Dem Kodu değil. Hazır harmanlar: 01-15 · Özel harmanlar: 101-999.`
    };
  }

  // Kullanıcının bu cihazda kaydettiği özel isim/oran varsa onu yükle, yoksa deterministik tablodan birebir çöz
  const savedCustom = loadSavedCustomByCode(cleaned);
  if (num >= 101 && num <= 535) {
    const pair = PAIR_LIST[num - 101];
    if (!pair) {
      return { ok: false, reason: "unmapped", code: cleaned, message: `${cleaned} kodu çözümlenemedi.` };
    }
    const teaIds = pair.map((idx) => TEAS[idx].id);
    const recipe = buildCustomRecipe(
      teaIds,
      savedCustom?.ratios || null,
      savedCustom?.title || ""
    );
    return { ok: true, kind: "custom_pair", code: cleaned, item: recipe };
  }

  const tripleIndex = num - 536;
  const triple = TRIPLE_LIST[tripleIndex];
  if (!triple) {
    return {
      ok: false,
      reason: "unmapped_triple",
      code: cleaned,
      message: `${cleaned} numaralı özel reçete kayıtlı değil. 101-535 ikili veya onaylı 536-999 üçlü kod gir.`
    };
  }
  const teaIds = triple.map((idx) => TEAS[idx].id);
  const recipe = buildCustomRecipe(
    teaIds,
    savedCustom?.ratios || null,
    savedCustom?.title || ""
  );
  return { ok: true, kind: "custom_triple", code: cleaned, item: recipe };
}

/**
 * Hazır harmana ülke kodları listesini ekler.
 */
export function enrichPresetBlend(blend) {
  if (!blend) return null;
  const countryCodes = [];
  blend.ingredients.forEach((ing) => {
    const tea = TEAS_BY_ID[ing.tea_id];
    if (tea && !countryCodes.includes(tea.country_code)) {
      countryCodes.push(tea.country_code);
    }
  });
  return {
    ...blend,
    is_custom: false,
    is_local_only: false,
    country_codes: countryCodes
  };
}

// --- Yerel Saklama (Dünya Haritam Pasaportu & Kişisel Harmanlar) ---
const STORAGE_KEYS = {
  countries: "agora_passport_countries_v1",
  customs: "agora_saved_customs_v1",
  themeOverride: "agora_evening_override_v1"
};

export function getDiscoveredCountries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.countries);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((c) => COUNTRIES_BY_CODE[c]) : [];
  } catch {
    return [];
  }
}

export function markCountriesDiscovered(codes = []) {
  const current = new Set(getDiscoveredCountries());
  codes.forEach((c) => {
    if (COUNTRIES_BY_CODE[c]) current.add(c);
  });
  const next = [...current];
  try {
    localStorage.setItem(STORAGE_KEYS.countries, JSON.stringify(next));
  } catch {
    // Gizli sekme veya depolama kapalıysa sessizce devam et
  }
  return next;
}

export function resetDiscoveredCountries() {
  try {
    localStorage.removeItem(STORAGE_KEYS.countries);
  } catch {
    // ignore
  }
  return [];
}

export function saveCustomBlendMeta(code, teaIds, ratios, title) {
  if (!code) return;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.customs);
    const map = raw ? JSON.parse(raw) : {};
    map[code] = {
      code,
      teaIds,
      ratios,
      title: (title || "").trim(),
      updatedAt: Date.now()
    };
    localStorage.setItem(STORAGE_KEYS.customs, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function loadSavedCustomByCode(code) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.customs);
    if (!raw) return null;
    const map = JSON.parse(raw);
    return map[code] || null;
  } catch {
    return null;
  }
}

export function formatMinutesTr(minVal) {
  const str = String(minVal).replace(".", ",");
  return `${str} dk`;
}

export function isNaturalEveningHour() {
  const h = new Date().getHours();
  return h >= 16 || h < 5;
}
