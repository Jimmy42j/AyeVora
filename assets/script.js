// Mock Product Data
const products = [
{
  "id": "men01",
  "name": "Ultra Light Down Jacket",
  "category": "Men",
  "subcategory": "Outerwear",
  "price": 89.08,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Black",
    "Forest"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/470067/item/goods_57_470067_3x4.jpg?width=400",
  "description": "Ultra Light Down Jacket designed for comfort and style across seasons.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -8,
    "max": 12
  },
  "materials": [
    "Nylon",
    "Down"
  ],
  "tags": [
    "warm",
    "windproof",
    "packable"
  ]
},
{
  "id": "men02",
  "name": "Supima Cotton Tee",
  "category": "Men",
  "subcategory": "T-Shirts",
  "price": 12.35,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Grey",
    "Forest"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/455365/sub/goods_455365_sub14_3x4.jpg?width=400",
  "description": "Supima Cotton Tee designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 38
  },
  "materials": [
    "Cotton"
  ],
  "tags": [
    "breathable",
    "basic"
  ]
},
{
  "id": "men03",
  "name": "Slim Fit Chinos",
  "category": "Men",
  "subcategory": "Pants",
  "price": 53.43,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Khaki",
    "Navy"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/450251/sub/goods_450251_sub14_3x4.jpg?width=369",
  "description": "Slim Fit Chinos designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Fall"
  ],
  "tempRangeC": {
    "min": 10,
    "max": 24
  },
  "materials": [
    "Cotton",
    "Spandex"
  ],
  "tags": [
    "stretch",
    "smart-casual"
  ]
},
{
  "id": "men04",
  "name": "Merino Crew Sweater",
  "category": "Men",
  "subcategory": "Knitwear",
  "price": 50.54,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Navy",
    "Beige"
  ],
  "image": "https://www.uniqlo.com/jp/ja/contents/feature/masterpiece/common/img/product/item_10_03_03.jpg?250710",
  "description": "Merino Crew Sweater designed for comfort and style across seasons.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -2,
    "max": 16
  },
  "materials": [
    "Merino Wool"
  ],
  "tags": [
    "soft",
    "warm"
  ]
},
{
  "id": "men05",
  "name": "Linen Blend Shirt",
  "category": "Men",
  "subcategory": "Shirts",
  "price": 37.48,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Black",
    "Khaki"
  ],
  "image": "https://image.hm.com/assets/hm/1c/12/1c128de18d1c30890a24c617cfd4068e1550a41f.jpg?imwidth=2160",
  "description": "Linen Blend Shirt designed for comfort and style across seasons.",
  "seasons": [
    "Summer"
  ],
  "tempRangeC": {
    "min": 24,
    "max": 40
  },
  "materials": [
    "Linen",
    "Cotton"
  ],
  "tags": [
    "cooling",
    "vacation"
  ]
},
{
  "id": "men06",
  "name": "Fleece Zip Hoodie",
  "category": "Men",
  "subcategory": "Sweatshirts",
  "price": 45.64,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Forest",
    "Khaki"
  ],
  "image": "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/N77851s8.jpg?im=Resize,width=750",
  "description": "Fleece Zip Hoodie designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": 6,
    "max": 18
  },
  "materials": [
    "Polyester",
    "Cotton"
  ],
  "tags": [
    "cozy",
    "casual"
  ]
},
{
  "id": "men07",
  "name": "Quick-Dry Shorts",
  "category": "Men",
  "subcategory": "Shorts",
  "price": 22.1,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Indigo",
    "White"
  ],
  "image": "https://www.article-london.com/cdn/shop/files/PA-24SU008-Black_1_800x.jpg?v=1717094332",
  "description": "Quick-Dry Shorts designed for comfort and style across seasons.",
  "seasons": [
    "Summer"
  ],
  "tempRangeC": {
    "min": 26,
    "max": 42
  },
  "materials": [
    "Polyester"
  ],
  "tags": [
    "quick-dry",
    "outdoor"
  ]
},
{
  "id": "men08",
  "name": "Seamless Down Parka",
  "category": "Men",
  "subcategory": "Outerwear",
  "price": 92.66,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Grey",
    "Forest"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/470077/sub/goods_470077_sub14_3x4.jpg?width=369",
  "description": "Good wear which can keep warm on body temperature",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -8,
    "max": 12
  },
  "materials": [
    "Nylon",
    "Down"
  ],
  "tags": [
    "warm",
    "windproof",
    "packable"
  ]
},
{
  "id": "men09",
  "name": "AIRism Cotton Pique Polo Shirt",
  "category": "Men",
  "subcategory": "Polo Shirts",
  "price": 13.3,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Grey",
    "Beige"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/475367/sub/goods_475367_sub14_3x4.jpg?width=369",
  "description": "Fast release of heat, prevent sticky sensation during hot weather.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 38
  },
  "materials": [
    "Cotton"
  ],
  "tags": [
    "breathable",
    "basic"
  ]
},
{
  "id": "men10",
  "name": "Ultra Stretch Active Tapered Pants",
  "category": "Men",
  "subcategory": "Pants",
  "price": 41.94,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Olive",
    "Navy"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/465491/sub/goods_465491_sub14_3x4.jpg?width=369",
  "description": "Ultra Stretch Active Tapered Pants designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Fall"
  ],
  "tempRangeC": {
    "min": 10,
    "max": 24
  },
  "materials": [
    "Cotton",
    "Spandex"
  ],
  "tags": [
    "stretch",
    "smart-casual"
  ]
},
{
  "id": "men11",
  "name": "Souffle Yarn Half-Zip Sweater",
  "category": "Men",
  "subcategory": "Knitwear",
  "price": 66.85,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Indigo",
    "White"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/478546/sub/goods_478546_sub14_3x4.jpg?width=369",
  "description": "Souffle Yarn Half-Zip Sweater designed for comfort and style across seasons.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -2,
    "max": 16
  },
  "materials": [
    "Merino Wool"
  ],
  "tags": [
    "soft",
    "warm"
  ]
},
{
  "id": "men12",
  "name": "Super Non Iron Shirt",
  "category": "Men",
  "subcategory": "Shirts",
  "price": 40.85,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Khaki",
    "Navy"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/473532/item/goods_00_473532_3x4.jpg?width=294",
  "description": "Linen Blend Shirt designed for comfort and style across seasons.",
  "seasons": [
    "Summer"
  ],
  "tempRangeC": {
    "min": 24,
    "max": 40
  },
  "materials": [
    "Linen",
    "Cotton"
  ],
  "tags": [
    "cooling",
    "vacation"
  ]
},
{
  "id": "men13",
  "name": "Sweat Long Sleeve Shirt",
  "category": "Men",
  "subcategory": "Sweatshirts",
  "price": 36.08,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "White",
    "Burgundy"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/475800/sub/goods_475800_sub14_3x4.jpg?width=369",
  "description": "Sweat Long Sleeve Shirt designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": 6,
    "max": 18
  },
  "materials": [
    "Polyester",
    "Cotton"
  ],
  "tags": [
    "cozy",
    "casual"
  ]
},
{
  "id": "men14",
  "name": "Geared Shorts",
  "category": "Men",
  "subcategory": "Shorts",
  "price": 25.67,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Forest",
    "Navy"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/463871/item/goods_08_463871_3x4.jpg?width=369",
  "description": "Geared Shorts designed for comfort and style across seasons.",
  "seasons": [
    "Summer"
  ],
  "tempRangeC": {
    "min": 26,
    "max": 42
  },
  "materials": [
    "Polyester"
  ],
  "tags": [
    "quick-dry",
    "outdoor"
  ]
},
{
  "id": "men15",
  "name": "Reversible Parka",
  "category": "Men",
  "subcategory": "Outerwear",
  "price": 89.74,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Sky",
    "White"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/464027/item/goods_09_464027_3x4.jpg?width=294",
  "description": "Reversible Parka designed for comfort and style across seasons.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -8,
    "max": 12
  },
  "materials": [
    "Nylon",
    "Down"
  ],
  "tags": [
    "warm",
    "windproof",
    "packable"
  ]
},
{
  "id": "men16",
  "name": "Cotton Oversized Crew Neck T-shirt",
  "category": "Men",
  "subcategory": "T-Shirts",
  "price": 18.45,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Navy",
    "Olive"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/465185/sub/goods_465185_sub14_3x4.jpg?width=369",
  "description": "Cotton Oversized Crew Neck T-shirt designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 38
  },
  "materials": [
    "Cotton"
  ],
  "tags": [
    "breathable",
    "basic"
  ]
},
{
  "id": "men17",
  "name": "Relaxed Ankle Jeans",
  "category": "Men",
  "subcategory": "Pants",
  "price": 48.97,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Camel",
    "Grey"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/463970/sub/goods_463970_sub14_3x4.jpg?width=369",
  "description": "Relaxed Ankle Jeans designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Fall"
  ],
  "tempRangeC": {
    "min": 10,
    "max": 24
  },
  "materials": [
    "Cotton",
    "Spandex"
  ],
  "tags": [
    "stretch",
    "smart-casual"
  ]
},
{
  "id": "men18",
  "name": "Souffle Yarn Crew Neck Sweater",
  "category": "Men",
  "subcategory": "Knitwear",
  "price": 57.01,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Burgundy",
    "White"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/479235/sub/goods_479235_sub14_3x4.jpg?width=369",
  "description": "Souffle Yarn Crew Neck Sweater designed for comfort and style across seasons.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -2,
    "max": 16
  },
  "materials": [
    "Merino Wool"
  ],
  "tags": [
    "soft",
    "warm"
  ]
},
{
  "id": "men19",
  "name": "RIBBED KNIT POLO SHIRT",
  "category": "Men",
  "subcategory": "Shirts",
  "price": 39.04,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Grey",
    "Khaki"
  ],
  "image": "https://static.zara.net/assets/public/0455/4261/6eec4190981e/786a23081995/09598307403-e1/09598307403-e1.jpg?ts=1753352028338&w=330",
  "description": "Regular fit knit polo shirt in cotton yarn. Lapel collar with front opening. Short sleeves. Ribbed trim.",
  "seasons": [
    "Summer"
  ],
  "tempRangeC": {
    "min": 24,
    "max": 40
  },
  "materials": [
    "Linen",
    "Cotton"
  ],
  "tags": [
    "cooling",
    "vacation"
  ]
},
{
  "id": "men20",
  "name": "BASIC QUARTER-ZIP SWEATSHIRT",
  "category": "Men",
  "subcategory": "Sweatshirts",
  "price": 37.35,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Olive",
    "White"
  ],
  "image": "https://static.zara.net/assets/public/8734/5394/72214c0f9ed8/47f054512dc0/00761311800-000-e1/00761311800-000-e1.jpg?ts=1754985838205&w=750",
  "description": "Regular fit sweatshirt. High neck with front zip closure. Long sleeves. Ribbed trim.",
  "seasons": [
    "Spring",
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": 6,
    "max": 18
  },
  "materials": [
    "Polyester",
    "Cotton"
  ],
  "tags": [
    "cozy",
    "casual"
  ]
},
{
  "id": "men21",
  "name": "LINEN SHORTS",
  "category": "Men",
  "subcategory": "Shorts",
  "price": 26.75,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Sky",
    "Black"
  ],
  "image": "https://static.zara.net/assets/public/b350/29d3/1aa64878a483/b313d4adbc26/00706287518-e1/00706287518-e1.jpg?ts=1751289716398&w=750",
  "description": "Regular fit shorts made of linen fabric. Adjustable elastic drawstring waistband and front pleats. Front pockets and back patch pockets.",
  "seasons": [
    "Summer"
  ],
  "tempRangeC": {
    "min": 26,
    "max": 42
  },
  "materials": [
    "Polyester"
  ],
  "tags": [
    "quick-dry",
    "outdoor"
  ]
},
{
  "id": "men22",
  "name": "FEATHER WATER REPELLENT PUFFER JACKET",
  "category": "Men",
  "subcategory": "Outerwear",
  "price": 94.55,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Sky",
    "Camel"
  ],
  "image": "https://static.zara.net/assets/public/f3ed/f9f2/3f2e49efa213/ac640ad9d1b5/04302312800-200-e1/04302312800-200-e1.jpg?ts=1758017390137&w=750",
  "description": "Regular fit puffer jacket made of technical fabric that repels water on contact. The fabric helps keep you dry during short periods of exposure to light drizzle. Interior filled with a blend of feather and down.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -8,
    "max": 12
  },
  "materials": [
    "Nylon",
    "Down"
  ],
  "tags": [
    "warm",
    "windproof",
    "packable"
  ]
},
{
  "id": "men23",
  "name": "GRAPHIC LOGO T-SHIRT",
  "category": "Men",
  "subcategory": "T-Shirts",
  "price": 39.58,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Beige",
    "Indigo"
  ],
  "image": "https://static.zara.net/assets/public/794a/e28c/547d44af9708/3078d2c84706/04374307898-e1/04374307898-e1.jpg?ts=1756127180882&w=750",
  "description": "Relaxed boxy fit T-shirt. Round neck and short sleeves. Graphic print with contrasting washed effect on the front and back.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 38
  },
  "materials": [
    "Cotton"
  ],
  "tags": [
    "breathable",
    "basic"
  ]
},
{
  "id": "men24",
  "name": "PLEATED WIDE FIT PANTS",
  "category": "Men",
  "subcategory": "Pants",
  "price": 44.15,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Charcoal",
    "Olive"
  ],
  "image": "https://static.zara.net/assets/public/9cce/c681/3dee48b48083/54de5a3c155e/00706950802-e1/00706950802-e1.jpg?ts=1755591761067&w=750",
  "description": "Wide fit pants made in viscose blend fabric. Waistband with front pleat detail. Side pockets and back welt pockets. Front zip and button closure.",
  "seasons": [
    "Spring",
    "Fall"
  ],
  "tempRangeC": {
    "min": 10,
    "max": 24
  },
  "materials": [
    "Cotton",
    "Spandex"
  ],
  "tags": [
    "stretch",
    "smart-casual"
  ]
},
{
  "id": "men25",
  "name": "WOOL-CASHMERE KNIT POLO SHIRT",
  "category": "Men",
  "subcategory": "Knitwear",
  "price": 52.76,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Grey",
    "Beige"
  ],
  "image": "https://static.zara.net/assets/public/6319/a3df/e2e842ccba9e/c4c9e7c82ad2/02893321723-e1/02893321723-e1.jpg?ts=1757067734237&w=750",
  "description": "Regular fit knit polo shirt made of wool and cashmere blend yarn. Lapel collar with front button closure. Long sleeves. Ribbed trim.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -2,
    "max": 16
  },
  "materials": [
    "Merino Wool"
  ],
  "tags": [
    "soft",
    "warm"
  ]
},
{
  "id": "women01",
  "name": "RIB MOCK NECK T-SHIRT",
  "category": "Women",
  "subcategory": "T-Shirts",
  "price": 27.37,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Olive",
    "Indigo"
  ],
  "image": "https://static.zara.net/assets/public/4037/933a/fe50438cabc7/98fe3c382d15/03431632719-e1/03431632719-e1.jpg?ts=1757931305672&w=750",
  "description": "Mock neck T-shirt with drop shoulders. Ribbed fabric. Straight hem.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 36
  },
  "materials": [
    "Cotton"
  ],
  "tags": [
    "breathable",
    "minimal"
  ]
},
{
  "id": "women02",
  "name": "BUTTON CARDIGAN",
  "category": "Women",
  "subcategory": "Knitwear",
  "price": 57.14,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Grey",
    "Khaki"
  ],
  "image": "https://static.zara.net/assets/public/0594/e25a/9deb49b6a749/3690f4b5bc0c/02756138962-e1/02756138962-e1.jpg?ts=1757942233751&w=750",
  "description": "Short round neck, long sleeve cardigan. Ribbed trim. Front button closure.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -2,
    "max": 16
  },
  "materials": [
    "Merino Wool"
  ],
  "tags": [
    "warm",
    "soft"
  ]
},
{
  "id": "women03",
  "name": "Straight Jeans",
  "category": "Women",
  "subcategory": "Jeans",
  "price": 41.72,
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Black",
    "Navy"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/476209/sub/goods_476209_sub14_3x4.jpg?width=400",
  "description": "Straight Jeans designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": 6,
    "max": 22
  },
  "materials": [
    "Cotton",
    "Elastane"
  ],
  "tags": [
    "stretch",
    "versatile"
  ]
},
{
  "id": "women04",
  "name": "Cotton Gathered Dress",
  "category": "Women",
  "subcategory": "Dresses",
  "price": 42.45,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Sky",
    "Burgundy"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/479091/sub/goods_479091_sub14_3x4.jpg?width=400",
  "description": "Cotton Gathered Dress designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 20,
    "max": 34
  },
  "materials": [
    "Viscose"
  ],
  "tags": [
    "lightweight",
    "flowy"
  ]
},
{
  "id": "women05",
  "name": "DOUBLE BREASTED BLAZER DRESS",
  "category": "Women",
  "subcategory": "Blazers",
  "price": 87.79,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Olive",
    "Sky"
  ],
  "image": "https://static.zara.net/assets/public/1a88/bd56/4c67444ab27a/f5cba86b8eb8/08587797800-e1/08587797800-e1.jpg?ts=1758012025152&w=750",
  "description": "Fitted blazer dress with a lapel collar. Long sleeves with shoulder pads and vents and buttons at the hem. Front welt pockets. Matching lining. Double-breasted front button closure.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 20,
    "max": 32
  },
  "materials": [
    "Linen",
    "Cotton"
  ],
  "tags": [
    "breathable",
    "office"
  ]
},
{
  "id": "women06",
  "name": "DOUBLE-FACED SHORT JACKET",
  "category": "Women",
  "subcategory": "Outerwear",
  "price": 101.06,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Khaki",
    "Black"
  ],
  "image": "https://static.zara.net/assets/public/03b6/ebe1/144b4ef4928b/15eaddea26a1/08073273706-e1/08073273706-e1.jpg?ts=1757603968537&w=750",
  "description": "Lapel collar jacket with tab and long sleeves with zipper. Front pockets with zipper closure. Detail of fabric combined with shearling. Hem finished with buckle. Front zip closure.",
  "seasons": [
    "Winter"
  ],
  "tempRangeC": {
    "min": -12,
    "max": 8
  },
  "materials": [
    "Polyester",
    "Down"
  ],
  "tags": [
    "ultra-warm",
    "water-resistant"
  ]
},
{
  "id": "women07",
  "name": "BELTED MIDI SKIRT",
  "category": "Women",
  "subcategory": "Skirts",
  "price": 35.13,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Khaki",
    "White"
  ],
  "image": "https://static.zara.net/assets/public/365c/49ef/af4245dd8c82/386fd53a4c39/05029183756-e1/05029183756-e1.jpg?ts=1756201082498&w=750",
  "description": "High-waisted midi skirt with belt loops. Pleated detail. Front slit at hem. Belt with metal buckle. Side hidden in-seam zip closure.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 34
  },
  "materials": [
    "Polyester"
  ],
  "tags": [
    "elegant",
    "airy"
  ]
},
{
  "id": "women08",
  "name": "DRAPED FRONT T-SHIRT",
  "category": "Women",
  "subcategory": "T-Shirts",
  "price": 21.02,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Olive",
    "Grey"
  ],
  "image": "https://static.zara.net/assets/public/70b4/555e/8808460c8722/1450f17848a6/03431630816-e1/03431630816-e1.jpg?ts=1757585679182&w=750",
  "description": "T-shirt made in a cotton blend knit. Round neck and long sleeves. Front draped detail.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 36
  },
  "materials": [
    "Cotton"
  ],
  "tags": [
    "breathable",
    "minimal"
  ]
},
{
  "id": "women09",
  "name": "PLAIN KNIT POLO SWEATER",
  "category": "Women",
  "subcategory": "Knitwear",
  "price": 49.96,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Forest",
    "Sky"
  ],
  "image": "https://static.zara.net/assets/public/240f/4817/950b406cb968/e9732ced4d3f/02142271681-e1/02142271681-e1.jpg?ts=1754996154733&w=750",
  "description": "Long sleeve polo neck sweater. Front buttons.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -2,
    "max": 16
  },
  "materials": [
    "Merino Wool"
  ],
  "tags": [
    "warm",
    "soft"
  ]
},
{
  "id": "women10",
  "name": "MID-RISE BARREL JEANS",
  "category": "Women",
  "subcategory": "Jeans",
  "price": 59.34,
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Sky",
    "Grey"
  ],
  "image": "https://static.zara.net/assets/public/9692/eb95/6be2491bb370/1dab31708f8f/06840256800-e1/06840256800-e1.jpg?ts=1758212616967&w=750",
  "description": "Mid-rise jeans with belt loops. Five pockets. Featuring contrasting topstitching detail. Front zip and button closure.",
  "seasons": [
    "Spring",
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": 6,
    "max": 22
  },
  "materials": [
    "Cotton",
    "Elastane"
  ],
  "tags": [
    "stretch",
    "versatile"
  ]
},
{
  "id": "women11",
  "name": "OPEN BACK MAXI DRESS",
  "category": "Women",
  "subcategory": "Dresses",
  "price": 47.31,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "White",
    "Burgundy"
  ],
  "image": "https://static.zara.net/assets/public/5ab2/e1c9/4ed540f1944f/e2852e6d34e2/05063253606-e1/05063253606-e1.jpg?ts=1756197267387&w=750",
  "description": "Long dress with high halter neck. Open back with thin straps.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 20,
    "max": 34
  },
  "materials": [
    "Viscose"
  ],
  "tags": [
    "lightweight",
    "flowy"
  ]
},
{
  "id": "women12",
  "name": "FITTED FAUX LEATHER BLAZER",
  "category": "Women",
  "subcategory": "Blazers",
  "price": 74.49,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Sky",
    "Grey"
  ],
  "image": "https://static.zara.net/assets/public/37f8/e25f/77024453a61e/b685d03d2b5d/01255765800-e1/01255765800-e1.jpg?ts=1756718103182&w=750",
  "description": "Fitted blazer with a lapel collar and long sleeves. Patch pockets on the front. Marked seam detail. Tonal lining. Front closure with interior and exterior button.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 20,
    "max": 32
  },
  "materials": [
    "Linen",
    "Cotton"
  ],
  "tags": [
    "breathable",
    "office"
  ]
},
{
  "id": "women13",
  "name": "Coated Oversized Blouson ",
  "category": "Women",
  "subcategory": "Outerwear",
  "price": 88.86,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Charcoal",
    "Black"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/479196/sub/goods_479196_sub14_3x4.jpg?width=400",
  "description": "Coated Oversized Blouson  designed for comfort and style across seasons.",
  "seasons": [
    "Winter"
  ],
  "tempRangeC": {
    "min": -12,
    "max": 8
  },
  "materials": [
    "Polyester",
    "Down"
  ],
  "tags": [
    "ultra-warm",
    "water-resistant"
  ]
},
{
  "id": "women14",
  "name": "Satin Skirt",
  "category": "Women",
  "subcategory": "Skirts",
  "price": 38.84,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Sky",
    "White"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/469830/sub/goods_469830_sub15_3x4.jpg?width=400",
  "description": "Satin Skirt designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 34
  },
  "materials": [
    "Polyester"
  ],
  "tags": [
    "elegant",
    "airy"
  ]
},
{
  "id": "women15",
  "name": "AIRism Soft Cropped T-Shirt",
  "category": "Women",
  "subcategory": "T-Shirts",
  "price": 10.48,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Indigo",
    "Navy"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/474411/sub/goods_474411_sub14_3x4.jpg?width=400",
  "description": "AIRism Soft Cropped T-Shirt designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 36
  },
  "materials": [
    "Cotton"
  ],
  "tags": [
    "breathable",
    "minimal"
  ]
},
{
  "id": "women16",
  "name": "WOOL PUFF SLEEVE KNIT SWEATER",
  "category": "Women",
  "subcategory": "Knitwear",
  "price": 64.54,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Navy",
    "Khaki"
  ],
  "image": "https://static.zara.net/assets/public/8c3b/d53b/ab784f19ae33/2eacae572460/05755121712-e1/05755121712-e1.jpg?ts=1756813471566&w=1024",
  "description": "Sweater made from yarn with wool. Featuring a v-neckline and long puff sleeves. Finished with tone-on-tone ribbing.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -2,
    "max": 16
  },
  "materials": [
    "Merino Wool"
  ],
  "tags": [
    "warm",
    "soft"
  ]
},
{
  "id": "women17",
  "name": "Ultra Stretch Cropped Denim Legging Pants7",
  "category": "Women",
  "subcategory": "Jeans",
  "price": 42.47,
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Charcoal",
    "Khaki"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/464832/sub/goods_464832_sub14_3x4.jpg?width=400",
  "description": "Ultra Stretch Cropped Denim Legging Pants designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": 6,
    "max": 22
  },
  "materials": [
    "Cotton",
    "Elastane"
  ],
  "tags": [
    "stretch",
    "versatile"
  ]
},
{
  "id": "women18",
  "name": "SHORT HALTER GODET DRESS",
  "category": "Women",
  "subcategory": "Dresses",
  "price": 35.2,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Indigo",
    "Olive"
  ],
  "image": "https://static.zara.net/assets/public/ad85/f916/13004bb7984b/62ab2e3d84fe/03067350250-e1/03067350250-e1.jpg?ts=1745566209758&w=750",
  "description": "Short halter neck dress. Open back. Side in-seam pockets. Matching lining. Back fastening with invisible zip and buttons on the neck.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 20,
    "max": 34
  },
  "materials": [
    "Viscose"
  ],
  "tags": [
    "lightweight",
    "flowy"
  ]
},
{
  "id": "women19",
  "name": "ANIMAL PRINT BLAZER",
  "category": "Women",
  "subcategory": "Blazers",
  "price": 97.77,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Sky",
    "Forest"
  ],
  "image": "https://static.zara.net/assets/public/0011/798d/76b44ef1a23f/f7793fed853a/08436051064-e1/08436051064-e1.jpg?ts=1754582330149&w=750",
  "description": "Blazer crafted from a viscose and 21% linen blend yarn. Featuring a notched lapel collar, long sleeves with vents and buttons, front flap pockets, a welt pocket on the chest and a double-breasted button.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 20,
    "max": 32
  },
  "materials": [
    "Linen",
    "Cotton"
  ],
  "tags": [
    "breathable",
    "office"
  ]
},
{
  "id": "women20",
  "name": "Pile Lined Fleece Relaxed Cardigan",
  "category": "Women",
  "subcategory": "Outerwear",
  "price": 98.42,
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Olive",
    "Burgundy"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/479616/sub/goods_479616_sub14_3x4.jpg?width=400",
  "description": "Pile Lined Fleece Relaxed Cardigan designed for comfort and style across seasons.",
  "seasons": [
    "Winter"
  ],
  "tempRangeC": {
    "min": -12,
    "max": 8
  },
  "materials": [
    "Polyester",
    "Down"
  ],
  "tags": [
    "ultra-warm",
    "water-resistant"
  ]
},
{
  "id": "women21",
  "name": "Skort",
  "category": "Women",
  "subcategory": "Skirts",
  "price": 31.47,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Khaki",
    "Charcoal"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/479662/sub/goods_479662_sub14_3x4.jpg?width=200",
  "description": "Skort designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 34
  },
  "materials": [
    "Polyester"
  ],
  "tags": [
    "elegant",
    "airy"
  ]
},
{
  "id": "women22",
  "name": "Mini T-Shirt",
  "category": "Women",
  "subcategory": "T-Shirts",
  "price": 12.38,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Navy",
    "Camel"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/480820/sub/goods_480820_sub14_3x4.jpg?width=400",
  "description": "Mini T-Shirt  designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 18,
    "max": 36
  },
  "materials": [
    "Cotton"
  ],
  "tags": [
    "breathable",
    "minimal"
  ]
},
{
  "id": "women23",
  "name": "Fine-knit cardigan",
  "category": "Women",
  "subcategory": "Knitwear",
  "price": 71.67,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Beige",
    "Indigo"
  ],
  "image": "https://image.hm.com/assets/hm/b3/2b/b32b310fbc6df31afffe9445bad33b8c45e7a293.jpg?imwidth=396",
  "description": "Cardigan in a soft, fine knit with a deep, V-shaped neckline and buttons down the front. Dropped shoulders, long sleeves and ribbing at the cuffs and hem.",
  "seasons": [
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": -2,
    "max": 16
  },
  "materials": [
    "Merino Wool"
  ],
  "tags": [
    "warm",
    "soft"
  ]
},
{
  "id": "women24",
  "name": "Wide High Ankle Jeans",
  "category": "Women",
  "subcategory": "Jeans",
  "price": 40.04,
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "colors": [
    "Forest",
    "Burgundy"
  ],
  "image": "https://image.hm.com/assets/hm/3a/23/3a23f646e0c46bed196cc6d07463c3bf8eca7ad0.jpg?imwidth=1260",
  "description": "High-Waist Jeans designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Fall",
    "Winter"
  ],
  "tempRangeC": {
    "min": 6,
    "max": 22
  },
  "materials": [
    "Cotton",
    "Elastane"
  ],
  "tags": [
    "stretch",
    "versatile"
  ]
},
{
  "id": "women25",
  "name": "Cotton Gathered Mini Dress",
  "category": "Women",
  "subcategory": "Dresses",
  "price": 34.48,
  "sizes": [
    "XS",
    "S",
    "M",
    "L"
  ],
  "colors": [
    "Black",
    "Camel"
  ],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477843/sub/goods_477843_sub14_3x4.jpg?width=400",
  "description": "Cotton Gathered Mini Dress designed for comfort and style across seasons.",
  "seasons": [
    "Spring",
    "Summer"
  ],
  "tempRangeC": {
    "min": 20,
    "max": 34
  },
  "materials": [
    "Viscose"
  ],
  "tags": [
    "lightweight",
    "flowy"
  ]
},

