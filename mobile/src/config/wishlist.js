// The Amazon wish list cards on the Give page. This same file is in both the
// website (src/config/) and the mobile app (mobile/src/config/) - change an
// item in both places. The link to the whole list is ORG.links.amazonWishlist
// in org.js.
//
// url: the item's link copied from the wish list itself. Keep everything after
//      the "?" (colid, coliid) - that's what ties the purchase to the list.
//      Leave url out and the card opens the whole wish list instead.
// art: which drawing below to show.
export const WISHLIST_ITEMS = [
  {
    art: 'soap',
    name: 'Wrapped bar soap',
    size: '100-pack, hotel size',
    price: 'about $18',
    tag: 'Highest need',
    top: true,
    url: 'https://www.amazon.com/FRESHSCENT-Individually-Vegetable-Toiletries-Hospitality/dp/B07YGZ9HSL/ref=abl_lv_ov_lig?colid=1ZN7EU37ZPZK1&coliid=I1DKR8KUPWOT6W&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D',
  },
  {
    art: 'socks',
    name: 'Cotton crew socks',
    size: '300-pair case',
    price: 'about $315',
    tag: 'High need',
    url: 'https://www.amazon.com/Homeless-Shelter-Donations-Wholesale-one_size/dp/B0916JMQ94/ref=abl_lv_ov_lig?colid=1ZN7EU37ZPZK1&coliid=I3UJLZR3G8X5IS&sbo=EO%2BcdOgoisx3waG5xqcZQA%3D%3D',
  },
  {
    art: 'blanket',
    name: 'Emergency blankets',
    size: '50-pack, mylar',
    price: 'about $38',
    tag: 'High need',
    url: 'https://www.amazon.com/Altland-Pack-Emergency-Blankets-Individually/dp/B0BDKX97HM/ref=abl_lv_ov_lig?colid=1ZN7EU37ZPZK1&coliid=IFDWZFFEQQG6K&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D',
  },
  {
    art: 'beanie',
    name: 'Winter beanies',
    size: '12-pack',
    price: 'from about $20',
    tag: 'High need',
    url: 'https://www.amazon.com/Yacht-Smith-Womens-Winter-Assorted/dp/B0DJBP7KF3/ref=abl_lv_ov_lig?colid=1ZN7EU37ZPZK1&coliid=I19G1VCHE4V0GC&sbo=EO%2BcdOgoisx3waG5xqcZQA%3D%3D',
  },
  {
    art: 'gloves',
    name: 'Knit winter gloves',
    size: '12 pairs',
    price: 'from about $18',
    tag: 'High need',
    url: 'https://www.amazon.com/Winter-Gloves-Stretchy-Wholesale-Assorted/dp/B07KX9DH6V/ref=abl_lv_ov_lig?colid=1ZN7EU37ZPZK1&coliid=I1G2MNQ109RNB4&sbo=EO%2BcdOgoisx3waG5xqcZQA%3D%3D',
  },
  {
    art: 'scarf',
    name: 'Fleece scarves',
    size: '12-pack',
    price: 'about $37',
    tag: 'Winter',
    url: 'https://www.amazon.com/Winter-Scarves-Wholesale-Donation-Assorted/dp/B08Q2WD417/ref=abl_lv_ov_lig?colid=1ZN7EU37ZPZK1&coliid=I2V5STMCT1ICVX&sbo=EO%2BcdOgoisx3waG5xqcZQA%3D%3D',
  },
  {
    art: 'warmer',
    name: 'HotHands hand warmers',
    size: '40 pairs',
    price: 'about $25',
    tag: 'Winter',
    url: 'https://www.amazon.com/HotHands-Hand-Warmers-Odorless-Activated/dp/B0007ZF4OA/ref=abl_lv_ov_lig?colid=1ZN7EU37ZPZK1&coliid=I2Q0W2A9BXLN6N&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D',
  },
  {
    art: 'toe',
    name: 'HotHands toe warmers',
    size: 'Long-lasting, bulk box',
    price: 'about $19',
    tag: 'Winter',
    url: 'https://www.amazon.com/HotHands-H162080-Toe-Warmers/dp/B07J33BF7V/ref=abl_lv_ov_lig?colid=1ZN7EU37ZPZK1&coliid=I2Q2UTP0CIWWWH&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D',
  },
  {
    art: 'bag',
    name: 'Sleeping bags',
    size: 'Cold weather, adult',
    price: 'from about $25',
    tag: 'Winter',
    url: 'https://www.amazon.com/Backpacking-Sleeping-Lightweight-Waterproof-Equipment/dp/B0BVRDXLJQ/ref=abl_lv_ov_lig?colid=1ZN7EU37ZPZK1&coliid=I39PK6F1UB8KD4&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D',
  },
  {
    art: 'poncho',
    name: 'Rain ponchos',
    size: 'Bulk pack, with hood',
    price: 'about $36',
    tag: 'Year-round',
    url: 'https://www.amazon.com/Juvale-Count-Adults-Rain-Ponchos/dp/B07DXRVGFM/ref=abl_lv_ov_lig?colid=1ZN7EU37ZPZK1&coliid=I2KA6TLZT5HDNY&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D',
  },
];

