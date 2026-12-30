/* ------------------------------------------------------------------
   ALL PRODUCTS AND PRICES LIVE HERE. Edit this file only.

   price  selling price in SAR. Use null to show "Ask for the price".
   ref    Saudi market price shown crossed out. Use null if there is no
          reference you can prove: then no crossed-out price, no SALE
          badge and no percentage are shown.
   The discount percentage is calculated from the two numbers.
------------------------------------------------------------------- */
window.STORE = { name: 'Smartp', whatsapp: '966564873969', phone: '+966 56 487 3969', pricesChecked: '30 December 2026' };

window.CATEGORIES = [
  { id: 'playstation', name: 'PlayStation',              line: 'Earbuds, camera and games for PS5' },
  { id: 'mice',        name: 'Gaming mice',              line: 'Two wired Razer mice' },
  { id: 'keyboards',   name: 'Gaming keyboards',         line: 'Compact 60% and 65% boards' },
  { id: 'audio',       name: 'Audio & content creation', line: 'Wireless mics for video' },
  { id: 'tech',        name: 'Technology & accessories', line: 'Power and charging' }
];

window.PRODUCTS = [
  {
    id: 'razer-cobra', name: 'Razer Cobra Gaming Mouse', short: 'Razer Cobra', category: 'mice',
    price: 159, ref: 189,
    line: 'A 58 g wired mouse for quick, light swipes.',
    text: 'The wired Razer Cobra keeps things small and light: 58 g, an 8500 DPI optical sensor and third-generation optical switches, with a green underglow you can recolour in Razer Synapse.',
    key: ['58 g', '8500 DPI', 'Wired'],
    specs: [['Connection', 'Wired, USB Type A'], ['Sensor', '8500 DPI optical, 300 IPS, 35 G'], ['Switches', 'Razer Optical Mouse Switches Gen-3'], ['Click durability', '90 million clicks'], ['Mouse feet', '100% PTFE'], ['Lighting', 'Razer Chroma RGB with gradient underglow'], ['Size', '119.6 × 62.5 × 38.1 mm'], ['Weight', '58 g, excluding cable']],
    ground: 'pale', art: 'cobra', shape: 'tall',
    box: { d: [105, 160, 48], front: 'cobra-front', right: 'cobra-side', left: '#0b0c0c', top: '#101211' },
    photos: ['cobra-front', 'cobra-side']
  },
  {
    id: 'razer-basilisk-v3', name: 'Razer Basilisk V3 Gaming Mouse', short: 'Razer Basilisk V3', category: 'mice',
    price: 159, ref: 189,
    line: 'An ergonomic mouse with a wheel that free-spins.',
    text: 'The Basilisk V3 is shaped for the right hand, with a thumb rest and a HyperScroll wheel that switches between tactile, free-spin and Smart-Reel. This is the wired V3 with the 26K sensor.',
    key: ['26K DPI', '10+1 buttons', 'Wired'],
    specs: [['Connection', 'Wired, USB-A'], ['Sensor', 'Razer Focus+ 26K DPI optical'], ['Switches', 'Razer Optical Mouse Switch Gen-2'], ['Click durability', '70 million clicks'], ['Buttons', '10+1 programmable'], ['Scroll wheel', 'HyperScroll tilt wheel'], ['Lighting', '11 Razer Chroma RGB zones'], ['Size', '130 × 60 × 42.5 mm (grip width)'], ['Weight', '101 g']],
    ground: 'teal', art: 'basilisk', shape: 'tall',
    box: { d: [104, 160, 52], front: 'basilisk-front', left: 'basilisk-side', right: '#16a81a', top: '#0f1010' },
    photos: ['basilisk-front', 'basilisk-side']
  },
  {
    id: 'razer-huntsman-mini', name: 'Razer Huntsman Mini Keyboard', short: 'Razer Huntsman Mini', category: 'keyboards',
    price: 319, ref: 366,
    line: 'A 60% keyboard with clicky optical switches.',
    text: 'The Huntsman Mini drops the number pad, arrows and function row to give your mouse more room. This is the clicky version, with purple optical switches and PBT keycaps.',
    key: ['60% layout', 'Clicky optical', 'USB-C'],
    specs: [['Layout', '60%'], ['Switches', 'Razer Clicky Optical (purple)'], ['Keycaps', 'Doubleshot PBT with side-printed functions'], ['Cable', 'Detachable, USB Type-C'], ['Memory', 'Onboard, with lighting presets'], ['Lighting', 'Razer Chroma RGB']],
    ground: 'pale', art: 'huntsman', shape: 'wide',
    box: { d: [184, 93, 25], front: 'huntsman-front', left: '#15a51b', right: '#15a51b', top: 'huntsman-side' },
    photos: ['huntsman-front', 'huntsman-back', 'huntsman-side']
  },
  {
    id: 'razer-blackwidow-v3-mini-hyperspeed', name: 'Razer BlackWidow V3 Mini HyperSpeed', short: 'BlackWidow V3 Mini HyperSpeed', category: 'keyboards',
    price: 429, ref: 499,
    line: 'A wireless 65% keyboard with quiet yellow switches.',
    text: 'A compact mechanical keyboard that keeps the arrow keys. Connect it with 2.4 GHz HyperSpeed, Bluetooth or USB. The yellow switches are linear and dampened, so it stays quiet.',
    key: ['65% layout', 'Wireless', 'Up to 200 h'],
    specs: [['Layout', '65%, with arrow keys'], ['Switches', 'Razer Yellow mechanical, linear and silent'], ['Actuation point', '1.2 mm'], ['Connection', 'HyperSpeed 2.4 GHz, Bluetooth or USB wired'], ['Battery', 'Up to 200 hours'], ['Keycaps', 'Doubleshot ABS'], ['Charging', 'USB-C cable'], ['Lighting', 'Razer Chroma RGB']],
    ground: 'teal', art: 'blackwidow', shape: 'wide',
    box: { d: [184, 95.5, 25], front: 'blackwidow-front', left: '#15a51b', right: '#15a51b', top: '#131514' },
    photos: ['blackwidow-front', 'blackwidow-back']
  },
  {
    id: 'pulse-explore', name: 'PlayStation Pulse Explore Wireless Earbuds', short: 'Pulse Explore Earbuds', category: 'playstation',
    price: 599, ref: 699,
    line: 'Wireless earbuds for PS5, PC, Mac and mobile.',
    text: 'Sony’s own earbuds for PlayStation. They connect to PS5, PC and Mac over PlayStation Link, using the included adapter where needed, and to your phone over Bluetooth.',
    key: ['PS5, PC, Mac', 'PlayStation Link', 'Bluetooth'],
    specs: [['Works with', 'PS5, PC, Mac and mobile'], ['Connection', 'PlayStation Link and Bluetooth'], ['Drivers', 'Planar magnetic'], ['Model', 'CFI-ZWE1, CFI-ZWA2'], ['In the box', 'Earbuds, charging case, PlayStation Link USB adapter, 6 earbud tips, USB cable, printed materials']],
    ground: 'navy', art: 'pulse', shape: 'wide',
    box: { d: [150, 118, 86], front: 'pulse-front', left: 'pulse-side2', right: 'pulse-side', top: '#16267a' },
    photos: ['pulse-front', 'pulse-back', 'pulse-side2', 'pulse-side']
  },
  {
    id: 'ps5-hd-camera', name: 'PlayStation HD Camera for PS5', short: 'PS5 HD Camera', category: 'playstation',
    price: 249, ref: 299,
    line: 'Put yourself in your streams in 1080p.',
    text: 'A 1080p camera made for PS5. Add yourself to gameplay videos and broadcasts, and use the console’s own tools to crop or remove the background. The stand is built in.',
    key: ['1080p', 'PS5', 'Built-in stand'],
    specs: [['Works with', 'PlayStation 5'], ['Video', '1080p HD capture'], ['Lenses', 'Dual wide-angle'], ['Background', 'Works with PS5 background removal tools'], ['Stand', 'Built in'], ['Connection', 'Wired']],
    ground: 'teal', art: 'camera', shape: 'tall',
    box: { d: [101, 160, 58], front: 'camera-front', left: 'linear-gradient(#16307f 2.6%,#e6e7ea 2.6%)', right: 'linear-gradient(#16307f 2.6%,#e6e7ea 2.6%)', top: '#16307f' },
    photos: ['camera-front', 'camera-back']
  },
  {
    id: 'black-ops-6-ps5', name: 'Call of Duty: Black Ops 6 (PS5)', short: 'Black Ops 6 for PS5', category: 'playstation',
    price: 169, ref: 202,
    line: 'The PS5 disc version. Rated 18+.',
    text: 'The physical disc for PlayStation 5, with Campaign, Multiplayer and Zombies. Localised to Arabic and also playable in English. You need an internet connection and a content download to play.',
    key: ['PS5 disc', 'Arabic & English', 'Age 18+'],
    specs: [['Platform', 'PlayStation 5'], ['Format', 'Physical disc'], ['Modes', 'Campaign, Multiplayer and Zombies'], ['Languages', 'Arabic, English'], ['Age rating', '18+ (Saudi rating)'], ['Internet', 'Required, no offline mode'], ['Storage', '145 GB minimum'], ['Online multiplayer', 'PlayStation Plus needed, sold separately']],
    ground: 'pale', art: 'bo6', shape: 'tall',
    box: { d: [126, 159, 14], front: 'bo6-front', left: 'linear-gradient(90deg,#1c46c8,#3b6cf0 60%,#1c46c8)', right: 'linear-gradient(90deg,#1c46c8,#4b7bff 45%,#1a3fb4)', top: '#2350d6' },
    photos: ['bo6-front', 'bo6-back']
  },
  {
    id: 'green-lion-glm-mic', name: 'Green Lion GLM Professional Wireless Mic', short: 'Green Lion Wireless Mic', category: 'audio',
    price: 300, ref: null, /* price confirmed by the store; Saudi reference needs manual review */
    line: 'Two clip-on mics and a receiver in a charging case.',
    text: 'Record two people at once. The kit has two wireless mics, one receiver and a charging case, with noise cancellation and real-time monitoring. Type-C and Lightning connectors are included.',
    key: ['2 mics', 'Up to 100 m', '7 h working time'],
    specs: [['Kit', '2 microphones, 1 receiver, charging case'], ['Transmission', '2.4 GHz digital'], ['Range', 'Up to 100 m'], ['Working time', '7 hours, 25 hours with the charging case'], ['Pick-up', '360°, omnidirectional'], ['Noise cancellation', 'Environment noise cancellation'], ['Monitoring', 'Real-time, wired earphone included'], ['Sampling rate', '48 kHz'], ['Connectors', 'Type-C, Lightning and 3.5 mm cable'], ['Also in the box', '2 furry wind muffs, Type-C charging cable']],
    ground: 'navy', art: 'mic', shape: 'tall',
    box: { d: [113.5, 160, 70], front: 'mic-front', left: '#d3d8db', right: 'mic-side', top: '#c6cccf' },
    photos: ['mic-front', 'mic-side']
  },
  {
    id: 'smart-pioneers-sp-bc-2420', name: 'Smart Pioneers SP-BC-2420 Battery Charger', short: 'SP-BC-2420 Charger', category: 'tech',
    price: null, ref: null, /* no Saudi price found for this model: needs a price from the store */
    line: 'A 24 V, 20 A battery charger.',
    text: 'A 24 V battery charger from Smart Pioneers with a 20 A output and a wide 100–277 VAC input. The panel has charging and full-charge lights and RS485 terminals. Ask us if you are not sure it suits your battery.',
    key: ['24 V', '20 A', '100–277 VAC'],
    specs: [['Model', 'SP-BC-2420'], ['Output', '24 V DC, 20 A'], ['Input', '100–277 VAC, 8.2 A, 50/60 Hz'], ['Indicators', 'Charging, fully charged'], ['Terminals', 'RS485, MF, IN, BV, COM, BT, BLV'], ['Panel size', '270 × 27 mm'], ['Marking', 'CE']],
    ground: 'pale', art: 'charger', shape: 'bar',
    box: null, photos: ['charger-drawing']
  }
];