{
  "id": "kids1",
  "name": "Volume Down Jacket",
  "category": "Kids",
  "subcategory": "Outerwear",
  "price": 27.45,
  "sizes": ["S","M","L"],
  "colors": ["Navy","Khaki"],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/478148/sub/goods_478148_sub14_3x4.jpg?width=400",
  "description": "Lightweight jacket for easy layering.",
  "seasons": ["Fall","Spring"],
  "tempRangeC": { "min": 10, "max": 20 },
  "materials": ["Polyester","Down"],
  "tags": ["layering","lightweight"]
},
{
  "id": "kids2",
  "name": "Warm Lined Pants",
  "category": "Kids",
  "subcategory": "Bottoms",
  "price": 32.90,
  "sizes": ["S","M","L"],
  "colors": ["Charcoal","Navy"],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/480181/sub/goods_480181_sub14_3x4.jpg?width=400",
  "description": "Warm Lined Pants for winter play.",
  "seasons": ["Winter"],
  "tempRangeC": { "min": -12, "max": 5 },
  "materials": ["Polyester","Fleece"],
  "tags": ["water-resistant","insulated"]
},
{
  "id": "kids3",
  "name": "Pique Color Block Polo Shirt",
  "category": "Kids",
  "subcategory": "Shirts",
  "price": 44.20,
  "sizes": ["S","M","L"],
  "colors": ["White","Indigo"],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/474644/sub/goods_474644_sub14_3x4.jpg?width=200",
  "description": "Rugger Polo Shirt for school and outings.",
  "seasons": ["Spring","Summer"],
  "tempRangeC": { "min": 18, "max": 34 },
  "materials": ["Cotton"],
  "tags": ["breathable","smart-casual"]
},
{
  "id": "kids4",
  "name": "Cargo Jogger Pants",
  "category": "Kids",
  "subcategory": "Bottoms",
  "price": 38.60,
  "sizes": ["S","M","L"],
  "colors": ["Grey","Olive"],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/476760/sub/goods_476760_sub14_3x4.jpg?width=400",
  "description": "Cargo Jogger Pants for everyday comfort.",
  "seasons": ["Fall","Spring","Winter"],
  "tempRangeC": { "min": 6, "max": 18 },
  "materials": ["Cotton","Polyester"],
  "tags": ["cozy","everyday"]
},
{
  "id": "kids5",
  "name": "Souffle Yarn Sweater",
  "category": "Kids",
  "subcategory": "Knitwear",
  "price": 40.80,
  "sizes": ["S","M","L"],
  "colors": ["Beige","Burgundy"],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/478142/sub/goods_478142_sub14_3x4.jpg?width=400",
  "description": "Souffle Yarn Sweater for easy layering.",
  "seasons": ["Fall","Spring","Winter"],
  "tempRangeC": { "min": 8, "max": 18 },
  "materials": ["Acrylic","Cotton"],
  "tags": ["layering","soft"]
},
{
  "id": "kids6",
  "name": "Swimsuit",
  "category": "Kids",
  "subcategory": "Swimwear",
  "price": 30.90,
  "sizes": ["S","M","L"],
  "colors": ["Sky","Navy"],
  "image": "https://image.hm.com/assets/hm/b9/f5/b9f5af03afdcb29b93f167f89a5664ecd99026db.jpg?imwidth=1260",
  "description": "Quick-dry swimsuit for pool and beach.",
  "seasons": ["Summer"],
  "tempRangeC": { "min": 26, "max": 42 },
  "materials": ["Polyester"],
  "tags": ["quick-dry","lightweight"]
},
{
  "id": "kids7",
  "name": "Swim Shorts",
  "category": "Kids",
  "subcategory": "Swimwear",
  "price": 25.9,
  "sizes": ["S","M","L"],
  "colors": ["Sky","Navy"],
  "image": "https://image.hm.com/assets/hm/39/e0/39e068d69633f3199d14747da2cdb76a645482bc.jpg?imwidth=1260",
  "description": "Quick-dry swim shorts for pool and beach.",
  "seasons": ["Summer"],
  "tempRangeC": { "min": 26, "max": 42 },
  "materials": ["Polyester"],
  "tags": ["quick-dry","lightweight"]
},
{
  "id": "kids8",
  "name": "Swim Top",
  "category": "Kids",
  "subcategory": "Swimwear",
  "price": 34.90,
  "sizes": ["S","M","L"],
  "colors": ["Sky","Navy"],
  "image": "https://oaki.com/cdn/shop/files/z_2848_1_0_44431675-1dc8-4ce6-91ec-c1aef2ff1f99.jpg?v=1754526886&width=493",
  "description": "Quick-dry swim top for pool and beach.",
  "seasons": ["Summer"],
  "tempRangeC": { "min": 26, "max": 42 },
  "materials": ["Polyester"],
  "tags": ["quick-dry","lightweight"]
},
{
  "id": "kids9",
  "name": "Rain Pants",
  "category": "Kids",
  "subcategory": "Outerwear",
  "price": 18.75,
  "sizes": ["S","M","L"],
  "colors": ["Yellow","Navy"],
  "image": "https://oaki.com/cdn/shop/files/z_2848_1_0_44431675-1dc8-4ce6-91ec-c1aef2ff1f99.jpg?v=1754526886&width=493",
  "description": "Waterproof pull-on pants for rainy days.",
  "seasons": ["Spring","Fall","Monsoon"],
  "tempRangeC": { "min": 8, "max": 22 },
  "materials": ["Polyester"],
  "tags": ["waterproof","layering"]
},
{
  "id": "kids10",
  "name": "Cotton T-Shirt ",
  "category": "Kids",
  "subcategory": "Base Layers",
  "price": 14.40,
  "sizes": ["S","M","L"],
  "colors": ["Black","Charcoal"],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/474833/sub/goods_474833_sub14_3x4.jpg?width=400",
  "description": "Heat-retaining base layer for cold days.",
  "seasons": ["Winter","Fall"],
  "tempRangeC": { "min": -8, "max": 10 },
  "materials": ["Polyester","Spandex"],
  "tags": ["thermal","stretchy"]
},
{
  "id": "kids11",
  "name": "Sweat Stadium Jacket",
  "category": "Kids",
  "subcategory": "Outerwear",
  "price": 24.10,
  "sizes": ["S","M","L"],
  "colors": ["Indigo","White"],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/481378/sub/goods_481378_sub14_3x4.jpg?width=200",
  "description": "Light track jacket for school sports.",
  "seasons": ["Spring","Fall"],
  "tempRangeC": { "min": 12, "max": 22 },
  "materials": ["Polyester"],
  "tags": ["lightweight","sport"]
},
{
  "id": "kids12",
  "name": "Windbreaker",
  "category": "Kids",
  "subcategory": "Outerwear",
  "price": 23.30,
  "sizes": ["S","M","L"],
  "colors": ["Forest","Grey"],
  "image": "https://theblackdog.com/cdn/shop/products/BD_9_26_2022_108346.jpg?v=1665693630",
  "description": "Packable windbreaker for breezy days.",
  "seasons": ["Spring","Fall"],
  "tempRangeC": { "min": 12, "max": 20 },
  "materials": ["Nylon"],
  "tags": ["windproof","packable"]
},
{
  "id": "kids13",
  "name": "Ultra Stretch Active Shorts",
  "category": "Kids",
  "subcategory": "Shorts",
  "price": 23.30,
  "sizes": ["S","M","L"],
  "colors": ["Forest","Grey"],
  "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/474655/sub/goods_474655_sub14_3x4.jpg?width=400",
  "description": "Packable windbreaker for breezy days.",
  "seasons": ["Summer","Spring"],
  "tempRangeC": { "min": 26, "max": 42 },
  "materials": ["Nylon"],
  "tags": ["lightweight","packable"]
},


