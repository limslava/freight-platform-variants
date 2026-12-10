// Rates shown on the site. Edit and upload; no build needed for price changes.
// f/t = from/to city, fc/tc = 3-letter codes, m = Sea|Rail|Air|Road, rg = region filter,
// p = lowest price (USD per container, or per kg when u:"kg"), d = transit days, v = valid until,
// x = 1 highlights an expiring rate, via = routing note,
// o = offers: [price, days, carrier label, 1 if transshipment].
// After adding or removing a lane, run: python3 tools/build_routes.py  (regenerates /routes and sitemap.xml)
window.SITE_UPDATED = "2026-12-08";
window.SITE_RATES = [
 {
  "f": "Shanghai",
  "fc": "SHA",
  "t": "Rotterdam",
  "tc": "RTM",
  "m": "Sea",
  "rg": "Europe",
  "p": 2950,
  "d": 32,
  "v": "15 Jan",
  "o": [
   [
    2950,
    32,
    "Line A",
    0
   ],
   [
    3120,
    29,
    "Line B",
    0
   ],
   [
    3290,
    36,
    "Forwarder C",
    1
   ]
  ]
 },
 {
  "f": "Ningbo",
  "fc": "NGB",
  "t": "Los Angeles",
  "tc": "LAX",
  "m": "Sea",
  "rg": "North America",
  "p": 2150,
  "d": 16,
  "v": "20 Dec",
  "o": [
   [
    2150,
    16,
    "Line B",
    0
   ],
   [
    2300,
    15,
    "Line A",
    0
   ]
  ]
 },
 {
  "f": "Shenzhen",
  "fc": "SZX",
  "t": "New York",
  "tc": "NYC",
  "m": "Sea",
  "rg": "North America",
  "p": 3900,
  "d": 34,
  "v": "20 Dec",
  "o": [
   [
    3900,
    34,
    "Line A",
    0
   ],
   [
    4150,
    31,
    "Line D",
    0
   ]
  ]
 },
 {
  "f": "Shanghai",
  "fc": "SHA",
  "t": "Jebel Ali",
  "tc": "JEA",
  "m": "Sea",
  "rg": "Middle East",
  "p": 6400,
  "d": 20,
  "v": "14 Dec",
  "x": 1,
  "via": "Khor Fakkan",
  "o": [
   [
    6400,
    20,
    "Line A",
    0
   ],
   [
    6650,
    23,
    "Line C",
    1
   ]
  ]
 },
 {
  "f": "Ho Chi Minh",
  "fc": "SGN",
  "t": "Hamburg",
  "tc": "HAM",
  "m": "Sea",
  "rg": "Europe",
  "p": 3100,
  "d": 35,
  "v": "5 Jan",
  "o": [
   [
    3100,
    35,
    "Line C",
    1
   ],
   [
    3260,
    33,
    "Line A",
    0
   ]
  ]
 },
 {
  "f": "Shenzhen",
  "fc": "SZX",
  "t": "Lagos",
  "tc": "LOS",
  "m": "Sea",
  "rg": "Africa",
  "p": 3480,
  "d": 38,
  "v": "7 Jan",
  "o": [
   [
    3480,
    38,
    "Line D",
    1
   ],
   [
    3720,
    34,
    "Line A",
    0
   ]
  ]
 },
 {
  "f": "Ningbo",
  "fc": "NGB",
  "t": "Mombasa",
  "tc": "MBA",
  "m": "Sea",
  "rg": "Africa",
  "p": 2390,
  "d": 24,
  "v": "27 Dec",
  "o": [
   [
    2390,
    24,
    "Line C",
    0
   ],
   [
    2510,
    22,
    "Line B",
    0
   ]
  ]
 },
 {
  "f": "Shanghai",
  "fc": "SHA",
  "t": "Santos",
  "tc": "SSZ",
  "m": "Sea",
  "rg": "Latin America",
  "p": 3150,
  "d": 40,
  "v": "3 Jan",
  "o": [
   [
    3150,
    40,
    "Line D",
    1
   ]
  ]
 },
 {
  "f": "Nhava Sheva",
  "fc": "NSA",
  "t": "Rotterdam",
  "tc": "RTM",
  "m": "Sea",
  "rg": "Europe",
  "p": 2600,
  "d": 28,
  "v": "30 Dec",
  "o": [
   [
    2600,
    28,
    "Line B",
    1
   ]
  ]
 },
 {
  "f": "Shanghai",
  "fc": "SHA",
  "t": "Singapore",
  "tc": "SIN",
  "m": "Sea",
  "rg": "Asia",
  "p": 780,
  "d": 7,
  "v": "22 Dec",
  "o": [
   [
    780,
    7,
    "Line A",
    0
   ],
   [
    850,
    6,
    "Line E",
    0
   ]
  ]
 },
 {
  "f": "Xi'an",
  "fc": "XIY",
  "t": "Duisburg",
  "tc": "DUI",
  "m": "Rail",
  "rg": "Europe",
  "p": 6900,
  "d": 18,
  "v": "31 Dec",
  "o": [
   [
    6900,
    18,
    "Rail operator F",
    0
   ]
  ]
 },
 {
  "f": "Shanghai",
  "fc": "SHA",
  "t": "Frankfurt",
  "tc": "FRA",
  "m": "Air",
  "rg": "Europe",
  "p": 4.9,
  "d": 3,
  "v": "18 Dec",
  "u": "kg",
  "o": [
   [
    4.9,
    3,
    "Airline G",
    0
   ]
  ]
 },
 {
  "f": "Shanghai",
  "fc": "SHA",
  "t": "Vladivostok",
  "tc": "VVO",
  "m": "Sea",
  "rg": "Russia & CIS",
  "p": 2128,
  "d": 14,
  "v": "15 Jan",
  "o": [
   [
    2128,
    14,
    "Line A",
    0
   ],
   [
    2290,
    12,
    "Line B",
    0
   ]
  ]
 }
];
// Open requests shown to carriers on FreVigo: [lane, cargo, ready date, bids]
window.SITE_BOARD = [["NGB → RTM", "40HQ × 3", "ready 18 Dec", "2 bids"], ["SGN → LAX", "20GP × 1", "ready 22 Dec", "0 bids"], ["XIY → DUI", "40HQ rail", "ready 16 Dec", "1 bid"], ["SZX → LOS", "40HQ × 2", "ready 5 Jan", "0 bids"]];
