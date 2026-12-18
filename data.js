/* ==========================================================================
   Allen & Josh — Saturday Noon-to-Night Taipei Trip Data
   Everything is flexible and optional!
   - Sleep-in WhatsApp meetup anywhere in Taipei
   - Sunny NTU YouBike campus cruise (with Josh photo!)
   - 5 Old-School Ice Cream spots (near Ximen & NTU)
   - 5 Flaky Scallion Pancakes (near NTU & Ximen)
   - 5 Quality INDOOR Crispy Stinky Tofu shops (near NTU, Ximen & Ningxia)
   - Ningxia Night Market dinner anchor
   - Optional First-Timer Foot Soak (w/ YouTube 49:30 ref)
   ========================================================================== */

window.SAT_TRIP_DATA = {
  friendName: "Josh",
  hostName: "Allen",

  ningxiaAnchor: {
    id: "gd-ningxia",
    area: "Datong · 大同寧夏夜市",
    name: "Ningxia Night Market (Your Saturday Dinner Pick!)",
    nameZh: "寧夏夜市（Josh 欽點週六晚餐主場！）",
    image: "./images/gd-ningxia.jpg",
    badgeTop: "🏮 Josh's Dinner Pick · 晚餐主場",
    badgeStyle: "pill-anchor",
    categoryLabel: "Taipei's #1 Foodie Night Market",
    categoryLabelZh: "台北美食家首選夜市",
    hours: {
      en: "Sat 17:00–00:00 (Sweet spot: arrive ~18:00–18:30 before peak crowds!)",
      zh: "週六 17:00–00:00（18:00–18:30 抵達人潮剛剛好！）"
    },
    wait: {
      en: "10–15 min at Michelin Bib Gourmand stalls (Liu Yu Zi taro balls); 5 min elsewhere.",
      zh: "必比登名攤（劉芋仔蛋黃芋餅）約排 10–15 分，一般攤位約 5 分鐘。"
    },
    address: {
      en: "Ningxia Rd, Datong Dist. (Steps from Maji Stinky Tofu at No. 80 Ningxia Rd!)",
      zh: "台北市大同區寧夏路（超順路：台北最美室內「瑪吉臭豆腐」就在寧夏路 80 號！）"
    },
    budget: {
      en: "NT$250–450 (US$8–14) for a multi-stall grazing feast.",
      zh: "一路掃街吃下來約 NT$250–450（約 8–14 美元）。"
    },
    tip: {
      en: "Umbrella-friendly and compact! Bonus synergy: Maji Plant-Café Stinky Tofu (#1 on our indoor list below) is literally on Ningxia Rd right next to the market!",
      zh: "動線集中、撐傘也好逛！超神順路彩蛋：下面優質室內臭豆腐第一名「瑪吉臭豆腐」就在寧夏路 80 號旁邊！"
    },
    mapQuery: "Ningxia Night Market Taipei",
    sentences: [
      {
        en: "Compact, 100% food-focused, and the night market Taipei locals actually take out-of-town friends to.",
        zh: "不賣衣服雜貨、100% 專注在吃——這是台北在地人帶朋友體驗夜市的第一名。"
      },
      {
        en: "Graze on Michelin Bib Gourmand fried taro balls, crispy oyster omelets, papaya milk, and warm peanut mochi shaved ice.",
        zh: "可以一路掃街劉芋仔蛋黃芋餅、圓環邊蚵仔煎、木瓜牛奶與燒麻糬冰。"
      }
    ]
  },

  iceCreamList: [
    {
      id: "ice-yongfu",
      group: "iceCream",
      anchor: true,
      area: "Ximen · 西門步行 5 分",
      name: "1. Yong Fu Old-School Ice Cream (Since 1945) ★",
      nameZh: "永富冰淇淋（1945 經典老字號叭噗・Josh 原選！）",
      image: "./images/xm-yongfu.jpg",
      badgeTop: "★ Josh's Pick · 經典原選",
      badgeStyle: "pill-anchor",
      categoryLabel: "Ximen · 3rd-Gen Ba-Bu Ice Cream",
      categoryLabelZh: "西門町 · 80 年傳統叭噗",
      hours: {
        en: "Sat 10:00–22:00 (Open daily)",
        zh: "週六 10:00–22:00（天天營業）"
      },
      wait: {
        en: "3–8 min (super fast scooping, curbside/quick stop).",
        zh: "約 3–8 分鐘（挖冰結帳超快）。"
      },
      address: {
        en: "No. 68, Sec. 2, Guiyang St, Wanhua Dist. (5 min walk from MRT Ximen Exit 1)",
        zh: "台北市萬華區貴陽街二段 68 號（捷運西門站 1 號出口步行 5 分鐘）"
      },
      budget: {
        en: "NT$60 (US$2) for 3 scoops of your choice!",
        zh: "任選 3 球只要 NT$60（約 2 美元）！"
      },
      tip: {
        en: "Must-try trio: Taro (芋頭), Dried Longan (桂圓), and Plum (李梅) or Passionfruit — light, clean, fruity, and zero heaviness!",
        zh: "必點黃金三球：芋頭（吃得到真芋香）、桂圓（有果肉香氣）＋李梅或百香果，綿密清爽不甜膩！"
      },
      mapQuery: "永富冰淇淋 台北市萬華區貴陽街二段68號",
      sentences: [
        {
          en: "Your original pick! Family-run for 80+ years, scooping nostalgic Taiwanese 'ba-bu' ice cream that's lighter and fruitier than Western gelato.",
          zh: "你原本勾選的經典名店！傳承三代超過 80 年，堅持古法少油少乳化劑，比歐美冰淇淋更清爽順口。"
        },
        {
          en: "Fixed lineup of 9 timeless flavors—super easy 10-minute stroll right past The Red House near your hotel.",
          zh: "經典 9 種懷舊口味百吃不膩，就在你西門飯店與紅樓旁邊散步 5 分鐘！"
        }
      ]
    },
    {
      id: "ice-snowking",
      group: "iceCream",
      area: "Ximen · 西門步行 6 分",
      name: "2. Snow King Ice Cream (Since 1947 · 73 Wild Flavors!)",
      nameZh: "雪王冰淇淋（1947 西門老字號・73 種手工口味＋室內座位）",
      image: "./images/ice-snowking.jpg",
      badgeTop: "❄️ Clean 2F Indoor · 73 口味",
      badgeStyle: "pill-indoor",
      categoryLabel: "Ximen / Zhongshan Hall · Indoor Parlor",
      categoryLabelZh: "西門中山堂旁 · 2 樓明亮內用",
      hours: {
        en: "Sat 12:00–20:00",
        zh: "週六 12:00–20:00"
      },
      wait: {
        en: "5–10 min (bright, clean 2nd-floor retro seating overlooking the street).",
        zh: "約 5–10 分鐘（2 樓室內有冷氣與懷舊窗邊座位）。"
      },
      address: {
        en: "2F, No. 65, Sec. 1, Wuchang St, Zhongzheng Dist. (6 min walk from Ximen Exit 5)",
        zh: "台北市中正區武昌街一段 65 號 2 樓（西門站 5 號出口步行 6 分鐘）"
      },
      budget: {
        en: "NT$95–180 (US$3–5.50) per generous scoop.",
        zh: "每球約 NT$95–180（手工真材實料大球）。"
      },
      tip: {
        en: "Pair one classic scoop (Taro, Watermelon, Oolong Tea) with a wild Taiwan dare scoop (Taiwan Beer, Pork Floss, or Sesame Oil Chicken)!",
        zh: "超推點一球經典（芋頭／西瓜／烏龍茶）再一起挑戰一球獵奇口味（台灣啤酒、肉鬆、麻油雞或豬腳！）"
      },
      mapQuery: "雪王冰淇淋 台北市中正區武昌街一段65號2樓",
      sentences: [
        {
          en: "Taipei's most eccentric 1947 handmade ice cream institution—right next to Ximending with a cozy air-conditioned 2F parlor.",
          zh: "1947 年創立的台北傳奇手工冰淇淋，就在西門町與中山堂旁邊，二樓坐著吹冷氣吃冰超舒服。"
        },
        {
          en: "Home to 73 handmade flavors ranging from sublime fresh Taiwanese fruit and tea to legendary savory dares!",
          zh: "坐擁 73 種全手工口味，從超濃水果茶香到驚掉下巴的鹹味酒香應有盡有！"
        }
      ]
    },
    {
      id: "ice-ntufarm",
      group: "iceCream",
      area: "NTU Campus · 台大校園內",
      name: "3. NTU Farm Ice Cream & Dairy Shop (Right on Campus!)",
      nameZh: "臺大農場農產品展示中心（台大校園三明治冰淇淋＆鮮奶）",
      image: "./images/ice-ntufarm.jpg",
      badgeTop: "🚲 On NTU YouBike Route!",
      badgeStyle: "pill-indoor",
      categoryLabel: "Inside NTU · Nostalgic Campus Treats",
      categoryLabelZh: "台大舟山路 · 校園懷舊冰品",
      hours: {
        en: "Sat & Sun 09:00–19:00",
        zh: "週六、週日 09:00–19:00"
      },
      wait: {
        en: "0–5 min (quick grab-and-enjoy right under the campus trees!).",
        zh: "幾乎免排隊 0–5 分鐘（買完直接在椰林樹蔭下享用！）。"
      },
      address: {
        en: "No. 1, Sec. 4, Roosevelt Rd (Zhoushan Rd inside NTU, 3 min from Gongguan Exit 2)",
        zh: "台北市大安區羅斯福路四段 1 號（台大舟山路鹿鳴廣場斜對面，公館站 2 號出口走 3 分）"
      },
      budget: {
        en: "NT$25–50 (US$0.80–1.60) — unbeatable campus nostalgia prices!",
        zh: "只要 NT$25–50（銅板校園懷舊價！）。"
      },
      tip: {
        en: "Zero detour if we do the sunny NTU YouBike loop! Grab their crisp wafer ice cream sandwich (三明治冰淇淋) or fresh milk ice cream cup!",
        zh: "如果晴天騎台大 YouBike 剛好經過！必買脆餅三明治冰淇淋、原味鮮奶杯冰與超搶手台大鮮乳！"
      },
      mapQuery: "臺大農場農產品展示中心 舟山路",
      sentences: [
        {
          en: "NTU's own beloved university farm shop right inside campus—guaranteed to bring back classic Gongguan nostalgia for Josh!",
          zh: "就在台大校總區舟山路上的校園農產品福利社，濃濃台大人青春回憶瞬間湧上心頭！"
        },
        {
          en: "Famous for old-school Taiwanese wafer ice cream sandwiches, clean milk-ice cups, red-bean popsicles, and small-batch campus milk.",
          zh: "招牌三明治冰淇淋、清爽牛奶杯裝冰淇淋與古早味枝仔冰都超受歡迎，甜度恰到好處。"
        }
      ]
    },
    {
      id: "ice-taiyi",
      group: "iceCream",
      area: "NTU · 台大對面步行 4 分",
      name: "4. Tai-Yi Milk King (Since 1956 · Across from NTU)",
      nameZh: "臺一牛奶大王（1956 台大對面老字號冰店・室內座位多）",
      image: "./images/ntu-taiyi.jpg",
      badgeTop: "🎓 NTU Icon Since 1956",
      badgeStyle: "pill-area",
      categoryLabel: "NTU / Gongguan · Classic Shaved Ice",
      categoryLabelZh: "台大新生南路 · 經典懷舊冰店",
      hours: {
        en: "Sat & Sun 11:00–23:00 (Open daily)",
        zh: "週六、週日 11:00–23:00（天天營業）"
      },
      wait: {
        en: "5–15 min (generous indoor seating and fast counter scooping).",
        zh: "約 5–15 分鐘（室內座位多、出冰超快）。"
      },
      address: {
        en: "No. 82, Sec. 3, Xinsheng S. Rd, Daan Dist. (Directly across from NTU Gym)",
        zh: "台北市大安區新生南路三段 82 號（台大綜合體育館正對面，公館站 3 號出口走 4 分）"
      },
      budget: {
        en: "NT$85–130 (US$2.70–4) · Great to share a bowl!",
        zh: "約 NT$85–130（份量紮實，兩個人分一碗也超滿足！）。"
      },
      tip: {
        en: "Get the classic Red Bean Condensed-Milk Shaved Ice (紅豆牛奶冰) with taro balls, OR warm sesame tangyuan in sweet fermented rice soup if it's cool out!",
        zh: "招牌紅豆牛奶冰加芋圓超經典；如果週六有點涼，來碗熱呼呼酒釀加蛋芝麻湯圓也很神！"
      },
      mapQuery: "臺一牛奶大王 台北市大安區新生南路三段82號",
      sentences: [
        {
          en: "Standing directly across from NTU since 1956—one glance at that vintage red sign will unlock old neighborhood memories!",
          zh: "1956 年就矗立在台大側門對面的傳奇老冰店，看到招牌一定馬上勾起以前住台大附近的回憶！"
        },
        {
          en: "Right across the crosswalk from our NTU YouBike return dock—zero effort to sit down, cool off, and catch up.",
          zh: "逛完台大校園過個馬路就到，坐下來吹冷氣吃冰聊天超順路。"
        }
      ]
    },
    {
      id: "ice-yangji",
      group: "iceCream",
      area: "Ximen · 西門步行 4 分",
      name: "5. Yang Ji Peanut & Corn Ice (Since 1960s · Ximending)",
      nameZh: "楊記花生玉米冰（西門町 60 年老字號冰店）",
      image: "./images/ice-yangji.jpg",
      badgeTop: "🏛️ 60-Year Ximen Legend",
      badgeStyle: "pill-area",
      categoryLabel: "Ximending · Retro Shaved Ice",
      categoryLabelZh: "西門漢口街 · 古早味室內冰店",
      hours: {
        en: "Sat 11:30–22:00 (Open daily)",
        zh: "週六 11:30–22:00（天天營業）"
      },
      wait: {
        en: "5–10 min (indoor seating, brisk turnover).",
        zh: "約 5–10 分鐘（有室內座位，翻桌快）。"
      },
      address: {
        en: "No. 38, Sec. 2, Hankou St, Wanhua Dist. (4 min walk from MRT Ximen Exit 6)",
        zh: "台北市萬華區漢口街二段 38 號（捷運西門站 6 號出口步行 4 分鐘）"
      },
      budget: {
        en: "NT$85–110 (US$2.70–3.50) per generous bowl.",
        zh: "每碗約 NT$85–110（約 2.7–3.5 美元）。"
      },
      tip: {
        en: "Sweet-savory creamed corn + velvety stewed peanuts over finely shaved ice sounds wild at first—and tastes unbelievably addictive!",
        zh: "綿密軟嫩的大顆燉花生＋鹹甜玉米醬刨冰聽起來很奇特，實際吃起來超涮嘴！也推薦咀嚼控必點的 3Q 冰。"
      },
      mapQuery: "楊記花生玉米冰 台北市萬華區漢口街二段38號",
      sentences: [
        {
          en: "A 60+ year Ximending institution right near your hotel—famous across Taiwan and Japan for its uniquely retro peanut-and-corn shaved ice.",
          zh: "在西門町飄香超過一甲子的懷舊冰店，離你住的飯店只要走 4 分鐘，連日本藝人都專程來朝聖。"
        },
        {
          en: "Super convenient late-afternoon or post-dinner sweet stop before heading back to MRT Ximen.",
          zh: "下午逛西門或晚上回飯店前順手吃一碗，冰涼解渴又充滿濃濃古早味。"
        }
      ]
    }
  ],

  pancakeList: [
    {
      id: "pan-tianjin",
      group: "pancake",
      anchor: true,
      area: "Yongkang · 東門站步行 2 分",
      name: "1. Tianjin Flaky Scallion Pancake (Yongkang St) ★",
      nameZh: "永康街天津蔥抓餅（排隊名攤・Josh 原選！）",
      image: "./images/sn-scallion.jpg",
      badgeTop: "★ Josh's Pick · 經典原選",
      badgeStyle: "pill-anchor",
      categoryLabel: "Yongkang St · Between NTU & Ximen",
      categoryLabelZh: "永康街口 · 台大與西門之間",
      hours: {
        en: "Sat 08:00–22:00",
        zh: "週六 08:00–22:00"
      },
      wait: {
        en: "10–15 min (team griddles dozens at once so the line flies!).",
        zh: "約 10–15 分鐘（多人同時現煎，隊伍前進飛快！）。"
      },
      address: {
        en: "No. 1, Lane 6, Yongkang St, Daan Dist. (2 min walk from MRT Dongmen Exit 5)",
        zh: "台北市大安區永康街 6 巷 1 號（捷運東門站 5 號出口步行 2 分鐘）"
      },
      budget: {
        en: "NT$40–65 (US$1.30–2.10).",
        zh: "約 NT$40–65（約 1.3–2.1 美元）。"
      },
      tip: {
        en: "Order #5 (Egg + Fresh Thai Basil) or #7 (Total Combo: Egg + Basil + Ham + Cheese) brushed with sweet-savory soy glaze!",
        zh: "必點 5 號「九層塔加蛋」或 7 號「總匯（蛋＋九層塔＋火腿＋起司）」，老麵外酥內韌超香！"
      },
      mapQuery: "永康街天津蔥抓餅 台北市大安區永康街6巷1號",
      sentences: [
        {
          en: "Your original pick! Taipei's most iconic hand-scrunched scallion pancake, sitting right along the corridor between NTU and Ximen.",
          zh: "你原本勾選的超人氣名攤！剛好位在台大與西門中間的永康街口，排隊熱度永遠不減。"
        },
        {
          en: "Vigorously fluffed on the griddle until it shatters into dozens of golden, airy, chewy scallion-studded layers.",
          zh: "師傅用雙鏟在鐵板上大力拍打抓鬆，每一口都是外酥焦香、內裡帶嚼勁的黃金層次。"
        }
      ]
    },
    {
      id: "pan-xiongji",
      group: "pancake",
      area: "NTU Gongguan · 公館步行 2 分",
      name: "2. Xiong Ji Scallion Pancake (Michelin Bib Gourmand!)",
      nameZh: "雄記蔥抓餅（台大公館・米其林必比登推薦！）",
      image: "./images/pan-xiongji.jpg",
      badgeTop: "🏆 Michelin Bib Gourmand",
      badgeStyle: "pill-michelin",
      categoryLabel: "NTU Gongguan · Honey-Mustard Legend",
      categoryLabelZh: "台大公館必吃 · 獨門蜂蜜芥末醬",
      hours: {
        en: "Sat 16:00–23:30 (Perfect post-NTU YouBike snack!)",
        zh: "週六 16:00–23:30（下午騎完台大 YouBike 剛好開賣！）"
      },
      wait: {
        en: "10–20 min on Saturday evening (well worth every minute!).",
        zh: "週六傍晚約排 10–20 分鐘（現壓現煎超級值得！）。"
      },
      address: {
        en: "No. 2, Lane 108, Sec. 4, Roosevelt Rd (2 min from MRT Gongguan Exit 1)",
        zh: "台北市中正區羅斯福路四段 108 巷 2 號（水源市場旁，公館站 1 號出口走 2 分）"
      },
      budget: {
        en: "NT$50–75 (US$1.60–2.40) · Free fresh Thai basil included!",
        zh: "約 NT$50–75（免費加九層塔超佛心！）。"
      },
      tip: {
        en: "Say YES to free Thai basil AND their signature sweet-tangy Honey Mustard sauce + egg & cheese — sounds unexpected, tastes mind-blowing!",
        zh: "一定要加「免費九層塔」＋老闆獨門「蜂蜜芥末醬」配加蛋加起司，微酸微甜完全不膩口！"
      },
      mapQuery: "雄記蔥抓餅 台北市中正區羅斯福路四段108巷2號",
      sentences: [
        {
          en: "Multi-year Michelin Bib Gourmand honoree right outside NTU! Freshly pressed scalded-dough crust that stays cloud-soft inside and shatter-crisp outside.",
          zh: "連續多年獲得米其林必比登推介的公館傳奇！手工燙麵現壓現煎，外皮酥脆、裡面 Q 彈不乾硬。"
        },
        {
          en: "Opens right at 16:00—seamless timing right after our sunny afternoon YouBike ride around NTU campus!",
          zh: "下午 4 點準時開攤，剛好接在我們台大校園騎車散步之後，熱騰騰拿在手上吃太幸福！"
        }
      ]
    },
    {
      id: "pan-liaojia",
      group: "pancake",
      area: "NTU Gongguan · 公館步行 3 分",
      name: "3. Liao Jia Yilan Scallion Pancake (Gongguan Cult Hit)",
      nameZh: "廖家食記宜蘭蔥餅（台大公館・爆量青蔥蝸牛蔥餅）",
      image: "./images/pan-liaojia.jpg",
      badgeTop: "🧅 Packed w/ Yilan Scallions",
      badgeStyle: "pill-area",
      categoryLabel: "NTU Gongguan · Thick Spiral Scallion Pie",
      categoryLabelZh: "公館水源市場後方 · 厚實爆蔥老攤",
      hours: {
        en: "Sat 16:00–19:00 (Until sold out — afternoon sweet spot!)",
        zh: "週六 16:00–19:00（賣完提早收 — 下午 4–5 點去最穩！）"
      },
      wait: {
        en: "5–15 min (pan-fried in batches right in front of you).",
        zh: "約 5–15 分鐘（現場一鍋鍋煎到金黃微焦）。"
      },
      address: {
        en: "No. 14-6, Lane 90, Sec. 4, Roosevelt Rd (Behind Shuiyuan Market, Gongguan)",
        zh: "台北市中正區羅斯福路四段 90 巷 14-6 號（公館水源市場後方巷口）"
      },
      budget: {
        en: "NT$50 (US$1.60) for a giant thick coil!",
        zh: "一大塊厚實蔥餅只要 NT$50（約 1.6 美元）！"
      },
      tip: {
        en: "No sauce even needed—the sweet, juicy Yilan green onions and cracked black pepper burst right out of the spiral crust!",
        zh: "完全不用沾醬就超夠味——咬下去滿滿多汁的宜蘭青蔥甜味與胡椒香氣直接爆出來！"
      },
      mapQuery: "廖家食記宜蘭蔥餅 台北市中正區羅斯福路四段90巷14-6號",
      sentences: [
        {
          en: "A legendary Gongguan afternoon-tea staple beloved by generations of NTU students—just 2 minutes from Xiong Ji!",
          zh: "無數台大學生與公館在地人的下午茶回憶，距離雄記走路只要 2 分鐘，甚至可以兩家 PK！"
        },
        {
          en: "Unlike flat pancakes, this is a thick, chewy spiral-coiled pastry stuffed edge-to-edge with sweet aromatic Yilan scallions.",
          zh: "跟薄脆蔥抓餅不同，這裡主打厚實有嚼勁的蝸牛捲餅皮，每一層都塞滿鮮甜宜蘭青蔥。"
        }
      ]
    },
    {
      id: "pan-wenzhou",
      group: "pancake",
      area: "Near NTU · 台大溫州街旁",
      name: "4. Wenzhou St. Crispy Scallion Egg Pancake & Radish Pie",
      nameZh: "溫州街蘿蔔絲餅達人（招牌蔥油餅加蛋＆蘿蔔絲餅・週六有開！）",
      image: "./images/ntu-radishcake.jpg",
      badgeTop: "☀️ Open Sat (Closed Sun!)",
      badgeStyle: "pill-indoor",
      categoryLabel: "Near NTU & Shida · Classic Griddle Stand",
      categoryLabelZh: "台大溫州街周邊 · 老饕必排銅板名店",
      hours: {
        en: "Sat 07:00–20:00 (Closed Sunday — Saturday is your golden window!)",
        zh: "週六 07:00–20:00（週日公休 — 剛好趁週六來吃！）"
      },
      wait: {
        en: "10–15 min (always hot straight out of the sizzling pan).",
        zh: "約 10–15 分鐘（現包現煎，拿到手永遠燙口酥脆）。"
      },
      address: {
        en: "No. 186-1, Sec. 1, Heping E. Rd, Daan Dist. (5 min walk from NTU / Shida)",
        zh: "台北市大安區和平東路一段 186-1 號（台大溫州街與師大旁）"
      },
      budget: {
        en: "NT$45–55 (US$1.50) each — grab one scallion egg pancake + one radish pie to split!",
        zh: "每個約 NT$45–55 — 超適合點一份蔥油餅加蛋＋一顆蘿蔔絲餅兩人分食！"
      },
      tip: {
        en: "Insiders rave about their puffy, crispy Scallion Egg Pancake (蔥油餅加蛋) just as much as their famous stuffed radish-ribbon pie!",
        zh: "除了超有名的爆量蘿蔔絲餅外，老饕私藏必點其實是「蔥油餅加蛋」——餅皮半炸半煎澎鬆酥香！"
      },
      mapQuery: "溫州街蘿蔔絲餅達人 台北市大安區和平東路一段186-1號",
      sentences: [
        {
          en: "Right on the edge of your old NTU/Wenzhou Street neighborhood—and since they're closed Sundays, Saturday is the exact right day to catch them!",
          zh: "就在你以前住過的台大溫州街生活圈旁邊，而且週日公休，週六來吃簡直天時地利！"
        },
        {
          en: "Golden, blistered, pillowy-crisp dough wrapped around fragrant green onions and a tender fried egg—pure Taipei street-snack perfection.",
          zh: "金黃蓬鬆的外皮包進滿滿鹹香蔥花與滑嫩煎蛋，刷一點甜辣醬就是最正統的台北下午茶。"
        }
      ]
    },
    {
      id: "pan-ahua",
      group: "pancake",
      area: "Next to Ximen · 西門旁 1 站萬華",
      name: "5. A-Hua Flaky Scallion Pancake (Monga · Honest Local Gem)",
      nameZh: "阿華蔥抓餅（萬華艋舺夜市 001 號攤・西門旁 1 站不踩雷！）",
      image: "./images/pan-ahua.jpg",
      badgeTop: "🛡️ Local Price · 就在西門旁",
      badgeStyle: "pill-area",
      categoryLabel: "Wanhua (1 MRT Stop from Ximen)",
      categoryLabelZh: "西門搭藍線 1 站／Uber 5 分",
      hours: {
        en: "Sat 18:00–01:00 (Awesome late-evening snack near your Ximen hotel!)",
        zh: "週六 18:00–01:00（西門周邊宵夜吃這攤最內行！）"
      },
      wait: {
        en: "5–10 min (Stall #001 right at the Guangzhou St entrance).",
        zh: "約 5–10 分鐘（廣州街夜市口天字第一號攤位）。"
      },
      address: {
        en: "No. 154, Guangzhou St, Wanhua Dist. (1 MRT stop from Ximen / 5 min Uber)",
        zh: "台北市萬華區廣州街 154 號（艋舺夜市 001 號攤，西門搭藍線 1 站即達）"
      },
      budget: {
        en: "NT$40–65 (US$1.30–2.10) — transparent honest local pricing!",
        zh: "約 NT$40–65（在地銅板價，透明實在！）。"
      },
      tip: {
        en: "Allen's local tip: Some random tourist carts inside Ximen Pedestrian Zone overcharge for add-ons—hop 5 min south to A-Hua for genuine flaky perfection at honest local prices!",
        zh: "Allen 在地真心話：西門徒步區部分流動攤車加料容易被算貴，往南 5 分鐘吃萬華老攤阿華蔥抓餅，酥脆真材實料又絕不踩雷！"
      },
      mapQuery: "阿華蔥抓餅 台北市萬華區廣州街154號",
      sentences: [
        {
          en: "Stall #001 of historic Wanhua's Monga Night Market—just 5 minutes from Ximen, delivering shatteringly crisp, richly layered scallion pancakes.",
          zh: "老萬華艋舺夜市口的人氣 001 號老攤，離西門僅 5 分鐘車程，餅皮煎得金黃酥脆、層次超明顯。"
        },
        {
          en: "Load it up with egg, melted cheese, fresh Thai basil, or tuna—awesome for a late-night bite close to your hotel!",
          zh: "加蛋、起司、九層塔或鮪魚都給料超大氣，晚上回西門前順道買一份當宵夜超過癮！"
        }
      ]
    }
  ],

  stinkyTofuList: [
    {
      id: "tofu-maji",
      group: "stinkyTofu",
      anchor: true,
      area: "Ningxia Rd · 寧夏夜市旁！",
      name: "1. Maji Stinky Tofu (Taipei's Prettiest Plant-Filled Café!) ★",
      nameZh: "瑪吉臭豆腐（寧夏路 80 號・台北最美植栽咖啡廳風臭豆腐！）",
      image: "./images/tofu-maji.jpg",
      badgeTop: "🌿 Café-Grade AC Indoor ★",
      badgeStyle: "pill-indoor",
      categoryLabel: "Right on Ningxia Rd · Zero Greasy Smell!",
      categoryLabelZh: "就在寧夏夜市旁 · 全空調無油煙",
      hours: {
        en: "Sat 11:30–20:30 (Closed Mon & Tue — perfect right before Ningxia Night Market!)",
        zh: "週六 11:30–20:30（週一二公休 — 逛寧夏夜市前順路坐著吃最完美！）"
      },
      wait: {
        en: "5–15 min (chill indie-café interior with wooden tables, staghorn ferns & soft music!).",
        zh: "約 5–15 分鐘（原木桌椅、鹿角蕨植栽、輕音樂、冷氣超涼！）。"
      },
      address: {
        en: "No. 80, Ningxia Rd, Datong Dist. (Right beside Josh's Ningxia Night Market pick!)",
        zh: "台北市大同區寧夏路 80 號（離 Josh 選的寧夏夜市步行 1 分鐘！）"
      },
      budget: {
        en: "NT$75–90 (US$2.50) · Complimentary chilled apple cider vinegar included!",
        zh: "每份約 NT$75–90 · 內用還免費招待無糖蘋果醋解膩！"
      },
      tip: {
        en: "BEST FOR FIRST-TIMERS! Fruit-enzyme fermentation gives a light, clean aroma and cracker-crisp crunch—and it's literally steps from Ningxia Night Market!",
        zh: "新手入坑首選！天然酵素發酵氣味溫和清爽、外皮像餅乾一樣酥脆，還附殺菌餐具與免費蘋果醋，而且就在寧夏夜市旁零繞路！"
      },
      mapQuery: "瑪吉臭豆腐 台北市大同區寧夏路80號",
      sentences: [
        {
          en: "Dubbed 'Taipei's Prettiest Stinky Tofu Shop'—concrete walls, solid wood tables, hanging green ferns, strong AC, and ZERO greasy street-stall odor.",
          zh: "被譽為「台北最美臭豆腐店」：清水模＋實木桌椅＋滿滿鹿角蕨植栽，冷氣超涼完全沒油煙，根本質感咖啡廳等級！"
        },
        {
          en: "Crispy enzyme-fermented cubes paired with crunchy Taiwanese kimchi and house pepper salt—super friendly for Josh (and Allen will happily clean the plate if needed XD).",
          zh: "酵素脆皮臭豆腐外酥內嫩多汁，搭配爽脆泡菜與特製椒鹽超順口（Josh 不敢吃的話 Allen 馬上幫你清盤 XD）。"
        }
      ]
    },
    {
      id: "tofu-shida",
      group: "stinkyTofu",
      area: "South of NTU · 台大往南 1 站",
      name: "2. Shida God's Stinky Tofu (Spotless AC Flagship Shop)",
      nameZh: "師大分部神之臭豆腐 台北本店（寬敞明亮冷氣店面＋靜電排煙）",
      image: "./images/tofu-shida.jpg",
      badgeTop: "❄️ Spotless AC + Smoke Filter",
      badgeStyle: "pill-indoor",
      categoryLabel: "1 Stop South of NTU · Double-Fried Legend",
      categoryLabelZh: "台大公館往南 1 站 · 二次油炸極致酥脆",
      hours: {
        en: "Sat 14:00–20:00 (Closed Sunday — open Saturday afternoon!)",
        zh: "週六 14:00–20:00（週日公休 — 週六下午逛完台大去剛剛好！）"
      },
      wait: {
        en: "10–15 min (bright, spotless, spacious AC storefront — no more chasing a midnight truck!).",
        zh: "約 10–15 分鐘（已升級成寬敞明亮實體冷氣店面，不用再苦追幽靈餐車！）。"
      },
      address: {
        en: "No. 87, Sec. 5, Roosevelt Rd, Wenshan Dist. (1 MRT stop from NTU Gongguan to Wanlong Exit 2)",
        zh: "台北市文山區羅斯福路五段 87 號（公館搭綠線 1 站到萬隆站 2 號出口，或台大搭 Uber 4 分鐘）"
      },
      budget: {
        en: "NT$75–85 (US$2.50) per plate.",
        zh: "每份約 NT$75–85（約 2.5 美元）。"
      },
      tip: {
        en: "Served with BOTH classic sweet-tangy Taiwanese kimchi AND refreshing Yuzu Pickled Radish ribbons (柚香蘿蔔絲) — Allen's personal heaven!",
        zh: "超特別！除了傳統台式泡菜，還附清爽解膩的「醃蘿蔔絲」，雙重泡菜配極致酥脆外皮簡直神級美味！"
      },
      mapQuery: "師大分部神之臭豆腐 台北市文山區羅斯福路五段87號",
      sentences: [
        {
          en: "Once a mythical midnight food truck near NTU, now upgraded into a super bright, spotless, air-conditioned storefront with commercial electrostatic smoke filtration.",
          zh: "從傳說中的幽靈發財車升級成超明亮乾淨的實體店面，重本裝設靜電排煙與空調，坐裡面吃完全乾爽不油膩！"
        },
        {
          en: "Fried, snipped open, and flash-fried a second time so every porous bite explodes with garlicky soy sauce and rich tofu aroma.",
          zh: "採用雙重油炸工法：先炸、剪開再回炸第二次，外皮極度酥脆、內裡孔洞吸飽蒜香醬汁超爆汁！"
        }
      ]
    },
    {
      id: "tofu-deji",
      group: "stinkyTofu",
      area: "NTU Gongguan · 台大公館步行 2 分",
      name: "3. De Ji Crispy Stinky Tofu (Gongguan · Clean Indoor Seating)",
      nameZh: "得記麻辣脆皮臭豆腐 公館店（台大公館巷內・乾淨冷氣內用）",
      image: "./images/tofu-deji.jpg",
      badgeTop: "❄️ Clean AC Indoor · NTU Lane",
      badgeStyle: "pill-indoor",
      categoryLabel: "NTU Gongguan · Crispy + Hot Soup Option",
      categoryLabelZh: "台大公館商圈 · 脆皮＋麻辣湯雙享受",
      hours: {
        en: "Sat 12:30–23:30",
        zh: "週六 12:30–23:30"
      },
      wait: {
        en: "5–10 min (comfortable indoor seating sheltered from sun or rain right by NTU!).",
        zh: "約 5–10 分鐘（室內有冷氣與遮風避雨座位，逛台大超近！）。"
      },
      address: {
        en: "No. 4, Alley 16, Lane 52, Sec. 4, Roosevelt Rd (2 min walk from MRT Gongguan Exit 4)",
        zh: "台北市中正區羅斯福路四段 52 巷 16 弄 4 號（公館站 4 號出口步行 2 分鐘）"
      },
      budget: {
        en: "NT$75 (US$2.40) for crispy stinky tofu · NT$100 for mild spicy tofu soup.",
        zh: "脆皮臭豆腐約 NT$75 · 也可加點暖胃微辣豆腐鴨血煲！"
      },
      tip: {
        en: "Zero detour when we're already at NTU! Classic hollow-poked crispy squares stuffed with garlic sauce + crunchy kimchi.",
        zh: "就在台大公館商圈裡面不用特別移動！經典中間戳洞灌蒜蓉醬汁的酥炸款，外酥內嫩超道地。"
      },
      mapQuery: "得記麻辣脆皮臭豆腐 台北市中正區羅斯福路四段52巷16弄4號",
      sentences: [
        {
          en: "Right in your old NTU/Gongguan neighborhood—a clean, air-conditioned indoor sit-down spot that generations of students swear by.",
          zh: "就在台大公館 52 巷內的超人氣老字號，提供乾淨舒適的室內冷氣內用空間，不怕風吹日曬。"
        },
        {
          en: "Great place to share one crispy fried plate right after cruising NTU campus—plus they even do comforting mild braised tofu bowls.",
          zh: "逛完台大校園直接走 2 分鐘坐下來分食一盤脆皮臭豆腐最剛好，還能順便配點熱湯暖胃。"
        }
      ]
    },
    {
      id: "tofu-yipai",
      group: "stinkyTofu",
      area: "Near Ximen · 西門旁萬華新店面",
      name: "4. Yi Pai Hu Yan Enzyme Crispy Stinky Tofu (Wanhua Shuangyuan)",
      nameZh: "一派胡塩酵素臭豆腐 萬華雙園店（西門附近・全新乾淨冷氣店面）",
      image: "./images/tofu-yipai.jpg",
      badgeTop: "❄️ Modern Clean AC · Fresh Oil",
      badgeStyle: "pill-indoor",
      categoryLabel: "Near Ximen / Wanhua · Fresh-Oil-Only!",
      categoryLabelZh: "西門旁 1 站 · 全新獨立潔淨店面",
      hours: {
        en: "Sat 11:30–21:00 (Closed Thu)",
        zh: "週六 11:30–21:00（週四公休）"
      },
      wait: {
        en: "5–10 min (newly renovated spotless indoor shop with AC & chilled water).",
        zh: "約 5–10 分鐘（搬新家後獨立店面超乾淨，冷氣開放並附免費冰白開水）。"
      },
      address: {
        en: "No. 59, Lane 21, Shuangyuan St, Wanhua Dist. (6 min Uber from MRT Ximen)",
        zh: "台北市萬華區雙園街 21 巷 59 號（西門搭 Uber 約 6 分鐘／近捷運龍山寺站）"
      },
      budget: {
        en: "NT$70–95 (US$2.20–3.00) · Also 100% vegetarian-clean & zero reused frying oil!",
        zh: "約 NT$70–95 · 標榜絕不用回鍋油，清爽零油膩感！"
      },
      tip: {
        en: "Lightly dusted with fragrant Taiwanese pepper-salt instead of heavy garlic sauce—super crisp, airy, and mild enough for nervous first-timers!",
        zh: "用水果酵素發酵＋每天換新油，起鍋撒上特製胡椒粉配泡菜，味道乾淨酥爽，完全沒有刺鼻臭味！"
      },
      mapQuery: "一派胡塩酵素臭豆腐 台北市萬華區雙園街21巷59號",
      sentences: [
        {
          en: "Closest spotless modern indoor stinky tofu shop to Ximending—bright, clean, air-conditioned, and strictly using fresh oil every day.",
          zh: "離西門町最近的潔淨冷氣酵素臭豆腐專賣店！環境新穎整潔、絕不使用回鍋油，吃起來超安心。"
        },
        {
          en: "Fruit-enzyme fermentation creates a delicate, airy crunch with gentle funk—ideal for introducing Josh to Taiwanese crispy stinky tofu.",
          zh: "酵素發酵的臭豆腐氣味溫和不嚇人，外殼金黃酥鬆像脆餅，超適合讓 Josh 輕鬆解鎖初體驗！"
        }
      ]
    },
    {
      id: "tofu-tongxin",
      group: "stinkyTofu",
      area: "Guting · 西門與台大中間",
      name: "5. Tong Xin Crispy Stinky Tofu (Guting · Clean Indoor Shop)",
      nameZh: "同心大腸蚵仔麵線・脆皮臭豆腐（古亭二店寬敞室內・西門台大中點）",
      image: "./images/tofu-tongxin.jpg",
      badgeTop: "❄️ Clean AC Indoor · Green Line",
      badgeStyle: "pill-indoor",
      categoryLabel: "MRT Guting · Midway Ximen ↔ NTU",
      categoryLabelZh: "捷運古亭站 2 號出口 · 綠線直達超順路",
      hours: {
        en: "Sat 11:00–15:50 & 17:00–22:00",
        zh: "週六 11:00–15:50、17:00–22:00"
      },
      wait: {
        en: "10–15 min (expanded spacious indoor dining room right next door, fast turnover).",
        zh: "約 10–15 分鐘（已拓寬明亮舒適的室內二店座位區，翻桌很快）。"
      },
      address: {
        en: "No. 38, Tong'an St, Zhongzheng Dist. (2 min walk from MRT Guting Exit 2)",
        zh: "台北市中正區同安街 38 號（捷運古亭站 2 號出口步行 2 分鐘，西門搭綠線 3 站直達！）"
      },
      budget: {
        en: "NT$65–75 (US$2.10–2.40) per plate (optional bowl of vermicelli NT$65!).",
        zh: "臭豆腐約 NT$65–75（順便點碗料多綜合麵線也只要 NT$65！）。"
      },
      tip: {
        en: "Jokingly called 'the stinky tofu legend disguised as a vermicelli shop'—they cube the tofu BEFORE frying so ALL six sides turn extra golden-crunchy!",
        zh: "老饕笑稱「被麵線耽誤的臭豆腐神店」！他們是先切塊再下鍋油炸，六面全部金黃酥脆、咬起來咔滋作響！"
      },
      mapQuery: "同心大腸蚵仔麵線 台北市中正區同安街38號",
      sentences: [
        {
          en: "Literally halfway between Ximen and NTU on the direct Green Line—easy 2-minute walk from MRT Guting Exit 2 into a clean, air-conditioned dining room.",
          zh: "剛好位在西門和台大正中間的綠線古亭站！出口走 2 分鐘就能坐進乾淨明亮有冷氣的室內店面。"
        },
        {
          en: "Bite-sized all-edges-crispy cubes drenched in savory garlic glaze and piled with bright sweet-tangy pickled cabbage.",
          zh: "小塊一口大小特別方便分食，每一面都炸得焦香酥脆，夾著台式泡菜吃根本停不下來。"
        }
      ]
    }
  ],

  footSoakList: [
    {
      id: "spa-tianwang",
      group: "footSoak",
      area: "Ximen · 西門步行 6 分",
      name: "1. Tian Wang Foot Spa (Ximen · Bright, Clean & Late-Night)",
      nameZh: "天王足體養生會館（西門漢口街・乾淨明亮、外國旅客大推）",
      image: "./images/footsoak-taipei.jpg",
      badgeTop: "🦶 Near Ximen · Open til 02:00",
      badgeStyle: "pill-indoor",
      categoryLabel: "Beginner-Friendly · Herbal Soak + Gentle Massage",
      categoryLabelZh: "海鹽／薰衣草足浴 ＋ 可指定輕柔力道",
      hours: {
        en: "Sat 10:00–02:00 (Super convenient right near Josh's Ximen hotel!)",
        zh: "週六 10:00–02:00（就在西門附近，逛完夜市再來都來得及！）"
      },
      wait: {
        en: "0 min if Allen calls 30 min ahead · 10–15 min walk-in.",
        zh: "Allen 提前半小時打電話預約免排隊 · 現場約等 10–15 分鐘。"
      },
      address: {
        en: "Sec. 1, Hankou St, Zhongzheng Dist. (6 min walk from MRT Ximen)",
        zh: "台北市中正區漢口街一段（近西門町與台北車站交界，步行 6 分鐘）"
      },
      budget: {
        en: "NT$600–850 (US$19–27) for 40–50 min warm herbal soak + foot massage · Zero tipping!",
        zh: "海鹽精油泡腳＋腳底按摩約 NT$600–850（40–50 分鐘）· 台灣完全免給小費！"
      },
      tip: {
        en: "We'll tell the therapists right away: 'First-timers! Super gentle light pressure please (第一次來，麻煩輕一點)!' Zero pain, pure warm relaxation!",
        zh: "一坐下我們就先跟師傅喊：「我們兩個都是第一次泡腳怕痛，麻煩力道輕一點！」保證舒爽不叫痛 😂"
      },
      mapQuery: "天王足體養生會館 台北 漢口街",
      sentences: [
        {
          en: "Super clean, bright, transparent pricing, and tons of international visitors love how friendly the staff are.",
          zh: "環境明亮新穎、價格完全透明、對外國旅客超級親切，Google 評價極高。"
        },
        {
          en: "Starts with a steaming sea-salt & lavender foot bath + hot tea before an optional light-pressure foot & calf massage.",
          zh: "先泡熱呼呼海鹽薰衣草足浴配養生茶，光泡腳就已經回血一半，再搭配溫柔舒壓按摩剛剛好！"
        }
      ]
    },
    {
      id: "spa-footpine",
      group: "footSoak",
      area: "Zhongshan · 寧夏搭車 8 分",
      name: "2. Foot Pine Herbal Foot Bath (Kyoto-Zen Sanctuary · 24H)",
      nameZh: "不老松足湯 台北新生行館（京都禪風漢方中藥足湯・24H）",
      image: "./images/gd-massage.jpg",
      badgeTop: "♨️ Iconic Herbal Foot Bath",
      badgeStyle: "pill-anchor",
      categoryLabel: "Zen Wood Interior · Famous Herbal Soak",
      categoryLabelZh: "京都日式禪風 · 招牌中藥漢方足湯",
      hours: {
        en: "Open 24 Hours (Easy 8-min Uber right from Ningxia Night Market!)",
        zh: "24 小時營業（逛完寧夏夜市搭 Uber 8 分鐘直達！）"
      },
      wait: {
        en: "Call 30 min ahead on Saturday night to reserve two side-by-side zen soak seats.",
        zh: "週六晚間人氣高，我們出發前 30 分鐘電話預約就能併排坐著泡腳聊天！"
      },
      address: {
        en: "No. 70, Sec. 2, Xinsheng N. Rd, Zhongshan Dist. (8 min Uber from Ningxia)",
        zh: "台北市中山區新生北路二段 70 號（寧夏夜市搭 Uber 約 8 分鐘）"
      },
      budget: {
        en: "NT$850–1,050 (US$27–33) · Includes herbal foot bath, massage & warm herbal soup/tea!",
        zh: "約 NT$850–1,050 · 含漢方足湯道、溫柔按摩與結束後的龜苓膏／熱茶點心！"
      },
      tip: {
        en: "Most photogenic Japanese-zen herbal foot bath in Taipei—choose your custom herbal bath blend (relaxing / warming / revitalizing)!",
        zh: "台北最有儀式感的日式足湯館！可以自己挑選中藥泡腳包，按完還有熱茶與小點心，第一次體驗超有回憶！"
      },
      mapQuery: "不老松足湯 台北新生行館 台北市中山區新生北路二段70號",
      sentences: [
        {
          en: "Famous across Taiwan for its serene Kyoto-zen wooden foot-soak hall and fragrant herbal 'foot bath ceremony'.",
          zh: "全台知名的日式禪風足湯名店，木質裝潢乾淨雅致，光看門口大足湯池就瞬間放鬆。"
        },
        {
          en: "Super easy Uber hop straight after Ningxia Night Market, then a quick 10-minute ride back to Ximen.",
          zh: "逛完寧夏夜市直接搭車過來泡個腳、鬆一下小腿，再回西門飯店剛好一夜好眠。"
        }
      ]
    },
    {
      id: "spa-manyiting",
      group: "footSoak",
      area: "Ximen · 西門步行 6 分",
      name: "3. Man Yi Ting Boutique Spa (Ultra-Gentle & Quiet · Near Ximen)",
      nameZh: "滿憶亭養身會館（西門武昌街・溫柔芳療級足浴、靜謐乾淨）",
      image: "./images/footsoak-taipei.jpg",
      badgeTop: "🌿 Ultra-Gentle Spa Vibe",
      badgeStyle: "pill-indoor",
      categoryLabel: "Near Ximen · Boutique Wooden Lounge",
      categoryLabelZh: "西門旁步行 6 分 · 細緻溫柔不痛首選",
      hours: {
        en: "Sat 10:00–23:00",
        zh: "週六 10:00–23:00"
      },
      wait: {
        en: "Best to reserve ahead (super peaceful, spa-like quiet environment).",
        zh: "建議提前預約（環境像高級 SPA 館般清靜舒壓）。"
      },
      address: {
        en: "Sec. 1, Wuchang St, Zhongzheng Dist. (Right near Snow King & MRT Ximen!)",
        zh: "台北市中正區武昌街一段（就在雪王冰淇淋與西門町旁邊！）"
      },
      budget: {
        en: "NT$850–1,100 (US$27–35) for aromatic essential-oil foot soak + gentle massage.",
        zh: "精油足浴＋細緻足底紓壓約 NT$850–1,100。"
      },
      tip: {
        en: "Known for a super gentle, spa-style touch rather than aggressive knuckle-crushing pressure—ideal for two pain-averse rookies like Allen & Josh!",
        zh: "主打細緻芳療級輕柔手技，完全不是那種按到讓人哇哇大叫的暴力路線——最懂我們兩個怕痛新手！"
      },
      mapQuery: "滿憶亭養身會館 台北 武昌街",
      sentences: [
        {
          en: "Warm Japanese-wood boutique lounge right near Ximen—feels more like a tranquil aromatherapy spa than a noisy parlor.",
          zh: "走溫馨木質調的高質感養生館，隱密清靜又有精油香氛，完全顛覆對傳統按摩店的想像。"
        },
        {
          en: "If we're both nervous about painful reflexology, this is the gentlest, coziest way to dip our toes in!",
          zh: "如果我們兩個都怕痛又想體驗看看台式泡腳，選這間溫柔路線絕對安心！"
        }
      ]
    }
  ]
};