{
  "id": "acc01",
  "name": "Cashmere Scarf",
  "category": "Accessories",
  "subcategory": "Scarves",
  "price": 32.90,
  "sizes": ["One Size"],
  "colors": ["Grey","Navy"],
  "image": "https://raisedbysociety.com/cdn/shop/files/BLACKSCARF1.webp?v=1731082679",
  "description": "Luxury cashmere scarf to complete any outfit.",
  "seasons": ["Fall","Winter"],
  "tempRangeC": { "min": -12, "max": 12 },
  "materials": ["Cashmere"],
  "tags": ["warm","soft"]
},
{
  "id": "acc02",
  "name": "Canvas Tote Bag",
  "category": "Accessories",
  "subcategory": "Bags",
  "price": 18.90,
  "sizes": ["One Size"],
  "colors": ["Natural","Black"],
  "image": "https://www.missionmercantile.com/cdn/shop/products/Mission-Mercantile-Leather-Goods-Heritage-Waxed-Canvas-Commuter-Tote-6.jpg?v=1695853274&width=1445",
  "description": "Versatile tote bag for shopping or school.",
  "seasons": ["Spring","Summer","Fall","Winter"],
  "tempRangeC": { "min": -5, "max": 40 },
  "materials": ["Canvas"],
  "tags": ["eco","everyday"]
},
{
  "id": "acc03",
  "name": "Sunglasses",
  "category": "Accessories",
  "subcategory": "Eyewear",
  "price": 21.50,
  "sizes": ["One Size"],
  "colors": ["Black","Tortoise"],
  "image": "https://images.thdstatic.com/productImages/dfdbc924-1990-470e-a016-811d33730061/svn/shadedeye-safety-glasses-85946-16-64_600.jpg",
  "description": "UV400 sunglasses with stylish frames.",
  "seasons": ["Spring","Summer"],
  "tempRangeC": { "min": 18, "max": 42 },
  "materials": ["Polycarbonate"],
  "tags": ["UV400","lightweight"]
},
{
  "id": "acc04",
  "name": "Wool Beanie",
  "category": "Accessories",
  "subcategory": "Hats",
  "price": 14.40,
  "sizes": ["One Size"],
  "colors": ["Charcoal","Burgundy"],
  "image": "https://evolutionknitwear.com/wp-content/uploads/2020/10/EK1605W_Black_01.jpg",
  "description": "Cozy knit beanie to keep you warm in winter.",
  "seasons": ["Fall","Winter"],
  "tempRangeC": { "min": -20, "max": 10 },
  "materials": ["Wool"],
  "tags": ["cozy","warm"]
},
{
  "id": "acc05",
  "name": "Leather Belt",
  "category": "Accessories",
  "subcategory": "Belts",
  "price": 22.75,
  "sizes": ["S","M","L","XL"],
  "colors": ["Brown","Black"],
  "image": "https://baccabucci.com/cdn/shop/products/IMG_0294.jpg?v=1669029088",
  "description": "Classic belt crafted from quality leather.",
  "seasons": ["Spring","Summer","Fall","Winter"],
  "tempRangeC": { "min": -5, "max": 40 },
  "materials": ["Leather"],
  "tags": ["classic","durable"]
},
{
  "id": "acc06",
  "name": "Umbrella",
  "category": "Accessories",
  "subcategory": "Rain Gear",
  "price": 17.20,
  "sizes": ["One Size"],
  "colors": ["Black"],
  "image": "https://www.samsonite.co.uk/dw/image/v2/AATF_PRD/on/demandware.static/-/Sites-samsonite-product-catalog/default/dwf18d1157/images/salsify/9bfc8424acc38136579ec1d39e3aeef544676109_s--9Z_VcX_d--_fl_clip_pg_1_e_trim_c_fit_w_2000_h_3000_u_tcrttuyt8xafi2acibgb_fl_layer_apply_e_make_transparent.png?sw=600&sh=900",
  "description": "Compact umbrella for rainy days.",
  "seasons": ["Spring","Fall","Monsoon"],
  "tempRangeC": { "min": 5, "max": 30 },
  "materials": ["Aluminum","Polyester"],
  "tags": ["compact","waterproof"]
},
{
  "id": "acc07",
  "name": "Thermal Gloves",
  "category": "Accessories",
  "subcategory": "Gloves",
  "price": 20.80,
  "sizes": ["S","M","L"],
  "colors": ["Grey","Black"],
  "image": "https://kaygosafety.com/cdn/shop/files/KG140WB.jpg?v=1706665161&width=2048",
  "description": "Insulated gloves with touchscreen tips.",
  "seasons": ["Winter"],
  "tempRangeC": { "min": -25, "max": 8 },
  "materials": ["Polyester","Fleece"],
  "tags": ["touchscreen","insulated"]
},
{
  "id": "acc08",
  "name": "Baseball Cap",
  "category": "Accessories",
  "subcategory": "Hats",
  "price": 15.90,
  "sizes": ["One Size"],
  "colors": ["Navy","White"],
  "image": "https://images.pexels.com/photos/631160/pexels-photo-631160.jpeg?auto=compress&cs=tinysrgb&w=400",
  "description": "Casual cotton cap for sunny days.",
  "seasons": ["Spring","Summer"],
  "tempRangeC": { "min": 16, "max": 38 },
  "materials": ["Cotton"],
  "tags": ["lightweight","casual"]
},
{
  "id": "acc09",
  "name": "Travel Backpack",
  "category": "Accessories",
  "subcategory": "Bags",
  "price": 34.50,
  "sizes": ["One Size"],
  "colors": ["Olive","Grey"],
  "image": "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400",
  "description": "Spacious backpack for school or travel.",
  "seasons": ["Spring","Summer","Fall","Winter"],
  "tempRangeC": { "min": -5, "max": 40 },
  "materials": ["Polyester","Canvas"],
  "tags": ["durable","spacious"]
},
{
  "id": "acc10",
  "name": "Sports Watch",
  "category": "Accessories",
  "subcategory": "Watches",
  "price": 45.00,
  "sizes": ["One Size"],
  "colors": ["Black","Silver"],
  "image": "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400",
  "description": "Digital sports watch with water resistance.",
  "seasons": ["Spring","Summer","Fall","Winter"],
  "tempRangeC": { "min": -10, "max": 40 },
  "materials": ["Resin","Stainless Steel"],
  "tags": ["water-resistant","durable"]
}

];

