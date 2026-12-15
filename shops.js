// Catalog data. Generated from research on the Chrome "teaware" bookmark folder; edit by hand as needed.
// A plain script (not JSON) so index.html works when opened straight from disk.
// bookmarks: the bookmark URLs this shop covers (used by scripts/new-bookmarks.js).
// trust: reputation verdict (good / mixed / poor / unknown); ratings: review scores with their source pages; reputation: one-line community summary.
// DROPPED_BOOKMARKS: bookmarks left out on purpose (dead links), so they aren't reported as new.

const CATALOG_UPDATED = "2026-12-10";

const DROPPED_BOOKMARKS = [
  {
    "url": "https://www.etsy.com/market/seigan_yamane",
    "reason": "Bookmark is an Etsy market search page (403 to fetch), not a shop. Searches found no Etsy shop for Seigan Yamane (Hagi potter, Japan); his work appears on 1stdibs, eBay and chano-yu.com resellers."
  },
  {
    "url": "https://www.jing-cha.com/teawares",
    "reason": "/teawares, homepage (https/http, with and without www) all return 404; searches find nothing"
  },
  {
    "url": "https://www.etsy.com/il-en/shop/Goshoppingsupply?ref=nla_listing_details",
    "reason": "Shop no longer sells teaware (checked by hand 2026-12-07; Etsy blocks automated fetches). Also named no artists."
  }
];