// The item drawings (64 x 64), as [shape, props]. They're data rather than
// markup so the website (svg) and the app (react-native-svg) can share them.
// Every shape gets the ink outline unless its props say otherwise.
export const WISHLIST_ART = {
  soap: [
    ['rect', { x: 10, y: 24, width: 44, height: 26, rx: 10, fill: '#fff' }],
    ['path', { d: 'M20 34h14' }],
    ['circle', { cx: 20, cy: 16, r: 5, fill: '#7ecdc8' }],
    ['circle', { cx: 34, cy: 12, r: 3.5, fill: '#7ecdc8' }],
    ['circle', { cx: 46, cy: 17, r: 4, fill: '#7ecdc8' }],
  ],
  socks: [
    ['path', { d: 'M22 8h16v26l10 8a7 7 0 0 1-8 12L22 44z', fill: '#fff' }],
    ['path', { d: 'M22 16h16M22 22h16' }],
  ],
  blanket: [
    ['rect', { x: 10, y: 12, width: 44, height: 40, rx: 4, fill: '#d9dde2' }],
    ['path', { d: 'M10 26l44-6M10 40l44-6' }],
    ['path', { d: 'M42 18l6-1', stroke: '#fff' }],
  ],
  beanie: [
    ['path', { d: 'M12 42a20 20 0 0 1 40 0z', fill: '#3b5ba5' }],
    ['rect', { x: 10, y: 40, width: 44, height: 10, rx: 4, fill: '#5d7fc7' }],
    ['circle', { cx: 32, cy: 16, r: 5, fill: '#fff' }],
  ],
  gloves: [
    [
      'path',
      {
        d: 'M20 56V30c0-6 2-12 6-14 2-1 4 0 4 2v10l2-14c0-3 5-3 5 0v14l3-10c1-3 5-2 5 1l-3 15 3-5c2-3 6-1 5 2l-6 13c-2 4-4 7-4 12z',
        fill: '#f08a3c',
      },
    ],
  ],
  scarf: [
    ['path', { d: 'M16 12c10 6 22 6 32 0v10c-10 6-22 6-32 0z', fill: '#c92d55' }],
    ['path', { d: 'M36 20v30h10V20', fill: '#c92d55' }],
    ['path', { d: 'M38 50v6M42 50v6M46 50v6' }],
  ],
  warmer: [
    ['rect', { x: 14, y: 20, width: 36, height: 32, rx: 5, fill: '#f08a3c' }],
    ['path', { d: 'M22 14c-3-4 3-6 0-10M32 14c-3-4 3-6 0-10M42 14c-3-4 3-6 0-10' }],
    ['path', { d: 'M22 36h20' }],
  ],
  toe: [
    ['path', { d: 'M24 8h14v24c8 2 14 8 14 14 0 6-6 10-14 10H24c-6 0-8-4-8-8z', fill: '#f6c944' }],
    ['circle', { cx: 46, cy: 40, r: 2, fill: '#241f1c', stroke: 'none' }],
  ],
  bag: [
    ['rect', { x: 20, y: 6, width: 24, height: 52, rx: 12, fill: '#3b5ba5' }],
    ['path', { d: 'M20 20h24' }],
    ['path', { d: 'M26 13a6 4 0 0 1 12 0', fill: '#d9dde2' }],
    ['path', { d: 'M32 24v28' }],
  ],
  poncho: [
    ['path', { d: 'M32 8c-7 0-10 6-10 12l-12 34h44L42 20c0-6-3-12-10-12z', fill: '#e5f6f3' }],
    ['circle', { cx: 32, cy: 20, r: 5, fill: '#fff' }],
  ],
};