// Global State
let cart = JSON.parse(localStorage.getItem('uniqloCart')) || [];
let filteredProducts = [...products];
let wishlist = JSON.parse(localStorage.getItem('uniqloWishlist')) || [];
let currentUser = JSON.parse(localStorage.getItem('uniqloUser')) || null;
let currentFilters = {
    categories: [],
    sizes: [],
    priceRange: { min: 0, max: 200 },
    searchQuery: ''
};
let selectedProductSize = '';
let productQuantity = 1;

// DOM Elements
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const navbar = document.getElementById('navbar');

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    updateCartCount();
    updateUserMenu();
});

// Navigation Functions
function initializeNavigation() {
    // Hamburger menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
    }
    
    // Navbar scroll effect
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.background = '#fff';
                navbar.style.backdropFilter = 'none';
            }
        });
    }
    
    // Search functionality
    const globalSearch = document.getElementById('globalSearch');
    const mobileSearch = document.getElementById('mobileSearch');
    
    if (globalSearch) {
        globalSearch.addEventListener('input', debounce(function() {
            currentFilters.searchQuery = this.value.toLowerCase();
            if (window.location.pathname.includes('shop.html')) {
                applyFilters();
            }
        }, 300));
    }
    
    if (mobileSearch) {
        mobileSearch.addEventListener('input', debounce(function() {
            currentFilters.searchQuery = this.value.toLowerCase();
            if (window.location.pathname.includes('shop.html')) {
                applyFilters();
            }
        }, 300));
    }
}