const SHOPS = [
  {
    "key": "daurim.com",
    "name": "Daurim",
    "url": "https://daurim.com/",
    "status": "ok",
    "country": "South Korea",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "jar",
      "tray",
      "accessories"
    ],
    "traditions": [
      "korean",
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Etsy-based Busan shop selling handmade Korean ceramics: buncheong, white porcelain and wood- or charcoal-fired teaware by named Korean potters, plus onggi and moon jars.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 1227,
        "url": "https://www.etsy.com/shop/Daurim/reviews"
      }
    ],
    "reputation": "A TeaForum member recommended a Daurim listing; Etsy reviews praise packaging and quality, with a broken lid replaced quickly.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=109&start=45",
    "artists": [
      {
        "name": "Han Dae-woong",
        "url": "https://daurim.com/listing/4611376422/handmade-korean-dumbung-buncheong-double",
        "note": "dumbung buncheong, wood-fired, Korean"
      },
      {
        "name": "Yong Moo",
        "url": "https://daurim.com/listing/4611348711/handmade-korean-dumbung-buncheong-teacup",
        "note": "dumbung buncheong teacups, Korean"
      },
      {
        "name": "Moon Hwan",
        "url": "https://daurim.com/listing/4608307052/handmade-korean-chulhwa-iron-painted",
        "note": "iron-painted chulhwa, charcoal-fired, Korean"
      },
      {
        "name": "Yi Mi-jin",
        "url": "https://daurim.com/listing/4608298514/handmade-korean-wood-fired-teacup-by-yi",
        "note": "wood-fired teacups, Korean"
      },
      {
        "name": "Park Jin-hyeok",
        "url": "https://daurim.com/listing/4596293685/handmade-korean-gyeryongsan-chulhwa",
        "note": "Gyeryongsan chulhwa ware, Korean"
      },
      {
        "name": "Kim Chun-heon",
        "url": "https://daurim.com/listing/4573889233/handmade-buncheong-wildflower-tea-bowl",
        "note": "buncheong tea bowls, Korean master"
      }
    ],
    "image": "images/daurim-com.jpg",
    "bookmarks": [
      "https://daurim.com/"
    ]
  },
  {
    "key": "yizisun.com",
    "name": "YIZISUN",
    "url": "https://www.yizisun.com/collections/teaware",
    "status": "ok",
    "country": "",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "pitcher",
      "cup",
      "tray",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "celadon",
      "metal",
      "stoneware"
    ],
    "price": null,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Shop for handcrafted teaware by about 16 mostly Taiwanese artists, each with an own collection, plus accessories in brass and copper, and Taiwanese tea.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Wei-Cheng Wu",
        "url": "https://www.yizisun.com/collections/wu-wei-cheng",
        "note": ""
      },
      {
        "name": "By Hua Hua",
        "url": "https://www.yizisun.com/collections/by-hua-hua",
        "note": ""
      },
      {
        "name": "Lo-Ann Lin",
        "url": "https://www.yizisun.com/collections/lo-ann-lin/loannlin",
        "note": ""
      },
      {
        "name": "Chi-Hsueh Wu",
        "url": "https://www.yizisun.com/collections/chi-hsueh-wu",
        "note": ""
      },
      {
        "name": "Chien-Lin Su",
        "url": "https://www.yizisun.com/collections/chien-lin-su",
        "note": ""
      },
      {
        "name": "I-Fang Tsai",
        "url": "https://www.yizisun.com/collections/i-fang-tsai/ifangtsai",
        "note": ""
      },
      {
        "name": "I-Sheng Lowe",
        "url": "https://www.yizisun.com/collections/isheng-lowe",
        "note": ""
      },
      {
        "name": "Yu-Jui Yang",
        "url": "https://www.yizisun.com/collections/yu-jui-yang",
        "note": ""
      },
      {
        "name": "Chang-Chen Jung",
        "url": "https://www.yizisun.com/collections/chang-chen-jung/Changchenjung",
        "note": ""
      },
      {
        "name": "Chia-En Chen",
        "url": "https://www.yizisun.com/collections/chiaen-chen",
        "note": ""
      },
      {
        "name": "Yoshihiro Mikami",
        "url": "https://www.yizisun.com/collections/yoshihiro-mikami",
        "note": ""
      },
      {
        "name": "Yu-Ning Yang",
        "url": "https://www.yizisun.com/collections/yu-ning-yang",
        "note": ""
      },
      {
        "name": "Wang Wu",
        "url": "https://www.yizisun.com/collections/wang-wu/woodblock-print",
        "note": ""
      },
      {
        "name": "Ia-Wen Li",
        "url": "https://www.yizisun.com/collections/iawen-li",
        "note": ""
      },
      {
        "name": "Yanquei",
        "url": "https://www.yizisun.com/collections/yanquei",
        "note": ""
      },
      {
        "name": "Tsung-Ju Li",
        "url": "https://www.yizisun.com/collections/tsungju-li",
        "note": ""
      }
    ],
    "image": "images/yizisun-com.jpg",
    "bookmarks": [
      "https://www.yizisun.com/"
    ]
  },
  {
    "key": "davidholden.ie",
    "name": "David Holden Ceramics",
    "url": "https://davidholden.ie/online-store",
    "status": "ok",
    "country": "Ireland",
    "sellerType": "artist",
    "items": [
      "cup",
      "chawan"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Single potter on the Dingle Peninsula making yunomi, guinomi and tea bowls from local native clay, some wood-fired and some electric-fired with wood-ash glaze.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 181,
        "url": "https://www.etsy.com/shop/ArtistDavidHolden"
      }
    ],
    "reputation": "A tea blog praised his cups made from local Dingle Peninsula clay; no Reddit discussion found.",
    "reputationUrl": "https://www.teaformeplease.com/etsy-tea-creators/",
    "artists": [
      {
        "name": "David Holden",
        "url": "https://davidholden.ie/online-store",
        "note": "local-clay yunomi and tea bowls, Irish"
      }
    ],
    "image": "images/davidholden-ie.jpg",
    "bookmarks": [
      "https://davidholden.ie/online-store"
    ]
  },
  {
    "key": "tsutsumiteapots.com",
    "name": "Tsutsumi Teapots",
    "url": "https://www.tsutsumiteapots.com/collections/all",
    "status": "ok",
    "country": "United States",
    "sellerType": "artist",
    "items": [
      "teapot",
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "porcelain",
      "celadon"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Kyusu (side-handle teapots) and tea bowls in porcelain and celadon.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 214,
        "url": "https://www.etsy.com/shop/TsutsumiTeapots"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Tsutsumi Teapots",
        "url": "https://www.tsutsumiteapots.com/collections/all",
        "note": "kyusu and tea bowls, porcelain"
      }
    ],
    "image": "images/tsutsumiteapots-com.jpg",
    "bookmarks": [
      "https://www.tsutsumiteapots.com/collections/all"
    ]
  },
  {
    "key": "etsy.com/CooperJCeramics",
    "name": "Hearth Ceramics",
    "url": "https://www.etsy.com/shop/CooperJCeramics",
    "status": "blocked",
    "country": "United States",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Etsy shop of Cooper Jeppesen, Montana potter making anagama wood-fired teapots, gaiwans, cups and tea bowls.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 82,
        "url": "https://www.etsy.com/shop/HearthCeramicsMT"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Cooper Jeppesen",
        "url": "https://www.etsy.com/shop/CooperJCeramics",
        "note": "wood-fired teapots and cups, US"
      }
    ],
    "image": "images/etsy-com-cooperjceramics.jpg",
    "bookmarks": [
      "https://www.etsy.com/il-en/shop/CooperJCeramics"
    ]
  },
  {
    "key": "mudandleaves.com",
    "name": "MudandLeaves",
    "url": "https://mudandleaves.com/collections/teapots",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "jar",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "nixing",
      "porcelain",
      "metal"
    ],
    "price": null,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Taiwan tea shop with Yixing, Nixing, Jingdezhen porcelain, Ruyao and silver teaware alongside Taiwanese and Chinese teas.",
    "trust": "mixed",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 32,
        "url": "https://www.etsy.com/shop/MudandLeaves"
      }
    ],
    "reputation": "TeaForum members praise the pottery quality, though some question the vendor's corporate structure and pricing.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1196",
    "artists": [],
    "image": "images/mudandleaves-com.jpg",
    "bookmarks": [
      "https://mudandleaves.com/"
    ]
  },
  {
    "key": "meetea.cz",
    "name": "Meetea",
    "url": "https://store.meetea.cz/en/teaware/",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "tray",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood",
      "glass"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Czech teaware store carrying about 14 named potters (Czech and others) with teapots about 4,300-8,800 CZK, plus trays, bags and accessories.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "David Louveau",
        "url": "https://store.meetea.cz/en/david-louveau/",
        "note": ""
      },
      {
        "name": "Fabienne Haber",
        "url": "https://store.meetea.cz/en/fabienne-haber/",
        "note": ""
      },
      {
        "name": "Jan Pávek",
        "url": "https://store.meetea.cz/en/jan-pavek/",
        "note": ""
      },
      {
        "name": "Mannon Clouzeau",
        "url": "https://store.meetea.cz/en/mannon-clouzeau/",
        "note": ""
      },
      {
        "name": "Martin Hanuš",
        "url": "https://store.meetea.cz/en/martin-hanus/",
        "note": ""
      },
      {
        "name": "Petr Novák",
        "url": "https://store.meetea.cz/en/petr-novak/",
        "note": ""
      },
      {
        "name": "Petr Sklenička",
        "url": "https://store.meetea.cz/en/petr-sklenicka/",
        "note": ""
      },
      {
        "name": "Quynh Tú",
        "url": "https://store.meetea.cz/en/qu-nh-tu/",
        "note": ""
      },
      {
        "name": "Václav Dušek",
        "url": "https://store.meetea.cz/en/vaclav-dusek/",
        "note": ""
      },
      {
        "name": "Dan Šubrt",
        "url": "https://store.meetea.cz/en/dan-subrt/",
        "note": ""
      },
      {
        "name": "František Polívka",
        "url": "https://store.meetea.cz/en/frantisek-polivka/",
        "note": "wooden tea trays"
      },
      {
        "name": "Andrzej Bero",
        "url": "https://store.meetea.cz/en/andrzej-bero/",
        "note": ""
      },
      {
        "name": "Linda Unsworth",
        "url": "https://store.meetea.cz/en/linda-unsworth/",
        "note": ""
      },
      {
        "name": "Petr Jurníček",
        "url": "https://store.meetea.cz/en/petr-jurnicek/",
        "note": ""
      }
    ],
    "image": "images/meetea-cz.jpg",
    "bookmarks": [
      "https://store.meetea.cz/en/teaware/"
    ]
  },
  {
    "key": "spirittea.co",
    "name": "Spirit Tea",
    "url": "https://spirittea.co/collections/handmade-ceramics",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [],
    "price": null,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "US tea importer with a handmade ceramics collection.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "on-site reviews",
        "rating": 4.91,
        "scale": 5,
        "count": 238,
        "url": "https://spirittea.co/"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": null,
    "bookmarks": [
      "https://spirittea.co/collections/handmade-ceramics"
    ]
  },
  {
    "key": "cone9.co.kr",
    "name": "Nosan Dobang (노산도방 蘆山陶房)",
    "url": "https://www.nosandobang.com/category/teawares/26/",
    "status": "ok",
    "country": "South Korea",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan",
      "pitcher",
      "cup",
      "jar"
    ],
    "traditions": [
      "gongfu",
      "korean"
    ],
    "materials": [
      "porcelain",
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Studio of potter Hong Seong-il in Boseong: white porcelain and silver-decorated teapots, gaiwan and fair cups.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Hong Seong-il (Nosan)",
        "url": "https://www.nosandobang.com/category/teawares/26/",
        "note": "porcelain gongfu teapots, Korean"
      }
    ],
    "image": "images/cone9-co-kr.jpg",
    "bookmarks": [
      "https://cone9.co.kr/category/teawares/26/"
    ]
  },
  {
    "key": "umumobjects.com",
    "name": "umum objects",
    "url": "https://www.umumobjects.com/category/all-products",
    "status": "ok",
    "country": "United Kingdom",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "pitcher"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "glass"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "London gallery of contemporary Chinese ceramic teaware by about 10 named makers; teapots around £485-500.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Bian Xiaocen",
        "url": "https://www.umumobjects.com/blank-3-2-2",
        "note": "contemporary ceramic teaware"
      },
      {
        "name": "Cinque",
        "url": "https://www.umumobjects.com/blank-3-2-2-2",
        "note": "contemporary ceramic teaware"
      },
      {
        "name": "Qian Honghai",
        "url": "https://www.umumobjects.com/blank-3-2-1",
        "note": "contemporary ceramic teaware"
      },
      {
        "name": "Tong Xindi & Shen Ting",
        "url": "https://www.umumobjects.com/blank-3-2",
        "note": "contemporary ceramic teaware"
      },
      {
        "name": "Tangshui Studio",
        "url": "https://www.umumobjects.com/blank-3-2-2-1-1",
        "note": "contemporary ceramic teaware"
      },
      {
        "name": "Typei Hang",
        "url": "https://www.umumobjects.com/blank-3-2-2-1-1-1-1-1",
        "note": "contemporary ceramic teaware"
      },
      {
        "name": "Yu Yuanfeng",
        "url": "https://www.umumobjects.com/blank-3",
        "note": "contemporary ceramic teaware"
      },
      {
        "name": "Wu Jingwen",
        "url": "https://www.umumobjects.com/blank-3-2-2-1",
        "note": "contemporary ceramic teaware"
      },
      {
        "name": "Zhou Jiehao & Zhai Yujia",
        "url": "https://www.umumobjects.com/blank-3-2-2-1-1-1-1",
        "note": "contemporary ceramic teaware"
      },
      {
        "name": "Zhu Xinkui",
        "url": "https://www.umumobjects.com/blank-3-2-2-1-1-1",
        "note": "contemporary ceramic teaware"
      }
    ],
    "image": "images/umumobjects-com.jpg",
    "bookmarks": [
      "https://www.umumobjects.com/category/all-products?page=6"
    ]
  },
  {
    "key": "sommerier.com",
    "name": "Sommerier Tea Selections",
    "url": "https://www.sommerier.com/product-category/teaware/",
    "status": "ok",
    "country": "",
    "sellerType": "teashop",
    "items": [
      "cup",
      "chawan",
      "gaiwan",
      "accessories"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "porcelain"
    ],
    "price": null,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Tea shop with a small teaware section (12 items): Japanese chawan and cups, a painted gaiwan, and accessories; mostly one-off pieces.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": null,
    "bookmarks": [
      "https://www.sommerier.com/shop-2/"
    ]
  },
  {
    "key": "sageteaware.com",
    "name": "sageteaware",
    "url": "https://sageteaware.com/",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "jar",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "porcelain",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Czech studio collective of potters making wheel-thrown porcelain teapots (shino, celadon, wood-fired) and other tea vessels; a 410 ml teapot is $189.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Mirka Randová",
        "url": "https://sageteaware.com/about-us/mirka-randova/",
        "note": "wheel-thrown porcelain teapots, Czech"
      },
      {
        "name": "Jana Matiščíková",
        "url": "https://sageteaware.com/about-us/jana-matiscik/",
        "note": "porcelain cups and bowls, Czech"
      },
      {
        "name": "Ondřej Sedlák",
        "url": "https://sageteaware.com/about-us/ondrej-sedlak/",
        "note": ""
      }
    ],
    "image": "images/sageteaware-com.jpg",
    "bookmarks": [
      "https://sageteaware.com/",
      "https://sageteaware.com/about-us/jana-matiscik/"
    ]
  },
  {
    "key": "mirotea.com",
    "name": "Miro Tea",
    "url": "https://mirotea.com/collections/tea-accessories",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "pitcher",
      "cup",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "glass",
      "wood"
    ],
    "price": 1,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Seattle tea shop and café with numbered soda-glazed teapots and gaiwans (about $70–100), glass pitchers, trays and tea tools.",
    "trust": "good",
    "ratings": [
      {
        "source": "Google (via Birdeye)",
        "rating": 4.7,
        "scale": 5,
        "count": 852,
        "url": "https://reviews.birdeye.com/miro-tea-146829605934265"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/mirotea-com.jpg",
    "bookmarks": [
      "https://mirotea.com/collections/tea-accessories"
    ]
  },
  {
    "key": "kongmountaintea.com",
    "name": "Kong Mountain Tea",
    "url": "https://www.kongmountaintea.com/teaware",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "gaiwan",
      "cup",
      "teapot",
      "tray",
      "jar"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood-fired",
      "jianshui",
      "glass",
      "yixing"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Cambridge MA tea shop selling gaiwans mostly $88-168 from named Jingdezhen and Yunnan studios, plus tea.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 715,
        "url": "https://www.etsy.com/shop/KongMountainTea"
      }
    ],
    "reputation": "Steepster commenters say teaware matched site descriptions; one TeaChat buyer notes \"handmade\" pots are half-handmade, mould-shaped.",
    "reputationUrl": "https://steepster.com/discuss/45574-what-do-we-think-of-kong-mountain-tea",
    "artists": [
      {
        "name": "Bian Studio",
        "url": "https://www.kongmountaintea.com/gaiwan?category=Bian+Studio",
        "note": "Jingdezhen glazed gaiwans"
      },
      {
        "name": "Pupu Studio",
        "url": "https://www.kongmountaintea.com/exploring-teaware-studios/pupustudio",
        "note": "Jianshui teaware, Yunnan"
      },
      {
        "name": "Tongtong's Studio",
        "url": "https://www.kongmountaintea.com/exploring-teaware-studios/tongtongstudio",
        "note": "teaware, Yunnan"
      },
      {
        "name": "Jianyuyin",
        "url": "https://www.kongmountaintea.com/exploring-teaware-studios/jianyuyin",
        "note": "Jingdezhen ceramics"
      },
      {
        "name": "Yannongdu",
        "url": "https://www.kongmountaintea.com/exploring-teaware-studios/yannongdu",
        "note": "potter studio"
      },
      {
        "name": "Huang Yan",
        "url": "https://www.kongmountaintea.com/exploring-teaware-studios/huangyan",
        "note": "simple Jingdezhen ceramics"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://www.kongmountaintea.com/teaware"
    ]
  },
  {
    "key": "bestceramics.cn",
    "name": "Best Ceramics · Serenity & Art",
    "url": "https://bestceramics.cn/",
    "status": "ok",
    "country": "China",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Dehua blanc de chine porcelain teaware curated with Taiwu Gallery (Singapore), plus lacquer and kintsugi work; example teapot set $269.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 4.2,
        "scale": 5,
        "count": 8,
        "url": "https://www.trustpilot.com/review/bestceramics.cn"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Hong Jianpeng",
        "url": "https://bestceramics.cn/pages/hong-jianpeng",
        "note": "Dehua porcelain relief master"
      },
      {
        "name": "Miao Dongdong",
        "url": "https://bestceramics.cn/pages/dongdong",
        "note": "Dehua porcelain"
      },
      {
        "name": "Huang Qiuyang",
        "url": "https://bestceramics.cn/pages/huang-qiuyang",
        "note": "Dehua porcelain"
      },
      {
        "name": "A Xiao",
        "url": "https://bestceramics.cn/pages/xu-wenlue",
        "note": "Dehua porcelain"
      }
    ],
    "image": "images/bestceramics-cn.jpg",
    "bookmarks": [
      "https://bestceramics.cn/"
    ]
  },
  {
    "key": "gallerydaunjae.com",
    "name": "Gallery Daunjae",
    "url": "https://gallerydaunjae.com/category/tea-potgaiwan/78/",
    "status": "ok",
    "country": "South Korea",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "pitcher",
      "cup",
      "chawan",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "korean"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Ulsan gallery selling teapots, gaiwan, pitchers and cups by several Korean potters, including buncheong and wood-fired pieces. Items are credited by maker initials.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "TeaForum buyers describe smooth ordering and prompt service, and list it among favored vendors (older posts).",
    "reputationUrl": null,
    "artists": [
      {
        "name": "Kwon Hyuck-Moon",
        "url": "https://gallerydaunjae.com/category/tea-potgaiwan/78/",
        "note": "buncheong wood-fired teapots"
      },
      {
        "name": "Lee Jong-Tae & Lee Boo-Won",
        "url": "https://gallerydaunjae.com/product/ljtlbw-teapot28/2944/",
        "note": "teapots"
      },
      {
        "name": "Keum Tae-Woong",
        "url": "https://gallerydaunjae.com/product/ktw-teapot23/2260/",
        "note": "teapots"
      },
      {
        "name": "Kim Me-Hee",
        "url": "https://gallerydaunjae.com/product/kmh-teapot20/3404/",
        "note": "purple-glaze teapots"
      },
      {
        "name": "Kang Jun-Ho",
        "url": "https://gallerydaunjae.com/product/kjh-teapot54/2323/",
        "note": "cobalt-glaze teapots, pitchers"
      }
    ],
    "image": "images/gallerydaunjae-com.jpg",
    "bookmarks": [
      "https://gallerydaunjae.com/category/tea-potgaiwan/78/?page=2"
    ]
  },
  {
    "key": "hibiki-an.com",
    "name": "Hibiki-an",
    "url": "https://www.hibiki-an.com/index.php/cPath/23",
    "status": "ok",
    "country": "Japan",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "accessories"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "porcelain",
      "glass",
      "metal",
      "wood"
    ],
    "price": 1,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Uji green tea shop with a teapots and cups section: kyusu, yunomi, yuzamashi and tea accessories. Mix of handcrafted and plain factory pieces.",
    "trust": "mixed",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 3.3,
        "scale": 5,
        "count": 17,
        "url": "https://www.trustpilot.com/review/hibiki-an.com"
      }
    ],
    "reputation": "Trustpilot reviewers praise tea and service, but one alleges deleted negative reviews and an unresolved payment dispute.",
    "reputationUrl": "https://www.trustpilot.com/review/hibiki-an.com",
    "artists": [
      {
        "name": "Eizan Okuda",
        "url": "https://www.hibiki-an.com/product_info.php/cPath/23/products_id/2236",
        "note": "Hoen Baika yunomi"
      }
    ],
    "image": "images/hibiki-an-com.jpg",
    "bookmarks": [
      "https://www.hibiki-an.com/index.php/cPath/23"
    ]
  },
  {
    "key": "thes-du-japon.com",
    "name": "Thés du Japon",
    "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2&language=en",
    "status": "ok",
    "country": "Japan",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "pitcher",
      "kettle",
      "jar",
      "accessories"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "metal",
      "wood"
    ],
    "price": null,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Tokyo tea shop with teaware from named Japanese potters and workshops (Tokoname, Arita, Hagi, Bizen, Shigaraki, cast iron, lacquer), with a collection page per artisan.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "TeaTalk forum buyers say the teas are consistently good and keep reordering; no scam reports found.",
    "reputationUrl": null,
    "artists": [
      {
        "name": "Asahi-yaki",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_178&language=en",
        "note": ""
      },
      {
        "name": "Bigetsu",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_182&language=en",
        "note": ""
      },
      {
        "name": "Chiba Mitsuhiro",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_250&language=en",
        "note": ""
      },
      {
        "name": "Fujita Tokuta",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_269&language=en",
        "note": ""
      },
      {
        "name": "Fujiwara Akira",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_201&language=en",
        "note": ""
      },
      {
        "name": "Gyokkô",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_221&language=en",
        "note": ""
      },
      {
        "name": "Hakusan",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_197&language=en",
        "note": ""
      },
      {
        "name": "Hattori Takayoshi",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_291&language=en",
        "note": ""
      },
      {
        "name": "Hara Taisuke",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_290&language=en",
        "note": ""
      },
      {
        "name": "Hokuryû",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_196&language=en",
        "note": ""
      },
      {
        "name": "Iroku",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_183&language=en",
        "note": ""
      },
      {
        "name": "Jinshû (Itô Seiji)",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_193&language=en",
        "note": ""
      },
      {
        "name": "Jitsuzan",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_258&language=en",
        "note": ""
      },
      {
        "name": "Kikuchi Shingo",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_208&language=en",
        "note": ""
      },
      {
        "name": "Kuwabara Tetsuo",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_281&language=en",
        "note": ""
      },
      {
        "name": "Kobashi Masaaki",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_189&language=en",
        "note": ""
      },
      {
        "name": "Maekawa Junzô",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_249&language=en",
        "note": ""
      },
      {
        "name": "Mizuno Hiroyuki",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_289&language=en",
        "note": ""
      },
      {
        "name": "Mizuno Hiroshi",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_229&language=en",
        "note": ""
      },
      {
        "name": "Miyoshi Shiori",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_285&language=en",
        "note": ""
      },
      {
        "name": "Murata Yoshiki",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_191&language=en",
        "note": ""
      },
      {
        "name": "Nakao Munehiro",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_277&language=en",
        "note": ""
      },
      {
        "name": "Nagayanagi Kôsei",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_264&language=en",
        "note": ""
      },
      {
        "name": "Nakada Hikaru",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_260&language=en",
        "note": ""
      },
      {
        "name": "Nakagawa Takanori",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_273&language=en",
        "note": ""
      },
      {
        "name": "Nishi Takayuki",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_203&language=en",
        "note": ""
      },
      {
        "name": "Nobuhara Katsushi",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_195&language=en",
        "note": ""
      },
      {
        "name": "Ônishi Satoki",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_287&language=en",
        "note": ""
      },
      {
        "name": "Omata Kanjô",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_292&language=en",
        "note": ""
      },
      {
        "name": "Ôtsuki Shun",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_223&language=en",
        "note": ""
      },
      {
        "name": "Saihô",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_209&language=en",
        "note": ""
      },
      {
        "name": "Sasaki Nami",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_275&language=en",
        "note": ""
      },
      {
        "name": "Sasaoka Motozô",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_224&language=en",
        "note": ""
      },
      {
        "name": "Sawada Tomohiro",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_252&language=en",
        "note": ""
      },
      {
        "name": "Shimizu Jun",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_185&language=en",
        "note": ""
      },
      {
        "name": "Shiraiwa Taisuke",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_192&language=en",
        "note": ""
      },
      {
        "name": "Suigetsu",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_184&language=en",
        "note": ""
      },
      {
        "name": "Taisen",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_188&language=en",
        "note": ""
      },
      {
        "name": "Tanikawa Jin",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_280&language=en",
        "note": ""
      },
      {
        "name": "Takasuke kiln",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_204&language=en",
        "note": ""
      },
      {
        "name": "Tsuzuki Yutaka",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_270&language=en",
        "note": ""
      },
      {
        "name": "Yagi Nobuki",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_242&language=en",
        "note": ""
      },
      {
        "name": "Yamada Yûtarô",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_187&language=en",
        "note": ""
      },
      {
        "name": "Yamahei Kiln",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_206&language=en",
        "note": ""
      },
      {
        "name": "Yôgetsu",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_286&language=en",
        "note": ""
      },
      {
        "name": "Yoshiha Yohei",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_207&language=en",
        "note": ""
      },
      {
        "name": "Yamane Seigan",
        "url": "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_210&language=en",
        "note": ""
      }
    ],
    "image": "images/thes-du-japon-com.jpg",
    "bookmarks": [
      "https://www.thes-du-japon.com/index.php?main_page=index&cPath=2_129_210&srsltid=AfmBOor2SKOEulbwrWIYHzRlxSpv3zHPw2Yg8XNHIffetd4rfkL-ynhW"
    ]
  },
  {
    "key": "chamoods.com",
    "name": "Cha Moods",
    "url": "https://www.chamoods.com/collections/handmade",
    "status": "ok",
    "country": "China",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "wood-fired",
      "porcelain",
      "yixing"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "One-of-a-kind teaware from Jingdezhen gallery studios: mostly wood-fired cups, gaiwans and teapots, plus Yixing and Chaozhou clay pots. Gaiwans about $115.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/chamoods-com.jpg",
    "bookmarks": [
      "https://www.chamoods.com/collections/handmade"
    ]
  },
  {
    "key": "etsy.com/ArBeeCeramics",
    "name": "ArBeeCeramics",
    "url": "https://www.etsy.com/shop/ArBeeCeramics",
    "status": "blocked",
    "country": "Thailand",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "gaiwan",
      "pitcher",
      "cup",
      "chawan",
      "jar"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Canadian potter Robin selling handmade gongfu teapots, gaiwan, shiboridashi, kyusu, cups and chawan, plus some Thai tea. Own site: arbeeceramics.com.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 4.9,
        "scale": 5,
        "count": 550,
        "url": "https://www.etsy.com/shop/ArBeeCeramics"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Robin (ArBeeCeramics)",
        "url": "https://www.etsy.com/shop/ArBeeCeramics",
        "note": "handmade gongfu teapots, shino and satin glazes"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://www.etsy.com/il-en/shop/ArBeeCeramics"
    ]
  },
  {
    "key": "jonathansteele.studio",
    "name": "Jonathan Steele Studio",
    "url": "https://jonathansteele.studio/shop-1",
    "status": "ok",
    "country": "United States",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "wood-fired",
      "stoneware"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "One potter making small-batch wood-fired Shigaraki-style teapots and cups for gongfu. Collections release around February and July.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Jonathan Steele",
        "url": "https://jonathansteele.studio/shop-1",
        "note": "wood-fired teapots, gongfu teaware"
      }
    ],
    "image": "images/jonathansteele-studio.jpg",
    "bookmarks": [
      "https://jonathansteele.studio/shop"
    ]
  },
  {
    "key": "store-chazhiji.com",
    "name": "Cha Zhi Ji",
    "url": "https://store-chazhiji.com/collections/all-teaware",
    "status": "ok",
    "country": "Malaysia",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": true,
    "description": "Teaware store of Malaysian tea house Cha Zhi Ji: graded Yixing teapots (from about $295), Qing-dynasty antique cups, clay trays and coasters.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": null,
    "bookmarks": [
      "https://store-chazhiji.com/collections/all-teaware?page=4&phcursor=eyJhbGciOiJIUzI1NiJ9.eyJzayI6InByb2R1Y3RfbGluZV9pdGVtc19jb3VudCIsInN2IjowLCJkIjoiZiIsInVpZCI6NDUxNjU0MDU4OTY5OTYsImwiOjE2LCJvIjowLCJyIjoiQ0RQIiwidiI6MSwicCI6NH0.-rXf1O9QAsF7Dgq9iCVgJH3EaclCDqYhsjTESiWJrsg"
    ]
  },
  {
    "key": "fookmingtong.com",
    "name": "Fook Ming Tong",
    "url": "https://www.fookmingtong.com/en/collections/all-tea-accessories",
    "status": "ok",
    "country": "Hong Kong",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "porcelain",
      "celadon",
      "glass"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Hong Kong tea retailer with its own-brand Yixing purple clay, Jingdezhen porcelain, Longquan celadon and glass teaware.",
    "trust": "mixed",
    "ratings": [
      {
        "source": "Tea Guardian",
        "rating": 2,
        "scale": 5,
        "count": 1,
        "url": "https://www.teaguardian.com/teashop-finder/listing/fook-ming-tong"
      }
    ],
    "reputation": "Sparse reviews: staff praised by Time Out, but a Tea Guardian reviewer calls prices high for average-quality tea.",
    "reputationUrl": "https://www.teaguardian.com/teashop-finder/listing/fook-ming-tong",
    "artists": [],
    "image": "images/fookmingtong-com.jpg",
    "bookmarks": [
      "https://www.fookmingtong.com/en"
    ]
  },
  {
    "key": "yushu.uk",
    "name": "Yushu Tea Gallery",
    "url": "https://www.yushu.uk/shop/teawares",
    "status": "ok",
    "country": "United Kingdom",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "tray",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "korean"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "London tea gallery (founded in Guangzhou 2014) selling teaware from many named Chinese, Korean, Japanese and Western makers, plus tea.",
    "trust": "good",
    "ratings": [
      {
        "source": "Google",
        "rating": 4.9,
        "scale": 5,
        "count": 31,
        "url": "https://www.findglocal.com/GB/London/235473409645566/Yushu-Tea-Gallery"
      }
    ],
    "reputation": "Visitors praise friendly, knowledgeable staff and curated ceramics at the London tea gallery; no Reddit threads found.",
    "reputationUrl": "https://www.corner.inc/place/pdmkcjdLnATf",
    "artists": [
      {
        "name": "Zhanghao & Chenyi",
        "url": "https://www.yushu.uk/zhanghao-chenyi",
        "note": ""
      },
      {
        "name": "Mitch Iburg",
        "url": "https://www.yushu.uk/mitch-iburg",
        "note": ""
      },
      {
        "name": "HouShi",
        "url": "https://www.yushu.uk/shop/p/houshi-quietwhite-gongdaobei",
        "note": ""
      },
      {
        "name": "XingHua",
        "url": "https://www.yushu.uk/shop/p/xinghua-gongdaobei",
        "note": ""
      },
      {
        "name": "Daniel Milbourn",
        "url": "https://www.yushu.uk/shop/p/daniel-milbourn-gongdaobei-3",
        "note": ""
      },
      {
        "name": "Dezhi",
        "url": "https://www.yushu.uk/shop/p/dezhi-suyubai-dehua-white-porcelain-gongdaobei",
        "note": ""
      },
      {
        "name": "Huangsheng",
        "url": "https://www.yushu.uk/shop/p/huangsheng-qingyi-gongdaobei",
        "note": ""
      },
      {
        "name": "Imai Michi",
        "url": "https://www.yushu.uk/shop/p/imaimichi-gdb",
        "note": ""
      },
      {
        "name": "Lingshuai",
        "url": "https://www.yushu.uk/shop/p/lingshuai-slip-glazed-gongdaobei",
        "note": ""
      },
      {
        "name": "Zhendong",
        "url": "https://www.yushu.uk/shop/p/zhendong-hidden-jade-gongdaobei",
        "note": ""
      },
      {
        "name": "Xinliu",
        "url": "https://www.yushu.uk/shop/p/xinliu-silver-painted-gongdaobei",
        "note": ""
      },
      {
        "name": "Yiyi",
        "url": "https://www.yushu.uk/shop/p/yi-yi-rust-texture-gongdaobei",
        "note": ""
      },
      {
        "name": "Yujian",
        "url": "https://www.yushu.uk/shop/p/yujian-chaozhou-red-clay-pot-x8flx-3da4z",
        "note": ""
      },
      {
        "name": "Park Sung Wook",
        "url": "https://www.yushu.uk/shop/p/p-teapot",
        "note": ""
      },
      {
        "name": "XiaoYe",
        "url": "https://www.yushu.uk/shop/p/xiaoye-black-glazed-rusticgaiwan",
        "note": ""
      },
      {
        "name": "Master Guo",
        "url": "https://www.yushu.uk/shop/p/masterguoxuhegaiwan",
        "note": ""
      },
      {
        "name": "Mathieu Jones",
        "url": "https://www.yushu.uk/shop/p/matteacaddy",
        "note": ""
      },
      {
        "name": "Nosan Clay Studio",
        "url": "https://www.yushu.uk/shop/p/nosan-clay-studio-silver-lotus-teacup",
        "note": ""
      },
      {
        "name": "Fenghui",
        "url": "https://www.yushu.uk/shop/p/fenghui-luohen-teapot",
        "note": ""
      },
      {
        "name": "Liuxian",
        "url": "https://www.yushu.uk/shop/p/liuxian-sanzu-teapot",
        "note": ""
      },
      {
        "name": "Yunlong",
        "url": "https://www.yushu.uk/shop/p/yunlongredcliffcup",
        "note": ""
      }
    ],
    "image": "images/yushu-uk.jpg",
    "bookmarks": [
      "https://www.yushu.uk/shop/teawares"
    ]
  },
  {
    "key": "yoshien.com",
    "name": "Yoshi En",
    "url": "https://www.yoshien.com/en/teaware/",
    "status": "ok",
    "country": "Germany",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "kettle",
      "tray",
      "jar",
      "accessories"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "yixing",
      "nixing",
      "metal"
    ],
    "price": null,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "German tea shop with an Artists & Studios section: Japanese kyusu and matcha bowls, Chinese gongfu pots, Nixing and iron kettles, from named potters and studios.",
    "trust": "good",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 4.9,
        "scale": 5,
        "count": 1275,
        "url": "https://www.trustpilot.com/review/yoshien.com"
      }
    ],
    "reputation": "No Reddit threads found; Trustpilot reviewers praise quality, fast shipping and support.",
    "reputationUrl": "https://www.trustpilot.com/review/yoshien.com",
    "artists": [
      {
        "name": "Lars Kanter",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Berlin potter, East Asian-influenced"
      },
      {
        "name": "Sawa Hozan",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Shigaraki-yaki teaware"
      },
      {
        "name": "Zhang Ruiduan",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Chaozhou clay teapots, Yu De Tang"
      },
      {
        "name": "Takashi Endoh",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Japanese teaware"
      },
      {
        "name": "Kaikado",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Kyoto tea caddies"
      },
      {
        "name": "Wu Haoyu",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Chinese teaware"
      },
      {
        "name": "Jinshu",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Japanese teaware"
      },
      {
        "name": "Petr Novak",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Czech potter"
      },
      {
        "name": "Yoshikawa Setsudo",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Jinsui",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Tokoname kyusu studio since 1850"
      },
      {
        "name": "Tokuta Fujita",
        "url": "https://www.yoshien.com/en/artisans/",
        "note": "Tokoname-yaki potter"
      }
    ],
    "image": "images/yoshien-com.jpg",
    "bookmarks": [
      "https://www.yoshien.com/artisans/"
    ]
  },
  {
    "key": "etsy.com/SimonManoha",
    "name": "SimonManoha",
    "url": "https://www.etsy.com/shop/SimonManoha",
    "status": "blocked",
    "country": "France",
    "sellerType": "marketplace",
    "items": [
      "chawan",
      "cup",
      "teapot",
      "jar"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Ceramicist in Le Puy-en-Velay making hand-carved and wood-fired stoneware chawan, yunomi and teapots from local clays. Tea bowls about $85-180.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 4.9,
        "scale": 5,
        "count": 355,
        "url": "https://www.etsy.com/shop/SimonManoha"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Simon Manoha",
        "url": "https://www.etsy.com/shop/SimonManoha",
        "note": "carved and wood-fired stoneware tea bowls"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://www.etsy.com/shop/SimonManoha"
    ]
  },
  {
    "key": "keramikazlesa.cz",
    "name": "Keramika z lesa",
    "url": "https://www.keramikazlesa.cz/cajova-keramika",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "jar"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Prague studio of one potter making tea ceramics (teapots, gaiwan, cups, chawan) with forest and animal motifs, wood-fired and nuka pieces. Teaware only.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Markéta Kazdová",
        "url": "https://www.keramikazlesa.cz/o-nas",
        "note": "wood-fired and painted tea ceramics, Czech"
      }
    ],
    "image": "images/keramikazlesa-cz.jpg",
    "bookmarks": [
      "https://www.keramikazlesa.cz/cajova-keramika"
    ]
  },
  {
    "key": "taurlia.com",
    "name": "Taurlia (陶作坊)",
    "url": "https://www.taurlia.com/categories/tea-ware",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "kettle",
      "tray",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "metal"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Xizhi, New Taipei studio-brand making own-clay and Ru-style porcelain teaware, plus collaboration series with named Taiwanese ceramists and tea artists. Teapots about NT$4,850-12,500.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "陳威恩",
        "url": "https://www.taurlia.com/categories/taiwanese-ceramist陳威恩",
        "note": "Taiwanese ceramist, master series"
      },
      {
        "name": "吳德亮",
        "url": "https://www.taurlia.com/categories/taiwanese-ceramist-吳德亮",
        "note": "Taiwanese ceramist, new literati teapots"
      },
      {
        "name": "李啟彰",
        "url": "https://www.taurlia.com/categories/crossovermasterseries",
        "note": "collaboration series"
      }
    ],
    "image": "images/taurlia-com.jpg",
    "bookmarks": [
      "https://www.taurlia.com/"
    ]
  },
  {
    "key": "rawsoul.cz",
    "name": "Raw Soul",
    "url": "https://www.rawsoul.cz/en/ceramics/",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "gallery",
    "items": [
      "gaiwan",
      "cup",
      "chawan",
      "pitcher",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": false,
    "vintage": true,
    "description": "Czech tea-ware shop run by a long-time tea enthusiast: ceramic gaiwan, shiboridashi, yunomi and chawan in named series, plus vintage teaware and accessories. Makers are not credited.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/rawsoul-cz.jpg",
    "bookmarks": [
      "https://www.rawsoul.cz/en/ceramics/?fbclid=IwY2xjawPOLVpleHRuA2FlbQIxMABicmlkETFnVTVHZDRaS0xUR2laRTRFc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHt71qsCskIxRt2bPMQEy3QAwOpXzSykrzrN9kqt6olrN4rrCT_oEDvQhqgLo_aem_k0EkdxPvj89Afa3FpXwh1g"
    ]
  },
  {
    "key": "thejadeleaf.com",
    "name": "The Jade Leaf",
    "url": "https://thejadeleaf.com/collections/teaware",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "tray",
      "kettle",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "celadon"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Taiwan studio selling its own handmade teaware made with natural glaze formulations, plus tea. Celadon and qingbai porcelain, ash glazes, textured clay.",
    "trust": "good",
    "ratings": [
      {
        "source": "on-site reviews",
        "rating": 4.92,
        "scale": 5,
        "count": 27,
        "url": "https://thejadeleaf.com/"
      }
    ],
    "reputation": "Steepster reviewers were impressed with the teas sampled from this Taiwanese seller.",
    "reputationUrl": "https://steepster.com/companies/the-jade-leaf",
    "artists": [
      {
        "name": "The Jade Leaf studio",
        "url": "https://thejadeleaf.com/collections/teaware",
        "note": "own handmade celadon and ash-glaze teaware, Taiwan"
      }
    ],
    "image": "images/thejadeleaf-com.jpg",
    "bookmarks": [
      "https://thejadeleaf.com/products/white-textured-chahai-185ml",
      "https://thejadeleaf.com/collections/teaware"
    ]
  },
  {
    "key": "essenceoftea.com",
    "name": "The Essence of Tea",
    "url": "https://essenceoftea.com/collections/porcelain-teacups",
    "status": "ok",
    "country": "China",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "tray"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "porcelain",
      "wood-fired"
    ],
    "price": null,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": true,
    "description": "Chinese tea shop selling puerh and yancha alongside gongfu teaware: porcelain cups, wood-fired gaiwans, Yixing pots and some antique-style pieces.",
    "trust": "mixed",
    "ratings": [],
    "reputation": "Mixed Steepster and TeaForum opinions: teas called decent but unremarkable, with a few enthusiastic reviews of individual teas.",
    "reputationUrl": "https://steepster.com/companies/the-essence-of-tea",
    "artists": [
      {
        "name": "Hui Xiang Yun (Yixing teapot line)",
        "url": "https://essenceoftea.com/collections/masterpiece-yixing-teapots",
        "note": "masterpiece Yixing teapots"
      }
    ],
    "image": "images/essenceoftea-com.jpg",
    "bookmarks": [
      "https://essenceoftea.com/collections/porcelain-teacups"
    ]
  },
  {
    "key": "verdanttea.com",
    "name": "Verdant Tea",
    "url": "https://verdanttea.com/teaware/new-arrivals",
    "status": "blocked",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "porcelain",
      "nixing"
    ],
    "price": null,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Direct-trade Chinese tea company that also sells one-of-a-kind artist teaware: Yixing, Nixing, Jian Zhan and Yi Xuan porcelain, tea pets.",
    "trust": "good",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 3.2,
        "scale": 5,
        "count": 1,
        "url": "https://www.trustpilot.com/review/verdanttea.com"
      }
    ],
    "reputation": "Steepster users praise customer service and tea quality; one review site calls teas pricey for the quality.",
    "reputationUrl": "https://steepster.com/companies/verdant-tea",
    "artists": [
      {
        "name": "Tang Xianwu",
        "url": "https://verdanttea.com/227235-nature-reawakening-yixing-tang-xianwu",
        "note": "Yixing teapots"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://verdanttea.com/teaware/new-arrivals"
    ]
  },
  {
    "key": "ketlee.in",
    "name": "Ketlee",
    "url": "https://www.ketlee.in/teaware",
    "status": "ok",
    "country": "India",
    "sellerType": "teashop",
    "items": [
      "gaiwan",
      "cup",
      "pitcher"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Indian tea company selling its own handcrafted stoneware gongfu teaware (gaiwans, cups, pitchers) along with Indian teas. Gaiwans about $135-400; no teapots listed.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Indian tea reviews on TeaForum/Steepster are mostly positive on quality, with some complaints about high prices and changing sale prices.",
    "reputationUrl": "https://steepster.com/companies/ketlee",
    "artists": [],
    "image": "images/ketlee-in.jpg",
    "bookmarks": [
      "https://www.ketlee.in/teaware"
    ]
  },
  {
    "key": "petrsklenickapottery.com",
    "name": "PS pottery",
    "url": "https://www.petrsklenickapottery.com/shop",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "artist",
    "items": [
      "teapot",
      "jar",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Petr Sklenicka (b. 1999), Czech potter selling small individually numbered teapots, bowls and tea jars. Most listings sell out quickly (teapots EUR 140-210).",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Petr Sklenicka",
        "url": "https://www.petrsklenickapottery.com/shop",
        "note": "small numbered handmade teapots, Czech"
      }
    ],
    "image": "images/petrsklenickapottery-com.jpg",
    "bookmarks": [
      "https://www.petrsklenickapottery.com/shop"
    ]
  },
  {
    "key": "thechineseteashop.com",
    "name": "The Chinese Tea Shop",
    "url": "https://thechineseteashop.com/collections",
    "status": "ok",
    "country": "Canada",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "jianshui"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": true,
    "description": "Vancouver tea shop selling Yixing and other Chinese teapots, gaiwans and cups, including vintage 1970s-80s pots. Teapots about $180-400.",
    "trust": "good",
    "ratings": [
      {
        "source": "Tripadvisor",
        "rating": 4.9,
        "scale": 5,
        "count": 24,
        "url": "https://www.tripadvisor.ca/Restaurant_Review-g154943-d2065655-Reviews-The_Chinese_Tea_Shop-Vancouver_British_Columbia.html"
      }
    ],
    "reputation": "Vancouver shop praised on Tripadvisor for the owner's knowledge and tea selection; no Reddit threads found.",
    "reputationUrl": "https://www.tripadvisor.ca/Restaurant_Review-g154943-d2065655-Reviews-The_Chinese_Tea_Shop-Vancouver_British_Columbia.html",
    "artists": [],
    "image": "images/thechineseteashop-com.jpg",
    "bookmarks": [
      "https://thechineseteashop.com/collections"
    ]
  },
  {
    "key": "weisceramics.com",
    "name": "WEIS CERAMICS",
    "url": "https://www.weisceramics.com/products",
    "status": "ok",
    "country": "Poland",
    "sellerType": "artist",
    "items": [
      "gaiwan",
      "cup",
      "pitcher",
      "chawan"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Agnieszka Weis, Gdansk potter making textured hand-built gaiwans, cups, shiboridashi and cha hai. Gaiwans about 420-550 PLN. Also runs workshops and a collaboration line with Szpunar.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Agnieszka Weis",
        "url": "https://www.weisceramics.com/products",
        "note": "textured handbuilt gaiwans and cups, Poland"
      }
    ],
    "image": "images/weisceramics-com.jpg",
    "bookmarks": [
      "https://www.weisceramics.com/products",
      "https://www.weisceramics.com/products?page=1"
    ]
  },
  {
    "key": "dadotea.co",
    "name": "DADOTEA",
    "url": "https://dadotea.co/collections/all-teaware",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "pitcher",
      "tray"
    ],
    "traditions": [
      "korean"
    ],
    "materials": [
      "porcelain",
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Korean tea brand selling handcrafted Korean teaware (white porcelain, buncheong) alongside matcha and leaf tea.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Moomooyo",
        "url": "https://dadotea.co/pages/moomooyo",
        "note": "buncheong ceramics, Korea"
      },
      {
        "name": "Sorangyo",
        "url": "https://dadotea.co/pages/sorangyo",
        "note": "Korean ceramics"
      }
    ],
    "image": "images/dadotea-co.jpg",
    "bookmarks": [
      "https://dadotea.co/collections/all-teaware"
    ]
  },
  {
    "key": "kuura.co",
    "name": "KUURACORP",
    "url": "https://kuura.co/collections/teaware-accessories",
    "status": "ok",
    "country": "Australia",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "glass",
      "metal",
      "wood"
    ],
    "price": 1,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Melbourne pu-erh specialist with a teaware range: handmade ceramics by Minna Graham, Dehua porcelain, KINTO glass and pewter/titanium tools.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Kuura's pu-erh is well reviewed on Steepster, TeaDB and blogs; no teaware-specific or Reddit feedback found.",
    "reputationUrl": "https://steepster.com/companies/kuura",
    "artists": [
      {
        "name": "Minna Graham",
        "url": "https://kuura.co/products/kuura-teacup-by-minna-graham-oyster",
        "note": "handmade ceramic cups, plates, tea boats"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://kuura.co/collections/teaware-accessories"
    ]
  },
  {
    "key": "taoteaware.com",
    "name": "Tao Teaware",
    "url": "https://taoteaware.com/",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "kettle",
      "pitcher",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [],
    "price": 1,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "US shop with affordable gongfu teaware (Essentials line) and a handmade teapot/gaiwan line, plus tea and tea accessories. Items about $30-140.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "on-site reviews",
        "rating": 4.89,
        "scale": 5,
        "count": 561,
        "url": "https://taoteaware.com/"
      }
    ],
    "reputation": "Own-site reviews praise pour quality, packaging and service; no independent Reddit discussion found.",
    "reputationUrl": "https://taoteaware.com/",
    "artists": [],
    "image": "images/taoteaware-com.jpg",
    "bookmarks": [
      "https://taoteaware.com/"
    ]
  },
  {
    "key": "jeremykeala.com",
    "name": "Jeremy Keala",
    "url": "https://jeremykeala.com/boutique/",
    "status": "ok",
    "country": "France",
    "sellerType": "artist",
    "items": [
      "cup",
      "chawan"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Potter Jeremy Keala selling tea bowls (EUR 50-95) and tea cups (EUR 40-60).",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Jeremy Keala",
        "url": "https://jeremykeala.com/boutique/",
        "note": "tea bowls and cups, handmade"
      }
    ],
    "image": "images/jeremykeala-com.jpg",
    "bookmarks": [
      "https://jeremykeala.com/shop/"
    ]
  },
  {
    "key": "studioko.la",
    "name": "Studio Kō",
    "url": "https://www.studioko.la/collections/teaware",
    "status": "ok",
    "country": "United States",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "tray",
      "accessories"
    ],
    "traditions": [
      "korean"
    ],
    "materials": [
      "stoneware",
      "celadon",
      "glass",
      "wood",
      "metal"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Los Angeles gallery of contemporary Korean craft with a large teaware section: buncheong, celadon, glass and wooden tea tools by many named makers.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Moomooyo",
        "url": "https://www.studioko.la/collections/moomooyo",
        "note": "buncheong teapots and chawan, Korea"
      },
      {
        "name": "Jinho Choi",
        "url": "https://www.studioko.la/collections/jinho-choi",
        "note": "black chungja celadon gaiwan and cups"
      },
      {
        "name": "Multeo",
        "url": "https://www.studioko.la/collections/multeo",
        "note": "mist glass tea pitchers and cups"
      },
      {
        "name": "Hong Jun Park",
        "url": "https://www.studioko.la/collections/hong-jun-park",
        "note": "lacquered wooden tea scoops and saucers"
      },
      {
        "name": "Youjung Choi",
        "url": "https://www.studioko.la/collections/youjung-choi",
        "note": "glass tea server"
      },
      {
        "name": "Yuun",
        "url": "https://www.studioko.la/collections/yuun",
        "note": "dawn mist tea cups"
      },
      {
        "name": "Seoyen Choi",
        "url": "https://www.studioko.la/collections/seoyenchoi",
        "note": "Hap Study ceramic pieces"
      },
      {
        "name": "Siwol Kim",
        "url": "https://www.studioko.la/collections/siwol-kim",
        "note": "tea pick rests and coasters"
      },
      {
        "name": "Studio Foh",
        "url": "https://www.studioko.la/collections/studio-foh",
        "note": "leaf-shaped coasters and plates"
      },
      {
        "name": "Jiho Lee",
        "url": "https://www.studioko.la/collections/jiho-lee",
        "note": "bangjja brass ware"
      }
    ],
    "image": "images/studioko-la.jpg",
    "bookmarks": [
      "https://www.studioko.la/collections/teaware"
    ]
  },
  {
    "key": "yinchenstudio.com",
    "name": "Yinchen Studio",
    "url": "https://yinchenstudio.com/",
    "status": "ok",
    "country": "China",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "gaiwan",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "porcelain",
      "glass"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Yixing teapot shop organised by clay type (zhuni, zini, duanni, lvni), with cups, gaiwans and tea pets. Teapots mostly $120-250.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "on-site reviews",
        "rating": 4.9,
        "scale": 5,
        "count": 718,
        "url": "https://loox.io/s/Nke8fh3Oid"
      }
    ],
    "reputation": "Store-hosted reviews praise craftsmanship and repeat buyers; no independent or Reddit reports found.",
    "reputationUrl": "https://loox.io/s/Nke8fh3Oid",
    "artists": [],
    "image": "images/yinchenstudio-com.jpg",
    "bookmarks": [
      "https://yinchenstudio.com/"
    ]
  },
  {
    "key": "saanwu.com",
    "name": "Saanwu Studio",
    "url": "https://saanwu.com/collections/teapots",
    "status": "ok",
    "country": "China",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "gaiwan",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "yixing",
      "porcelain",
      "celadon",
      "stoneware"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Teaware shop (producer Guangzhou Saanwu) with Yixing zisha, Ru ware and Longquan celadon teapots, cups, gaiwans, plus some tea. Teapots about $98-400.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "on-site reviews",
        "rating": 4.9,
        "scale": 5,
        "count": 406,
        "url": "https://saanwu.com/collections/teapots"
      }
    ],
    "reputation": "Own-site reviews mostly positive with a few notes of slow shipping; no independent or Reddit reports found.",
    "reputationUrl": "https://saanwu.com/collections/teapots",
    "artists": [
      {
        "name": "Yang Junbao",
        "url": "https://saanwu.com/products/yixing-teapot-purple-clay-hand-made-qu-pot",
        "note": "hand-signed Yixing purple clay Qu pot"
      }
    ],
    "image": "images/saanwu-com.jpg",
    "bookmarks": [
      "https://saanwu.com/collections/teapots"
    ]
  },
  {
    "key": "ingenielsenpottery.com",
    "name": "Handmade pottery by Inge Nielsen",
    "url": "https://ingenielsenpottery.com/shop/",
    "status": "ok",
    "country": "Belgium",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "tray"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "porcelain",
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Brussels potter making Chinese-inspired teapots, cups and bowls in porcelain and iron-rich clay with shino, celadon and tenmoku glazes.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 339,
        "url": "https://www.etsy.com/shop/PotterybyIngeNielsen"
      }
    ],
    "reputation": "Discussed on TeaChat as Chinese-inspired teaware by a Brussels potter; Etsy buyers praise the teapots.",
    "reputationUrl": "https://www.teachat.com/viewtopic.php?t=20419",
    "artists": [
      {
        "name": "Inge Nielsen",
        "url": "https://ingenielsenpottery.com/shop/",
        "note": "Chinese-inspired porcelain and stoneware teapots"
      }
    ],
    "image": "images/ingenielsenpottery-com.jpg",
    "bookmarks": [
      "https://ingenielsenpottery.com/product/shino-porcelain-teapot-and-stoneware-plate-100ml/"
    ]
  },
  {
    "key": "chasingteas.com",
    "name": "Chasing Tea",
    "url": "https://chasingteas.com/collections/teapot",
    "status": "ok",
    "country": "",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "tray",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Teaware shop with named-maker pages for five makers, with many soda and wood-fired teapots plus zisha, gaiwan, cups and trays.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Bian",
        "url": "https://chasingteas.com/collections/bian",
        "note": ""
      },
      {
        "name": "Dilu",
        "url": "https://chasingteas.com/collections/dilu",
        "note": ""
      },
      {
        "name": "Mupu",
        "url": "https://chasingteas.com/collections/mupu",
        "note": ""
      },
      {
        "name": "Yu Binyou",
        "url": "https://chasingteas.com/collections/yu-bingyou",
        "note": ""
      },
      {
        "name": "Liu Xinglong",
        "url": "https://chasingteas.com/collections/liu-xinglong",
        "note": ""
      }
    ],
    "image": "images/chasingteas-com.jpg",
    "bookmarks": [
      "https://chasingteas.com/"
    ]
  },
  {
    "key": "sanguineteapots.com",
    "name": "Sanguine Teapots",
    "url": "https://www.sanguineteapots.com/shop",
    "status": "ok",
    "country": "United States",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "pitcher",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Mark Mohler, full-time potter in Pittsburgh focused on teaware: teapots (incl. left-handed), teabowls, cups, scoops. He also sells a little tea.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 1,
        "url": "https://www.etsy.com/shop/SanguineTeapots"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Mark Mohler",
        "url": "https://www.sanguineteapots.com/shop",
        "note": "stoneware teapots, teabowls, Pittsburgh"
      }
    ],
    "image": "images/sanguineteapots-com.jpg",
    "bookmarks": [
      "https://www.sanguineteapots.com/"
    ]
  },
  {
    "key": "songtea.com",
    "name": "Song Tea & Ceramics",
    "url": "https://songtea.com/pages/ceramics-by-artist",
    "status": "ok",
    "country": "United States",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "tray",
      "kettle",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood-fired",
      "celadon"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "San Francisco tea shop with curated ceramics by named potters (teapots about $480, teabowls $420-450). Tea and ceramics sold side by side.",
    "trust": "good",
    "ratings": [
      {
        "source": "Yelp",
        "rating": 4.9,
        "scale": 5,
        "count": 96,
        "url": "https://www.yelp.com/biz/song-tea-and-ceramics-san-francisco-2"
      }
    ],
    "reputation": "Old TeaForum thread: premium, beautiful shop, but a repeat buyer found the clay and some tea only average and pricey.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1163",
    "artists": [
      {
        "name": "Zhang Hao Yan",
        "url": "https://songtea.com/collections/zhang-hao-yan",
        "note": ""
      },
      {
        "name": "Huang Li Chia",
        "url": "https://songtea.com/collections/huang-li-chia",
        "note": ""
      },
      {
        "name": "Wang Wen De",
        "url": "https://songtea.com/collections/potter-wang-wen-de",
        "note": ""
      },
      {
        "name": "Zhang Yun Cheng",
        "url": "https://songtea.com/collections/potter-zhang-yun-cheng",
        "note": ""
      },
      {
        "name": "Lin + Wang",
        "url": "https://songtea.com/collections/potter-lin-wang",
        "note": ""
      }
    ],
    "image": "images/songtea-com.jpg",
    "bookmarks": [
      "https://songtea.com/pages/ceramics-by-artist"
    ]
  },
  {
    "key": "yunnancraft.com",
    "name": "Yunnan Craft",
    "url": "https://www.yunnancraft.com/en/teaware/",
    "status": "ok",
    "country": "China",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "jianshui",
      "nixing",
      "wood-fired"
    ],
    "price": 1,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Kunming shop selling pu-erh and other teas plus about 258 teaware items: Yixing, Jianshui and Nixing teapots, gaiwans, cups, trays.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Around 2021, TeaForum and Steepster users found it friendly with fair prices; one buyer could not pay by PayPal invoice only.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=2138",
    "artists": [
      {
        "name": "Master Qiu",
        "url": "https://www.yunnancraft.com/en/teaware/#manufacturer-master_qiu",
        "note": ""
      },
      {
        "name": "Yu Feng",
        "url": "https://www.yunnancraft.com/en/teaware/#manufacturer-yu_feng",
        "note": ""
      }
    ],
    "image": "images/yunnancraft-com.jpg",
    "bookmarks": [
      "https://www.yunnancraft.com/en/teaware/"
    ]
  },
  {
    "key": "pu-erh.sk",
    "name": "Pu-erh.sk",
    "url": "https://www.pu-erh.sk/product-category/artists/",
    "status": "ok",
    "country": "Slovakia",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "pitcher",
      "jar",
      "kettle",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired",
      "yixing",
      "jianshui"
    ],
    "price": null,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Slovak pu-erh shop that also sells teaware by five named potters (mostly Czech). Aged pu-erh and teaware sold together.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Pu-erh vendor guide notes positive reviews from European tea bloggers; thin, older forum evidence.",
    "reputationUrl": "https://teadb.org/puerh-vendor-guide/",
    "artists": [
      {
        "name": "Jiří Lang",
        "url": "https://www.pu-erh.sk/product-category/artists/jiri-lang/",
        "note": "wood-fired ceramics, Czech"
      },
      {
        "name": "Wen-Chiao Lin",
        "url": "https://www.pu-erh.sk/product-category/artists/wen-chiao-lin/",
        "note": ""
      },
      {
        "name": "Matteo Bosisio",
        "url": "https://www.pu-erh.sk/product-category/artists/matteo/",
        "note": ""
      },
      {
        "name": "Andrzej Bero",
        "url": "https://www.pu-erh.sk/product-category/artists/andrzej-bero/",
        "note": ""
      },
      {
        "name": "Jiří Duchek",
        "url": "https://www.pu-erh.sk/product-category/artists/jiri-duchek/",
        "note": "plates, cups, chawan"
      }
    ],
    "image": "images/pu-erh-sk.jpg",
    "bookmarks": [
      "https://www.pu-erh.sk/product-category/artists/jiri-lang/",
      "https://www.pu-erh.sk/shop/"
    ]
  },
  {
    "key": "teance.com",
    "name": "Teance Fine Teas",
    "url": "https://www.teance.com/teaware-other/traditional-teaware/",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "porcelain"
    ],
    "price": 1,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Berkeley tea shop with an inexpensive traditional gongfu teaware range ($6-72): purple clay cups, porcelain gaiwans. Makers not named.",
    "trust": "good",
    "ratings": [
      {
        "source": "Yelp",
        "rating": 4.3,
        "scale": 5,
        "count": 238,
        "url": "https://www.yelp.com/biz/teance-fine-teas-berkeley"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/teance-com.jpg",
    "bookmarks": [
      "https://www.teance.com/teaware-other/traditional-teaware/"
    ]
  },
  {
    "key": "maudandmabel.com",
    "name": "Maud and Mabel",
    "url": "https://maudandmabel.com/search?q=teapot&type=product",
    "status": "ok",
    "country": "United Kingdom",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "jar",
      "pitcher"
    ],
    "traditions": [
      "western",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain"
    ],
    "price": null,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Hampstead (London) gallery of studio ceramics by 90+ artists, with a designer teapots collection.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/maudandmabel-com.jpg",
    "bookmarks": [
      "https://maudandmabel.com/collections/teapots"
    ]
  },
  {
    "key": "jiangnanart.shop",
    "name": "Jiangnan Art Tea",
    "url": "https://jiangnanart.shop/collections/teapot",
    "status": "ok",
    "country": "China",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "tray",
      "kettle",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "porcelain",
      "nixing"
    ],
    "price": 1,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Shopify store selling Chinese tea and mostly affordable teaware (teapots from about $30) from Yixing, Jingdezhen and other regions. Makers unnamed.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 364,
        "url": "https://www.etsy.com/ca/shop/JiangnanArt"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/jiangnanart-shop.jpg",
    "bookmarks": [
      "https://jiangnanart.shop/collections"
    ]
  },
  {
    "key": "careforteaware.com",
    "name": "Care for teaware",
    "url": "https://careforteaware.com/",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "gallery",
    "items": [
      "chawan",
      "tray",
      "jar",
      "accessories"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "wood-fired",
      "wood"
    ],
    "price": null,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Czech textile and ceramic art studio making chabu, teabowls, tea jars, scoops and bamboo/wood tea tools in a Japanese tea style, with a few collaborating makers.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Vlasta Hanuš",
        "url": "https://careforteaware.com/",
        "note": "wooden trays and scoops"
      },
      {
        "name": "Petr Novak",
        "url": "https://careforteaware.com/",
        "note": "Kokuyo bowls"
      },
      {
        "name": "Liva Franke",
        "url": "https://careforteaware.com/",
        "note": "tea journey baskets"
      }
    ],
    "image": "images/careforteaware-com.jpg",
    "bookmarks": [
      "https://careforteaware.com/en-de"
    ]
  },
  {
    "key": "buyjp4u.com",
    "name": "Chaki-chaki",
    "url": "https://www.buyjp4u.com/products_list.asp?id=101",
    "status": "ok",
    "country": "Japan",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "kettle",
      "pitcher",
      "accessories"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired",
      "metal",
      "glass"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Yokohama shop selling Japanese kyusu and teaware from 50+ named potters (Tokoname, Banko, Bizen and others); teapots about $74-476.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Taeko Nishikawa",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=152",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Yutaro Yamada",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=149",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Kiyoshi Mizutani",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=148",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Shoji",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=147",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Yokei Mizuno",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=45",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Yuya Iwasato",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=146",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Hiroshi Toyofuku",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=142",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Tomohiro Sawada",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=139",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Hiroyuki Mizuno",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=136",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Bigetsu Itoh",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=135",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Yuko Sugama",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=131",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Takashi Baba",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=102",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Kazuya Furutani",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=130",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Noriyuki Furutani",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=129",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Masaki Tachi",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=133",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Yuichi Hirano",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=122",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Shikamaru Takeshita",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=120",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Tomoyuki Ohiwa",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=119",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Shinsaku Hamada",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=117",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Tomoo Hamada",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=116",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Ayano Hitotsumatsu",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=113",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Tomoyuki Matsui",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=111",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Hiromi Yamamoto",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=78",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Jozan Yamada the 3rd",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=84",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Jozan Yamada the 4th",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=27",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "So Yamada",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=28",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Setsudo",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=31",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Seiji Itoh (Jinshu)",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=41",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Shuroku Harada",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=88",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Teruyuki Isobe",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=32",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Hiroshi Koie",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=48",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Munehiko Maruta",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=104",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Dohei Fujinoki",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=95",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Jinpachi Ogawa",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=108",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Ken Matsuzaki",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=107",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Masahiro Takehana",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=105",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Sho Fujita",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=103",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Tokuta Fujita",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=101",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Emi Masuda",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=49",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Kenji Kojima",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=80",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Yoshinobu Morimoto",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=83",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Chuza Ohnishi",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=82",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Sho Kumamoto",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=50",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Yohei Konishi",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=51",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Munenori",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=64",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Toju",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=90",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Teruhiko Omori",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=54",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Hiroaki Omori",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=55",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Fumiharu Kino",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=74",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Shuho",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=43",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Shun-en",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=34",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      },
      {
        "name": "Takeshi Sano, Yoko Sano",
        "url": "https://www.buyjp4u.com/products_list.asp?pmid=39",
        "note": "Japanese teapots and teaware (Tokoname, Banko and others)"
      }
    ],
    "image": "images/buyjp4u-com.jpg",
    "bookmarks": [
      "https://www.buyjp4u.com/products_list.asp?id=101"
    ]
  },
  {
    "key": "hankavrbicova.cz",
    "name": "Hanka Vrbicová",
    "url": "https://hankavrbicova.cz/shop/",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "artist",
    "items": [
      "teapot",
      "pitcher",
      "cup",
      "jar"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Czech potter selling teapots, shiboridashi and other tableware, some wood-fired.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Little independent feedback found; Facebook page shows 3 reviews without a rating, and her pieces are resold by Teewald.",
    "reputationUrl": "https://www.facebook.com/hankavrbicova/",
    "artists": [
      {
        "name": "Hanka Vrbicová",
        "url": "https://hankavrbicova.cz/shop/",
        "note": "wood-fired teapots, shiboridashi, Czech"
      }
    ],
    "image": "images/hankavrbicova-cz.jpg",
    "bookmarks": [
      "https://hankavrbicova.cz/shop/"
    ]
  },
  {
    "key": "ebay.com/ezpzeke",
    "name": "ezpzeke",
    "url": "https://www.ebay.com/usr/ezpzeke",
    "status": "ok",
    "country": "",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": true,
    "description": "Small eBay seller of Japanese kyusu by named Tokoname potters, Mino guinomi, and early Edo-period Arita cups.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "eBay",
        "rating": 100,
        "scale": 100,
        "count": null,
        "url": "https://www.ebay.com/usr/ezpzeke"
      }
    ],
    "reputation": "eBay listings show 100% positive feedback with only about 16-17 items sold; no community discussion found.",
    "reputationUrl": "https://www.ebay.com/usr/ezpzeke",
    "artists": [
      {
        "name": "Yokei Mizuno",
        "url": null,
        "note": "shudei kyusu, Tokoname"
      },
      {
        "name": "Yoshiki Murata",
        "url": null,
        "note": "yohen shudei teapots, Tokoname"
      },
      {
        "name": "Ken Suzuki",
        "url": null,
        "note": "shino and kizeto guinomi, Mino"
      }
    ],
    "image": "images/ebay-com-ezpzeke.jpg",
    "bookmarks": [
      "https://www.ebay.com/usr/ezpzeke?fbclid=IwY2xjawMuIt9leHRuA2FlbQIxMABicmlkETFlWWZwamtKa2FyWU9OS1dEAR6WefQ0U3nEN4kxT1S_JVmGHtQJZsCWh77ygurx7dcaxO5hSQh0hN0tBdiDZw_aem_q7xPstKsWKdS0gNH2e24Jg"
    ]
  },
  {
    "key": "morimatea.com",
    "name": "Morimatea",
    "url": "https://www.morimatea.com/collections/teaware",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "tray"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "porcelain"
    ],
    "price": null,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "US-based (Jeffersonville, NY) Chinese tea shop that also sells Yixing zisha teapots, gaiwans and gongfu sets.",
    "trust": "good",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 4.6,
        "scale": 5,
        "count": 36,
        "url": "https://www.trustpilot.com/review/morimatea.com"
      },
      {
        "source": "on-site reviews",
        "rating": 5,
        "scale": 5,
        "count": 1640,
        "url": "https://judge.me/reviews/stores/www.morimatea.com"
      }
    ],
    "reputation": "No Reddit mentions found; Trustpilot reviewers mostly praise quality, with a few complaints about service and high prices.",
    "reputationUrl": "https://www.trustpilot.com/review/morimatea.com",
    "artists": [],
    "image": null,
    "bookmarks": [
      "https://www.morimatea.com/collections/teaware"
    ]
  },
  {
    "key": "teatsy.com",
    "name": "TeaTsy",
    "url": "https://teatsy.com/collections-all",
    "status": "ok",
    "country": "Hong Kong",
    "sellerType": "gallery",
    "items": [
      "gaiwan",
      "teapot",
      "jar"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "porcelain",
      "glass"
    ],
    "price": null,
    "handmade": "mass",
    "sellsTea": false,
    "vintage": false,
    "description": "Hong Kong teaware retailer with affordable gaiwan sets, glass brewers, shiboridashi and canisters.",
    "trust": "good",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 4.6,
        "scale": 5,
        "count": 120,
        "url": "https://www.trustpilot.com/review/teatsy.com"
      }
    ],
    "reputation": "No Reddit mentions found; Trustpilot praises service and packaging, with some complaints about shipping errors and damaged items.",
    "reputationUrl": "https://www.trustpilot.com/review/teatsy.com",
    "artists": [],
    "image": null,
    "bookmarks": [
      "https://teatsy.com/collections-all"
    ]
  },
  {
    "key": "unearthed-gallery.com",
    "name": "UNEARTHED gallery",
    "url": "https://unearthed-gallery.com/",
    "status": "ok",
    "country": "Germany",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "yixing",
      "porcelain",
      "stoneware",
      "wood-fired",
      "glass"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Gallery of handmade teaware from about 26 named makers across Japan, China and Europe, plus tea. Each maker has a page; collections include Chaozhou teapots, kyusu and Bizen ware.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "on-site reviews",
        "rating": 4.9,
        "scale": 5,
        "count": 427,
        "url": "https://unearthed-gallery.com/collections/teaware"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Daigo Kikuchi",
        "url": "https://unearthed-gallery.com/pages/makers/daigo-kikuchi",
        "note": ""
      },
      {
        "name": "Hagi Yaki Artists",
        "url": "https://unearthed-gallery.com/pages/makers/hagi-yaki-artists",
        "note": ""
      },
      {
        "name": "Kanjo Omata",
        "url": "https://unearthed-gallery.com/pages/makers/kanjo-omata",
        "note": ""
      },
      {
        "name": "Miki Inoue",
        "url": "https://unearthed-gallery.com/pages/makers/miki-inoue",
        "note": ""
      },
      {
        "name": "Seiji Ito",
        "url": "https://unearthed-gallery.com/pages/makers/seiji-ito",
        "note": ""
      },
      {
        "name": "Takuya Kanamoto",
        "url": "https://unearthed-gallery.com/pages/makers/takuya-kanamoto",
        "note": ""
      },
      {
        "name": "Torimoto Glass Studio",
        "url": "https://unearthed-gallery.com/pages/makers/torimoto-glass-studio",
        "note": ""
      },
      {
        "name": "Yokei Mizuno",
        "url": "https://unearthed-gallery.com/pages/makers/yokei-mizuno",
        "note": ""
      },
      {
        "name": "Yutaro Yamada",
        "url": "https://unearthed-gallery.com/pages/makers/yutaro-yamada",
        "note": ""
      },
      {
        "name": "Buchangqi Studio Huang Yongxing",
        "url": "https://unearthed-gallery.com/pages/makers/buchangqi-studio-huang-yongxing",
        "note": ""
      },
      {
        "name": "Duan Aiqin",
        "url": "https://unearthed-gallery.com/pages/makers/duan-aiqin",
        "note": ""
      },
      {
        "name": "Hong Jianpeng",
        "url": "https://unearthed-gallery.com/pages/makers/hong-jianpeng",
        "note": ""
      },
      {
        "name": "Studio Li",
        "url": "https://unearthed-gallery.com/pages/makers/studio-li",
        "note": ""
      },
      {
        "name": "Su Mingzhi",
        "url": "https://unearthed-gallery.com/pages/makers/su-mingzhi",
        "note": ""
      },
      {
        "name": "Xuefen Zhang",
        "url": "https://unearthed-gallery.com/pages/makers/xuefen-zhang",
        "note": ""
      },
      {
        "name": "Yi Zhi",
        "url": "https://unearthed-gallery.com/pages/makers/yi-zhi",
        "note": ""
      },
      {
        "name": "Yufeng Wang",
        "url": "https://unearthed-gallery.com/pages/makers/yufeng-wang",
        "note": ""
      },
      {
        "name": "Andrzej Bero",
        "url": "https://unearthed-gallery.com/pages/makers/andrzej-bero",
        "note": ""
      },
      {
        "name": "Atelier Soobo",
        "url": "https://unearthed-gallery.com/pages/makers/atelier-soobo",
        "note": ""
      },
      {
        "name": "Chiaki Asanuma",
        "url": "https://unearthed-gallery.com/pages/makers/chiaki-asanuma",
        "note": ""
      },
      {
        "name": "David Louveau",
        "url": "https://unearthed-gallery.com/pages/makers/david-louveau",
        "note": ""
      },
      {
        "name": "Marcel Karcher",
        "url": "https://unearthed-gallery.com/pages/makers/marcel-karcher",
        "note": ""
      },
      {
        "name": "Maria Cepissakova",
        "url": "https://unearthed-gallery.com/pages/makers/maria-cepissakova",
        "note": ""
      },
      {
        "name": "Perrine Pottiez",
        "url": "https://unearthed-gallery.com/pages/makers/perrine-pottiez",
        "note": ""
      },
      {
        "name": "Vlastimil Hanus",
        "url": "https://unearthed-gallery.com/pages/makers/vlastimil-hanus",
        "note": ""
      },
      {
        "name": "Kim Whye Kee Qi Pottery",
        "url": "https://unearthed-gallery.com/pages/makers/kim-whye-kee-qi-pottery",
        "note": ""
      }
    ],
    "image": "images/unearthed-gallery-com.jpg",
    "bookmarks": [
      "https://unearthed-gallery.com/products/yufeng-wang-sodafired-pitcher-003"
    ]
  },
  {
    "key": "senchaandclay.bigcartel.com",
    "name": "Sencha and Clay",
    "url": "https://senchaandclay.bigcartel.com/products",
    "status": "ok",
    "country": "",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "chawan"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "celadon"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Small Big Cartel shop selling mostly kyusu side-handle teapots in local clay and glazes (celadon, nuka, wood ash), plus a few cups and a chawan.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/senchaandclay-bigcartel-com.jpg",
    "bookmarks": [
      "https://senchaandclay.bigcartel.com/products"
    ]
  },
  {
    "key": "crimsonlotustea.com",
    "name": "Crimson Lotus Tea",
    "url": "https://crimsonlotustea.com/collections/tea-wares",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "jianshui",
      "nixing"
    ],
    "price": null,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Seattle pu-erh shop with a large gongfu teaware section: Yixing, Jianshui and Nixing clay pots, cups and accessories.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Few teaware reviews found (single positive Steepster review of a silver cup); no scam reports.",
    "reputationUrl": "https://steepster.com/companies/crimson-lotus-tea",
    "artists": [],
    "image": "images/crimsonlotustea-com.jpg",
    "bookmarks": [
      "https://crimsonlotustea.com/collections/tea-wares"
    ]
  },
  {
    "key": "freshtaiwan.com",
    "name": "freshtaiwan",
    "url": "https://en.freshtaiwan.com/teaware",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "pitcher",
      "tray",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "celadon",
      "metal",
      "wood"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Taiwanese shop presenting teaware by about ten named Taiwanese potters and ironware makers, including tenmoku bowls and celadon cups.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Yang Chin-pen",
        "url": "http://en.freshtaiwan.com/teaware#2",
        "note": "teapots, tenmoku bowls, Taipei studio"
      },
      {
        "name": "Chiu Tzu-li",
        "url": "http://en.freshtaiwan.com/teaware#3",
        "note": ""
      },
      {
        "name": "Ah Ming",
        "url": "http://en.freshtaiwan.com/teaware#4",
        "note": ""
      },
      {
        "name": "Wu Chen-ta",
        "url": "http://en.freshtaiwan.com/teaware#5",
        "note": "twisted clay teapots"
      },
      {
        "name": "Wu Wei-cheng",
        "url": "http://en.freshtaiwan.com/teaware#6",
        "note": ""
      },
      {
        "name": "Tsai Ming-hsu",
        "url": "http://en.freshtaiwan.com/teaware#7",
        "note": ""
      },
      {
        "name": "Bai Sheng-yu",
        "url": "http://en.freshtaiwan.com/teaware#8",
        "note": "handmade teapots"
      },
      {
        "name": "TAKU Ironware",
        "url": "http://en.freshtaiwan.com/teaware#9",
        "note": "cast iron ware"
      },
      {
        "name": "Tong Cang Hao",
        "url": "http://en.freshtaiwan.com/teaware#11",
        "note": "copper and brass tinned ware"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://en.freshtaiwan.com/teaware?utm_source=chatgpt.com"
    ]
  },
  {
    "key": "tearepertoire.com",
    "name": "Tea Repertoire",
    "url": "https://tearepertoire.com/pages/fine-pottery-origins",
    "status": "ok",
    "country": "Switzerland",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "chawan"
    ],
    "traditions": [
      "gongfu",
      "japanese",
      "korean"
    ],
    "materials": [],
    "price": null,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Swiss tea shop with a fine pottery range from ceramic artists in China/Taiwan, Japan and Korea. Artists are not named.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "A 2018 blog review rated their glass gaiwan 5/5; no Trustpilot page or Reddit discussion found.",
    "reputationUrl": "https://kimberleyskyusu.com/2018/03/19/lets-talk-teaware-tea-repertoire-glass-gaiwan-review/",
    "artists": [],
    "image": "images/tearepertoire-com.jpg",
    "bookmarks": [
      "https://tearepertoire.com/pages/fine-pottery-origins"
    ]
  },
  {
    "key": "omcha.co.uk",
    "name": "omcha",
    "url": "https://www.omcha.co.uk/shop/Teaware-c164564336/",
    "status": "ok",
    "country": "United Kingdom",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [],
    "price": null,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Bristol-based small-batch tea seller with handmade, one-of-a-kind artisan teaware.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 1,
        "url": "https://www.etsy.com/uk/shop/omcha"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/omcha-co-uk.jpg",
    "bookmarks": [
      "https://www.omcha.co.uk/shop/Artisan-Teaware-c174679802/"
    ]
  },
  {
    "key": "beautifultaiwantea.com",
    "name": "Beautiful Taiwan Tea Company",
    "url": "https://beautifultaiwantea.com/collections/teaware",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "tray"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 1,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Taiwan tea shop with teaware from cheap factory pots (about $24-49) to one-of-a-kind wood-fired teapots (about $220). Makers are not named.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "A reviewer on Steepster advised caution with teaware purchases and checking the return policy; other reviewers like the teas.",
    "reputationUrl": "https://steepster.com/teaware/beautiful-taiwan-tea-company/85249-premium-teapot-100ml",
    "artists": [],
    "image": "images/beautifultaiwantea-com.jpg",
    "bookmarks": [
      "https://beautifultaiwantea.com/collections/teaware"
    ]
  },
  {
    "key": "hashipottery.com",
    "name": "Hashi Pottery",
    "url": "https://hashipottery.com/collections/teaware",
    "status": "ok",
    "country": "United States",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "pitcher"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "porcelain",
      "wood-fired",
      "stoneware"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Shop for Japanese-style handmade ceramics by about 16 mostly US-based potters: wood-fired cups, katakuchi pourers and matcha bowls, plus textiles and woodwork.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Andy Vlock",
        "url": "https://hashipottery.com/pages/meet-andy-vlock-of-codo-experiment",
        "note": "wood-fired porcelain tea cups"
      },
      {
        "name": "Silene DeCiucies",
        "url": "https://hashipottery.com/pages/meet-silene-deciucies",
        "note": "teapots, gaiwan-style vessels"
      },
      {
        "name": "Brandon Hale",
        "url": "https://hashipottery.com/pages/meet-brandon-hale",
        "note": "wood-fired tea bowls, katakuchi"
      },
      {
        "name": "Ayumi Nojiri",
        "url": "https://hashipottery.com/pages/meet-ayumi-nojiri",
        "note": "handbuilt tea cups"
      },
      {
        "name": "Guy Matsuda",
        "url": "https://hashipottery.com/pages/meet-guy-matsuda",
        "note": "wood-fired teapots, cups"
      }
    ],
    "image": "images/hashipottery-com.jpg",
    "bookmarks": [
      "https://hashipottery.com/collections/teaware"
    ]
  },
  {
    "key": "theorientalcreations.com",
    "name": "TheOrientalCreations",
    "url": "https://theorientalcreations.com/collections/gongfu-teapots-gaiwans",
    "status": "ok",
    "country": "China",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "tray",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": false,
    "vintage": false,
    "description": "Shop of gongfu tea sets, teapots, cups, trays and tea pets, some Jingdezhen blue-and-white. Makers are not credited.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": null,
        "url": "https://www.etsy.com/shop/TheOrientalCreations"
      },
      {
        "source": "on-site reviews",
        "rating": 4.96,
        "scale": 5,
        "count": 924,
        "url": "https://theorientalcreations.com/pages/about-us"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/theorientalcreations-com.jpg",
    "bookmarks": [
      "https://theorientalcreations.com/"
    ]
  },
  {
    "key": "bitterleafteas.com",
    "name": "Bitterleaf Teas",
    "url": "https://www.bitterleafteas.com/product-category/teaware/artist-series",
    "status": "ok",
    "country": "Canada",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood-fired",
      "yixing"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Tea shop whose Artist Series teaware comes in named lines (Alchemy, Lucid, Poise, Sage Wood Fired). Also has a separate Yixing zisha category.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 3.2,
        "scale": 5,
        "count": 1,
        "url": "https://www.trustpilot.com/review/bitterleafteas.com"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/bitterleafteas-com.jpg",
    "bookmarks": [
      "https://www.bitterleafteas.com/product-category/teaware/artist-series"
    ]
  },
  {
    "key": "tee-kontor-kiel.de",
    "name": "Tee Kontor Kiel",
    "url": "https://www.tee-kontor-kiel.de/zubehoer/",
    "status": "ok",
    "country": "Germany",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "tray",
      "kettle",
      "accessories"
    ],
    "traditions": [
      "japanese",
      "gongfu",
      "western"
    ],
    "materials": [
      "yixing",
      "porcelain",
      "stoneware",
      "wood-fired",
      "glass",
      "metal",
      "wood"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Kiel tea shop with a wide accessories range, including pieces by about 35 named makers (Czech, Polish and Japanese potters) and one-off items.",
    "trust": "good",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 3.5,
        "scale": 5,
        "count": 17,
        "url": "https://www.trustpilot.com/review/tee-kontor-kiel.de"
      },
      {
        "source": "ausgezeichnet.org",
        "rating": 4.95,
        "scale": 5,
        "count": 1300,
        "url": "https://www.ausgezeichnet.org/bewertungen-tee-kontor-kiel.de-3CDG2J?_locale=en_US"
      }
    ],
    "reputation": "Reviewers praise quality and fast shipping; one Trustpilot complaint about a cup's stated capacity.",
    "reputationUrl": "https://de.trustpilot.com/review/tee-kontor-kiel.de",
    "artists": [
      {
        "name": "Ales Dancak",
        "url": "https://www.tee-kontor-kiel.de/shiboridashi-130ml-holzbrand-von-ales-dancak/AD1456",
        "note": "wood-fired shiboridashi, Czech"
      },
      {
        "name": "Berthold Neumann",
        "url": "https://www.tee-kontor-kiel.de/teeschale-erdfarben-250ml-von-berthold-neumann/BN123",
        "note": "earth-tone tea bowls"
      },
      {
        "name": "KATO Juunidai",
        "url": "https://www.tee-kontor-kiel.de/chawan-kuro-oribe-von-kato-juunidai/KA064",
        "note": "kuro-oribe chawan, Japanese"
      },
      {
        "name": "Shinichi Kotsuji",
        "url": "https://www.tee-kontor-kiel.de/shiboridashi-145ml-tuerkis-von-shinichi-kotsuji/SK101",
        "note": "turquoise shiboridashi, Japanese"
      },
      {
        "name": "Jaroslav Marek",
        "url": "https://www.tee-kontor-kiel.de/houhin-holzbrand-210ml-von-jaroslav-marek/JM384",
        "note": "wood-fired houhin, Czech"
      }
    ],
    "image": "images/tee-kontor-kiel-de.jpg",
    "bookmarks": [
      "https://www.tee-kontor-kiel.de/zubehoer/"
    ]
  },
  {
    "key": "etsy.com/Gentleholz",
    "name": "Gentleholz",
    "url": "https://www.etsy.com/shop/Gentleholz",
    "status": "blocked",
    "country": "Austria",
    "sellerType": "marketplace",
    "items": [
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "wood"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Etsy shop of Eunhye Kim in Vienna selling hand-carved wooden gongfu tea trays, teapot stands, tea tables and tea scoops.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 4.9,
        "scale": 5,
        "count": 23,
        "url": "https://www.etsy.com/ch/shop/Gentleholz"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Eunhye Kim",
        "url": "https://www.etsy.com/shop/Gentleholz",
        "note": "hand-carved wooden tea trays, scoops"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://www.etsy.com/shop/Gentleholz"
    ]
  },
  {
    "key": "lazycattea.com",
    "name": "Lazy Cat Tea",
    "url": "https://www.lazycattea.com/product-category/teaware/",
    "status": "ok",
    "country": "",
    "sellerType": "teashop",
    "items": [
      "gaiwan",
      "cup",
      "pitcher",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain"
    ],
    "price": 1,
    "handmade": "mass",
    "sellsTea": true,
    "vintage": false,
    "description": "Small yancha (rock oolong) tea shop with a few cheap gaiwans, cups and merch (EUR 5-40). No teapots listed at the time.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Steepster reviewers generally speak well of its yancha oolongs; no Reddit threads found.",
    "reputationUrl": "https://steepster.com/companies/lazy-cat-tea",
    "artists": [],
    "image": null,
    "bookmarks": [
      "https://www.lazycattea.com/product-category/teaware/"
    ]
  },
  {
    "key": "180andup.com",
    "name": "180andup",
    "url": "https://180andup.com/collections",
    "status": "ok",
    "country": "China",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "kettle",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "porcelain",
      "glass",
      "metal"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Artisan gongfu teaware with a collection per maker: zisha and Hui Shan clay, silver-lined pots, blue-and-white porcelain and glass. Teapots about $200-980.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Steepster user suggests it as a slightly cheaper, modern-style alternative to Bitterleaf.",
    "reputationUrl": "https://steepster.com/discuss/25190-an-alternative-to-bitterleaf-180andup",
    "artists": [
      {
        "name": "Cheng Wei",
        "url": "https://180andup.com/collections/artist-cheng-wei",
        "note": "zisha and silver-lined teapots"
      },
      {
        "name": "Ji Shang Zhao Wu",
        "url": "https://180andup.com/collections/ji-shang-zao-wu",
        "note": ""
      },
      {
        "name": "Qin Glass",
        "url": "https://180andup.com/collections/wang-qin",
        "note": "glass teaware"
      },
      {
        "name": "Qing Wu Tang",
        "url": "https://180andup.com/collections/qing-wu-tang",
        "note": ""
      },
      {
        "name": "Fu Shan Xu",
        "url": "https://180andup.com/collections/fu-shan-tang",
        "note": ""
      },
      {
        "name": "Wu Hou Studio",
        "url": "https://180andup.com/collections/wu-hou-studio",
        "note": ""
      },
      {
        "name": "Qing Zuo",
        "url": "https://180andup.com/collections/qing-zuo",
        "note": ""
      },
      {
        "name": "Xin Shou Zuo",
        "url": "https://180andup.com/collections/xin-shou-zuo",
        "note": ""
      },
      {
        "name": "Fan Chao Cha Shi",
        "url": "https://180andup.com/collections/fan-chao-cha-shi",
        "note": ""
      },
      {
        "name": "Li Junna",
        "url": "https://180andup.com/collections/li-junna",
        "note": "maker collection"
      },
      {
        "name": "Ma Yi Ming",
        "url": "https://180andup.com/collections/ma-yi-ming",
        "note": "maker collection"
      },
      {
        "name": "Mi Yun",
        "url": "https://180andup.com/collections/mi-yun",
        "note": ""
      },
      {
        "name": "Zhuang Yuan",
        "url": "https://180andup.com/collections/artist-zhuang-yuan",
        "note": "maker collection"
      },
      {
        "name": "Xiao Yang",
        "url": "https://180andup.com/collections/xiao-yang",
        "note": "maker collection"
      }
    ],
    "image": "images/180andup-com.jpg",
    "bookmarks": [
      "https://180andup.com/collections",
      "https://180andup.com/?srsltid=AfmBOopH8ebB2ynH4OnGvkEVHLMm8Sk12xrKmEMVb1gzd6_87OUrGrMU"
    ]
  },
  {
    "key": "gushustudios.com",
    "name": "Gushu Studios",
    "url": "https://gushustudios.com/collections/all",
    "status": "ok",
    "country": "United States",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "tray",
      "jar"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "One-person home studio in Albuquerque, New Mexico, making wheel-thrown gongfu teaware in seasonal drops.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 160,
        "url": "https://www.etsy.com/nl/shop/GushuStudios"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Gushu Studios (Anj)",
        "url": "https://gushustudios.com/collections/all",
        "note": "thrown gongfu teapots and gaiwan, US"
      }
    ],
    "image": "images/gushustudios-com.jpg",
    "bookmarks": [
      "https://gushustudios.com/"
    ]
  },
  {
    "key": "potsandtea.com",
    "name": "Pots and Tea",
    "url": "https://www.potsandtea.com/shop?Category=All",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "chawan"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "wood-fired",
      "stoneware"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Studio of Petr Novak, Czech maker of wood-fired teapots, sidehandles and chawan for tea meditation.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Petr Novak",
        "url": "https://www.potsandtea.com/shop?Category=All",
        "note": "wood-fired teapots, wild stoneware, Czech"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://www.potsandtea.com/shop?Category=All"
    ]
  },
  {
    "key": "bellhillpottery.patternbyetsy.com//",
    "name": "Bell Hill Pottery",
    "url": "https://bellhillpottery.patternbyetsy.com/",
    "status": "ok",
    "country": "",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "cup",
      "chawan"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "wood-fired",
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "One-person pottery on Etsy (Pattern site) making wood- and soda-fired gongfu teaware plus Japanese-style cups and bowls. Teapots about $200-250.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Bell Hill Pottery",
        "url": "https://bellhillpottery.patternbyetsy.com/shop",
        "note": "wood and soda fired gongfu teaware"
      }
    ],
    "image": "images/bellhillpottery-patternbyetsy-com.jpg",
    "bookmarks": [
      "https://bellhillpottery.patternbyetsy.com/"
    ]
  },
  {
    "key": "thetea.pl",
    "name": "TheTea",
    "url": "https://thetea.pl/en/product-category/teaware/",
    "status": "ok",
    "country": "Poland",
    "sellerType": "teashop",
    "items": [
      "cup",
      "chawan",
      "teapot",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "wood-fired",
      "porcelain",
      "stoneware",
      "yixing"
    ],
    "price": null,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": true,
    "description": "Polish tea shop with a pottery section of Czech and Polish studio potters, plus vintage porcelain, Yixing and tea scoops. Cups about EUR 45-55.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Tomasz Niedziolka",
        "url": "https://thetea.pl/en/product-category/teaware/pottery/tomasz-niedziolka-en/",
        "note": "Polish teabowl sculptor"
      },
      {
        "name": "Grzegorz Osrodka",
        "url": "https://thetea.pl/en/product-category/teaware/pottery/grzegorz-osrodka-en/",
        "note": "Polish potter"
      },
      {
        "name": "Michal Koczor (Oyu Ceramics)",
        "url": "https://thetea.pl/en/product-category/teaware/pottery/oyu-en/",
        "note": "Polish studio potter"
      },
      {
        "name": "Andrzej Bero",
        "url": "https://thetea.pl/en/product-category/teaware/pottery/andrzej-bero-en/",
        "note": "Polish potter"
      },
      {
        "name": "Shimizu Takayuki (Kohokujo)",
        "url": "https://thetea.pl/en/product-category/teaware/pottery/shimizu-takayuki-kohokujo-en/",
        "note": "Japanese potter"
      },
      {
        "name": "Jaroslav Marek",
        "url": "https://thetea.pl/en/product-category/teaware/pottery/jaroslav-marek-en/",
        "note": "wood-fired porcelain cups, Czech"
      },
      {
        "name": "Vaclav Dusek",
        "url": "https://thetea.pl/en/product-category/teaware/pottery/vaclav-dusek-en/",
        "note": "Czech potter"
      }
    ],
    "image": "images/thetea-pl.jpg",
    "bookmarks": [
      "https://thetea.pl/en/product-category/teaware/pottery/jaroslav-marek-en/"
    ]
  },
  {
    "key": "artisticnippon.com",
    "name": "Artistic Nippon",
    "url": "https://www.artisticnippon.com/tokoname-kyusu-teapots.html",
    "status": "ok",
    "country": "Japan",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "kettle",
      "jar",
      "accessories"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired",
      "metal"
    ],
    "price": null,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Family pottery shop in Choshi, Japan (since 1953) selling Tokoname kyusu, Hagi, Iga, Shigaraki, Bizen, Arita and tetsubin. Prices quoted on request.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 3.7,
        "scale": 5,
        "count": 2,
        "url": "https://www.trustpilot.com/review/www.artisticnippon.com"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Hokujo",
        "url": "https://www.artisticnippon.com/product/tokoname/hokujokiln.html",
        "note": "Tokoname kyusu kiln"
      },
      {
        "name": "Jozan IV (Yamada)",
        "url": "https://www.artisticnippon.com/product/tokoname/yamada_jozanIV.html",
        "note": "Tokoname kyusu master"
      },
      {
        "name": "Konishi Yohei",
        "url": "https://www.artisticnippon.com/product/tokoname/konishi_yohei/yohei.html",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Ogawa Jinpachi",
        "url": "https://www.artisticnippon.com/product/jinpachi/jinpachi1.html",
        "note": "Japanese pottery"
      },
      {
        "name": "Iwachu / Kunzan",
        "url": "https://www.artisticnippon.com/product/iwachu/tetsubin.html",
        "note": "cast iron tetsubin"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://www.artisticnippon.com/#gsc.tab=0"
    ]
  },
  {
    "key": "subtlebodies.space",
    "name": "a space of subtle bodies",
    "url": "https://www.subtlebodies.space/collections/teaware",
    "status": "ok",
    "country": "Australia",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "tray",
      "accessories",
      "kettle"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [],
    "price": null,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Melbourne tea space selling old-tree tea and teaware: teapots, cups, chaxi, braziers and tea boats.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/subtlebodies-space.jpg",
    "bookmarks": [
      "https://www.subtlebodies.space/"
    ]
  },
  {
    "key": "pinkoi.com",
    "name": "GOOD TIME CERAMICS",
    "url": "https://en.pinkoi.com/store/weitao",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "cup",
      "pitcher"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "wood-fired",
      "porcelain",
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Taiwanese Pinkoi store selling gongfu teapots and cups by several Taiwanese potters, including wood-fired and porcelain pieces.",
    "trust": "good",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 4.9,
        "scale": 5,
        "count": 42,
        "url": "https://en.pinkoi.com/store/weitao"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Zhou Shengjun (Chou Sheng-Chun)",
        "url": "https://en.pinkoi.com/product/ftrSqxiG",
        "note": "wood-fired hand-thrown teapots, Taiwan"
      }
    ],
    "image": "images/pinkoi-com.jpg",
    "bookmarks": [
      "https://en.pinkoi.com/store/weitao"
    ]
  },
  {
    "key": "ebay.com/magokorodo",
    "name": "MAGOKORODO",
    "url": "https://www.ebay.com/str/magokorodo",
    "status": "ok",
    "country": "Japan",
    "sellerType": "marketplace",
    "items": [
      "chawan",
      "cup",
      "teapot"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [],
    "price": null,
    "handmade": "mixed",
    "sellsTea": false,
    "vintage": false,
    "description": "Long-running Japanese eBay store (7,500+ sales) for matcha bowls, tea sets and cups from named Japanese kilns, plus sake ware and prints.",
    "trust": "good",
    "ratings": [
      {
        "source": "eBay",
        "rating": 100,
        "scale": 100,
        "count": 4272,
        "url": "https://www.ebay.co.uk/str/MAGOKORODO"
      }
    ],
    "reputation": "A buyer on an eBay listing says the seller has a great reputation among collectors.",
    "reputationUrl": "https://www.ebay.com/str/magokorodo",
    "artists": [
      {
        "name": "Seigan Yamane",
        "url": "https://www.ebay.com/str/magokorodo/SEIGAN-YAMANE-KOSAI-ANN-kiln/_i.html?store_cat=2889097015",
        "note": "Hagi-style tea bowls, Kosai-an kiln"
      },
      {
        "name": "Deishi Shibuya",
        "url": "https://www.ebay.com/str/magokorodo/DEISHI-SHIBUYA-ODAIBAGAMA-Kil/_i.html?store_cat=2889098015",
        "note": "Odaiba kiln"
      },
      {
        "name": "Shunkoen",
        "url": "https://www.ebay.com/str/magokorodo/SHUNKOENN-BIZEN-ware/_i.html?store_cat=2889100015",
        "note": "Bizen ware"
      },
      {
        "name": "Yasuho Kasho",
        "url": "https://www.ebay.com/str/magokorodo/YASUHO-KASHO-FUGETSUYO-Kiln/_i.html?store_cat=2889101015",
        "note": "Fugetsu kiln"
      },
      {
        "name": "Masanao Kaneta",
        "url": "https://www.ebay.com/str/magokorodo/MASANAO-KANETA-TENCHOZAN-Kiln/_i.html?store_cat=2889102015",
        "note": "Tenchozan kiln"
      },
      {
        "name": "Hiroyuki Yamada",
        "url": "https://www.ebay.com/str/magokorodo/HIROYUKI-YAMADA/_i.html?store_cat=2889104015",
        "note": ""
      },
      {
        "name": "Takuo Yamamoto",
        "url": "https://www.ebay.com/str/magokorodo/TAKUO-YAMAMOTO-RANZANGAMA-Kiln/_i.html?store_cat=2889105015",
        "note": "Ranzan kiln"
      },
      {
        "name": "Tetsuaki Nakao",
        "url": "https://www.ebay.com/str/magokorodo/TETSUAKI-NAKAO-GYOKUHO-Kiln/_i.html?store_cat=2889106015",
        "note": "Gyokuho kiln"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://www.ebay.com/str/magokorodo"
    ]
  },
  {
    "key": "xinanchu.com",
    "name": "Xin An Chu",
    "url": "https://www.xinanchu.com/gongfucha-teawares",
    "status": "ok",
    "country": "Spain",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "jianshui",
      "nixing",
      "porcelain"
    ],
    "price": null,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Spain-based Chinese tea shop with gongfu teaware: Yixing, Jianshui, Nixing, Jingdezhen porcelain, gaiwan, cups and sets. Makers not named.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [],
    "image": "images/xinanchu-com.jpg",
    "bookmarks": [
      "https://www.xinanchu.com/gongfucha-teawares"
    ]
  },
  {
    "key": "tomaszniedziolka.com",
    "name": "Tomasz Niedziółka",
    "url": "https://tomaszniedziolka.com/available/index.html",
    "status": "ok",
    "country": "Poland",
    "sellerType": "artist",
    "items": [
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "wood-fired"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Polish sculptor-ceramicist selling teabowls and cups in numbered Burnout series, mostly EUR 60-180.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Tomasz Niedziolka",
        "url": "https://tomaszniedziolka.com/available/index.html",
        "note": "wood-fired teabowls, Poland"
      }
    ],
    "image": "images/tomaszniedziolka-com.jpg",
    "bookmarks": [
      "https://tomaszniedziolka.com/available/index.html"
    ]
  },
  {
    "key": "ardorceramics.com",
    "name": "Ardor",
    "url": "https://www.ardorceramics.com/shop/teaware",
    "status": "ok",
    "country": "Lithuania",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "jar"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Lithuanian ceramicist Aleksey making kyusu, cups and jars with soft forms and calm glazes. Kyusu EUR 220-250.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Only one Etsy review found (5 stars, 2024), praising a gaiwan; too little data.",
    "reputationUrl": "https://www.etsy.com/shop/ardorpottery",
    "artists": [
      {
        "name": "Ardor (Aleksey)",
        "url": "https://www.ardorceramics.com/shop/teaware",
        "note": "stoneware kyusu and cups, Lithuania"
      }
    ],
    "image": "images/ardorceramics-com.jpg",
    "bookmarks": [
      "https://www.ardorceramics.com/shop/teaware"
    ]
  },
  {
    "key": "moodyguy.biz",
    "name": "Moodyguy Heritage",
    "url": "https://moodyguy.biz/teapots/",
    "status": "ok",
    "country": "China",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "gaiwan",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "porcelain"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": true,
    "description": "Seller of vintage Yixing zisha teapots (Factory No.1 era and older) and aged pu-erh. Teapots about $360-2,900.",
    "trust": "good",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 4.5,
        "scale": 5,
        "count": 16,
        "url": "https://www.trustpilot.com/review/moodyguy.biz"
      }
    ],
    "reputation": "A 2019 TeaForum poster reported good shipping and communication and genuine-seeming pots from this seller.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1222&start=30",
    "artists": [
      {
        "name": "Yixing Factory No.1",
        "url": "https://moodyguy.biz/teapots/",
        "note": "vintage factory zisha teapots"
      }
    ],
    "image": "images/moodyguy-biz.jpg",
    "bookmarks": [
      "https://moodyguy.biz/"
    ]
  },
  {
    "key": "earthenarchive.com",
    "name": "EarthenArchive",
    "url": "https://www.earthenarchive.com/",
    "status": "ok",
    "country": "United States",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "jar",
      "accessories"
    ],
    "traditions": [
      "korean",
      "japanese"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood-fired",
      "glass",
      "metal"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": false,
    "vintage": false,
    "description": "New York shop for Korean and Japanese tea ware, with collections per craftsman. Teapots about $125-280.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Aki Sato",
        "url": "https://www.earthenarchive.com/collections/aki-sato",
        "note": ""
      },
      {
        "name": "Byung Yeoul Kim",
        "url": "https://www.earthenarchive.com/collections/byung-yeoul-kim",
        "note": ""
      },
      {
        "name": "Hechi",
        "url": "https://www.earthenarchive.com/collections/hechi",
        "note": ""
      },
      {
        "name": "Hunseong Jang",
        "url": "https://www.earthenarchive.com/collections/hunseong-jang",
        "note": "Korean potter"
      },
      {
        "name": "Hyesung Park",
        "url": "https://www.earthenarchive.com/collections/hyesung-park-purae",
        "note": "Korean potter, Purae"
      },
      {
        "name": "Jinggwang Onggi",
        "url": "https://www.earthenarchive.com/collections/jingkwang-culture",
        "note": "Korean onggi pottery"
      },
      {
        "name": "Jukhyangdawon",
        "url": "https://www.earthenarchive.com/collections/jukhyangdawon",
        "note": "Korean tea ware"
      },
      {
        "name": "Kiyong Park",
        "url": "https://www.earthenarchive.com/collections/kiyong-park",
        "note": "Korean potter"
      },
      {
        "name": "Katherine Moes Clay Co",
        "url": "https://www.earthenarchive.com/collections/katherine-moes-clay-co",
        "note": "US studio pottery"
      },
      {
        "name": "Marushin Pottery",
        "url": "https://www.earthenarchive.com/collections/marushin-pottery",
        "note": "Japanese pottery"
      },
      {
        "name": "Minami Gama",
        "url": "https://www.earthenarchive.com/collections/minamigama",
        "note": "Japanese kiln"
      },
      {
        "name": "Mirang Noh",
        "url": "https://www.earthenarchive.com/collections/mirang-noh",
        "note": "coming soon, Korean"
      },
      {
        "name": "Norikazu Ogawa",
        "url": "https://www.earthenarchive.com/collections/norikazu-ogawa",
        "note": "Japanese potter"
      },
      {
        "name": "NVJ",
        "url": "https://www.earthenarchive.com/collections/nvj",
        "note": "tea ware"
      },
      {
        "name": "October Kim Studio",
        "url": "https://www.earthenarchive.com/collections/october-kim-studio-siwol-kim",
        "note": "Korean studio"
      },
      {
        "name": "ONO Rina",
        "url": "https://www.earthenarchive.com/collections/ono-rina",
        "note": "Japanese potter"
      },
      {
        "name": "Rikuchou Ogasawara",
        "url": "https://www.earthenarchive.com/collections/rikuchou-ogasawara",
        "note": "Japanese potter"
      },
      {
        "name": "Seungki Min",
        "url": "https://www.earthenarchive.com/collections/seungki-min",
        "note": "Korean potter"
      },
      {
        "name": "Shotoku Glass",
        "url": "https://www.earthenarchive.com/collections/shotoku-glass",
        "note": "Japanese glass tea ware"
      },
      {
        "name": "Studio Pan",
        "url": "https://www.earthenarchive.com/collections/studio-pan",
        "note": "studio ceramics"
      },
      {
        "name": "Studio Rokuro",
        "url": "https://www.earthenarchive.com/collections/studio-rokuro",
        "note": "studio ceramics"
      },
      {
        "name": "Toyo Sasaki",
        "url": "https://www.earthenarchive.com/collections/toyo-sasaki",
        "note": "Japanese glass/ware"
      },
      {
        "name": "Tadashi Tomita",
        "url": "https://www.earthenarchive.com/collections/tadashi-tomita",
        "note": "Japanese potter"
      },
      {
        "name": "Takada",
        "url": "https://www.earthenarchive.com/collections/takada",
        "note": "Japanese maker"
      },
      {
        "name": "Takasuke Touen",
        "url": "https://www.earthenarchive.com/collections/takasuke-touen",
        "note": "Japanese kiln"
      },
      {
        "name": "Tojiki Tonya",
        "url": "https://www.earthenarchive.com/collections/tojiki-tonya",
        "note": "Japanese ceramics"
      },
      {
        "name": "Tomita Katsuichi",
        "url": "https://www.earthenarchive.com/collections/tomita-katsuichi",
        "note": "Japanese potter"
      },
      {
        "name": "Tousanyo",
        "url": "https://www.earthenarchive.com/collections/tousanyo",
        "note": "Japanese kiln"
      },
      {
        "name": "Woodland Hills Pottery",
        "url": "https://www.earthenarchive.com/collections/woodland-hills-pottery",
        "note": "US pottery"
      },
      {
        "name": "Waraku",
        "url": "https://www.earthenarchive.com/collections/waraku",
        "note": "Japanese tableware"
      },
      {
        "name": "Yuichi Ikai",
        "url": "https://www.earthenarchive.com/collections/yuichi-ikai",
        "note": "Japanese potter"
      }
    ],
    "image": null,
    "bookmarks": [
      "https://www.earthenarchive.com/"
    ]
  },
  {
    "key": "hagiyakiya.com",
    "name": "Hagiyakiya",
    "url": "https://hagiyakiya.com/en/",
    "status": "ok",
    "country": "Japan",
    "sellerType": "gallery",
    "items": [
      "chawan",
      "cup",
      "teapot"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Hagi-ware specialist shop in Yamaguchi Prefecture selling chawan, yunomi and kyusu by about 37 named contemporary Hagi potters, from everyday cups to Living-tradition kiln heads.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Masanao Kaneta",
        "url": "https://hagiyakiya.com/en/cat/item/artist/masanao-kaneta/",
        "note": "Hagi chawan, high-end"
      },
      {
        "name": "Yu Okada",
        "url": "https://hagiyakiya.com/en/cat/item/artist/yu-okada/",
        "note": "Hagi chawan and yunomi"
      },
      {
        "name": "Yasushi Okada",
        "url": "https://hagiyakiya.com/en/cat/item/artist/y-okada/",
        "note": "Hagi yunomi"
      },
      {
        "name": "14th Koraizaemon Saka (Yuta Saka)",
        "url": "https://hagiyakiya.com/en/cat/item/artist/yuta-saka/",
        "note": "Saka kiln head, Hagi chawan"
      },
      {
        "name": "13th Tohbe Tahara",
        "url": "https://hagiyakiya.com/en/cat/item/artist/tohbe-tahara/",
        "note": "Hagi chawan and yunomi"
      },
      {
        "name": "Takao Tahara",
        "url": "https://hagiyakiya.com/en/cat/item/artist/t-tahara/",
        "note": "Hagi chawan"
      },
      {
        "name": "Zenzo Hadano",
        "url": "https://hagiyakiya.com/en/cat/item/artist/zenzo-hadano/",
        "note": "Hagi chawan and yunomi"
      },
      {
        "name": "Hideo Hadano",
        "url": "https://hagiyakiya.com/en/cat/item/artist/hideo-hadano/",
        "note": "Hagi yunomi"
      },
      {
        "name": "Kazuyuki Suizu",
        "url": "https://hagiyakiya.com/en/cat/item/artist/kazuyuki-suizu/",
        "note": "Hagi chawan and yunomi"
      },
      {
        "name": "Keien Kaneta",
        "url": "https://hagiyakiya.com/en/cat/item/artist/kaneta-keien/",
        "note": "Hagi tea sets with kyusu and cups"
      },
      {
        "name": "Tomoaki Kaneta",
        "url": "https://hagiyakiya.com/en/cat/item/artist/tomoaki-kaneta/",
        "note": "Hagi chawan and yunomi"
      },
      {
        "name": "Ikkei Sakakura (15th Shinbe)",
        "url": "https://hagiyakiya.com/en/cat/item/artist/shinbe-sakakura-15th/",
        "note": "Hagi yunomi"
      },
      {
        "name": "14th Sadatsugu Shinjo",
        "url": "https://hagiyakiya.com/en/cat/item/artist/sadatsugu-shinjo/",
        "note": "Hagi cups"
      },
      {
        "name": "Atsuyuki Ueda",
        "url": "https://hagiyakiya.com/en/cat/item/artist/atsuyuki-ueda/",
        "note": "Hagi yunomi"
      },
      {
        "name": "Kouhei Tanaka",
        "url": "https://hagiyakiya.com/en/cat/item/artist/k-tanaka/",
        "note": "Hagi yunomi"
      },
      {
        "name": "Miwako Nagata",
        "url": "https://hagiyakiya.com/en/cat/item/artist/nagata-miwako/",
        "note": "Hagi kyusu and yunomi"
      },
      {
        "name": "Kazusa Nosaka",
        "url": "https://hagiyakiya.com/en/cat/item/artist/kazusa-nosaka/",
        "note": "Hagi yunomi"
      },
      {
        "name": "Tohru Funasaki",
        "url": "https://hagiyakiya.com/en/cat/item/artist/tohru-funasaki/",
        "note": "Hagi kyusu and yunomi"
      },
      {
        "name": "Sohei Matsuno",
        "url": "https://hagiyakiya.com/en/cat/item/artist/sohei-matsuno/",
        "note": "Hagi yunomi"
      },
      {
        "name": "Kiyoshi Yamato",
        "url": "https://hagiyakiya.com/en/cat/item/artist/kiyoshi-yamato/",
        "note": "kohiki teapots and yunomi"
      },
      {
        "name": "Yasuo Yamato",
        "url": "https://hagiyakiya.com/en/cat/item/artist/yasuo-yamato/",
        "note": "Hagi yunomi"
      },
      {
        "name": "Touri Yoshino",
        "url": "https://hagiyakiya.com/en/cat/item/artist/t-yoshino/",
        "note": "Hagi sencha kyusu and yunomi"
      },
      {
        "name": "Tairei Tokimatsu",
        "url": "https://hagiyakiya.com/en/cat/item/artist/y_tokimatsu/",
        "note": "Hagi inka kyusu"
      },
      {
        "name": "Zenemon Sakakura",
        "url": "https://hagiyakiya.com/en/cat/item/artist/z-sakakura/",
        "note": "Hagi dobin"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "gallery-sentou-en.com",
    "name": "Gallery Sentou",
    "url": "https://gallery-sentou-en.com/",
    "status": "ok",
    "country": "Japan",
    "sellerType": "gallery",
    "items": [
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Japanese online gallery (sister of Hagiyakiya) selling chawan and yunomi by contemporary potters from Bizen, Iga, Shigaraki, Tamba, Mino, Seto and Karatsu.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Its recommended potters were featured in Honoo Geijutsu pottery magazine; no independent buyer reviews found.",
    "reputationUrl": "https://gallery-sentou-en.com/japanese-pottery-magazine-honoo-geijutsu-has-been-published/",
    "artists": [
      {
        "name": "Takashi Baba",
        "url": "https://gallery-sentou-en.com/category/item/potter/bizen/takashi-baba/",
        "note": "Bizen yunomi and chawan, wood-fired"
      },
      {
        "name": "Mitsuhiro Kaneshige",
        "url": "https://gallery-sentou-en.com/category/item/potter/bizen/mitsuhiro-kaneshige/",
        "note": "Bizen chawan, wood-fired"
      },
      {
        "name": "Koichiro Isezaki",
        "url": "https://gallery-sentou-en.com/bize-iiko-teat-0001/",
        "note": "Bizen chawan"
      },
      {
        "name": "Masahiko Imanishi",
        "url": "https://gallery-sentou-en.com/category/item/potter/tamba/masahiko-imanishi/",
        "note": "Tamba chawan"
      },
      {
        "name": "Masahiko Ichino",
        "url": "https://gallery-sentou-en.com/category/item/potter/tamba/masahiko-ichino/",
        "note": "Tamba yunomi"
      },
      {
        "name": "Takeshi Shimizu",
        "url": "https://gallery-sentou-en.com/category/item/potter/tamba/takeshi-shimizu/",
        "note": "Tamba chawan and yunomi"
      },
      {
        "name": "Masafumi Onishi",
        "url": "https://gallery-sentou-en.com/category/item/potter/tamba/masafumi-onishi/",
        "note": "Tamba chawan and yunomi"
      },
      {
        "name": "Hiroyumi Suzuki",
        "url": "https://gallery-sentou-en.com/category/item/potter/iga/hiroyumi-suzuki/",
        "note": "Iga chawan and yunomi, wood-fired"
      },
      {
        "name": "Kazuhiro Fukushima",
        "url": "https://gallery-sentou-en.com/category/item/potter/iga/kazuhiro-fukushima/",
        "note": "Iga chawan and yunomi, wood-fired"
      },
      {
        "name": "Takashi Tanimoto",
        "url": "https://gallery-sentou-en.com/category/item/potter/iga/tanimoto-takashi/",
        "note": "Iga chawan and yunomi"
      },
      {
        "name": "Katsunori Sawa",
        "url": "https://gallery-sentou-en.com/category/item/potter/shigaraki/katsunori-sawa/",
        "note": "Shigaraki chawan and yunomi"
      },
      {
        "name": "Kazuya Furutani",
        "url": "https://gallery-sentou-en.com/category/item/potter/shigaraki/kazuya-furutani/",
        "note": "Shigaraki chawan and yunomi, wood-fired"
      },
      {
        "name": "Shu Suzuki",
        "url": "https://gallery-sentou-en.com/category/item/potter/mino/shu-suzuki/",
        "note": "Mino chawan and yunomi"
      },
      {
        "name": "Tetsu Suzuki",
        "url": "https://gallery-sentou-en.com/category/item/potter/mino/tetsu-suzuki/",
        "note": "Mino chawan"
      },
      {
        "name": "Ryotaro Kato",
        "url": "https://gallery-sentou-en.com/category/item/potter/mino/ryotaro-kato/",
        "note": "Mino chawan"
      },
      {
        "name": "Hideki Goto",
        "url": "https://gallery-sentou-en.com/category/item/potter/mino/hideki-goto/",
        "note": "Mino chawan"
      },
      {
        "name": "Yu Nishioka",
        "url": "https://gallery-sentou-en.com/category/item/potter/mino/yu-nishioka/",
        "note": "Mino yunomi"
      },
      {
        "name": "Teppei Terada",
        "url": "https://gallery-sentou-en.com/category/item/potter/seto/teppei-terada/",
        "note": "Seto chawan and yunomi"
      },
      {
        "name": "Makoto Yamaguchi",
        "url": "https://gallery-sentou-en.com/category/item/potter/seto/makoto-yamaguchi/",
        "note": "Seto chawan and yunomi"
      },
      {
        "name": "Masafumi Yamaguchi",
        "url": "https://gallery-sentou-en.com/category/item/potter/seto/masafumi-yamaguchi/",
        "note": "Seto chawan"
      },
      {
        "name": "Rui Mito",
        "url": "https://gallery-sentou-en.com/category/item/potter/karatsu/rui-mito/",
        "note": "Karatsu chawan and yunomi"
      },
      {
        "name": "Masahiro Kishida",
        "url": "https://gallery-sentou-en.com/category/item/potter/karatsu/masahiro-kishida/",
        "note": "Karatsu yunomi"
      },
      {
        "name": "Shintaro Uchimura",
        "url": "https://gallery-sentou-en.com/category/item/potter/karatsu/shintaro-uchimura/",
        "note": "Karatsu chawan"
      },
      {
        "name": "Satoru Omae",
        "url": "https://gallery-sentou-en.com/category/item/potter/otherpotter/satoru-omae/",
        "note": "Ido and raku chawan, Awaji clay"
      },
      {
        "name": "Kai Tsujimura",
        "url": "https://gallery-sentou-en.com/category/item/potter/otherpotter/kai-tsujimura/",
        "note": "chawan, Nara"
      }
    ],
    "image": "images/gallery-sentou-en-com.jpg",
    "bookmarks": []
  },
  {
    "key": "hojotea.com",
    "name": "HOJO Tea",
    "url": "https://hojotea.com/en/category/teapot-and-tea-equipment/japanese-teapot-and-tea-equipment/",
    "status": "ok",
    "country": "Japan",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "kettle"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "metal"
    ],
    "price": null,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Japan-based specialty tea shop selling its own clay-researched teapot lines from named Japanese potters (Tozo Watanabe, Junzo Maekawa, Masaki Tachi) plus tetsubin by named makers.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Tozo Watanabe",
        "url": "https://hojotea.com/en/collections/nosaka-rough-clay-tozo-watanabe",
        "note": "Nosaka rough-clay and Mumyoi teapots, hohin, cups, pitchers"
      },
      {
        "name": "Junzo Maekawa",
        "url": "https://hojotea.com/en/collections/ancient-lake-biwa-clay-junzo-maekawa",
        "note": "Tokoname potter, Lake Biwa clay teapots, shiboridashi, cups"
      },
      {
        "name": "Masaki Tachi",
        "url": "https://hojotea.com/en/collections/shigaraki-rough-clay-masaki-tachi",
        "note": "Banko potter, Shigaraki crude-clay teapots, cups, pitchers"
      },
      {
        "name": "Suzuki Morihisa",
        "url": "https://hojotea.com/en/collections/suzuki_morihisa",
        "note": "Morioka cast-iron tetsubin"
      },
      {
        "name": "Kunzan",
        "url": "https://hojotea.com/en/collections/kunzan",
        "note": "cast-iron tetsubin"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "shihateapot.com",
    "name": "Shiha Teapot (Shiha Tea & Comfort)",
    "url": "https://shihateapot.com/",
    "status": "ok",
    "country": "Japan",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "pitcher"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": true,
    "description": "Tokyo online shop (since 2012) specializing in Tokoname kyusu by named potters, plus some Suzu, Takatori and Kyoto pieces and unused vintage teapots.",
    "trust": "good",
    "ratings": [],
    "reputation": "Recommended on TeaForum by a member who bought two teapots from this small Tokyo shop.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1334",
    "artists": [
      {
        "name": "Shoryu (Shoji Umehara)",
        "url": "https://shihateapot.com/collections/shoryu",
        "note": "Tokoname, tenmoku and oil-drop kyusu"
      },
      {
        "name": "Jinshu (Seiji Ito)",
        "url": "https://shihateapot.com/collections/jinshu",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Reiko (Hiroshi Koie)",
        "url": "https://shihateapot.com/collections/reiko",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Yokei Mizuno",
        "url": "https://shihateapot.com/collections/yokei",
        "note": "Tokoname mogake/hidasuki kyusu"
      },
      {
        "name": "Sou Yamada",
        "url": "https://shihateapot.com/collections/yamadasou",
        "note": "Tokoname wood-fired kyusu and cups"
      },
      {
        "name": "Shunen (Mano Shunen)",
        "url": "https://shihateapot.com/collections/shunen",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Setsudo (Yoshikawa)",
        "url": "https://shihateapot.com/collections/setsudo",
        "note": "Tokoname teapots"
      },
      {
        "name": "Koshin (Tadaomi Kato)",
        "url": "https://shihateapot.com/collections/koshin",
        "note": "Tokoname teapots"
      },
      {
        "name": "Fugetsu (Murakoshi)",
        "url": "https://shihateapot.com/collections/fugetsu",
        "note": "Tokoname shiboridashi"
      },
      {
        "name": "Hokujo",
        "url": "https://shihateapot.com/collections/hokujo",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Junzo Maekawa",
        "url": "https://shihateapot.com/collections/junzo",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Yohei Konishi",
        "url": "https://shihateapot.com/collections/yohei",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Jin (Tanigawa Jin)",
        "url": "https://shihateapot.com/collections/jin-%E4%BB%81",
        "note": "Tokoname mogake teapots"
      },
      {
        "name": "Toju",
        "url": "https://shihateapot.com/collections/toju",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Seiho",
        "url": "https://shihateapot.com/collections/seiho",
        "note": "Tokoname teapots"
      },
      {
        "name": "Hakusan",
        "url": "https://shihateapot.com/collections/hakusan",
        "note": "Tokoname teapots"
      },
      {
        "name": "Kodo",
        "url": "https://shihateapot.com/collections/kodo",
        "note": "Tokoname teapots"
      },
      {
        "name": "Housei Yamada",
        "url": "https://shihateapot.com/collections/housei",
        "note": "Tokoname teapots, cups"
      },
      {
        "name": "Kenji",
        "url": "https://shihateapot.com/collections/kenji",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Shiraiwa Taisuke",
        "url": "https://shihateapot.com/collections/shiraiwa-taisuke",
        "note": "Hokkaido, reduction-fired kyusu"
      },
      {
        "name": "Shinohara Takashi",
        "url": "https://shihateapot.com/collections/shinohara",
        "note": "Suzu-ware, wood-fired"
      },
      {
        "name": "Takatori Hassen",
        "url": "https://shihateapot.com/collections/hassen",
        "note": "Takatori-ware chawan"
      },
      {
        "name": "Kato Seisho",
        "url": "https://shihateapot.com/collections/seisho",
        "note": "Kyoto ware"
      }
    ],
    "image": "images/shihateapot-com.jpg",
    "bookmarks": []
  },
  {
    "key": "kyo-chikiriya.shop",
    "name": "Chikiriya Tea House",
    "url": "https://kyo-chikiriya.shop/collections/teaware",
    "status": "ok",
    "country": "Japan",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "chawan",
      "cup",
      "accessories"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Kyoto tea house selling Japanese teas plus handmade Tokoname kyusu and chawan credited to named potters.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Gyokuryu (Jiro Umehara)",
        "url": "https://kyo-chikiriya.shop/products/handmade-tokoname-kyusu-teapot-by-gyokuryu-310ml",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Gyokko",
        "url": "https://kyo-chikiriya.shop/products/tokoname-kyusu-gyokko",
        "note": "Tokoname kyusu, Umehara family"
      },
      {
        "name": "Tosen",
        "url": "https://kyo-chikiriya.shop/products/handmade-tokoname-kyusu-teapot-by-tosen-250ml",
        "note": "Tokoname nerikomi kyusu"
      },
      {
        "name": "Kenji Toen",
        "url": "https://kyo-chikiriya.shop/products/handmade-tokoname-kyusu-teapot-cup-by-kenji-toen-270ml",
        "note": "Tokoname kyusu and cup"
      },
      {
        "name": "Tokuta Fujita",
        "url": "https://kyo-chikiriya.shop/products/tokoname-kyusu-tokuta-fujita",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Aohagi",
        "url": "https://kyo-chikiriya.shop/products/handmade-kyoto-chawan-bowl-by-aohagi",
        "note": "Kyoto chawan"
      },
      {
        "name": "Kaiyuryu",
        "url": "https://kyo-chikiriya.shop/products/handmade-mashiko-chawan-bowl-by-kaiyu-ryu",
        "note": "Mashiko chawan"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "musubikiln.com",
    "name": "MUSUBI KILN",
    "url": "https://musubikiln.com/",
    "status": "ok",
    "country": "Japan",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "chawan"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "porcelain",
      "stoneware"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": false,
    "vintage": false,
    "description": "Japan-based online shop of Japanese tableware and teaware from regional kilns (Kutani, Arita, Tokoname, Karatsu, Iga), some pieces credited to named kilns and potters.",
    "trust": "good",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 4.1,
        "scale": 5,
        "count": 7,
        "url": "https://www.trustpilot.com/review/musubikiln.com"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Nakano Tochigama",
        "url": "https://musubikiln.com/collections/nakano-touchi-kiln",
        "note": "Karatsu yunomi"
      },
      {
        "name": "Bizan Kiln",
        "url": "https://musubikiln.com/collections/kutani-bizan-kiln",
        "note": "Kutani painted yunomi"
      },
      {
        "name": "Atelier Yu",
        "url": "https://musubikiln.com/collections/kutani-atelier-yu",
        "note": "Kutani yunomi and matcha bowls"
      },
      {
        "name": "Kazuhiro Fukushima",
        "url": "https://musubikiln.com/products/oribe-peaked-matcha-bowl",
        "note": "Iga wood-fired chawan"
      },
      {
        "name": "Toshi Kiln (Nakamura Toshito)",
        "url": "https://musubikiln.com/products/twin-sparrows-kutani-matcha-bowl-chawan-a",
        "note": "Kutani chawan"
      },
      {
        "name": "Tasei Kiln",
        "url": "https://musubikiln.com/products/tasei-kiln-lustrous-sakura-pink-arita-ware-japanese-teapot",
        "note": "Arita porcelain teapot"
      },
      {
        "name": "Tanaka Toubou",
        "url": "https://musubikiln.com/products/mt-fuji-and-peeking-shiba-inu-matcha-bowl",
        "note": "Kyo-ware matcha bowl"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "tshopny.com",
    "name": "T Shop (The Tea SHOP)",
    "url": "https://www.tshopny.com/teaware",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "jar",
      "accessories"
    ],
    "traditions": [
      "korean",
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "yixing"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "SoHo, New York tea house selling Korean, Taiwanese and Chinese tea plus an 'artist series' of Korean handmade teapots, gaiwans, fairness cups and cups credited to named Korean potters.",
    "trust": "good",
    "ratings": [
      {
        "source": "Wanderlog (Google reviews)",
        "rating": 4.7,
        "scale": 5,
        "count": 125,
        "url": "https://wanderlog.com/place/details/2268420/t-shop"
      }
    ],
    "reputation": "TeaForum members recommend T Shop for its Korean tea selection; visitors praise its staff-led tastings.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1741",
    "artists": [
      {
        "name": "Jung Hyun Shin & You Mi Kim",
        "url": "https://www.tshopny.com/teaware/p/blue-teapot2",
        "note": "Korean duo; reduction-fired white clay teapots, gaiwans, fairness cups in blue/sunset-blue glazes"
      },
      {
        "name": "Seongil Hong",
        "url": "https://www.tshopny.com/teaware/p/soda-glazed-teapot",
        "note": "Boseong, Korea; shino and terra teapots"
      },
      {
        "name": "Hyejin Lee",
        "url": "https://www.tshopny.com/teaware/p/buncheong-cup",
        "note": "Boseong, Korea; buncheong cups and teapots with Seongil Hong"
      },
      {
        "name": "Gaeun Kim",
        "url": "https://www.tshopny.com/teaware/p/top-handle-teapot",
        "note": "Korean potter; top-handle teapot"
      }
    ],
    "image": "images/tshopny-com.jpg",
    "bookmarks": []
  },
  {
    "key": "hyethestore.com",
    "name": "Hye The Store",
    "url": "https://www.hyethestore.com/shop",
    "status": "ok",
    "country": "Denmark",
    "sellerType": "gallery",
    "items": [
      "chawan",
      "cup",
      "accessories"
    ],
    "traditions": [
      "korean"
    ],
    "materials": [
      "stoneware",
      "wood-fired",
      "wood"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Copenhagen boutique founded by former Seoul editor Hyeyoung Hwang, selling Korean makers' craft including a large run of numbered wood-fired tea bowls by Gimhae potter Taesoo Kim.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Featured by Wallpaper* as Copenhagen's Korean design boutique; no customer or tea-community reviews found.",
    "reputationUrl": "https://www.wallpaper.com/design-interiors/hye-the-store-copenhagen-korean-design-boutique",
    "artists": [
      {
        "name": "Taesoo Kim",
        "url": "https://www.hyethestore.com/shop/maker-taesoo-kim",
        "note": "Gimhae, Korea; pinewood-fired tea bowls from hand-sourced Korean clay"
      },
      {
        "name": "NR Ceramics",
        "url": "https://www.hyethestore.com/shop/maker-nr-ceramics",
        "note": "Seoul/Lisbon studio; Hin tea cups"
      },
      {
        "name": "Hongjun Park",
        "url": "https://www.hyethestore.com/shop/maker-hongjun-park",
        "note": "Korean woodworker; wooden tea scoops"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "cominstea.com",
    "name": "Comins Tea",
    "url": "https://cominstea.com/collections/taiwanese-teaware",
    "status": "ok",
    "country": "United Kingdom",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "jar",
      "accessories"
    ],
    "traditions": [
      "korean",
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Tea merchant with tea houses in Bath and Sturminster Newton whose 'Teaware: South Korea' range comes from a direct partnership with Boseong potters Seong Il Hong and HyeJin Lee.",
    "trust": "good",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 4,
        "scale": 5,
        "count": 4,
        "url": "https://www.trustpilot.com/review/cominstea.com"
      }
    ],
    "reputation": "Tripadvisor reviewers praise its Bath tea house; no forum discussion of its Korean teaware found.",
    "reputationUrl": "https://www.tripadvisor.co.uk/Restaurant_Review-g186370-d10112733-Reviews-Comins_Tea_Fine_Tea_Merchants-Bath_Somerset_England.html",
    "artists": [
      {
        "name": "Seong Il Hong",
        "url": "https://cominstea.com/collections/taiwanese-teaware/products/silver-overglaze-teapot",
        "note": "Boseong, Korea; silver-overglaze and white porcelain teapots, gaiwans, pitchers, cups"
      },
      {
        "name": "HyeJin Lee",
        "url": "https://cominstea.com/collections/taiwanese-teaware/products/buncheong-tea-caddy-80-x-45cm-hyejin-lee-boseong-south-korea",
        "note": "Boseong, Korea; buncheong tea caddies, shell tea scoops"
      }
    ],
    "image": "images/cominstea-com.jpg",
    "bookmarks": []
  },
  {
    "key": "teaurchin.com",
    "name": "Tea Urchin",
    "url": "https://teaurchin.com/collections/seong-il-hong",
    "status": "ok",
    "country": "China",
    "sellerType": "teashop",
    "items": [
      "teapot"
    ],
    "traditions": [
      "korean",
      "gongfu"
    ],
    "materials": [],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Shanghai-based puer and aged-tea vendor that carries a dedicated collection of numbered teapots by Korean potter Seong-il Hong.",
    "trust": "mixed",
    "ratings": [],
    "reputation": "Its teas are well regarded on TeaForum and TeaDB, but a TeaForum thread reports long order backlogs and slow email replies.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1765",
    "artists": [
      {
        "name": "Seong-il Hong",
        "url": "https://teaurchin.com/collections/seong-il-hong",
        "note": "Boseong, Korea; small gongfu teapots"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "aaron-good-tea.com",
    "name": "INCENSE.TEA HOUSE",
    "url": "https://www.aaron-good-tea.com/en/categories/%E8%8C%B6%E6%B5%B7%E5%90%8D%E5%AE%B6",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood-fired",
      "celadon",
      "yixing",
      "metal"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": true,
    "description": "Taipei tea house selling Taiwanese oolong plus teaware with per-artist categories for Taiwanese ceramicists (Li Renmei, Hsiao Fang kiln, Zhang Geming, Yeh Chih-Chin and others) and some 1980s Yixing Factory 1 pots.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Li Renmei 李仁嵋",
        "url": "https://www.aaron-good-tea.com/en/categories/li-renmei",
        "note": "Guan/Ru-kiln glazes and Taiwan rock-mine clay cups, teapots, kettles; Taiwanese"
      },
      {
        "name": "Hsiao Fang Pottery Arts 曉芳窯 (Tsai Hsiao-fang)",
        "url": "https://www.aaron-good-tea.com/en/categories/%E6%9B%89%E8%8A%B3%E7%AA%AF",
        "note": "Ru-ware style porcelain cups and pitchers; Taiwanese master"
      },
      {
        "name": "Zhang Geming 章格銘",
        "url": "https://www.aaron-good-tea.com/en/categories/%E7%AB%A0%E6%A0%BC%E9%8A%98",
        "note": "teapots, cups and serving pots; Taiwanese master"
      },
      {
        "name": "DAYDREAMER 迷工造物",
        "url": "https://www.aaron-good-tea.com/en/categories/daydreamer",
        "note": "sub-line of Zhang Geming; Taiwanese"
      },
      {
        "name": "Weng Mingchuan 翁明川",
        "url": "https://www.aaron-good-tea.com/en/categories/weng-mingchuan",
        "note": "bamboo-carving master, tea scoops and silver tea sets; Taiwanese"
      },
      {
        "name": "Jiang Youting",
        "url": "https://www.aaron-good-tea.com/en/categories/jiang-youting",
        "note": "teaware; Taiwanese"
      },
      {
        "name": "Su Baozai 蘇保在",
        "url": "https://www.aaron-good-tea.com/en/categories/su-baozai",
        "note": "teaware; Taiwanese"
      },
      {
        "name": "Zan Design 鏨工房",
        "url": "https://www.aaron-good-tea.com/en/categories/zan-design",
        "note": "metal teaware studio; Taiwanese"
      },
      {
        "name": "Zhang Shengxiong 張勝雄",
        "url": "https://www.aaron-good-tea.com/en/categories/zhang-shengxiong",
        "note": "teaware; Taiwanese"
      },
      {
        "name": "He Kuijing 何魁鏡",
        "url": "https://www.aaron-good-tea.com/en/categories/he-kuijing",
        "note": "teaware; Taiwanese"
      },
      {
        "name": "Cao Yixuan 曹禕暄",
        "url": "https://www.aaron-good-tea.com/en/categories/cao-yixuan",
        "note": "teaware; Taiwanese"
      },
      {
        "name": "Lotoart Studio (Li Mingsong 李明松)",
        "url": "https://www.aaron-good-tea.com/en/categories/lotoart-studio",
        "note": "wood-fired fair cups, teapots and cups; Taiwanese"
      },
      {
        "name": "Liao Yinan 廖壹男",
        "url": "https://www.aaron-good-tea.com/en/categories/liao-yinan",
        "note": "teaware; Taiwanese"
      },
      {
        "name": "Guo Mingqing 郭明慶",
        "url": "https://www.aaron-good-tea.com/en/categories/guo-mingqing",
        "note": "teaware; Taiwanese"
      },
      {
        "name": "Yeh Chih-Chin 葉志錦",
        "url": "https://www.aaron-good-tea.com/en/categories/yeh-chih-chin",
        "note": "teaware; Taiwanese artist"
      },
      {
        "name": "Both Sides of the Kiln 兩岸窯",
        "url": "https://www.aaron-good-tea.com/en/categories/both-sides-of-the-kiln",
        "note": "kiln studio"
      },
      {
        "name": "Yu Minjie",
        "url": "https://www.aaron-good-tea.com/en/products/%E3%80%90incensetea-house%E3%80%91taiwanese-ceramic-artist-yu-minjies-kiln-transformed-tenmoku-glaze-tea-tray-and-fairness-cup",
        "note": "tenmoku-glaze tea tray and fair cup; Taiwanese"
      }
    ],
    "image": "images/aaron-good-tea-com.jpg",
    "bookmarks": []
  },
  {
    "key": "iteaworld.com",
    "name": "iTeaworld",
    "url": "https://iteaworld.com/collections/tea-pot",
    "status": "ok",
    "country": "China",
    "sellerType": "teashop",
    "items": [
      "teapot"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Chinese online tea seller whose teapot section credits Chaozhou zhuni and black-rock-clay makers such as Cai Songkai and Chen Xiaobin, alongside unattributed ceramic pots.",
    "trust": "good",
    "ratings": [],
    "reputation": "Trustpilot reviews are mostly positive about service and tea quality, with some complaints about customs delays.",
    "reputationUrl": "https://www.trustpilot.com/review/www.iteaworld.com",
    "artists": [
      {
        "name": "Cai Songkai",
        "url": "https://iteaworld.com/products/cai-songkai-zhuni-teapot-lan-yue-teapot",
        "note": "Chaozhou zhuni teapots; Guangdong arts and crafts master, Chinese"
      },
      {
        "name": "Chen Xiaobin",
        "url": "https://iteaworld.com/products/handmade-zhuni-zhiyan-teapot",
        "note": "young Chaozhou zhuni teapot maker, Chinese"
      },
      {
        "name": "Wu Xiangfu (Laofuji studio)",
        "url": "https://iteaworld.com/products/laofuji-black-rock-clay-side-handle-teapot",
        "note": "hand-pulled black rock clay side-handle pots, Chaozhou, Chinese"
      }
    ],
    "image": "images/iteaworld-com.jpg",
    "bookmarks": []
  },
  {
    "key": "teahong.com",
    "name": "Tea Hong",
    "url": "https://www.teahong.com/product-category/yixing-teapot/?orderby=by_stock",
    "status": "ok",
    "country": "Hong Kong",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "yixing",
      "stoneware",
      "porcelain"
    ],
    "price": 3,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Long-running Hong Kong tea shop (curator now based in Japan) selling Yixing teapots credited to named Yixing artists with rank, seal and certificate details, plus Tokoname kyusu by named Japanese potters.",
    "trust": "good",
    "ratings": [],
    "reputation": "TeaChat and TeaGuardian buyers praise its dancong and yancha oolongs over years of orders; some find greens less fresh.",
    "reputationUrl": "https://www.teachat.com/viewtopic.php?t=18864",
    "artists": [
      {
        "name": "Wang Zhi Ping",
        "url": "https://www.teahong.com/product/wang-zhi-ping-squashed-belly-bian-fu/",
        "note": "Yunnan white zisha drum pot; Chinese"
      },
      {
        "name": "Wu Yong Jun",
        "url": "https://www.teahong.com/product/wu-yong-jun-stone-ladle/",
        "note": "associate master, Da Hong Pao and zhuni pots, Yixing"
      },
      {
        "name": "Chen Yu Lan",
        "url": "https://www.teahong.com/product/chen-yu-lan-reverse-handle-concubine/",
        "note": "national master industrial artist, Yixing"
      },
      {
        "name": "Xu Feng",
        "url": "https://www.teahong.com/product/xu-feng-shui-ping/",
        "note": "associate master, shuiping pots, Yixing"
      },
      {
        "name": "Yang Hui Ying",
        "url": "https://www.teahong.com/product/yang-hui-ying-pumpkin/",
        "note": "senior master, zhuni pumpkin pot, Yixing"
      },
      {
        "name": "Chen Shun Pei (Chen Xiao Pei)",
        "url": "https://www.teahong.com/product/chen-shun-pei-panhu/",
        "note": "senior master, original zisha, Yixing"
      },
      {
        "name": "Fan Xi Ming",
        "url": "https://www.teahong.com/product/fan-xi-ming-xishi/",
        "note": "senior master, xishi pots, Yixing"
      },
      {
        "name": "Fan Yu Jun",
        "url": "https://www.teahong.com/product/fan-yu-jun-zen-talk/",
        "note": "master industrial artist, Yixing"
      },
      {
        "name": "Li Guo Qiang",
        "url": "https://www.teahong.com/product/li-guo-qiang-taichi-lotus/",
        "note": "qing shui-ni lotus pots, Yixing"
      },
      {
        "name": "Qin Mu Yun",
        "url": "https://www.teahong.com/product/qin-mu-yun-plum-blossom/",
        "note": "master industrial artist, duan-ni and hongni pots, Yixing"
      },
      {
        "name": "Zhao Ming Jia",
        "url": "https://www.teahong.com/product/yixing-teapot-zhao-ming-jia-double-line-bamboo-drum/",
        "note": "bamboo drum pot, Yixing"
      },
      {
        "name": "Bao Rong Jun",
        "url": "https://www.teahong.com/product/yixing-teapot-bao-rong-jun-qing-chuan-clear-spring-panhu/",
        "note": "Huanglongshan zisha panhu, Yixing"
      },
      {
        "name": "Yamamoto Taisen",
        "url": "https://www.teahong.com/product/yamamoto-taisen-purple-clay-ladle/",
        "note": "Yokkaichi purple clay kyusu, Japanese"
      },
      {
        "name": "Jiro Umehara (Gyokuryu)",
        "url": "https://www.teahong.com/product/jiro-umehara-black-biri-red-line/",
        "note": "Tokoname red clay kyusu, Japanese"
      },
      {
        "name": "Hirotaka Umehara",
        "url": "https://www.teahong.com/product/hirotaka-umehara-columnar-tobikanna-kyusu/",
        "note": "Tokoname kiln-change kyusu, Japanese"
      },
      {
        "name": "Shoji Umehara",
        "url": "https://www.teahong.com/product/shoji-umehara-irodori-yohen-chachu/",
        "note": "Tokoname yohen chachu, Japanese"
      },
      {
        "name": "Seiho Tsuzuki",
        "url": "https://www.teahong.com/product/seiho-tsuzuki-golden-sakura/",
        "note": "Tokoname unglazed kyusu, Japanese"
      },
      {
        "name": "Yutaka Tsuzuki",
        "url": "https://www.teahong.com/product/yutaka-tsuzuki-skinclay-shiboridashi-teapot/",
        "note": "Tokoname shiboridashi, Japanese"
      },
      {
        "name": "Tomohiro Sawada",
        "url": "https://www.teahong.com/product/tomohiro-sawada-kakewake-ash-glazed-oval-kyusu/",
        "note": "Tokoname kyusu, Japanese"
      },
      {
        "name": "Tokuta Fujita",
        "url": "https://www.teahong.com/product/tokuta-fujita-seaweed-ball/",
        "note": "Tokoname blackware kyusu, Japanese"
      },
      {
        "name": "Yoshiki Murata",
        "url": "https://www.teahong.com/product/yoshiki-murata-black-cut/",
        "note": "Tokoname red clay kyusu, Japanese"
      },
      {
        "name": "Takasuke Toen",
        "url": "https://www.teahong.com/product/takasuke-toen-smoked-white-clay/",
        "note": "Tokoname kiln, Japanese"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "tea4joy.com",
    "name": "tea4joy",
    "url": "https://www.tea4joy.com/pages/new-page-5",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "teashop",
    "items": [
      "cup",
      "chawan",
      "jar"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Taipei (Yongkang Street) tea shop selling pu-erh and oolong plus an artists section with Taiwanese ceramicists Wu Li-jiao (rock-mineral clay cups) and Luan Bo (wood-fired and thin-walled porcelain).",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Wu Li-jiao 吳麗嬌",
        "url": "https://www.tea4joy.com/pages/new-page-5",
        "note": "rock-mineral clay cups with mineral glazes; Taiwanese"
      },
      {
        "name": "Luan Bo 欒波",
        "url": "https://www.tea4joy.com/products/ceramic-artist-luan-bo-%C2%B7-symbiosis-with-the-kiln-fire-%C2%B7-breath-of-clouds-white-traces-wood-fired-porcelain-teapot-1",
        "note": "wood-fired and hand-painted thin-walled porcelain cups, tea bowls, caddies"
      }
    ],
    "image": "images/tea4joy-com.jpg",
    "bookmarks": []
  },
  {
    "key": "daqiantw.com",
    "name": "DAQIAN pottery studio (Peter Kuo)",
    "url": "https://daqiantw.com/collections/wood-fired-tea-wares",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "pitcher"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Own shop of Yingge potter Peter Kuo (Kuo Shih-Qian), selling hand-thrown wood-fired teapots ($470-750), shino-glazed teaware and tea bowls fired twice a year.",
    "trust": "good",
    "ratings": [],
    "reputation": "TeaForum members and Global Tea Hut profile him as a leading Yingge wood-firer; buyers report good experiences.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1780",
    "artists": [
      {
        "name": "Peter Kuo",
        "url": "https://daqiantw.com/collections/wood-fired-tea-wares",
        "note": "wood-fired side-handle teapots and shino teaware, Yingge, Taiwanese"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "nannuoshan.org",
    "name": "Nannuoshan",
    "url": "https://www.nannuoshan.org/collections/teapots",
    "status": "ok",
    "country": "Germany",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing",
      "porcelain",
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Berlin-based Chinese tea shop whose teapot listings carry an artist field, crediting Yixing makers such as Ren Yi-Xin and Gao Juntao and Chaozhou potters such as She Haibiao.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Ren Yi-Xin",
        "url": "https://www.nannuoshan.org/products/wa-guan-teapot-duanni-chai-yao",
        "note": "Yixing duanni/zini pots, some wood-fired; Chinese"
      },
      {
        "name": "Gao Juntao",
        "url": "https://www.nannuoshan.org/products/wa-guan-teapot-zi-ni",
        "note": "Yixing zini wa guan pot; Chinese"
      },
      {
        "name": "Jiangli",
        "url": "https://www.nannuoshan.org/products/xishi-teapot",
        "note": "Yixing lao jiangponi xishi pot; Chinese"
      },
      {
        "name": "Wangjie",
        "url": "https://www.nannuoshan.org/products/black-emperor-teapot",
        "note": "Yixing fang gu and han wa pots; Chinese"
      },
      {
        "name": "She Haibiao 佘海标",
        "url": "https://us.nannuoshan.org/products/chaozhou-shi-piao-teapot",
        "note": "Chaozhou hongni shi piao pot; Chinese"
      },
      {
        "name": "Zhang Huan 章炅",
        "url": "https://www.nannuoshan.org/products/chaozhou-floating-teapot",
        "note": "Chaozhou hongni pot; Chinese"
      },
      {
        "name": "Ling Yin Ping",
        "url": "https://www.nannuoshan.org/collections/new-teaware",
        "note": "teapot maker credited on new-arrivals page"
      }
    ],
    "image": "images/nannuoshan-org.jpg",
    "bookmarks": []
  },
  {
    "key": "pathofcha.com",
    "name": "Path of Cha",
    "url": "https://pathofcha.com/collections/teaware",
    "status": "blocked",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired",
      "jianshui",
      "yixing",
      "porcelain"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Brooklyn tea house and shop selling Chinese teaware partly credited to makers, including wood-fired Dehua pieces by A Jie, Jianshui pots by Cai Wenjuan and Chaozhou pots by Qiu Wen.",
    "trust": "good",
    "ratings": [],
    "reputation": "Local listings (Atly, Wheree) praise its teaware quality and fair prices; no Reddit discussion found.",
    "reputationUrl": "https://www.atly.com/location/new-york/PathOfCha",
    "artists": [
      {
        "name": "A Jie",
        "url": "https://pathofcha.com/products/handmade-wood-fired-weathered-rock-teacup",
        "note": "wood-fired high-iron Dehua clay cups and gaiwans, Dehua, Chinese"
      },
      {
        "name": "Cai Wenjuan 蔡文娟",
        "url": "https://pathofcha.com/products/scrolling-clouds-handmade-jianshui-teapot",
        "note": "Jianshui zitao teapots, Yunnan, Chinese"
      },
      {
        "name": "Qiu Wen",
        "url": "https://pathofcha.com/products/dragon-egg-handmade-chaozhou-teapot",
        "note": "young Chaozhou hand-thrown teapots, Chinese"
      },
      {
        "name": "Yang Jia Jiang",
        "url": "https://pathofcha.com/products/handmade-flower-bud-jianzhan-tenmoku-tea-cup",
        "note": "Jian zhan tenmoku cups, Chinese"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "the-chinese-tea-company.com",
    "name": "The Chinese Tea Company",
    "url": "https://the-chinese-tea-company.com/collections/teaware",
    "status": "ok",
    "country": "United Kingdom",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired",
      "yixing",
      "porcelain"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Portobello Road, London tea shop with collections of hand-thrown Chaozhou teapots by the Zhang family (Zhang Zefeng) and Qiu Gui Lin, plus Yixing pots and Jingdezhen porcelain.",
    "trust": "good",
    "ratings": [],
    "reputation": "Tripadvisor and Steepster reviewers praise the owner-led tastings and tea selection.",
    "reputationUrl": "https://www.tripadvisor.com/Restaurant_Review-g186338-d12227641-Reviews-The_Chinese_Tea_Company-London_England.html",
    "artists": [
      {
        "name": "Zhang Zefeng",
        "url": "https://the-chinese-tea-company.com/collections/chaozhou-teapots",
        "note": "5th-generation hand-thrown Chaozhou red clay teapots, some wood-fired; Chinese"
      },
      {
        "name": "Qiu Gui Lin",
        "url": "https://the-chinese-tea-company.com/collections/earthenware",
        "note": "hand-thrown Chaozhou teapots; Chinese"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "klasektea.cz",
    "name": "Klasek Tea",
    "url": "https://www.klasektea.cz/en/creative-work/czech-tea-pottery-zimmermann",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "tray"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired",
      "porcelain",
      "wood"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Prague tea shop (Holešovice) with a 'Creative work' section selling wood-fired gaiwans, shiboridashi, kyusu and cups by Czech and Polish studio potters, plus Taiwanese Zhang Gu Zhi.",
    "trust": "good",
    "ratings": [
      {
        "source": "Wanderlog (Google reviews)",
        "rating": 4.8,
        "scale": 5,
        "count": 72,
        "url": "https://wanderlog.com/place/details/10352069/klasek-tea"
      }
    ],
    "reputation": "Listed among must-visit Prague tea places by a teaware blog; reviewers praise service and packaging.",
    "reputationUrl": "https://careforteaware.com/blogs/read/must-visit-tea-places-in-prague",
    "artists": [
      {
        "name": "Petr Novák",
        "url": "https://www.klasektea.cz/en/creative-work/artisan-tea-pottery-by-petr-novak",
        "note": "wood-fired kyusu and tea sets, Czech"
      },
      {
        "name": "Jan Pávek",
        "url": "https://www.klasektea.cz/en/creative-work/artisan-tea-pottery-pavek",
        "note": "anagama wood-fired teapots, Czech"
      },
      {
        "name": "Andrzej Bero",
        "url": "https://www.klasektea.cz/en/creative-work/artisan-tea-pottery-by-andrzej-bero",
        "note": "teapots and shiboridashi, Polish"
      },
      {
        "name": "Zhang Gu Zhi",
        "url": "https://www.klasektea.cz/en/creative-work/tea-pottery-taiwan",
        "note": "wood-fired tea ceramics, Taiwanese"
      },
      {
        "name": "Ferdinand Hovančík",
        "url": "https://www.klasektea.cz/en/creative-work/artisan-tea-pottery-hovancik",
        "note": "handmade porcelain tea bowls, Czech"
      },
      {
        "name": "Aleš Belin Dančák",
        "url": "https://www.klasektea.cz/en/creative-work/tea-pottery-belin",
        "note": "wood-fired gaiwans and sets, Czech"
      },
      {
        "name": "Jiří (Jura) Lang",
        "url": "https://www.klasektea.cz/en/creative-work/tea-pottery-jiri-lang",
        "note": "tea bowls and small pots, Czech"
      },
      {
        "name": "Jaroslav Marek",
        "url": "https://www.klasektea.cz/en/creative-work/tea-pottery-marek",
        "note": "wood-fired stoneware and porcelain bowls, Czech"
      },
      {
        "name": "Miroslav Zimmermann",
        "url": "https://www.klasektea.cz/en/creative-work/czech-tea-pottery-zimmermann",
        "note": "wood-fired gaiwans, shiboridashi, yuzamashi from local clay, Czech"
      },
      {
        "name": "Damian Piątkowski",
        "url": "https://www.klasektea.cz/en/creative-work/damian-piatkowsko-tea-pottery",
        "note": "tea pottery, Polish"
      },
      {
        "name": "Václav Dušek",
        "url": "https://www.klasektea.cz/en/creative-work/tea-pottery-vaclav-dusek",
        "note": "wood-fired pottery from Czech clay, Czech"
      },
      {
        "name": "Vlastimil Hanuš",
        "url": "https://www.klasektea.cz/en/creative-work/wooden-tea-trays",
        "note": "wooden tea trays, Czech"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "teehaus.com",
    "name": "Teehaus Cöln",
    "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/",
    "status": "ok",
    "country": "Germany",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "chawan"
    ],
    "traditions": [
      "japanese",
      "korean",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired",
      "porcelain"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Cologne tea shop whose 'Künstlerstücke' section sorts artist-made chawan, tea bowls, cups and teapots by region, with 18 European makers plus Japanese, Korean, Taiwanese and Chinese potters.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Martin Hanus",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/martin-hanus/",
        "note": "wood-fired chawan and tea bowls, Czech"
      },
      {
        "name": "Jiri Duchek",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/jiri-duchek/",
        "note": "tea cups, chawan and bowls, Czech"
      },
      {
        "name": "Ales Dancak",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/ales-dancak/",
        "note": "wood-fired teapots, Czech"
      },
      {
        "name": "Jiří Lang",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/jiri-lang/",
        "note": "Czech potter"
      },
      {
        "name": "Jaroslav Marek",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/jaroslav-marek/",
        "note": "Czech potter"
      },
      {
        "name": "Miroslav Zimmermann",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/miroslav-zimmermann/",
        "note": "Czech potter"
      },
      {
        "name": "Daniel Subrt",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/daniel-subrt/",
        "note": "Czech potter"
      },
      {
        "name": "Tomasz Niedziolka",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/tomasz-niedziolka/",
        "note": "wood-fired tea cups, Polish"
      },
      {
        "name": "Daniel Seko",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/daniel-seko/",
        "note": "chawan (around €400)"
      },
      {
        "name": "Christiane Løfblad",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/christiane-loefblad/",
        "note": "yunomi, tea bowls and chawan"
      },
      {
        "name": "Simon Manoha",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/simon-manoha/",
        "note": "teaware"
      },
      {
        "name": "Jeremy Keala",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/jeremy-keala/",
        "note": "teaware"
      },
      {
        "name": "Daria Miroshnychenko",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/daria-miroshnychenko/",
        "note": "teaware"
      },
      {
        "name": "Kerstin Stoll",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/kerstin-stoll/",
        "note": "teaware"
      },
      {
        "name": "Alexander Harders",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/alexander-harders/",
        "note": "teaware"
      },
      {
        "name": "Saga",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/saga/",
        "note": "teaware"
      },
      {
        "name": "Alfonso d'Ors",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/alfonso-d-ors/",
        "note": "teaware"
      },
      {
        "name": "Katrin Schneider",
        "url": "https://www.teehaus.com/teezubehoer/kuenstlerstuecke/europa/katrin-schneider/",
        "note": "teaware"
      },
      {
        "name": "Kenji Koga",
        "url": "https://www.teehaus.com/teezubehoer/teeschalen/1226/guinomi-kenji-koga",
        "note": "guinomi cups"
      },
      {
        "name": "Eunbi Choi",
        "url": "https://www.teehaus.com/teezubehoer/teezeremonie/1282/becher/pitcher-von-eunbi-choi",
        "note": "cups and pitchers"
      },
      {
        "name": "Shinichi Kotsuji",
        "url": "https://www.teehaus.com/teezubehoer/teeschalen/915/teeschale-shinichi-kotsuji-mittel",
        "note": "tea bowls, Japanese"
      },
      {
        "name": "Seigan Yamane",
        "url": "https://www.teehaus.com/teezubehoer/teeschalen/1165/guinomi-yamane-seigan",
        "note": "guinomi, Japanese"
      }
    ],
    "image": "images/teehaus-com.jpg",
    "bookmarks": []
  },
  {
    "key": "puerh.pl",
    "name": "Puerh.pl",
    "url": "https://puerh.pl/en/product-cat/teaware/",
    "status": "ok",
    "country": "Poland",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired",
      "yixing"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Polish pu-erh shop whose teaware section (142 items) is organised by maker, mostly Polish and Czech potters' shiboridashi, teapots, cha hai and cups, plus a Yixing category.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Andrzej Bero",
        "url": "https://puerh.pl/en/product-cat/teaware/andrzej-bero/",
        "note": "teapots, shiboridashi, porcelain sets, Polish"
      },
      {
        "name": "Pola Słomka",
        "url": "https://puerh.pl/en/product-cat/teaware/pola-slomka/",
        "note": "wheel-thrown shiboridashi and tea sets (Vitriol Ceramika), Polish"
      },
      {
        "name": "Artur Rej",
        "url": "https://puerh.pl/en/product-cat/teaware/artur-rej/",
        "note": "tea cups"
      },
      {
        "name": "OYU Ceramics (Michał Koczor)",
        "url": "https://puerh.pl/en/product-cat/teaware/oyu-ceramics/",
        "note": "Shino and ash-glazed teapots and cups, Polish"
      },
      {
        "name": "Petr Sklenička",
        "url": "https://puerh.pl/en/product-cat/teaware/petr-sklenicka/",
        "note": "shiboridashi, Czech"
      },
      {
        "name": "Jiří Duchek",
        "url": "https://puerh.pl/en/product-cat/teaware/jiri-duchek-pottery/",
        "note": "Czech potter"
      },
      {
        "name": "Jana Matiscik",
        "url": "https://puerh.pl/en/product-cat/teaware/jana-matiscik/",
        "note": "shibo sets"
      },
      {
        "name": "David Štverák",
        "url": "https://puerh.pl/en/product-cat/teaware/david-stverak/",
        "note": "teaware"
      },
      {
        "name": "Václav Dušek",
        "url": "https://puerh.pl/en/producer/vaclav-desek/",
        "note": "wood-fired pottery, Czech"
      },
      {
        "name": "Darnina",
        "url": "https://puerh.pl/en/product-cat/teaware/darnina/",
        "note": "teaware"
      },
      {
        "name": "Yuliya Life",
        "url": "https://puerh.pl/en/product-cat/teaware/yuliya-life/",
        "note": "teaware"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "teasome.pl",
    "name": "Teasome",
    "url": "https://teasome.pl/en/kategoria/accessories/artisan-teaware/",
    "status": "ok",
    "country": "Poland",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "pitcher",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Kraków specialty tea shop with an 'Artisan teaware' category (39 items) of kyusu, gaiwans, matchawan, cha hai and cups credited to Polish makers.",
    "trust": "good",
    "ratings": [
      {
        "source": "Złota Firma (Google reviews)",
        "rating": 4.9,
        "scale": 5,
        "count": 78,
        "url": "https://www.zlotafirma.pl/company/teasome-herbaty-specialty-4222963"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Pola Słomka",
        "url": "https://teasome.pl/en/p/teacup-12-pola-slomka-kopia-kopia-kopia/",
        "note": "hand-thrown gaiwans, matchawan and cups, Kraków"
      },
      {
        "name": "Struktura Ceramics",
        "url": "https://teasome.pl/en/p/kubek-yunomi-1-struktura-ceramics/",
        "note": "kyusu, yunomi, matchawan"
      },
      {
        "name": "Nami Studio",
        "url": "https://teasome.pl/en/p/matchawan-1-nami-studio/",
        "note": "matchawan, cups, chashaku"
      },
      {
        "name": "Marysia Graff",
        "url": "https://teasome.pl/en/p/chahai-gongdaobei-3-marysia-graff/",
        "note": "cha hai, cups, tea boat"
      },
      {
        "name": "Artur Rej",
        "url": "https://teasome.pl/en/p/teacup-4-artur-rej/",
        "note": "tea cups and cha hai"
      },
      {
        "name": "Anna Krężołek",
        "url": "https://teasome.pl/en/p/teapet-3-anna-krezolek/",
        "note": "tea pets"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "svarc-ceramics.com",
    "name": "Svarc Ceramics",
    "url": "https://www.svarc-ceramics.com/",
    "status": "ok",
    "country": "Norway",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan",
      "jar"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Oslo studio of Norbert Svarc making kyusu with wooden handles, shiboridashi, gaiwans, chimney teapots, chawan and tea boxes with ash glazes (pine needle, reed, tea ash).",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Norbert Svarc",
        "url": "https://www.svarc-ceramics.com/collections/kyusu",
        "note": "ash-glazed kyusu and shiboridashi, Oslo-based"
      }
    ],
    "image": "images/svarc-ceramics-com.jpg",
    "bookmarks": []
  },
  {
    "key": "oyuceramics.com",
    "name": "OYU Ceramics",
    "url": "https://www.oyuceramics.com/",
    "status": "ok",
    "country": "Poland",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "celadon",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "One-man studio of Michał Koczor near Warsaw making Shino, celadon, tenmoku and ash-glazed shiboridashi, yunomi and guinomi, mostly gas reduction-fired to cone 10.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": null,
        "url": "https://www.etsy.com/shop/oyuceramics/reviews"
      }
    ],
    "reputation": "Etsy buyers praise the Shino glazes and careful packaging.",
    "reputationUrl": "https://www.etsy.com/shop/oyuceramics/reviews",
    "artists": [
      {
        "name": "Michał Koczor",
        "url": "https://www.oyuceramics.com/",
        "note": "Shino and celadon shiboridashi and cups, Polish"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "margauxceramics.com",
    "name": "Margaux Ceramics",
    "url": "https://www.margauxceramics.com/ritual-theieres/",
    "status": "ok",
    "country": "France",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Lorient (Brittany) potter Margaux Thoueille making small wheel-thrown teapots, yokode kyusu and gaiwans with wood-ash glazes, including some anagama wood-fired pieces.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Margaux Thoueille",
        "url": "https://www.margauxceramics.com/ritual-theieres/",
        "note": "ash-glazed gongfu teapots and gaiwans, French"
      }
    ],
    "image": "images/margauxceramics-com.jpg",
    "bookmarks": []
  },
  {
    "key": "bratrivcaji.cz",
    "name": "Bratři v čaji",
    "url": "https://bratrivcaji.cz/33-keramika",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "teashop",
    "items": [
      "gaiwan",
      "chawan",
      "cup",
      "pitcher",
      "teapot"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "porcelain"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Czech tea shop (Holešov) whose ceramics section is mostly handmade porcelain gaiwans, chawan and sets by potter Petr Jurníček, plus Japanese kyusu.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Petr Jurníček",
        "url": "https://bratrivcaji.cz/413-gaiwan-s-miskou-modra-pomnenka.html",
        "note": "handmade porcelain gaiwans and chawan, Czech"
      }
    ],
    "image": "images/bratrivcaji-cz.jpg",
    "bookmarks": []
  },
  {
    "key": "contemporaryceramics.uk",
    "name": "Contemporary Ceramics (Craft Potters Association)",
    "url": "https://www.contemporaryceramics.uk/product-category/drinking-vessels/",
    "status": "ok",
    "country": "United Kingdom",
    "sellerType": "gallery",
    "items": [
      "cup",
      "chawan"
    ],
    "traditions": [
      "japanese",
      "western"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "London (Bloomsbury) gallery run by the Craft Potters Association, selling tea bowls, chawan, yunomi and tea cups by named British member potters.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Martin McWilliam",
        "url": "https://www.contemporaryceramics.uk/product/tea-bowl-14/",
        "note": "wood-fired stoneware tea bowls"
      },
      {
        "name": "John MacKenzie",
        "url": "https://www.contemporaryceramics.uk/product/jm565y68-teabowl/",
        "note": "wood-fired porcelain teabowls"
      },
      {
        "name": "Hajeong Lee Rogers",
        "url": "https://www.contemporaryceramics.uk/product/hl416y99-tea-bowl/",
        "note": "wood-fired stoneware, Korean techniques, UK-based"
      },
      {
        "name": "Jack Doherty",
        "url": "https://www.contemporaryceramics.uk/product/jd91y1197-tea-bowl/",
        "note": "soda-fired porcelain, British"
      },
      {
        "name": "John Pollex",
        "url": "https://www.contemporaryceramics.uk/product/jp32y783-red-raku-teabowl/",
        "note": "slip-decorated and raku teabowls, British"
      },
      {
        "name": "Marcio Mattos",
        "url": "https://www.contemporaryceramics.uk/product/mm105y379-chawan/",
        "note": "chawan, UK-based"
      },
      {
        "name": "Yo Thom",
        "url": "https://www.contemporaryceramics.uk/product/yt273y1354-yunomi/",
        "note": "yunomi, UK-based"
      },
      {
        "name": "Motoko Wakana",
        "url": "https://www.contemporaryceramics.uk/product/mw276y991-yunomi/",
        "note": "yunomi, Japanese, UK-based"
      },
      {
        "name": "Anja Lubach",
        "url": "https://www.contemporaryceramics.uk/product/al286y1590-tea-cup/",
        "note": "tea cups, UK-based"
      },
      {
        "name": "John Higgins",
        "url": "https://www.contemporaryceramics.uk/product/jh137y313-teabowl/",
        "note": "teabowls, British"
      },
      {
        "name": "Tarragon Smith",
        "url": "https://www.contemporaryceramics.uk/product/ts593y25-porcelain-teabowl/",
        "note": "porcelain teabowls, British"
      },
      {
        "name": "Jane Cox",
        "url": "https://www.contemporaryceramics.uk/product/jc119y2954-loire-tea-bowl/",
        "note": "tea bowls, British"
      },
      {
        "name": "Sarah Monk",
        "url": "https://www.contemporaryceramics.uk/product/sm194y426-teacup/",
        "note": "teacups, British"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "goldmarkart.com",
    "name": "Goldmark Gallery",
    "url": "https://www.goldmarkart.com/pages/category-listing-artists",
    "status": "ok",
    "country": "United Kingdom",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese",
      "korean",
      "western"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Gallery in Uppingham, Rutland, selling studio pottery by leading British and Japanese-tradition potters, including teapots, chawan and yunomi.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Tripadvisor visitors describe it as high-end, one review titled \"Pricey\"; no teaware-community discussion found.",
    "reputationUrl": "https://www.tripadvisor.com/ShowUserReviews-g1577290-d8077046-r620132743-Goldmark_Gallery-Uppingham_Rutland_England.html",
    "artists": [
      {
        "name": "Anne Mette Hjortshøj",
        "url": "https://www.goldmarkart.com/collections/anne-mette-hjortshoj",
        "note": "salt/wood-fired teapots, Danish"
      },
      {
        "name": "Lisa Hammond",
        "url": "https://www.goldmarkart.com/collections/lisa-hammond",
        "note": "soda-fired chawan and yunomi, British"
      },
      {
        "name": "Phil Rogers",
        "url": "https://www.goldmarkart.com/collections/phil-rogers",
        "note": "ash and salt-glazed stoneware, Welsh"
      },
      {
        "name": "Ken Matsuzaki",
        "url": "https://www.goldmarkart.com/collections/ken-matsuzaki",
        "note": "wood-fired Mashiko stoneware, Japanese"
      },
      {
        "name": "Koichiro Isezaki",
        "url": "https://www.goldmarkart.com/collections/koichiro-isezaki",
        "note": "Bizen wood-fired, Japanese"
      },
      {
        "name": "Kang-hyo Lee",
        "url": "https://www.goldmarkart.com/collections/kang-hyo-lee",
        "note": "onggi/punchong, Korean"
      },
      {
        "name": "Akiko Hirai",
        "url": "https://www.goldmarkart.com/collections/akiko-hirai",
        "note": "Japanese, London-based"
      },
      {
        "name": "Mike Dodd",
        "url": "https://www.goldmarkart.com/collections/mike-dodd",
        "note": "ash-glazed stoneware, British"
      },
      {
        "name": "Jean-Nicolas Gérard",
        "url": "https://www.goldmarkart.com/collections/jean-nicolas-gerard",
        "note": "wood-fired stoneware, French"
      },
      {
        "name": "Charlie Collier",
        "url": "https://www.goldmarkart.com/collections/charlie-collier",
        "note": "wood-fired slipware, British"
      },
      {
        "name": "Clive Bowen",
        "url": "https://www.goldmarkart.com/collections/clive-bowen",
        "note": "wood-fired slipware, Devon"
      },
      {
        "name": "Natsu Nishiyama",
        "url": "https://www.goldmarkart.com/collections/natsu-nishiyama",
        "note": "potter"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "ceramicartyson.com",
    "name": "CeramicARTyson (Mark Tyson)",
    "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-mark-tyson",
    "status": "ok",
    "country": "United States",
    "sellerType": "gallery",
    "items": [
      "chawan",
      "cup",
      "jar"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": true,
    "description": "Pennsylvania potter Mark Tyson sells his own wood-fired chawan and yunomi alongside chawan by other American and Japanese potters, some vintage.",
    "trust": "unknown",
    "ratings": [],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Mark Tyson",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-mark-tyson",
        "note": "wood-fired chawan, train kiln, Pennsylvania"
      },
      {
        "name": "Gary Hootman",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-american-artists/wood-fired-red-shino-chawan-by-gary-hootman-1953-2016",
        "note": "wood-fired shino chawan, American (1953-2016)"
      },
      {
        "name": "Joe Bruhin",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-american-artists/chawan-by-joe-bruhin",
        "note": "chawan, American"
      },
      {
        "name": "Ming Yeun-Schat",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-american-artists/wood-fired-chawan-tea-bowl-by-ming-yeun-schat",
        "note": "wood-fired chawan, American"
      },
      {
        "name": "Fujiwara Kyosuke",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-japanese-artists/bizen-tenmoku-chawan-by-kyosuke-fujiwara-b-1939",
        "note": "Bizen, Japanese"
      },
      {
        "name": "Harada Shuroku",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-japanese-artists/bizen-chawan-by-harada-shuroku-b-1941",
        "note": "Bizen, Japanese"
      },
      {
        "name": "Higashida Shigemasa",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-japanese-artists/incredible-oribe-chawan-by-higashida-shigemasa-b-1955",
        "note": "Oribe, Japanese"
      },
      {
        "name": "Yamada Kazu",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-japanese-artists/shino-chawan-by-yamada-kazu-b-1954",
        "note": "Shino, Japanese"
      },
      {
        "name": "Atarashi Manabu (Shingaku)",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-japanese-artists/iga-chawan-by-atarashi-manabu-shingaku-b-1973",
        "note": "Iga, Japanese"
      },
      {
        "name": "Yoshida Shuen",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-japanese-artists/hagi-chawan-named-matsukaze-by-yoshida-shuen-1941-1987",
        "note": "Hagi, Japanese"
      },
      {
        "name": "Saka Koraizaemon 10th",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-japanese-artists/hagi-chawan-by-saka-koraizaemon-10th-1890-1958",
        "note": "Hagi, Japanese"
      },
      {
        "name": "Hiroyoshi Hamamoto",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-japanese-artists/karatsu-chawan-by-hiroyoshi-hamamoto-b-1938",
        "note": "Karatsu, Japanese"
      },
      {
        "name": "Noda Tozan 2nd",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-japanese-artists/seto-chawan-named-the-forest-utakai-hajime-by-noda-tozan-2nd-b-1938",
        "note": "Seto, Japanese"
      },
      {
        "name": "Morimoto Toukoku",
        "url": "https://www.ceramicartyson.com/chawans-tea-bowls-by-japanese-artists/morimoto-toukoku-tamba-chawan",
        "note": "Tamba, Japanese"
      }
    ],
    "image": "images/ceramicartyson-com.jpg",
    "bookmarks": []
  },
  {
    "key": "tezumi.com",
    "name": "Tezumi",
    "url": "https://www.tezumi.com/",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": true,
    "description": "New York City shop selling Japanese tea and teaware, with collections of Tokoname kyusu and other pieces credited to named potters and kilns.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 1638,
        "url": "https://www.etsy.com/shop/Tezumi/reviews"
      },
      {
        "source": "Trustpilot",
        "rating": 2.9,
        "scale": 5,
        "count": 2,
        "url": "https://www.trustpilot.com/review/tezumi.com"
      }
    ],
    "reputation": "Strong Etsy record; Thingtesting reviews (~71% recommend) note some service and capacity-description complaints.",
    "reputationUrl": "https://thingtesting.com/brands/tezumi/reviews",
    "artists": [
      {
        "name": "Mano Shunen",
        "url": "https://www.tezumi.com/collections/mano-shunen",
        "note": "carved Tokoname teapots"
      },
      {
        "name": "Itō Seiji (Jinshu)",
        "url": "https://www.tezumi.com/collections/ito-seiji-jinshu",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Fujita Tokuta",
        "url": "https://www.tezumi.com/collections/fujita-tokuta",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Gyokko",
        "url": "https://www.tezumi.com/collections/gyokko-kiln",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Hokuryū (Tatsuo Umehara)",
        "url": "https://www.tezumi.com/collections/hokuryu",
        "note": "Tokoname kyusu"
      },
      {
        "name": "Hotta Takumi (Kenji Kiln)",
        "url": "https://www.tezumi.com/collections/hotta-takumi",
        "note": "Japanese potter"
      },
      {
        "name": "Murakami Iku",
        "url": "https://www.tezumi.com/collections/murakami-iku",
        "note": "Japanese potter"
      },
      {
        "name": "Tanshin Kiln",
        "url": "https://www.tezumi.com/collections/tanshin-kiln",
        "note": "carved porcelain teapots"
      },
      {
        "name": "Sekiryū Kiln",
        "url": "https://www.tezumi.com/collections/sekiryu-kiln",
        "note": "Tokoname chaho"
      },
      {
        "name": "Rinzan Kiln",
        "url": "https://www.tezumi.com/collections/rinzan-kiln",
        "note": "Japanese kiln"
      },
      {
        "name": "Genso (Hozan Kiln)",
        "url": "https://www.tezumi.com/collections/genso-hozan-kiln",
        "note": "Japanese kiln"
      },
      {
        "name": "Shōraku Kiln",
        "url": "https://www.tezumi.com/collections/shoraku-kiln",
        "note": "Japanese kiln"
      }
    ],
    "image": "images/tezumi-com.jpg",
    "bookmarks": []
  },
  {
    "key": "kettl.co",
    "name": "Kettl",
    "url": "https://kettl.co/collections/ceramics",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Brooklyn/Los Angeles Japanese tea company selling teaware by named Japanese potters, from Tokoname kyusu to wood-fired Shigaraki and Tamba pieces.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Featured by Edible Brooklyn for its traditional Japanese ceramics; no Reddit review threads found.",
    "reputationUrl": "https://ediblebrooklyn.com/boiling-age-old-art-japanese-tea-new-york-minute/",
    "artists": [
      {
        "name": "Kazuhiko Kudo",
        "url": "https://kettl.co/collections/kazuhiko-kudo-ceramics-collection",
        "note": "wood-fired tableware and cups, Asahikawa"
      },
      {
        "name": "Yoshiyuki Shimizu",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F173827162362",
        "note": "chawan and cups, Amakusa clay"
      },
      {
        "name": "Masatoshi Ichino",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F623782822138",
        "note": "Tamba, shiboridashi"
      },
      {
        "name": "Masayuki Yamashita",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F265411559674",
        "note": "unglazed wood-fired vessels"
      },
      {
        "name": "Shigeyoshi Morioka",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F172992102650",
        "note": "wood-fired earthenware"
      },
      {
        "name": "Yuriko Morioka",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F172993085690",
        "note": "white porcelain"
      },
      {
        "name": "Taro Tabuchi",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F171351015674",
        "note": "wood-fired white porcelain"
      },
      {
        "name": "Takaaki Yoshida",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F245542781178",
        "note": "sometsuke porcelain"
      },
      {
        "name": "Tetsuya Otani",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F174357086458",
        "note": "Shigaraki porcelain"
      },
      {
        "name": "Shintaro Enami",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F174356988154",
        "note": "Shigaraki-style cups"
      },
      {
        "name": "Yohei Iwayama",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F174357184762",
        "note": "small-batch ceramics, Sapporo"
      },
      {
        "name": "Kei Ishikawa",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F265427026170",
        "note": "Mashiko inlay"
      },
      {
        "name": "Naoko Murakami",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F185344819450",
        "note": "glazed cups"
      },
      {
        "name": "Katsufumi Baba",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F667995144442",
        "note": "everyday ceramics"
      },
      {
        "name": "Gyokko Studio",
        "url": "https://kettl.co/collections/all?filter.p.m.custom.producer_profile=gid%3A%2F%2Fshopify%2FMetaobject%2F174355120378",
        "note": "Tokoname kyusu and shiboridashi"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "teadealers.com",
    "name": "Tea Dealers & Ceramics",
    "url": "https://www.teadealers.com/pages/artists",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "cup",
      "chawan",
      "teapot",
      "kettle",
      "accessories"
    ],
    "traditions": [
      "japanese",
      "korean"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "glass",
      "metal",
      "wood"
    ],
    "price": null,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Tribeca, New York tea shop selling teaware by named Japanese and Korean ceramicists, glassmakers and metalworkers, each with an artist collection page.",
    "trust": "good",
    "ratings": [
      {
        "source": "Tripadvisor",
        "rating": 4.3,
        "scale": 5,
        "count": 3,
        "url": "https://www.tripadvisor.com/Restaurant_Review-g60763-d12993099-Reviews-Tea_Dealers-New_York_City_New_York.html"
      }
    ],
    "reputation": "Tea blog TeaTiff profiled the shop; few community reviews found.",
    "reputationUrl": "https://teatiff.com/2024/05/24/tea-dealers/",
    "artists": [
      {
        "name": "Yui Tsujimura",
        "url": "https://www.teadealers.com/collections/yui-tsujimura",
        "note": "Nara, natural-ash stoneware, Japanese"
      },
      {
        "name": "Taisuke Shiraiwa",
        "url": "https://www.teadealers.com/collections/taisuke-shiraiwa",
        "note": "Japanese potter"
      },
      {
        "name": "Masaaki Kobashi",
        "url": "https://www.teadealers.com/collections/masaaki-kobashi",
        "note": "Japanese potter"
      },
      {
        "name": "Kaoru Kimata",
        "url": "https://www.teadealers.com/collections/kimata",
        "note": "Japanese potter"
      },
      {
        "name": "Kiyoko Morioka",
        "url": "https://www.teadealers.com/collections/kiyoko-morioka",
        "note": "Japanese potter"
      },
      {
        "name": "Koji Usaka",
        "url": "https://www.teadealers.com/collections/koji-usaka",
        "note": "Japanese potter"
      },
      {
        "name": "Kota Tanaka",
        "url": "https://www.teadealers.com/collections/kota-tanaka",
        "note": "Japanese potter"
      },
      {
        "name": "Akari Karugane",
        "url": "https://www.teadealers.com/collections/akari-karugane",
        "note": "Japanese potter"
      },
      {
        "name": "Daiki Kosaka",
        "url": "https://www.teadealers.com/collections/daiki-kosaka",
        "note": "Japanese potter"
      },
      {
        "name": "Lee Taxoo",
        "url": "https://www.teadealers.com/collections/lee-taxoo",
        "note": "Korean ceramicist"
      },
      {
        "name": "Shin Won Yoon",
        "url": "https://www.teadealers.com/collections/shinwon-yoon",
        "note": "Korean ceramicist"
      },
      {
        "name": "Ryutagama Kiln (Nakazato)",
        "url": "https://www.teadealers.com/collections/nakazato",
        "note": "Karatsu kiln"
      },
      {
        "name": "Sachiko Kutsuzawa",
        "url": "https://www.teadealers.com/collections/sachiko-kutsuzawa",
        "note": "Japanese potter"
      },
      {
        "name": "Saori Yamazaki",
        "url": "https://www.teadealers.com/collections/saori-yamazaki",
        "note": "Japanese potter"
      },
      {
        "name": "Shoko Ozawa",
        "url": "https://www.teadealers.com/collections/shoko-ozawa",
        "note": "Japanese potter"
      },
      {
        "name": "Sohei Takashima",
        "url": "https://www.teadealers.com/collections/takashima",
        "note": "Japanese potter"
      },
      {
        "name": "Tsuyoshi Ueno",
        "url": "https://www.teadealers.com/collections/tsuyoshi-ueno",
        "note": "Japanese potter"
      },
      {
        "name": "Yoji Yamada",
        "url": "https://www.teadealers.com/collections/yoji-yamada",
        "note": "Japanese potter"
      },
      {
        "name": "Yoko Koyama",
        "url": "https://www.teadealers.com/collections/koyama",
        "note": "Japanese potter"
      },
      {
        "name": "Keiji Okushima",
        "url": "https://www.teadealers.com/collections/keiji-okushima",
        "note": "glass"
      },
      {
        "name": "Wang Qin Glass",
        "url": "https://www.teadealers.com/collections/wang-qin-glass",
        "note": "glass"
      },
      {
        "name": "Hata Shunsai III",
        "url": "https://www.teadealers.com/collections/hata-shunsai-iii",
        "note": "metalware"
      },
      {
        "name": "Suzuki Morihisa",
        "url": "https://www.teadealers.com/collections/morihisa",
        "note": "Nanbu cast iron"
      },
      {
        "name": "Gyokusendo Copperware",
        "url": "https://www.teadealers.com/collections/gyokusendo",
        "note": "copper kettles"
      },
      {
        "name": "Han Gyeul",
        "url": "https://www.teadealers.com/collections/han-gyeul",
        "note": "woodware, Korean"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "o5tea.com",
    "name": "O5 Rare Tea Bar",
    "url": "https://www.o5tea.com/collections/chawan-tea-bowls",
    "status": "blocked",
    "country": "Canada",
    "sellerType": "teashop",
    "items": [
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Vancouver tea bar selling rare teas and wood-fired chawan by local potter Robert Stickney (fired at the Shadbolt Centre, Burnaby).",
    "trust": "good",
    "ratings": [],
    "reputation": "Tripadvisor reviewer titled a review \"O5 Rare Tea Bar Is Five Star\"; no teaware-specific discussion found.",
    "reputationUrl": "https://www.tripadvisor.com/ShowUserReviews-g154943-d5008783-r757145017-O5_Tea-Vancouver_British_Columbia.html",
    "artists": [
      {
        "name": "Robert Stickney",
        "url": "https://www.o5tea.com/products/chawan-robert-stickney-306-4",
        "note": "wood-fired chawan, Vancouver, Canadian"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "etsy.com/GoshaCeramics",
    "name": "Gosha Ceramics",
    "url": "https://www.etsy.com/shop/GoshaCeramics",
    "status": "blocked",
    "country": "France",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Etsy shop of Małgorzata (Gosha) Marszałek in France selling wheel-thrown, electric-fired stoneware shiboridashi sets with matching cups.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 481,
        "url": "https://www.etsy.com/listing/1828750422/handmade-shiboridashi-teapot-set"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Małgorzata (Gosha) Marszałek",
        "url": "https://www.etsy.com/listing/1565955038/white-shiboridashi-teapot-200ml-with-cup",
        "note": "stoneware shiboridashi for green tea, made in France"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "etsy.com/PotteryParkStore",
    "name": "Pottery Park",
    "url": "https://www.etsy.com/shop/PotteryParkStore",
    "status": "blocked",
    "country": "Ukraine",
    "sellerType": "marketplace",
    "items": [
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Ukrainian studio Etsy shop selling handbuilt and wheel-thrown chawan and yunomi by Paul Fryman and Mikhail Tovstous, many ash-glazed and wood-fired in the studio kiln.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 406,
        "url": "https://www.etsy.com/shop/PotteryParkStore"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Paul Fryman",
        "url": "https://www.etsy.com/listing/1634509847/handcrafted-ceramic-chawan-textured",
        "note": "handbuilt textured chawan and yunomi, Ukraine-based"
      },
      {
        "name": "Mikhail Tovstous",
        "url": "https://www.etsy.com/listing/1795408675/ash-glazed-tea-bowl-for-japanese-tea",
        "note": "ash-glazed and wood-fired chawan, Ukrainian"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "etsy.com/CeramicsPotteryVK",
    "name": "CeramicsPotteryVK (VoKo)",
    "url": "https://www.etsy.com/shop/CeramicsPotteryVK",
    "status": "blocked",
    "country": "Ukraine",
    "sellerType": "marketplace",
    "items": [
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Etsy shop of Kyiv potter Volodymyr Kozhukalo selling hand-formed and kurinuki chawan and yunomi, many fired 80-140 hours in an anagama kiln; he also sells via vokoart.com.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": null,
        "url": "https://www.etsy.com/shop/CeramicsPotteryVK"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Volodymyr Kozhukalo",
        "url": "https://www.etsy.com/listing/4308153104/chawan-sankaku-gata-triangular-shape",
        "note": "anagama wood-fired and kurinuki chawan, Ukrainian"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "etsy.com/DebbyGlickmanPottery",
    "name": "Debby Glickman Pottery",
    "url": "https://www.etsy.com/shop/DebbyGlickmanPottery",
    "status": "blocked",
    "country": "Israel",
    "sellerType": "marketplace",
    "items": [
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Etsy shop of Israeli production potter Debby Glickman in Avihayil selling wood- and soda-fired stoneware chawan and yunomi alongside Judaica and other functional ware.",
    "trust": "good",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 5,
        "scale": 5,
        "count": 456,
        "url": "https://www.etsy.com/shop/DebbyGlickmanPottery"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Debby Glickman",
        "url": "https://www.etsy.com/listing/1149437371/ceramic-chawan-tea-bowl-8-oz-wood-and",
        "note": "wood and soda fired chawan/yunomi with Shino glazes, Israeli"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/natureglaze",
    "name": "NATURE GLAZE Studio",
    "url": "https://en.pinkoi.com/store/natureglaze",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "chawan"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": false,
    "vintage": false,
    "description": "Yingge, Taiwan ceramics studio on Pinkoi selling credited teapots, cups and pitchers by Yingge master Yeh Min-hsiang plus wood-fired cups by Shu-Fen Shih and bowls by Xu Tingjia, alongside coffee ware.",
    "trust": "good",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 693,
        "url": "https://en.pinkoi.com/store/natureglaze"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Yeh Min-hsiang",
        "url": "https://en.pinkoi.com/product/7BEwTrbF",
        "note": "tenmoku, copper-red and wood-fired teapots and pitchers, Yingge master, Taiwanese"
      },
      {
        "name": "Shu-Fen Shih",
        "url": "https://en.pinkoi.com/product/jvjWfjUX",
        "note": "wood-fired natural ash glaze cups made in Jingdezhen"
      },
      {
        "name": "Xu Tingjia",
        "url": "https://en.pinkoi.com/product/kC4qfk5r",
        "note": "tea/matcha bowls with Slow Fire Yafeng studio, Yilan"
      }
    ],
    "image": null,
    "bookmarks": []
  },
  {
    "key": "yijiuan-studio.com",
    "name": "Yi Jiuan Studio (一間兩手)",
    "url": "https://www.yijiuan-studio.com/",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Taiwanese studio shop selling unglazed wood-fired hand-pinched and wheel-thrown teapots, cups, pitchers and tea scoops by Yang Yijuan (and Gu Yaoxiang), priced in NT$; also sells on Pinkoi.",
    "trust": "good",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 322,
        "url": "https://en.pinkoi.com/store/yijiuan-studio"
      }
    ],
    "reputation": null,
    "reputationUrl": null,
    "artists": [
      {
        "name": "Yang Yijuan (楊宜娟)",
        "url": "https://www.yijiuan-studio.com/products/%E8%8A%B1%E8%A6%8B-%E6%9F%B4%E7%87%92%E9%99%B6%E6%89%8B%E6%8D%8F%E8%8C%B6%E5%A3%BA",
        "note": "hand-pinched wood-fired ash teapots and cups, Taiwanese"
      },
      {
        "name": "Gu Yaoxiang (古堯香)",
        "url": "https://en.pinkoi.com/product/kcUmjm7s",
        "note": "carved wood-fired teapots, Taiwanese (Pinkoi listing, now deactivated)"
      }
    ],
    "image": "images/yijiuan-studio-com.jpg",
    "bookmarks": []
  },
  {
    "key": "taiwanteacrafts.com",
    "name": "Taiwan Tea Crafts",
    "url": "https://www.taiwanteacrafts.com/shop/product-category/teaware/artisan-potter-galleries/",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Taiwanese oolong seller with a teaware line of small wood-fired teapots, gaiwans, pitchers and cups, credited by name to Taichung potter Master Zhang, plus Da Bai and Master Zhuang.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Master Zhang",
        "url": "https://www.taiwanteacrafts.com/product/master-zhangs-wood-fired-golden-mist-round-fang-gu-teapot-with-black-knob-200-ml/",
        "note": "snake-kiln wood-fired gongfu teapots, Taichung, studied under Bai Zong-Ping"
      },
      {
        "name": "Da Bai",
        "url": "https://www.taiwanteacrafts.com/product/da-bais-qing-green-glaze-handmade-low-gaiwan-60-ml/",
        "note": "glazed gaiwans, teapots and pitchers, Taiwanese"
      },
      {
        "name": "Master Zhuang",
        "url": "https://www.taiwanteacrafts.com/product/master-zhuangs-overglazed-wood-fired-chawan/",
        "note": "wood-fired chawan, Taiwanese"
      }
    ],
    "image": "images/taiwanteacrafts-com.jpg",
    "bookmarks": []
  },
  {
    "key": "yixingteapot.art",
    "name": "Siyutao (Zisha Art Gallery)",
    "url": "https://yixingteapot.art/collections/100-full-handmade-yixing-teapot",
    "status": "ok",
    "country": "China",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Dingshu, Yixing gallery selling half- and fully-handmade zisha teapots by named family and represented artists, from about $160 to collector pieces over $10,000.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Site reviews",
        "rating": 5,
        "scale": 5,
        "count": 27,
        "url": "https://yixingteapot.art/"
      }
    ],
    "reputation": "Active vendor on TeaForum since 2025, but only self-promotion threads found, with no independent buyer reports.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=2814",
    "artists": [
      {
        "name": "Jing Ren",
        "url": "https://yixingteapot.art/products/teapot-artwork-han-wa",
        "note": "fully handmade zisha teapots, Yixing"
      },
      {
        "name": "Yuan Ting",
        "url": "https://yixingteapot.art/products/wen-dan-225ml",
        "note": "half-handmade zisha teapots, Yixing"
      },
      {
        "name": "Qian Xiaojun",
        "url": "https://yixingteapot.art/products/teapot-wu-piao",
        "note": "National Senior Arts and Crafts Artist, collector zisha, Yixing"
      }
    ],
    "image": "images/yixingteapot-art.jpg",
    "bookmarks": []
  },
  {
    "key": "realzisha.com",
    "name": "RealZiSha",
    "url": "https://www.realzisha.com/",
    "status": "ok",
    "country": "China",
    "sellerType": "gallery",
    "items": [
      "teapot"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Family-run Yixing web store linked to the Cao family, selling only fully handmade zisha teapots, each credited to a named craftsman, from about $173.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Site reviews",
        "rating": 5,
        "scale": 5,
        "count": 531,
        "url": "https://www.realzisha.com/"
      }
    ],
    "reputation": "TeaForum thread ties the operators to grandmaster Cao Yalin's family; one commenter calls the store a middleman rather than a studio.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=2653",
    "artists": [
      {
        "name": "Zhang Huan",
        "url": "https://www.realzisha.com/products/han-tang-shi-piao-汉堂石瓢-199-6ml-da-shui-tan-zi-ni-大水潭紫泥-by-our-craftsman-zhang-huan-张欢",
        "note": "fully handmade zisha shi piao and ban yue, Yixing"
      },
      {
        "name": "Gu Xiao Ming",
        "url": "https://www.realzisha.com/products/云炉-yun-lu-heavenly-cauldron-176-6ml-zhi-ma-duan-芝麻段泥-by-craftsman-gu-xiao-ming-顾小明",
        "note": "fully handmade zisha and duan ni, Yixing"
      },
      {
        "name": "Fan Xiao Zhi",
        "url": "https://www.realzisha.com/products/西施-标准款-嵌盖-xi-shi-standard-silhouette-and-spout-with-qian-gai-interface-146-6ml-in-rare-zhu-sha-朱砂-highest-granularity-form-of-zhuni-by-craftsman-fan-xiao-zhi-范小智",
        "note": "zhu sha / zhuni xi shi, Yixing"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "mingcha.com",
    "name": "MingCha",
    "url": "https://www.mingcha.com/collections/yixing-wares",
    "status": "ok",
    "country": "Hong Kong",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "jar"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "yixing"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Hong Kong tea house and online shop whose Yixing collection lists zisha teapots by named makers, at roughly HK$2,700-4,800 each.",
    "trust": "good",
    "ratings": [],
    "reputation": "Tripadvisor reviewers often call the MingCha tea house the best in Hong Kong; I found no forum feedback on its teaware specifically.",
    "reputationUrl": "https://www.tripadvisor.com/Attraction_Review-g294217-d2550897-Reviews-MingCha_Tea_House-Hong_Kong.html",
    "artists": [
      {
        "name": "Li Jin Xian",
        "url": "https://www.mingcha.com/collections/yixing-wares/products/ac2-66066-ba-gua-yu-zhu-li-jin-xian-%E7%B4%AB%E7%A0%82%E8%8C%B6%E5%A3%BA-%E5%85%AB%E5%8D%A6%E7%8E%89%E6%9F%B1%E5%A3%BA-%E6%9D%8E%E9%87%91%E4%BB%99",
        "note": "zisha teapots, Yixing"
      },
      {
        "name": "Wang Boqiang",
        "url": "https://www.mingcha.com/collections/yixing-wares/products/ac4-0086-chun-hui-spring-light-%E7%B4%AB%E7%A0%82%E8%8C%B6%E5%A3%BA-%E6%98%A5%E8%BC%9D-%E6%B1%AA%E4%BC%AF%E5%BC%B7",
        "note": "zisha teapots, Yixing"
      },
      {
        "name": "Zhou Jianhua",
        "url": "https://www.mingcha.com/collections/yixing-wares/products/ac4-66015-duo-yuan-hand-beld-ball-%E7%B4%AB%E7%A0%82%E8%8C%B6%E5%A3%BA-%E6%8E%87%E5%9C%93-%E5%91%A8%E5%BB%BA%E8%8F%AF",
        "note": "zisha teapots, Yixing"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "sazentea.com",
    "name": "Sazen Tea",
    "url": "https://www.sazentea.com/en/products/c73-tokoname-artisan-teapots",
    "status": "ok",
    "country": "Japan",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "accessories"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Kyoto tea shop with a large English catalogue of kyusu, shiboridashi, hohin, cups and tea bowls, each credited to a named Tokoname, Banko, Bizen or Kyoto potter; ships worldwide by DHL, FedEx, EMS and Japan Post.",
    "trust": "good",
    "ratings": [],
    "reputation": "Listed for teaware (including entry-level pieces) in TeaForum's Japanese teaware vendor recommendation thread.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1334",
    "artists": [
      {
        "name": "Yamada Yūtarō",
        "url": "https://www.sazentea.com/en/products/p1096-yamada-yutaro-hakudei-mogake-hiramaru-kyusu.html",
        "note": "mogake kyusu from clay he digs himself, Tokoname, Japanese"
      },
      {
        "name": "Tanikawa Jin",
        "url": "https://www.sazentea.com/en/products/p1793-jin-udei-shiboridashi.html",
        "note": "unglazed shiboridashi, Tokoname, Japanese"
      },
      {
        "name": "Yamamoto Taisen",
        "url": "https://www.sazentea.com/en/products/p382-taisen-shidei-daruma-kyusu.html",
        "note": "Banko shidei kyusu, Japanese"
      },
      {
        "name": "Maekawa Junzō",
        "url": "https://www.sazentea.com/en/products/p704-maekawa-junzo-mogake-kyusu.html",
        "note": "mogake kyusu, Tokoname, Japanese"
      }
    ],
    "image": "images/sazentea-com.jpg",
    "bookmarks": []
  },
  {
    "key": "tozandosenchaki.com",
    "name": "Tozando (東山堂)",
    "url": "https://tozandosenchaki.com/en/",
    "status": "ok",
    "country": "Japan",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "accessories",
      "kettle"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired",
      "porcelain"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Osaka-prefecture teaware shop specialising in small Japanese teapots and hohin for sencha and for Chinese/Taiwanese tea, by named Bizen, Tokoname, Shigaraki and Kyoto potters; ships to the US, EU, East Asia and Oceania (glazed ware not sent to Canada or Australia).",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Mori Ichiro",
        "url": "https://tozandosenchaki.com/en/products/kiln-change-teapot-ma-en",
        "note": "Bizen kiln-change small teapot, Japanese"
      },
      {
        "name": "Seiji Ito (Jinshu atelier)",
        "url": "https://tozandosenchaki.com/en/products/red-clay-pentagon-teapot-en",
        "note": "Tokoname red-clay teapots with seaweed patterns, Japanese"
      },
      {
        "name": "Yamada Tozan III",
        "url": "https://tozandosenchaki.com/en/products/tokoname-yamada-tozan-seaweed-pattern-teapot-a-en",
        "note": "Tokoname seaweed-pattern teapot, Japanese"
      },
      {
        "name": "George Nakamura",
        "url": "https://tozandosenchaki.com/en/products/ash-green-teapot-b-en",
        "note": "Kyoto ash-glaze teapot, Japanese"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "japanesepottery.com",
    "name": "Robert Yellin Yakimono Gallery",
    "url": "https://japanesepottery.com/",
    "status": "ok",
    "country": "Japan",
    "sellerType": "gallery",
    "items": [
      "chawan",
      "cup",
      "teapot"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": true,
    "description": "Kyoto gallery of long-time ceramics writer Robert Yellin selling chawan, yunomi and some kyusu by contemporary and historic Japanese masters (Bizen, Shigaraki, Iga, Shino, Raku); online stock updated weekly, prices mostly on request.",
    "trust": "good",
    "ratings": [],
    "reputation": "Profiled by Ceramics Monthly as a long-running gallery supporting living Japanese potters; Yellin wrote on Japanese ceramics for the Japan Times for ten years.",
    "reputationUrl": "https://ceramicartsnetwork.org/ceramics-monthly/ceramics-monthly-article/supporting-art-and-tradition-the-robert-yellin-yakimono-gallery",
    "artists": [
      {
        "name": "Mihara Ken",
        "url": "https://japanesepottery.com/gallery-item/mihara-ken-chawan/",
        "note": "chawan, Japanese"
      },
      {
        "name": "Raku Kichizaemon XV",
        "url": "https://japanesepottery.com/gallery-item/raku-kichizaemon-xv-jikinyu-xv-black-and-red-raku-chawan/",
        "note": "Raku chawan, Kyoto, Japanese"
      },
      {
        "name": "Yamamoto Toshu",
        "url": "https://japanesepottery.com/gallery-item/rare-bizen-tea-set-by-yamamoto-toshu/",
        "note": "Bizen kyusu and yunomi set, Japanese (historic)"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "artisanaljapan.com",
    "name": "Artisanal Japan",
    "url": "https://artisanaljapan.com/",
    "status": "ok",
    "country": "Japan",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "chawan"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Curated shop of handmade Japanese kyusu, yunomi and chawan by named Banko, Bizen and Raku potters, roughly $120 to $900.",
    "trust": "good",
    "ratings": [],
    "reputation": "Listed in TeaForum's Japanese teaware vendor recommendation thread.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1334",
    "artists": [
      {
        "name": "Masaki Tachi",
        "url": "https://artisanaljapan.com/products/banko-yaki-kyusu-teapot-by-masaki-tachi-280ml",
        "note": "Banko kyusu, Japanese"
      },
      {
        "name": "Shimizu Suigetsu III",
        "url": "https://artisanaljapan.com/products/banko-yaki-kyusu-teapot-black-weaver-by-suigetsu-iii-350ml",
        "note": "Banko kyusu, Japanese"
      },
      {
        "name": "Konishi Toko",
        "url": "https://artisanaljapan.com/products/japanese-bizen-ware-yunomi-teacups-hand-carved-crab-motif-unglazed-japanese-stoneware-160ml-konishi-toko",
        "note": "carved Bizen yunomi, Japanese"
      },
      {
        "name": "Rakunyū",
        "url": "https://artisanaljapan.com/products/raku-yaki-black-raku-chawan-rakunyu-kyoto",
        "note": "black Raku chawan, Kyoto, Japanese"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "yugen-kyoto.com",
    "name": "YUGEN",
    "url": "https://www.yugen-kyoto.com/en-us/collections/kyusu",
    "status": "blocked",
    "country": "Japan",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Kyoto Japanese-tea shop selling small Tokoname kyusu and shiboridashi by named potters alongside Uji teas; ships internationally by DHL or EMS.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Junzo Maekawa",
        "url": "https://www.yugen-kyoto.com/en-us/products/maekawa-kyokuhei-kyusu",
        "note": "flat 120 ml Tokoname kyusu, Japanese"
      },
      {
        "name": "Tokuta Fujita",
        "url": "https://www.yugen-kyoto.com/en-us/products/kyusu-fujita-haiyu",
        "note": "ash-glaze flat Tokoname kyusu, Japanese"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "moheitea.com",
    "name": "Mohei Tea",
    "url": "https://moheitea.com/collections/unique-kyusus",
    "status": "blocked",
    "country": "Japan",
    "sellerType": "teashop",
    "items": [
      "teapot"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Shizuoka tea producer whose numbered one-off kyusu are each credited to a named Tokoname potter, about $80 to $840; ships worldwide.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Yokei Mizuno",
        "url": "https://moheitea.com/products/41-yokei-mizuno-kyusu-280ml",
        "note": "yohen yakishime kyusu, Tokoname, Japanese"
      },
      {
        "name": "Ayano Hitotsumatsu",
        "url": "https://moheitea.com/products/39-ayano-hitotsumatsu-kyusu-130ml",
        "note": "washizome kyusu, Tokoname, Japanese"
      },
      {
        "name": "Tokuta Fujita",
        "url": "https://moheitea.com/products/34-tokuta-fujita-180ml",
        "note": "angular kyusu, Tokoname, Japanese"
      },
      {
        "name": "Seiji Ito",
        "url": "https://moheitea.com/products/22-seiji-ito-kyusu-120ml-copy",
        "note": "small kyusu, Tokoname, Japanese"
      }
    ],
    "image": "images/moheitea-com.jpg",
    "bookmarks": []
  },
  {
    "key": "yunomi.life",
    "name": "Yunomi.life",
    "url": "https://yunomi.life/collections/shiboridashi-houhin",
    "status": "blocked",
    "country": "Japan",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "accessories"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain"
    ],
    "price": 1,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Tokyo-based marketplace for small Japanese tea farms and kilns, with kyusu, shiboridashi, hohin and yunomi from named Tokoname and Mino workshops; many items are made to order.",
    "trust": "mixed",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Isobe Ceramics (Isobe Jiro)",
        "url": "https://yunomi.life/collections/isobe-ceramics",
        "note": "Tokoname kyusu and 60 ml shiboridashi, Japanese"
      },
      {
        "name": "Yoshinori Isomura (Morimasa Kiln)",
        "url": "https://yunomi.life/collections/teaware/products/morimasa-kiln-yakijime-tokoname-kyusu-tea-pot-260-ml",
        "note": "yakijime Tokoname kyusu, Japanese"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "kotopotter.jp",
    "name": "KOTOPOTTER",
    "url": "https://www.kotopotter.jp/en-int/collections/gallery",
    "status": "blocked",
    "country": "Japan",
    "sellerType": "gallery",
    "items": [
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "porcelain",
      "stoneware"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Kyoto online shop, founded in 2024, for Kyo-yaki and Kiyomizu-yaki teacups and matcha bowls by named Kyoto potters, shipped from Japan at a flat ¥1,000.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Ichinyo Yamamoto",
        "url": "https://www.kotopotter.jp/en-int/products/ichinyo_matchabowl_peach",
        "note": "painted Kyo-yaki matcha bowls, Uji, Japanese"
      },
      {
        "name": "Kanae Fukada",
        "url": "https://www.kotopotter.jp/en-int/products/kanaefukata_teabouwls_toys",
        "note": "small painted matcha bowls, Kyoto, Japanese"
      },
      {
        "name": "Koji Takahashi",
        "url": "https://www.kotopotter.jp/en-int/products/koujitakahashi_matchabowl_spout_brown",
        "note": "spouted matcha bowl, Kyoto, Japanese"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "densho.art",
    "name": "Densho",
    "url": "https://www.densho.art/en/Japanese-Ceramics/",
    "status": "ok",
    "country": "Germany",
    "sellerType": "gallery",
    "items": [
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": true,
    "description": "German online gallery of Japanese art selling signed, boxed chawan and yunomi by named Kyoto, Bizen and Raku potters, roughly €280 to €410 per bowl.",
    "trust": "good",
    "ratings": [
      {
        "source": "Trustpilot",
        "rating": 4.5,
        "scale": 5,
        "count": 10,
        "url": "https://www.trustpilot.com/review/densho.art"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Yoshihisa Inoue",
        "url": "https://www.densho.art/en/artwork/Chawan-Tea-Bowl-Made-of-Kyoto-Ware-by-Yoshihisa-Inoue/6399",
        "note": "Kyo-yaki chawan, Japanese"
      },
      {
        "name": "Roseki Akazawa",
        "url": "https://www.densho.art/en/artwork/Chawan-Made-of-Kyoto-Ware-by-Roseki-Akazawa/6389",
        "note": "Kyo-yaki chawan, Japanese"
      }
    ],
    "image": "images/densho-art.jpg",
    "bookmarks": []
  },
  {
    "key": "akirasatake.com",
    "name": "Akira Satake Ceramics",
    "url": "https://akira-satake-ceramics.myshopify.com/",
    "status": "ok",
    "country": "United States",
    "sellerType": "artist",
    "items": [
      "chawan",
      "cup",
      "teapot"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Own shop of Japanese-born, Asheville-based potter Akira Satake, selling wood-fired Shino chawan in tomobako (about $850 to $1,200), plus yunomi and teapots.",
    "trust": "good",
    "ratings": [],
    "reputation": "Listed in TeaForum's Japanese teaware vendor recommendation thread.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1334",
    "artists": [
      {
        "name": "Akira Satake",
        "url": "https://akira-satake-ceramics.myshopify.com/products/chawan-173",
        "note": "wood-fired Shino chawan, Japanese-born, US-based"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "flowgallery.co.uk",
    "name": "Flow Gallery",
    "url": "https://www.flowgallery.co.uk/collections/south-korean",
    "status": "blocked",
    "country": "United Kingdom",
    "sellerType": "gallery",
    "items": [
      "teapot",
      "cup",
      "chawan"
    ],
    "traditions": [
      "korean"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "London applied-arts gallery with a South Korean section selling sabal teabowls, teacups and teapots by named Korean potters, including Nosan Claystudio and Kwak Kyung-Tae.",
    "trust": "good",
    "ratings": [
      {
        "source": "Zaubee",
        "rating": 4.1,
        "scale": 5,
        "count": 30,
        "url": "https://zaubee.com/biz/flow-gallery-26rayj05"
      }
    ],
    "reputation": "Long-running Notting Hill craft gallery. Held a 2024 exhibition of Korean teaware by Seong-Il Hong and Hye-Jin Lee with tea tastings.",
    "reputationUrl": "https://www.flowgallery.co.uk/blogs/exhibitions/tales-of-boseong-2024",
    "artists": [
      {
        "name": "Kwak Kyung-Tae",
        "url": "https://www.flowgallery.co.uk/collections/kwak-kyung-tae",
        "note": "onggi/buncheong-rooted sabal teabowls and wood-fired teacups, Korean"
      },
      {
        "name": "Nosan Claystudio (Seong-Il Hong & Hye-Jin Lee)",
        "url": "https://www.flowgallery.co.uk/pages/nosan-clay-studio",
        "note": "terra-sigillata teapots, porcelain teacups, Boseong, Korean"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "pekoeandimp.com",
    "name": "Pekoe & Imp",
    "url": "https://www.pekoeandimp.com/category/all-products",
    "status": "ok",
    "country": "Singapore",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "gaiwan",
      "tray"
    ],
    "traditions": [
      "korean",
      "gongfu",
      "japanese"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood-fired",
      "celadon"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Singapore tea shop selling small kyusu, shiboridashi, gaiwans and cups by named Korean, Japanese, Taiwanese and Singaporean potters.",
    "trust": "good",
    "ratings": [],
    "reputation": "Steepster reviews of its teas are mixed to positive, and its workshops are well reviewed. The owner visits and writes about the Korean potters directly.",
    "reputationUrl": "https://steepster.com/companies/pekoe-and-imp",
    "artists": [
      {
        "name": "Hong Seongil",
        "url": "https://www.pekoeandimp.com/product-page/white-industrial-kyusu-by-hong-seongil",
        "note": "kyusu, shiboridashi, porcelain cups, Boseong, Korean"
      },
      {
        "name": "Lee Hye Jin",
        "url": "https://www.pekoeandimp.com/store/c30/Lee_Hye_Jin_(Boesong,_South_Korea).html",
        "note": "thin oak-ash-glazed porcelain teacups, Boseong, Korean"
      },
      {
        "name": "Park Yeon Tae",
        "url": "https://www.pekoeandimp.com/store/p351/Buncheong_Woodkiln_Fired_teapot.html",
        "note": "wood-fired buncheong teapots and kyusu, Mungyeong, Korean"
      },
      {
        "name": "Yukiko Saito",
        "url": "https://www.pekoeandimp.com/product-page/natural-mountain-clay-gaiwan-by-yukiko-saito",
        "note": "porcelain and Echizen-clay gaiwans, Tokyo, Japanese"
      },
      {
        "name": "Yang Hui Ting",
        "url": "https://www.pekoeandimp.com/product-page/ocean-blue-gaiwan-by-yang-hui-ting",
        "note": "glazed gaiwans with trays, Taiwanese"
      },
      {
        "name": "Kim Whye Kee",
        "url": "https://www.pekoeandimp.com/product-page/celadon-katakuchi-1-by-kim-whye-kee",
        "note": "celadon katakuchi, Singapore-clay gaiwans, Singaporean"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "teerausch.de",
    "name": "TEERAUSCH",
    "url": "https://teerausch.de/produkt-kategorie/teegeschirr/",
    "status": "ok",
    "country": "Germany",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Dresden tea shop whose teaware section stocks wood-fired Czech tea bowls, shiboridashi and matcha bowls by named potters alongside other tea accessories.",
    "trust": "good",
    "ratings": [
      {
        "source": "Tripadvisor",
        "rating": 4.9,
        "scale": 5,
        "count": 8,
        "url": "https://www.tripadvisor.com/Restaurant_Review-g187399-d4942767-Reviews-Teerausch-Dresden_Saxony.html"
      }
    ],
    "reputation": "Local review sites praise the staff's advice and product quality; one site notes good online shipping.",
    "reputationUrl": "https://www.tripadvisor.com/Restaurant_Review-g187399-d4942767-Reviews-Teerausch-Dresden_Saxony.html",
    "artists": [
      {
        "name": "Miroslav Zimmermann",
        "url": "https://teerausch.de/produkt/teegeschirr/traditionelle-teekanne/shiboridashi-miroslav-zimmermann-farnwald/",
        "note": "wood-fired shiboridashi, Czech"
      },
      {
        "name": "Ales Dancak",
        "url": "https://teerausch.de/produkt/teegeschirr/teeschalen/teeschale-ales-dancak-granitmoos/",
        "note": "wood-fired tea bowls and matcha bowls, Czech"
      },
      {
        "name": "Jaroslav Marek",
        "url": "https://teerausch.de/produkt/teegeschirr/teeschalen/teeschale-jaroslav-marek-kastanienschale/",
        "note": "anagama-fired tea bowls, Czech"
      },
      {
        "name": "Jiri Duchek",
        "url": "https://teerausch.de/produkt/teegeschirr/matchazubehoer/matchaschale-jiri-duchek-lavafeld/",
        "note": "wood-fired matcha bowls, Czech"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "teewald.com",
    "name": "Teewald",
    "url": "https://teewald.com/collections/gongfu-teekannchen",
    "status": "blocked",
    "country": "Germany",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "German online tea shop with a gongfu teapot collection that includes wood-fired teapots and shiboridashi by named Czech potters.",
    "trust": "good",
    "ratings": [
      {
        "source": "Judge.me",
        "rating": 4.8,
        "scale": 5,
        "count": 963,
        "url": "https://judge.me/reviews/stores/teewald.de"
      }
    ],
    "reputation": "Judge.me reviewers praise the tea quality, helpful descriptions, fast delivery and the owner's knowledge.",
    "reputationUrl": "https://judge.me/reviews/stores/teewald.de",
    "artists": [
      {
        "name": "Ales Dancak",
        "url": "https://teewald.com/products/holzofen-gebranntes-gongfu-teekannchen-von-ales-dancak-170-ml",
        "note": "wood-fired gongfu teapots, Czech"
      },
      {
        "name": "Jiri Lang",
        "url": "https://teewald.com/products/shiboridashi-set-jiri-lang-grau-grun-90ml",
        "note": "wood-fired shiboridashi and small teapots, Czech"
      },
      {
        "name": "Jiri Duchek",
        "url": "https://teewald.com/products/holzbrand-gongfu-teekannchen-von-jiri-duchek-90-185-ml",
        "note": "unglazed wood-fired gongfu teapots, Czech"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "janpavekpottery.com",
    "name": "Jan Pávek pottery",
    "url": "https://www.janpavekpottery.com/",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Czech potter's gallery of available anagama-fired gongfu teapots, kyusu, waste-water bowls and cups, with each piece's capacity and pour time; buyers order through the contact page.",
    "trust": "good",
    "ratings": [],
    "reputation": "TeaForum members praise his precise lid fit and pour; his teapot batches on Klasek Tea reportedly sold out within days.",
    "reputationUrl": "https://www.teaforum.org/viewtopic.php?t=1389",
    "artists": [
      {
        "name": "Jan Pávek",
        "url": "https://www.janpavekpottery.com/teapot-09.html",
        "note": "anagama wood-fired gongfu teapots and kyusu, Czech"
      }
    ],
    "image": "images/janpavekpottery-com.jpg",
    "bookmarks": []
  },
  {
    "key": "rami-tea.com",
    "name": "rami tea",
    "url": "https://rami-tea.com/collections/ceramics",
    "status": "blocked",
    "country": "Austria",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Vienna tea house that grew out of a ceramics studio, selling small teapots, shiboridashi and cups by named European ceramicists plus some Japanese kyusu.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Andrzej Bero",
        "url": "https://rami-tea.com/products/shiboridashi-by-andrzej-bero-9",
        "note": "small teapots, shiboridashi and porcelain cups, Polish"
      },
      {
        "name": "Kira Nikulsone",
        "url": "https://rami-tea.com/products/colourful-porcelain-teacup",
        "note": "hand-built coloured porcelain teacups, Estonia"
      },
      {
        "name": "CH Studio (Christian Hoffelner)",
        "url": "https://rami-tea.com/products/small-tea-cup-2",
        "note": "wood-fired stoneware cups, Vienna"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "galerie-kirbach.de",
    "name": "Galerie Kirbach (Kunsthandel André Kirbach)",
    "url": "https://galerie-kirbach.de/timeless-works/",
    "status": "ok",
    "country": "Germany",
    "sellerType": "gallery",
    "items": [
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": true,
    "description": "German dealer in Japanese and European tea bowls and guinomi, both antique and by contemporary named potters; sales are by email inquiry, with some listings priced around €1,600-3,400.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Jan Kollwitz",
        "url": "https://galerie-kirbach.de/project/jan-kollwitz-teeschale-chawan/",
        "note": "anagama wood-fired chawan, German (Echizen-trained)"
      },
      {
        "name": "Isezaki Jun",
        "url": "https://galerie-kirbach.de/project/isezaki-jun-bizen-chawan-2/",
        "note": "Bizen chawan, Japanese Living National Treasure"
      },
      {
        "name": "Barbara Kahlen",
        "url": "https://galerie-kirbach.de/project/barbara-kahlen-teeschale-shino-chawan/",
        "note": "Shino chawan, German (Berlin)"
      }
    ],
    "image": "images/galerie-kirbach-de.jpg",
    "bookmarks": []
  },
  {
    "key": "toolongstudio.com",
    "name": "Too Long Studio",
    "url": "https://www.toolongstudio.com/",
    "status": "ok",
    "country": "Australia",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "porcelain",
      "stoneware"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Melbourne studio selling single-origin Taiwanese oolong alongside artist-made teapots, gaiwans and cups by Chinese and Japanese ceramicists, organised by artist; ships within Australia only.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Small, newer studio that held a Melbourne exhibition of 100+ handmade teaware pieces in December 2025; no independent community reviews found.",
    "reputationUrl": "https://events.humanitix.com/how-do-you-drink-your-tea",
    "artists": [
      {
        "name": "Ma Junjie",
        "url": "https://www.toolongstudio.com/collections/ma-junjie/products/ma-teap-whi-01",
        "note": "white and black porcelain teapots, gaiwans, cups, Chinese"
      },
      {
        "name": "Katsue Ibata",
        "url": "https://www.toolongstudio.com/collections/katsue-ibata/products/iba-teap-pnk-02",
        "note": "sculptural teapots and small cups, Japanese"
      },
      {
        "name": "Ricca Okano",
        "url": "https://www.toolongstudio.com/collections/ricca-okano/products/ric-cup-blu",
        "note": "small blue tea cups, Japanese"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "cultivatetea.com",
    "name": "Cultivate Tea",
    "url": "https://cultivatetea.com/",
    "status": "ok",
    "country": "Canada",
    "sellerType": "teashop",
    "items": [
      "gaiwan",
      "cup",
      "pitcher",
      "chawan"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "porcelain",
      "stoneware",
      "wood-fired",
      "celadon"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": true,
    "description": "Vancouver rare-tea shop and tasting room selling commissioned Jingdezhen gaiwans and pitchers plus wood-, soda- and gas-fired cups and chawan by named potters, with some vintage Japanese chawan.",
    "trust": "good",
    "ratings": [],
    "reputation": "Visitor reviews praise the teas and a knowledgeable owner and call it a great place to buy teaware; a few find it pretentious.",
    "reputationUrl": "https://www.postcard.inc/places/cultivate-tea-vancouver-rZlAPdqVzqH",
    "artists": [
      {
        "name": "Wang Xinghua",
        "url": "https://cultivatetea.com/products/gaiwan-no-6",
        "note": "hand-thrown reduction-fired gaiwans with own glazes, Jingdezhen, Chinese"
      },
      {
        "name": "Danny Kostyshin",
        "url": "https://cultivatetea.com/products/no-19",
        "note": "wood- and soda-fired cups and chawan, Vancouver, Canadian"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "redblossomtea.com",
    "name": "Red Blossom Tea Company",
    "url": "https://redblossomtea.com/pages/celadon",
    "status": "ok",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "chawan"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "celadon",
      "porcelain",
      "yixing"
    ],
    "price": 3,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Family-run San Francisco Chinatown tea merchant whose teaware line centres on Ru- and Longquan-style celadon gaiwans, shiboridashi, cups and bowls by Taiwanese ceramicists Xu De Jia and his son.",
    "trust": "good",
    "ratings": [],
    "reputation": "Long-established SF tea house covered by Time Out; a TeaChat thread discusses its own gaiwans, and Steepster has many reviews of its teas.",
    "reputationUrl": "https://www.teachat.com/viewtopic.php?t=17381",
    "artists": [
      {
        "name": "Xu De Jia",
        "url": "https://redblossomtea.com/products/ru-kiln-gaiwan-series-1",
        "note": "Ru-kiln-style celadon gaiwans, shiboridashi, cups, Taiwanese"
      },
      {
        "name": "Xu Chun Tian",
        "url": "https://redblossomtea.com/products/longquan-tea-bowl-s2-2024",
        "note": "Longquan-style celadon tea bowls, Taiwanese"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "thesteepingroom.com",
    "name": "The Steeping Room",
    "url": "https://www.thesteepingroom.com/collections/gong-fu-teaware",
    "status": "blocked",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Austin, Texas tea company whose online gong fu section sells one-of-a-kind cups, gaiwans and small wood-fired teapots by US potters plus handmade Huaning (Yunnan) cups.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Its Austin tea room got positive Tripadvisor and Steepster reviews but appears to be closed; the online shop is still selling.",
    "reputationUrl": "https://www.tripadvisor.com/Restaurant_Review-g30196-d2335582-Reviews-The_Steeping_Room-Austin_Texas.html",
    "artists": [
      {
        "name": "Melanie Smith (Fire Lit Clay)",
        "url": "https://www.thesteepingroom.com/products/wood-fired-teapot-n-fire-lit-clay",
        "note": "wood-fired ash-glazed gong fu teapots ~70-100 ml, Portland, American"
      },
      {
        "name": "Mark Mohler (Sanguine Teapots)",
        "url": "https://www.thesteepingroom.com/products/mark-mohler-handmade-gaiwan-1-85-ml",
        "note": "wheel-thrown gaiwans and gong fu cups, buncheong-inspired, American"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "camellia-sinensis.com",
    "name": "Camellia Sinensis",
    "url": "https://camellia-sinensis.com/en/cups-and-accessories/cups",
    "status": "blocked",
    "country": "Canada",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "jar",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Montreal tea house and retailer selling Lin's Ceramics (Taiwan) purion teapots, gaiwans and cups plus a Quebec Ceramist Collection of handmade cups and bowls, alongside its own house teaware.",
    "trust": "good",
    "ratings": [],
    "reputation": "Highly regarded Montreal tea house; Tripadvisor and Steepster reviewers praise the tea selection and knowledgeable staff.",
    "reputationUrl": "https://steepster.com/places/2243-camellia-sinensis-tea-room-montreal-qc?visit=807",
    "artists": [
      {
        "name": "Lin's Ceramics (Lin Jianhong)",
        "url": "https://camellia-sinensis.com/en/purion-gaiwan-from-lins-ceramics-memory/1992",
        "note": "purion clay-mineral gaiwans, teapots, cups, Taiwanese"
      },
      {
        "name": "Makiko Nakamura Hicher",
        "url": "https://camellia-sinensis.com/en/cup-from-makiko-jade/10536",
        "note": "one-of-a-kind glazed tea cups, Quebec (Japanese-born)"
      },
      {
        "name": "Zhang Zhen Chun",
        "url": "https://camellia-sinensis.com/en/teapot-from-ms-zhang-wave/2134",
        "note": "teapots, Taiwanese"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "qipottery.com",
    "name": "Qi Pottery (Kim Whye Kee)",
    "url": "https://qipottery.com/shop/",
    "status": "ok",
    "country": "Singapore",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan",
      "chawan"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "celadon"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Singapore studio of ceramicist Kim Whye Kee selling small-batch hand-thrown gaiwans, medicinal-style side-handle teapots in Singapore clay, and raku chawan.",
    "trust": "good",
    "ratings": [],
    "reputation": "Well-known Singapore potter covered by press and tea blogs and carried by Unearthed and Pekoe & Imp; a travelling-teapot blogger bought and praised his kyusu.",
    "reputationUrl": "http://teapotnews.blogspot.com/2017/11/qi-pottery.html",
    "artists": [
      {
        "name": "Kim Whye Kee",
        "url": "https://qipottery.com/products/gaiwan-sg-clay-series/",
        "note": "Singapore-clay gaiwans, medicinal teapots, raku chawan, Singaporean"
      }
    ],
    "image": "images/qipottery-com.jpg",
    "bookmarks": []
  },
  {
    "key": "meimeitea.com",
    "name": "MeiMei Fine Teas",
    "url": "https://meimeitea.com/collections/fine-artisan-teaware",
    "status": "blocked",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "yixing",
      "jianshui",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": true,
    "vintage": false,
    "description": "Virginia-based Chinese tea seller with artisan Jianshui, Yixing and Jingdezhen teapots, gaiwans and cups credited to named makers.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Tea bloggers have reviewed its teas positively; no forum discussion of its teaware found.",
    "reputationUrl": "https://www.teaformeplease.com/mei-mei-fine-teas-bing-dao-dragon-balls/",
    "artists": [
      {
        "name": "Tian Jing",
        "url": "https://meimeitea.com/products/artisan-jianshui-clay-wood-fired-teapot-by-tian-jing-gongfu-tea",
        "note": "wood-fired Jianshui purple clay teapots, Chinese"
      },
      {
        "name": "Lang Gui",
        "url": "https://www.meimeitea.com/products/jianshui-purple-clay-teapot-side-handle-wood-fired",
        "note": "wood-fired Jianshui side-handle teapots, Chinese"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "leavesofcha.com",
    "name": "Leaves of Cha",
    "url": "https://www.leavesofcha.com/collections/handmade-teaware",
    "status": "blocked",
    "country": "United States",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Small Southern California tea seller with a handmade-teaware section of cups and tea sets by local ceramic artists.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Heidi Kreitchet",
        "url": "https://www.leavesofcha.com/products/heidi-kreitchet-handmade-tea-cup-hktc9",
        "note": "mostly wood-fired tea cups, Pomona CA, American"
      },
      {
        "name": "Kim Hau",
        "url": "https://www.leavesofcha.com/products/kim-hau-handmade-teaset-ts2",
        "note": "small teapot sets and cups with local sand, Los Angeles, American (back-ordered)"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "etsy.com/CeramicArtGD",
    "name": "CeramicArtGD (Gennady Dvorkin)",
    "url": "https://www.etsy.com/shop/CeramicArtGD",
    "status": "blocked",
    "country": "Israel",
    "sellerType": "artist",
    "items": [
      "chawan",
      "cup"
    ],
    "traditions": [
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Etsy shop of Jaffa ceramicist Gennady Dvorkin, a wood-fire and raku potter, selling handmade wood-fired and raku chawan and tea bowls; his studio site also shows teapots, sold by inquiry only.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Etsy",
        "rating": 4.8,
        "scale": 5,
        "count": 6,
        "url": "https://www.etsy.com/listing/1223775584/handmade-chawan-japanese-style-bowl-for"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Gennady Dvorkin",
        "url": "https://www.etsy.com/listing/1223775584/handmade-chawan-japanese-style-bowl-for",
        "note": "wood-fired and raku chawan, Japanese-influenced, Israeli"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "chenlinceramics.com",
    "name": "Chenlin Ceramics (臻麟陶藝, Qiu Zheng-lin 邱正霖)",
    "url": "https://chenlinceramics.com/",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "artist",
    "items": [
      "teapot",
      "pitcher",
      "cup",
      "chawan",
      "jar",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Yingge studio of potter Qiu Zheng-lin selling his own wood-fired teapots with hand-carved handles, plus pitchers, cups, tea bowls and trays; also sells on Pinkoi.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 52,
        "url": "https://www.pinkoi.com/store/chenlin1007"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Qiu Zheng-lin (邱正霖)",
        "url": "https://chenlinceramics.com/product/%E8%8C%B6%E5%A3%BA/",
        "note": "wood-fired front-handle teapots, signed 邱正霖 臻麟, Yingge"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/seapottery",
    "name": "Sea Pottery (Yong-pei 泳沛)",
    "url": "https://www.pinkoi.com/store/seapottery",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "chawan",
      "jar"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Pinkoi shop of potter Yong-pei selling small hand-made wood-fired teapots (shipiao, seven-day firings) plus cups, pitchers and tea jars; most pieces are one-offs.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 4.9,
        "scale": 5,
        "count": 10,
        "url": "https://www.pinkoi.com/store/seapottery"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Yong-pei (泳沛)",
        "url": "https://cn.pinkoi.com/product/FdvLbVUM",
        "note": "150 ml seven-day wood-fired shipiao teapot, Taiwan"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "taocheer.com",
    "name": "Taocheer Studio (陶喜工作室, Lin Ying-ju 林映汝)",
    "url": "https://www.taocheer.com/shop",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "jar",
      "chawan"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Yingge studio site of potter Lin Ying-ju selling hand-made wood-fired teapots, small tea caddies and leaf-tenmoku tea cups and bowls; the 2015 Golden Teapot Award winner.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Lin Ying-ju (林映汝)",
        "url": "https://www.taocheer.com/product-page/%E8%B5%A4%E9%8A%85%E8%99%8E%E6%96%91-%E6%89%8B%E5%B7%A5%E6%9F%B4%E7%87%92%E5%A3%BA-%E5%9C%93%E7%AD%92%E7%9B%B4%E5%A3%BA-%E6%A1%B6%E5%A3%BA-160cc",
        "note": "160 cc wood-fired teapot; also known for leaf-tenmoku (木葉天目) cups, Yingge"
      }
    ],
    "image": "images/taocheer-com.jpg",
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/taoruei-ceramics",
    "name": "Tao Ruei (陶蕊陶藝)",
    "url": "https://www.pinkoi.com/store/taoruei-ceramics",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "artist",
    "items": [
      "teapot",
      "pitcher",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Pinkoi shop of a small studio started in 2018 by Nanhua University design graduates, selling wood-fired Shino-glaze and marbled-clay teapots, pitchers and cups made from the maker's own clay blend.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 57,
        "url": "https://www.pinkoi.com/store/taoruei-ceramics"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Tao Ruei (陶蕊)",
        "url": "https://hk.pinkoi.com/product/gYy2JmHn",
        "note": "wood-fired marbled-clay pitcher, Golden Teapot Award selections 2018/2020/2024, Taiwan"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/wahu",
    "name": "Feng Tea N Pottery (丰茶陶)",
    "url": "https://www.pinkoi.com/store/wahu",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "artist",
    "items": [
      "teapot",
      "pitcher",
      "cup",
      "jar",
      "chawan"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Pinkoi shop of a Yingge potters' studio founded in 2008 (several potters), selling wood-kiln teapots, pitchers, cups and large tea jars; also has its own site at fengteanpottery.com.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 14,
        "url": "https://www.pinkoi.com/store/wahu"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Tsai Chun-wei (蔡俊偉)",
        "url": "https://www.pinkoi.com/product/tdQ5ChGv",
        "note": "wheel-thrown wood-fired tea jars, Yingge"
      },
      {
        "name": "Pan Yu-feng (潘譽丰)",
        "url": "https://www.fengteanpottery.com/",
        "note": "studio founder; Yao Breath mini chawan and cups, Yingge"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "keramikasofieeshop.cz",
    "name": "Keramika Sofie (Soňa Vaňková)",
    "url": "https://www.keramikasofieeshop.cz/cajova/",
    "status": "ok",
    "country": "Czech Republic",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "jar"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Shoptet e-shop of potter Soňa Vaňková (Mělnice, Domažlice district) with a tea section of anagama-fired shiboridashi, a 110 ml kyusu, small tea bowls (90–250 ml) and porcelain cup pairs; most pieces are fired for 145 hours at about 1350 °C, and the rest of the shop is mugs and tableware.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Soňa Vaňková",
        "url": "https://www.keramikasofieeshop.cz/shiboridashi-s-miskou/",
        "note": "anagama-fired 120 ml shiboridashi with matching cup, in stock at 1,500 Kč, Czech"
      }
    ],
    "image": "images/keramikasofieeshop-cz.jpg",
    "bookmarks": []
  },
  {
    "key": "etsy.com/MalvaCeramicArt",
    "name": "MalvaCeramicArt (Daria Miroshnychenko)",
    "url": "https://www.etsy.com/shop/MalvaCeramicArt",
    "status": "blocked",
    "country": "Czech Republic",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Etsy shop of Prague-based potter Daria Miroshnychenko selling small wood-fired wild-clay teapots (125–190 ml, including a side-handle kyusu) fired to about 1300 °C, alongside espresso cups, bowls, fermentation jars and shaving scuttles.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Etsy Star Seller; search snippets show about 4.9–5.0 stars from roughly 37–50 reviews, with buyers praising the quality (live page not reachable).",
    "reputationUrl": "https://www.etsy.com/shop/MalvaCeramicArt#reviews",
    "artists": [
      {
        "name": "Daria Miroshnychenko",
        "url": "https://www.etsy.com/listing/1869581377/woodfired-wild-clay-teapot-small",
        "note": "wood-fired wild-clay 170 ml teapot; also a 190 ml kyusu, Prague"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "fler.cz/monogramista-hf",
    "name": "Monogramista HF (František Hynšt)",
    "url": "https://www.fler.cz/shop/monogramista-hf?ucat=154278",
    "status": "blocked",
    "country": "Czech Republic",
    "sellerType": "artist",
    "items": [
      "teapot",
      "chawan"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Fler.cz shop of Český Krumlov potter František Hynšt, whose 'Čajová keramika' category has anagama-fired hohin (150 ml), a 155 ml kyusu, a 90 ml unglazed shiboridashi and chawan; most of his other work is wood-fired replicas of medieval pottery.",
    "trust": "good",
    "ratings": [],
    "reputation": "Fler seller since 2011 with 100% positive ratings and about 284 items sold, per search snippets; no tea-community mentions found.",
    "reputationUrl": "https://www.fler.cz/shop/monogramista-hf",
    "artists": [
      {
        "name": "František Hynšt",
        "url": "https://www.fler.cz/zbozi/hohin-anagama-12307802",
        "note": "anagama-fired 150 ml hohin (57-hour firing, 1350 °C), Czech"
      }
    ],
    "bookmarks": []
  },
  {
    "key": "lanseteahouse.com",
    "name": "Lan Se Tea House",
    "url": "https://www.lanseteahouse.com/en/shop/category/teaware-192",
    "status": "ok",
    "country": "Belgium",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired",
      "wood"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Brussels gongfu cha teahouse (behind the L'Heure Bleue tea shop) selling aged pu-erh, Liu Bao and oolongs alongside small-batch teaware by named European ceramicists: wood-fired gaiwans, cups, cha hai, tea boats and teapots, plus carved wooden tea scoops.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Vaclav Dusek",
        "url": "https://www.lanseteahouse.com/en/shop/teaware-192/gaiwan-001-vaclav-dusek-cz-1944",
        "note": "wood-fired gaiwans, cups and cha hai, Czech"
      },
      {
        "name": "Jeremy Keala",
        "url": "https://www.lanseteahouse.com/en/shop/teaware-192/tasse-006-jeremy-keala-fr-us-1930",
        "note": "tea cups, French/American"
      },
      {
        "name": "Andrzej Bero",
        "url": "https://www.lanseteahouse.com/en/shop/teaware-192/bateau-a-the-001-andrzej-bero-pl-1910",
        "note": "tea boats and cups, Polish"
      },
      {
        "name": "Inge Nielsen",
        "url": "https://www.lanseteahouse.com/en/shop/teaware-192/theiere-inge-nielsen-dk-1908",
        "note": "teapot, Danish"
      },
      {
        "name": "Miroslav Zimmermann",
        "url": "https://www.lanseteahouse.com/en/shop/teaware-192/tasse-001-miroslav-zimmermann-cz-1942",
        "note": "wood-fired cups, Czech"
      },
      {
        "name": "Vlastimil Hanuš",
        "url": "https://www.lanseteahouse.com/en/shop/teaware-192/teascoop-003-vlastimil-hanus-cz-1960",
        "note": "tea scoops, Czech"
      },
      {
        "name": "Mihai Teascoop",
        "url": "https://www.lanseteahouse.com/en/shop/teaware-192/teascoop-001-mihai-teascoop-cz-1939",
        "note": "carved wooden tea scoops, Czech"
      }
    ],
    "image": "images/lanseteahouse-com.jpg",
    "bookmarks": []
  },
  {
    "key": "mitchiburg.com",
    "name": "Mitch Iburg Ceramics",
    "url": "https://www.mitchiburg.com/online-store",
    "status": "ok",
    "country": "United States",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "tray",
      "accessories"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Minnesota potter working with foraged clays, stone and glacial debris: gongfu teapots, kyusu, shiboridashi, gaiwans, gong dao bei, cups, chawan, teapot holders and lid rests in iron and ash glazes, alongside sculpture and tableware.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Mitch Iburg",
        "url": "https://www.mitchiburg.com/online-store",
        "note": "foraged-clay gongfu teapots, gaiwans and chawan, American"
      }
    ],
    "image": "images/mitchiburg-com.jpg",
    "bookmarks": []
  },
  {
    "key": "io-te.dk",
    "name": "io いほ",
    "url": "https://www.io-te.dk/en/",
    "status": "ok",
    "country": "Denmark",
    "sellerType": "teashop",
    "items": [
      "teapot",
      "cup",
      "chawan",
      "gaiwan",
      "tray",
      "jar",
      "kettle",
      "accessories"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "porcelain",
      "wood-fired",
      "glass",
      "metal",
      "wood"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": true,
    "vintage": false,
    "description": "Copenhagen Japanese teahouse selling organic and natural-farmed Japanese teas alongside teaware by named makers: kyusu and teapots, yunomi, chawan, gaiwans, metal tea caddies, urushi trays, chashaku and tetsubin.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "Well rated as a teahouse (4.9 from 76 Google/Facebook reviews, per Intravel); no teaware-specific reviews found.",
    "reputationUrl": "https://intravel.net/copenhagen/restaurants-cafes/io",
    "artists": [
      {
        "name": "Hikaru Nakada",
        "url": "https://www.io-te.dk/en/categories/hikaru-nakada-ceramics/",
        "note": "unglazed and porcelain kyusu"
      },
      {
        "name": "Mitch Iburg",
        "url": "https://www.io-te.dk/en/categories/ceramics/mitch-iburg-en/",
        "note": "gaiwans, shiboridashi, cups and chawan, American"
      },
      {
        "name": "Yukari Hotta",
        "url": "https://www.io-te.dk/en/categories/yukari-hotta-ceramics/",
        "note": "yunomi and chawan"
      },
      {
        "name": "Ruiko Kitamura",
        "url": "https://www.io-te.dk/en/categories/ruiko-kitamura/",
        "note": "small teacups"
      },
      {
        "name": "Gerner Jahncke",
        "url": "https://www.io-te.dk/en/categories/gerner-jahncke-glassware/",
        "note": "glass chawan and cups"
      },
      {
        "name": "Cotoji (Naomi Hayashi)",
        "url": "https://www.io-te.dk/en/categories/cotoji-works/",
        "note": "copper, brass and silver tea caddies, saucers"
      },
      {
        "name": "Kōbō Eramu",
        "url": "https://www.io-te.dk/en/categories/kobo-eramu-works/",
        "note": "urushi lacquer tea trays and saucers"
      },
      {
        "name": "Akiko Ken Made",
        "url": "https://www.io-te.dk/en/categories/akiko-ken-made-works/",
        "note": "tea canisters"
      },
      {
        "name": "Marina Kawata",
        "url": "https://www.io-te.dk/en/categories/marina-kawata-works/",
        "note": "chashaku tea scoops"
      }
    ],
    "image": "images/io-te-dk.jpg",
    "bookmarks": []
  },
  {
    "key": "namistudio.pl",
    "name": "nami studio",
    "url": "https://www.namistudio.pl/category/teaware",
    "status": "ok",
    "country": "Poland",
    "sellerType": "artist",
    "items": [
      "teapot",
      "cup",
      "pitcher",
      "chawan",
      "accessories"
    ],
    "traditions": [
      "japanese",
      "gongfu"
    ],
    "materials": [
      "stoneware"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Polish two-person studio making Japanese-inspired wheel-thrown stoneware: shiboridashi, chahai, yunomi and small teacups, matcha bowls, kurinuki cups and tea scoops, often with chattered decoration or tenmoku and rice-white glazes.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Mateusz Pascal Łotocki",
        "url": "https://www.namistudio.pl/category/teaware",
        "note": "co-founder, Polish"
      },
      {
        "name": "Elka Kosek",
        "url": "https://www.namistudio.pl/category/teaware",
        "note": "co-founder, Polish"
      }
    ],
    "image": "images/namistudio-pl.jpg",
    "bookmarks": []
  },
  {
    "key": "rejartur.pl",
    "name": "The Ceramic Works of Artur Rej",
    "url": "https://www.rejartur.pl/katalog",
    "status": "ok",
    "country": "Poland",
    "sellerType": "artist",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "jar",
      "tray"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "porcelain"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Potter in Lower Silesia making short runs of wheel-thrown stoneware and porcelain teaware: gaiwans, shiboridashi, hohin, kyusu and small teapots, yuzamashi, cups, chawan, tea jars and tea boats. The catalog lists each piece with capacity and price; orders go by email or WhatsApp, and there is a showroom at the home studio.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Artur Rej",
        "url": "https://www.rejartur.pl/katalog",
        "note": "gaiwans, shiboridashi, hohin and kyusu, Polish"
      }
    ],
    "image": "images/rejartur-pl.jpg",
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/void",
    "name": "Shi Tu Youqing Pottery Studio",
    "url": "https://en.pinkoi.com/store/void",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "gaiwan",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "celadon",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Hualien mountain studio with its own wood kiln, on Pinkoi: hand-built wood-fired teapots and personal pots, a white porcelain gaiwan set and teacups in ash and celadon glazes, plus wood-fired coffee cups.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 11,
        "url": "https://en.pinkoi.com/store/void"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Shi Tu Youqing Pottery Studio",
        "url": "https://en.pinkoi.com/store/void",
        "note": "wood-fired teapots and cups, Hualien, Taiwanese"
      }
    ],
    "image": "images/pinkoi-com-void.jpg",
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/ruichen0331",
    "name": "Li Wen-rui (ruichen0331)",
    "url": "https://en.pinkoi.com/store/ruichen0331",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "gaiwan",
      "cup",
      "pitcher",
      "chawan",
      "jar"
    ],
    "traditions": [
      "gongfu",
      "japanese"
    ],
    "materials": [
      "stoneware",
      "celadon",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Pinkoi shop of Yingge ceramicist Li Wen-rui, known for glaze work (tenmoku, oil-spot, Shino, Ru, celadon) and newer wood-fired pieces: hand-thrown teapots, easy-pour gaiwans, fair cups, cups, tenmoku tea bowls and tea caddies.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 29,
        "url": "https://en.pinkoi.com/store/ruichen0331"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Li Wen-rui",
        "url": "https://en.pinkoi.com/store/ruichen0331",
        "note": "glaze-focused teapots, gaiwans and tenmoku bowls, Yingge, Taiwanese"
      }
    ],
    "image": "images/pinkoi-com-ruichen0331.jpg",
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/erezyuyifang",
    "name": "Yu Hua-yu (yuhuayuart)",
    "url": "https://en.pinkoi.com/store/erezyuyifang",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "cup",
      "accessories"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "porcelain"
    ],
    "price": 3,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Pinkoi shop of Yingge-trained potter Yu Hua-yu, focused on kiln effects: Shino-glaze and ash-glaze teapots and small master cups (50-80 ml), some gold-gilded, plus hand-pinched tea pets.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 11,
        "url": "https://en.pinkoi.com/store/erezyuyifang"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Yu Hua-yu",
        "url": "https://en.pinkoi.com/store/erezyuyifang",
        "note": "Shino and ash-glaze teapots and master cups, Taiwanese"
      }
    ],
    "image": "images/pinkoi-com-erezyuyifang.jpg",
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/pingfanpottery",
    "name": "P & F Ceramic Designs (Xiao Ping Fan)",
    "url": "https://en.pinkoi.com/store/pingfanpottery",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "gaiwan",
      "kettle",
      "jar"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "wood-fired"
    ],
    "price": 2,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Taiwanese pottery studio (since 2015) selling handmade wood-fired and rust-glazed teaware on Pinkoi: side-handle teapots, gaiwans, clay water-boiling kettles and tea caddies.",
    "trust": "good",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 150,
        "url": "https://en.pinkoi.com/store/pingfanpottery"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [],
    "image": "images/pinkoi-com-pingfanpottery.jpg",
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/scrappycoco",
    "name": "scrappycoco",
    "url": "https://en.pinkoi.com/store/scrappycoco",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "marketplace",
    "items": [
      "gaiwan"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware"
    ],
    "price": null,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Taiwanese wheel-throwing potter on Pinkoi making glazed covered tea bowls (gaiwans) in soft drip glazes.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 2,
        "url": "https://en.pinkoi.com/store/scrappycoco"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [],
    "image": "images/pinkoi-com-scrappycoco.jpg",
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/tingyitang",
    "name": "Ting Yi Tang",
    "url": "https://en.pinkoi.com/store/tingyitang",
    "status": "ok",
    "country": "China",
    "sellerType": "marketplace",
    "items": [
      "gaiwan"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "wood-fired"
    ],
    "price": null,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Fujian ceramic painter's Pinkoi brand (founded 2016) selling hand-painted ceramics, including wood-fired gaiwans with painted landscapes.",
    "trust": "unknown",
    "ratings": [],
    "reputation": "",
    "reputationUrl": "",
    "artists": [
      {
        "name": "Tinghua",
        "url": "https://en.pinkoi.com/store/tingyitang",
        "note": "hand-painted wood-fired gaiwans, Fujian"
      }
    ],
    "image": "images/pinkoi-com-tingyitang.jpg",
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/chan-le",
    "name": "chan-le",
    "url": "https://en.pinkoi.com/store/chan-le",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "marketplace",
    "items": [
      "jar",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "stoneware",
      "celadon"
    ],
    "price": 1,
    "handmade": "handmade",
    "sellsTea": false,
    "vintage": false,
    "description": "Taiwanese potter on Pinkoi known for handmade tea caddies in iron, feldspar-soda, crater and celadon glazes, shaped like urns, pomelos and ocarinas, plus a few glazed covered cups.",
    "trust": "good",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 4.9,
        "scale": 5,
        "count": 65,
        "url": "https://en.pinkoi.com/store/chan-le"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [],
    "image": "images/pinkoi-com-chan-le.jpg",
    "bookmarks": []
  },
  {
    "key": "pinkoi.com/tjt",
    "name": "Tsun Jen Toung Ceramics",
    "url": "https://en.pinkoi.com/store/tjt",
    "status": "ok",
    "country": "Taiwan",
    "sellerType": "marketplace",
    "items": [
      "teapot",
      "gaiwan",
      "cup"
    ],
    "traditions": [
      "gongfu"
    ],
    "materials": [
      "porcelain",
      "stoneware"
    ],
    "price": 2,
    "handmade": "mixed",
    "sellsTea": false,
    "vintage": false,
    "description": "Taiwanese ceramics workshop (30+ years) selling gongfu teaware on Pinkoi: 'frozen jade' white porcelain pots and covered cups, doucai-painted teapot sets, paired cups and charcoal-black pottery pot sets.",
    "trust": "unknown",
    "ratings": [
      {
        "source": "Pinkoi",
        "rating": 5,
        "scale": 5,
        "count": 12,
        "url": "https://en.pinkoi.com/store/tjt"
      }
    ],
    "reputation": "",
    "reputationUrl": "",
    "artists": [],
    "image": "images/pinkoi-com-tjt.jpg",
    "bookmarks": []
  }
];