// Search Functions
function performGlobalSearch() {
    const query = document.getElementById('globalSearch').value;
    if (query.trim()) {
        window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
    }
}

function performMobileSearch() {
    const query = document.getElementById('mobileSearch').value;
    if (query.trim()) {
        window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
    }
    closeMobileMenu();
}

function closeMobileMenu() {
    if (hamburger && mobileMenu) {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
}

// Product Display Functions
function createProductCard(product, showAddToCart = true) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in';
    
    const sizesHTML = product.sizes.map(size => 
        `<span class="size-option">${size}</span>`
    ).join('');
    
    const addToCartButton = showAddToCart ? `
        <select class="size-select" onchange="updateSelectedSize('${product.id}', this.value)">
            <option value="">Select Size</option>
            ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
        </select>
        <button class="add-to-cart" onclick="addToCart('${product.id}')">
            Add to Cart
        </button>
    ` : '';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <div class="product-sizes">${sizesHTML}</div>
            ${addToCartButton}
        </div>
    `;
    
    return card;
}

function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;
    
    const featured = products.slice(0, 8);
    featuredGrid.innerHTML = '';
    
    featured.forEach(product => {
        featuredGrid.appendChild(createProductCard(product));
    });
}

// Shop Page Functions
function initializeShop() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');
    
    // Set initial filters from URL
    if (category) {
        currentFilters.categories = [category];
        // Check the appropriate category filter
        const categoryCheckbox = document.querySelector(`input[name="category"][value="${category}"]`);
        if (categoryCheckbox) categoryCheckbox.checked = true;
        
        // Update title
        const title = document.getElementById('shopTitle');
        if (title) title.textContent = `${category} Collection`;
    }
    
    if (search) {
        currentFilters.searchQuery = search.toLowerCase();
        // Set search inputs
        const globalSearch = document.getElementById('globalSearch');
        const mobileSearch = document.getElementById('mobileSearch');
        if (globalSearch) globalSearch.value = search;
        if (mobileSearch) mobileSearch.value = search;
    }
    
    // Initialize price range
    initializePriceRange();
    
    // Apply initial filters and display products
    applyFilters();
}

function initializePriceRange() {
    const minPriceSlider = document.getElementById('minPrice');
    const maxPriceSlider = document.getElementById('maxPrice');
    
    if (minPriceSlider && maxPriceSlider) {
        // Set initial values
        currentFilters.priceRange.min = 0;
        currentFilters.priceRange.max = 200;
        
        updatePriceRange();
    }
}

function updatePriceRange() {
    const minPriceSlider = document.getElementById('minPrice');
    const maxPriceSlider = document.getElementById('maxPrice');
    const minLabel = document.getElementById('minPriceLabel');
    const maxLabel = document.getElementById('maxPriceLabel');
    
    if (!minPriceSlider || !maxPriceSlider) return;
    
    let minVal = parseInt(minPriceSlider.value);
    let maxVal = parseInt(maxPriceSlider.value);
    
    // Ensure min is not greater than max
    if (minVal >= maxVal) {
        minVal = maxVal - 5;
        minPriceSlider.value = minVal;
    }
    
    currentFilters.priceRange.min = minVal;
    currentFilters.priceRange.max = maxVal;
    
    if (minLabel) minLabel.textContent = `$${minVal}`;
    if (maxLabel) maxLabel.textContent = `$${maxVal}`;
    
    applyFilters();
}

function applyFilters() {
    // Get selected categories
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]:checked');
    currentFilters.categories = Array.from(categoryCheckboxes).map(cb => cb.value);
    
    // Get selected sizes
    const sizeCheckboxes = document.querySelectorAll('input[name="size"]:checked');
    currentFilters.sizes = Array.from(sizeCheckboxes).map(cb => cb.value);
    
    // Filter products
    filteredProducts = products.filter(product => {
        // Category filter
        const categoryMatch = currentFilters.categories.length === 0 || 
                             currentFilters.categories.includes(product.category);
        
        // Size filter
        const sizeMatch = currentFilters.sizes.length === 0 || 
                         currentFilters.sizes.some(size => product.sizes.includes(size));
        
        // Price filter
        const priceMatch = product.price >= currentFilters.priceRange.min && 
                          product.price <= currentFilters.priceRange.max;
        
        // Search filter
        const searchMatch = !currentFilters.searchQuery || 
                           product.name.toLowerCase().includes(currentFilters.searchQuery) ||
                           product.category.toLowerCase().includes(currentFilters.searchQuery);
        
        return categoryMatch && sizeMatch && priceMatch && searchMatch;
    });
    
    // Apply sorting
    applySorting();
    
    // Display products
    displayProducts();
    
    // Update product count
    updateProductCount();
}

function applySorting() {
    const sortSelect = document.getElementById('sortSelect');
    if (!sortSelect) return;
    
    const sortValue = sortSelect.value;
    
    switch(sortValue) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
        default:
            // Keep original order (newest first)
            break;
    }
    
    displayProducts();
}

function displayProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const noProducts = document.getElementById('noProducts');
    
    if (!productsGrid) return;
    
    if (filteredProducts.length === 0) {
        productsGrid.style.display = 'none';
        if (noProducts) noProducts.style.display = 'block';
        return;
    }
    
    productsGrid.style.display = 'grid';
    if (noProducts) noProducts.style.display = 'none';
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        productsGrid.appendChild(createProductCard(product));
    });
}

function updateProductCount() {
    const productCount = document.getElementById('productCount');
    if (productCount) {
        const count = filteredProducts.length;
        productCount.textContent = `${count} product${count !== 1 ? 's' : ''} found`;
    }
}

function clearAllFilters() {
    // Clear checkboxes
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    
    // Reset price range
    const minPriceSlider = document.getElementById('minPrice');
    const maxPriceSlider = document.getElementById('maxPrice');
    if (minPriceSlider) minPriceSlider.value = 0;
    if (maxPriceSlider) maxPriceSlider.value = 200;
    
    // Clear search
    const globalSearch = document.getElementById('globalSearch');
    const mobileSearch = document.getElementById('mobileSearch');
    if (globalSearch) globalSearch.value = '';
    if (mobileSearch) mobileSearch.value = '';
    
    // Reset filters
    currentFilters = {
        categories: [],
        sizes: [],
        priceRange: { min: 0, max: 200 },
        searchQuery: ''
    };
    
    // Reset sort
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) sortSelect.value = 'newest';
    
    updatePriceRange();
}

function toggleView(view) {
    const viewBtns = document.querySelectorAll('.view-btn');
    const productsGrid = document.getElementById('productsGrid');
    
    viewBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-view="${view}"]`).classList.add('active');
    
    if (view === 'list') {
        productsGrid.classList.add('list-view');
    } else {
        productsGrid.classList.remove('list-view');
    }
}

// Product Detail Functions
function createProductCard(product, showAddToCart = true) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in';
    card.onclick = () => viewProduct(product.id);
    card.style.cursor = 'pointer';
    
    const sizesHTML = product.sizes.map(size => 
        `<span class="size-option">${size}</span>`
    ).join('');
    
    const addToCartButton = showAddToCart ? `
        <select class="size-select" onchange="updateSelectedSize('${product.id}', this.value)" onclick="event.stopPropagation()">
            <option value="">Select Size</option>
            ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
        </select>
        <button class="add-to-cart" onclick="event.stopPropagation(); addToCart('${product.id}')" ${!showAddToCart ? 'style="display:none"' : ''}>
            Add to Cart
        </button>
    ` : '';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <div class="product-sizes">${sizesHTML}</div>
            ${addToCartButton}
        </div>
    `;
    
    return card;
}

function viewProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        window.location.href = 'shop.html';
        return;
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) {
        window.location.href = 'shop.html';
        return;
    }
    
    // Update page content
    document.getElementById('productCategory').textContent = product.category;
    document.getElementById('productName').textContent = product.name;
    document.getElementById('mainProductImage').src = product.image;
    document.getElementById('mainProductImage').alt = product.name;
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('productDescription').textContent = product.description;
    
    // Update page title
    document.title = `${product.name} - UNIQLO`;
    
    // Load size options
    const sizeOptions = document.getElementById('sizeOptions');
    sizeOptions.innerHTML = '';
    
    product.sizes.forEach(size => {
        const sizeBtn = document.createElement('button');
        sizeBtn.className = 'size-option-btn';
        sizeBtn.textContent = size;
        sizeBtn.onclick = () => selectSize(size);
        sizeOptions.appendChild(sizeBtn);
    });
    
    // Update wishlist button
    updateWishlistButton(productId);
    
    // Load related products
    loadRelatedProducts(product.category, productId);
}

function selectSize(size) {
    selectedProductSize = size;
    
    // Update UI
    document.querySelectorAll('.size-option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    event.target.classList.add('selected');
    
    // Enable add to cart button
    const addToCartBtn = document.querySelector('.add-to-cart-detail');
    addToCartBtn.disabled = false;
}

function updateProductQuantity(change) {
    const quantityInput = document.getElementById('productQuantity');
    let newQuantity = parseInt(quantityInput.value) + change;
    
    if (newQuantity < 1) newQuantity = 1;
    if (newQuantity > 10) newQuantity = 10;
    
    quantityInput.value = newQuantity;
    productQuantity = newQuantity;
}

function addToCartFromDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const product = products.find(p => p.id === productId);
    
    if (!product || !selectedProductSize) {
        alert('Please select a size first');
        return;
    }
    
    // Check if product with same size already exists in cart
    const existingItem = cart.find(item => item.id === productId && item.size === selectedProductSize);
    
    if (existingItem) {
        existingItem.quantity += productQuantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            size: selectedProductSize,
            quantity: productQuantity
        });
    }
    
    saveCart();
    updateCartCount();
    showAddToCartFeedback();
}

function loadRelatedProducts(category, excludeId) {
    const relatedGrid = document.getElementById('relatedProductsGrid');
    if (!relatedGrid) return;
    
    const related = products
        .filter(p => p.category === category && p.id !== excludeId)
        .slice(0, 4);
    
    relatedGrid.innerHTML = '';
    
    related.forEach(product => {
        relatedGrid.appendChild(createProductCard(product, false));
    });
}

// User Authentication Functions
function getCurrentUser() {
    return currentUser;
}

function updateUserMenu() {
    const guestMenus = document.querySelectorAll('#guestMenu, #mobileGuestMenu');
    const userMenus = document.querySelectorAll('#userLoggedMenu, #mobileUserMenu');
    
    if (currentUser) {
        guestMenus.forEach(menu => menu.style.display = 'none');
        userMenus.forEach(menu => menu.style.display = 'block');
    } else {
        guestMenus.forEach(menu => menu.style.display = 'block');
        userMenus.forEach(menu => menu.style.display = 'none');
    }
}

function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Close user menu when clicking outside
document.addEventListener('click', function(event) {
    const userMenu = document.getElementById('userMenu');
    const dropdown = document.getElementById('userDropdown');
    
    if (userMenu && dropdown && !userMenu.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Mock authentication - in real app, this would be an API call
    if (email && password.length >= 6) {
        const user = {
            id: Date.now().toString(),
            email: email,
            firstName: email.split('@')[0],
            lastName: 'User',
            phone: '',
            birthdate: '',
            joinDate: new Date().toISOString(),
            preferences: {
                newsletter: true,
                orderUpdates: true,
                recommendations: false,
                dataCollection: false
            }
        };
        
        currentUser = user;
        localStorage.setItem('uniqloUser', JSON.stringify(user));
        
        showSuccessMessage('Login successful!');
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 1000);
    } else {
        alert('Please enter a valid email and password (minimum 6 characters)');
    }
}

function handleSignup(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }
    
    const user = {
        id: Date.now().toString(),
        email: formData.get('email'),
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        phone: formData.get('phone') || '',
        birthdate: '',
        joinDate: new Date().toISOString(),
        preferences: {
            newsletter: formData.get('newsletter') === 'on',
            orderUpdates: true,
            recommendations: false,
            dataCollection: false
        }
    };
    
    currentUser = user;
    localStorage.setItem('uniqloUser', JSON.stringify(user));
    
    showSuccessMessage('Account created successfully!');
    setTimeout(() => {
        window.location.href = 'profile.html';
    }, 1000);
}

function logout() {
    currentUser = null;
    localStorage.removeItem('uniqloUser');
    updateUserMenu();
    
    showSuccessMessage('Logged out successfully!');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

function showSuccessMessage(message) {
    const messageEl = document.createElement('div');
    messageEl.textContent = message;
    messageEl.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(messageEl);
    
    setTimeout(() => {
        messageEl.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => messageEl.remove(), 300);
    }, 2000);
}

// Profile Functions
function loadUserProfile() {
    if (!currentUser) return;
    
    // Update profile header
    document.getElementById('userName').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
    document.getElementById('userEmail').textContent = currentUser.email;
    document.getElementById('userInitials').textContent = `${currentUser.firstName[0]}${currentUser.lastName[0]}`.toUpperCase();
    
    const joinYear = new Date(currentUser.joinDate).getFullYear();
    document.getElementById('memberSince').textContent = joinYear;
    
    // Update form fields
    document.getElementById('profileFirstName').value = currentUser.firstName;
    document.getElementById('profileLastName').value = currentUser.lastName;
    document.getElementById('profileEmail').value = currentUser.email;
    document.getElementById('profilePhone').value = currentUser.phone || '';
    document.getElementById('profileBirthdate').value = currentUser.birthdate || '';
    
    // Update preferences
    if (currentUser.preferences) {
        document.getElementById('emailNewsletter').checked = currentUser.preferences.newsletter;
        document.getElementById('emailOrders').checked = currentUser.preferences.orderUpdates;
        document.getElementById('emailRecommendations').checked = currentUser.preferences.recommendations;
        document.getElementById('dataCollection').checked = currentUser.preferences.dataCollection;
    }
}

function showProfileSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.profile-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(`${sectionName}Section`).classList.add('active');
    
    // Update navigation
    document.querySelectorAll('.profile-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    event.target.classList.add('active');
}

function toggleEditMode() {
    const form = document.querySelector('.profile-form');
    const inputs = form.querySelectorAll('input');
    const formActions = document.getElementById('formActions');
    const editBtn = document.querySelector('.edit-btn');
    
    const isReadonly = inputs[0].hasAttribute('readonly');
    
    inputs.forEach(input => {
        if (input.name !== 'email') { // Don't allow email editing
            if (isReadonly) {
                input.removeAttribute('readonly');
            } else {
                input.setAttribute('readonly', true);
            }
        }
    });
    
    if (isReadonly) {
        formActions.style.display = 'flex';
        editBtn.textContent = 'Cancel';
    } else {
        formActions.style.display = 'none';
        editBtn.textContent = 'Edit';
    }
}

function cancelEdit() {
    loadUserProfile(); // Reload original data
    toggleEditMode(); // Switch back to readonly mode
}

function updateProfile(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    
    // Update user object
    currentUser.firstName = formData.get('firstName');
    currentUser.lastName = formData.get('lastName');
    currentUser.phone = formData.get('phone');
    currentUser.birthdate = formData.get('birthdate');
    
    // Save to localStorage
    localStorage.setItem('uniqloUser', JSON.stringify(currentUser));
    
    // Update UI
    loadUserProfile();
    toggleEditMode();
    
    showSuccessMessage('Profile updated successfully!');
}

function savePreferences() {
    if (!currentUser) return;
    
    currentUser.preferences = {
        newsletter: document.getElementById('emailNewsletter').checked,
        orderUpdates: document.getElementById('emailOrders').checked,
        recommendations: document.getElementById('emailRecommendations').checked,
        dataCollection: document.getElementById('dataCollection').checked
    };
    
    localStorage.setItem('uniqloUser', JSON.stringify(currentUser));
    showSuccessMessage('Preferences saved successfully!');
}

// Wishlist Functions
function toggleWishlist() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) return;
    
    const isInWishlist = wishlist.some(item => item.id === productId);
    
    if (isInWishlist) {
        removeFromWishlist(productId);
    } else {
        addToWishlist(productId);
    }
}

function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Check if already in wishlist
    if (wishlist.some(item => item.id === productId)) return;
    
    wishlist.push({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        addedDate: new Date().toISOString()
    });
    
    saveWishlist();
    updateWishlistButton(productId);
    showSuccessMessage('Added to wishlist!');
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    updateWishlistButton(productId);
    
    // If on wishlist page, reload the page
    if (window.location.pathname.includes('wishlist.html')) {
        loadWishlistPage();
    }
    
    showSuccessMessage('Removed from wishlist!');
}

function saveWishlist() {
    localStorage.setItem('uniqloWishlist', JSON.stringify(wishlist));
}

function updateWishlistButton(productId) {
    const wishlistBtn = document.querySelector('.add-to-wishlist');
    const wishlistText = document.getElementById('wishlistText');
    
    if (!wishlistBtn) return;
    
    const isInWishlist = wishlist.some(item => item.id === productId);
    
    if (isInWishlist) {
        wishlistBtn.classList.add('in-wishlist');
        if (wishlistText) wishlistText.textContent = 'In Wishlist';
    } else {
        wishlistBtn.classList.remove('in-wishlist');
        if (wishlistText) wishlistText.textContent = 'Add to Wishlist';
    }
}

function loadWishlistPage() {
    const wishlistGrid = document.getElementById('wishlistGrid');
    const emptyWishlist = document.getElementById('emptyWishlist');
    const wishlistCount = document.getElementById('wishlistCount');
    const clearBtn = document.getElementById('clearWishlistBtn');
    
    // Update count
    if (wishlistCount) {
        const count = wishlist.length;
        wishlistCount.textContent = `${count} item${count !== 1 ? 's' : ''}`;
    }
    
    // Show/hide clear button
    if (clearBtn) {
        clearBtn.style.display = wishlist.length > 0 ? 'block' : 'none';
    }
    
    if (wishlist.length === 0) {
        if (wishlistGrid) wishlistGrid.style.display = 'none';
        if (emptyWishlist) emptyWishlist.style.display = 'block';
        return;
    }
    
    if (wishlistGrid) wishlistGrid.style.display = 'grid';
    if (emptyWishlist) emptyWishlist.style.display = 'none';
    
    if (wishlistGrid) {
        wishlistGrid.innerHTML = '';
        
        wishlist.forEach(item => {
            const wishlistItem = document.createElement('div');
            wishlistItem.className = 'wishlist-item fade-in';
            
            wishlistItem.innerHTML = `
                <div class="wishlist-item-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <button class="remove-from-wishlist" onclick="removeFromWishlist('${item.id}')" title="Remove from wishlist">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                <div class="wishlist-item-info">
                    <h3 class="wishlist-item-title">${item.name}</h3>
                    <p class="wishlist-item-price">$${item.price.toFixed(2)}</p>
                    <div class="wishlist-item-actions">
                        <button class="view-product-btn" onclick="viewProduct('${item.id}')">
                            View
                        </button>
                        <button class="add-to-cart-from-wishlist" onclick="addToCartFromWishlist('${item.id}')">
                            Add to Cart
                        </button>
                    </div>
                </div>
            `;
            
            wishlistGrid.appendChild(wishlistItem);
        });
    }
}

function addToCartFromWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // For wishlist, add first available size
    const size = product.sizes[0];
    
    // Check if product with same size already exists in cart
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size,
            quantity: 1
        });
    }
    
    saveCart();
}
function updateSelectedSize(productId, size) {
    selectedSizes[productId] = size;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const selectedSize = selectedSizes[productId];
    if (!selectedSize) {
        alert('Please select a size first');
        return;
    }
    
    // Check if product with same size already exists in cart
    const existingItem = cart.find(item => item.id === productId && item.size === selectedSize);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            size: selectedSize,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    
    // Show success feedback
    showAddToCartFeedback();
}

function showAddToCartFeedback() {
    // Create temporary success message
    const message = document.createElement('div');
    message.textContent = 'Added to cart!';
    message.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => message.remove(), 300);
    }, 2000);
}

function updateCartCount() {
    const cartCount = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCount.forEach(element => {
        element.textContent = totalItems;
        element.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

function saveCart() {
    localStorage.setItem('uniqloCart', JSON.stringify(cart));
}

// Cart Page Functions
function loadCartPage() {
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    
    if (cart.length === 0) {
        if (cartItems) cartItems.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        updateCartSummary();
        return;
    }
    
    if (cartItems) cartItems.style.display = 'block';
    if (emptyCart) emptyCart.style.display = 'none';
    
    displayCartItems();
    updateCartSummary();
}

function displayCartItems() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Size: ${item.size}</p>
                <p>$${item.price.toFixed(2)} each</p>
            </div>
            <div class="quantity-controls">
                <button class="qty-btn" onclick="updateQuantity('${item.id}', '${item.size}', -1)" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                <input type="number" class="quantity" value="${item.quantity}" readonly>
                <button class="qty-btn" onclick="updateQuantity('${item.id}', '${item.size}', 1)">+</button>
            </div>
            <div class="cart-item-price">
                $${(item.price * item.quantity).toFixed(2)}
                <button class="remove-item" onclick="removeFromCart('${item.id}', '${item.size}')" title="Remove item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3,6 5,6 21,6"></polyline>
                        <path d="m19,6v14a2,2 0 0,1-2,2H7a2,2 0 0,1-2-2V6m3,0V4a2,2 0 0,1,2-2h4a2,2 0 0,1,2,2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
}

function updateQuantity(productId, size, change) {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId, size);
        return;
    }
    
    saveCart();
    updateCartCount();
    displayCartItems();
    updateCartSummary();
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    
    saveCart();
    updateCartCount();
    
    if (cart.length === 0) {
        loadCartPage();
    } else {
        displayCartItems();
        updateCartSummary();
    }
}

function updateCartSummary() {
    const itemCount = document.getElementById('itemCount');
    const subtotal = document.getElementById('subtotal');
    const shipping = document.getElementById('shipping');
    const tax = document.getElementById('tax');
    const total = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingAmount = subtotalAmount > 50 ? 0 : 5.99;
    const taxAmount = subtotalAmount * 0.08; // 8% tax
    const totalAmount = subtotalAmount + shippingAmount + taxAmount;
    
    if (itemCount) itemCount.textContent = totalItems;
    if (subtotal) subtotal.textContent = `$${subtotalAmount.toFixed(2)}`;
    if (shipping) shipping.textContent = shippingAmount === 0 ? 'Free' : `$${shippingAmount.toFixed(2)}`;
    if (tax) tax.textContent = `$${taxAmount.toFixed(2)}`;
    if (total) total.textContent = `$${totalAmount.toFixed(2)}`;
    
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

function applyPromoCode() {
    const promoCode = document.getElementById('promoCode');
    if (!promoCode) return;
    
    const code = promoCode.value.trim().toUpperCase();
    
    // Mock promo codes
    const promoCodes = {
        'WELCOME10': 0.10,
        'SAVE20': 0.20,
        'FIRST15': 0.15
    };
    
    if (promoCodes[code]) {
        alert(`Promo code applied! You saved ${(promoCodes[code] * 100)}%`);
        // In a real app, you would apply the discount to the total
    } else if (code) {
        alert('Invalid promo code');
    }
    
    promoCode.value = '';
}

function proceedToCheckout() {
    if (cart.length === 0) return;
    
    // Show order confirmation modal
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.style.display = 'flex';
    }
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
}

function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.style.display = 'none';
    }
    
    // Redirect to home or shop
    window.location.href = 'index.html';
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .list-view {
        display: flex !important;
        flex-direction: column !important;
        gap: 1rem !important;
    }
    
    .list-view .product-card {
        display: flex !important;
        align-items: center;
        padding: 1rem;
    }
    
    .list-view .product-image {
        width: 150px;
        height: 150px;
        flex-shrink: 0;
        margin-right: 1rem;
    }
    
    .list-view .product-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
    }
    
    .size-select {
        width: 100%;
        padding: 8px 12px;
        border: 1px solid #ddd;
        border-radius: 4px;
        margin-bottom: 0.5rem;
        font-size: 14px;
    }
`;
document.head.appendChild(style);