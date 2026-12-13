// Hand-crafted 16-bit pixel art sprite matrices & cached offscreen renderer.
// Every character, boss, and UI icon is authored pixel-by-pixel — zero emojis, zero generic shapes.

const SpriteEngine = (() => {
  const cache = new Map();

  function getCached(key, matrix, colors, flashWhite = false) {
    const cacheKey = key + (flashWhite ? '_W' : '');
    if (cache.has(cacheKey)) return cache.get(cacheKey);
    const h = matrix.length;
    const w = matrix[0].length;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    for (let y = 0; y < h; y++) {
      const row = matrix[y];
      for (let x = 0; x < row.length; x++) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') continue;
        const col = flashWhite ? '#fffdf5' : colors[ch];
        if (!col) continue;
        g.fillStyle = col;
        g.fillRect(x, y, 1, 1);
      }
    }
    cache.set(cacheKey, c);
    return c;
  }

  function draw(ctx, key, matrix, colors, x, y, scale = 2, opts = {}) {
    const img = getCached(key, matrix, colors, !!opts.flash);
    const w = img.width * scale;
    const h = img.height * scale;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    const dx = Math.round(x);
    const dy = Math.round(y);
    if (opts.flipX) {
      ctx.translate(dx + w, dy);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0, w, h);
    } else {
      ctx.drawImage(img, dx, dy, w, h);
    }
    ctx.restore();
  }

  // Color maps per sprite
  const HERO_COLORS = {
    'k': '#14101c', // ink outline
    'r': '#c9303e', // crimson cape/plume
    'R': '#f05a5b', // bright cape highlight
    'd': '#781c2c', // dark cape shadow
    's': '#8b9bb4', // steel armor mid
    'S': '#d7e2f0', // steel highlight
    'a': '#49587a', // steel shadow
    'b': '#2c4878', // tunic cobalt
    'B': '#4a77b5', // tunic highlight
    'g': '#e8b741', // gold trim
    'G': '#fff099', // gold glint
    'f': '#f0c49a', // face visor skin
    'w': '#7a4b2a', // leather boots/belt
    'W': '#b07241', // leather light
    'c': '#52c3d6', // blade cyan sheen
    'C': '#d9fbff', // blade edge gleam
  };

  const HERO_IDLE_A = [
    '.......krrrkk...........',
    '......kRRRrrk...........',
    '......krrkkkk...........',
    '.....kkSSssgk...........',
    '....kSSssSSggk..........',
    '....kSskkkkSSk..........',
    '....kSakffkSak....kC....',
    '....kkakffkakk...kCc....',
    '...krdkggggkdk..kCck....',
    '..krRRkBBBbkk..kCck.....',
    '..krRRkBggBsk.kCck......',
    '.kdrRkkBBBBsskCck.......',
    '.kdrkskBggBssggk........',
    '.kddkskBBBBsgGk.........',
    '.kdk.kkwwwwkkwk.........',
    '..k..kskBBksk...........',
    '.....kskBBksk...........',
    '.....ksk..ksk...........',
    '.....kak..kak...........',
    '....kWWk..kWWk..........',
    '....kwwk..kwwk..........',
    '....kkkk..kkkk..........',
  ];

  const HERO_IDLE_B = [
    '........................',
    '.......krrrkk...........',
    '......kRRRrrk...........',
    '.....krrkkkkk...........',
    '.....kkSSssgk...........',
    '....kSSssSSggk..........',
    '....kSskkkkSSk.....kC...',
    '....kSakffkSak....kCc...',
    '...krdkkkkkkdk...kCck...',
    '..krRRkggggkk...kCck....',
    '.kdrRRkBBBbssk.kCck.....',
    '.kdrRkkBggBsskkCck......',
    '.kddkskBBBBssggk........',
    '..kdkskBggBsgGk.........',
    '..kk.kkwwwwkkwk.........',
    '.....kskBBksk...........',
    '.....kskBBksk...........',
    '.....ksk..ksk...........',
    '.....kak..kak...........',
    '....kWWk..kWWk..........',
    '....kwwk..kwwk..........',
    '....kkkk..kkkk..........',
  ];

  const HERO_ATTACK = [
    '........................',
    '........krrrkk..........',
    '.......kRRRrrk..........',
    '......kkSSssgk..........',
    '.....kSSssSSggk.........',
    '.....kSskkkkSSk.........',
    '.....kSakffkSak.........',
    '...krdkkkkkkdk..........',
    '..krRRkggggkssk.........',
    '.kdrRRkBBBBssgk.........',
    '.kdrRkkBggBssgGkkkkkkkk.',
    '..kddkkBBBBssgGCCCCCCCk.',
    '...kk.kwwwwkkggcccccccC.',
    '......kskBBksk.kkkkkkkk.',
    '.....ksk..ksk...........',
    '....ksk....ksk..........',
    '....kak....kak..........',
    '...kWWk....kWWk.........',
    '...kwwk....kwwk.........',
    '...kkkk....kkkk.........',
    '........................',
    '........................',
  ];

  const HERO_VICTORY = [
    '..............kC........',
    '..............kCk.......',
    '..............kCk.......',
    '......krrrkk..kCk.......',
    '.....kRRRrrk..kCk.......',
    '.....kkSSssgk.kCk.......',
    '....kSSssSSggkggk.......',
    '....kSskkkkSSkgGk.......',
    '....kSakffkSakwkk.......',
    '...krdkggggkdksk........',
    '..krRRkBBBBsskk.........',
    '.kdrRRkBggBssk..........',
    '.kdrRkkBBBBsk...........',
    '.kddk.kwwwwkk...........',
    '..kk..kskBBksk..........',
    '......kskBBksk..........',
    '......ksk..ksk..........',
    '......kak..kak..........',
    '.....kWWk..kWWk.........',
    '.....kwwk..kwwk.........',
    '.....kkkk..kkkk.........',
    '........................',
  ];

  // BOSS 1: DUPLICATE SLIME (26x24) — Crowned Emerald Ooze + twin mini-slimes
  const SLIME_COLORS = {
    'k': '#14101c',
    'g': '#329656',
    'G': '#65d172',
    'l': '#b4f27c',
    'd': '#1a573d',
    'w': '#f6f2e8',
    'y': '#f0b938',
    'Y': '#fff399',
    'o': '#b36b24',
    'r': '#d93848',
  };

  const SLIME_A = [
    '.........k...k...k........',
    '........kyk.kYk.kyk.......',
    '........kyYkYyYkYyk.......',
    '........kyrYyrYyrYk.......',
    '........kooooooooook......',
    '.......kkkkkGGGkkkkkk.....',
    '.....kkGGGGGlllGGGGGGkk...',
    '....kGGlllGGGGGGGGGGGGGk..',
    '...kGllGGGGGgGGGGGGGGGGgk.',
    '..kGGGlGGGGggggGGGGGGGGGgk',
    '..kGGGGgGGggggggGGgGGGGGgk',
    '.kGGGGgkkwwkggkkwwkgGGGGdk',
    '.kGGGGgkwwkkggkwwkkgGGGGdk',
    '.kGGGggkkyykggkkyykgGGGGdk',
    '.kGGggggkkkkggkkkkgggGGGdk',
    '.kGggggggGGGGGGGGggggggddk',
    '.kGggddggkGGGGGGkggddggddk',
    '.kGggddgggkkkkkkgggddgdddk',
    '..kggddddgggggggggddddddk.',
    '..kdddddddddddddddddddddk.',
    '...kkdddddddddddddddddmk..',
    '.....kkkkkkkkkkkkkkkkkk...',
  ].map(r => r.replace(/m/g, 'd'));

  const SLIME_B = [
    '..........................',
    '.........k...k...k........',
    '........kyk.kYk.kyk.......',
    '........kyYkYyYkYyk.......',
    '........kyrYyrYyrYk.......',
    '........kooooooooook......',
    '......kkkkGGGGGGGkkkk.....',
    '....kkGGlllGGGGGGGGGGkk...',
    '...kGGllGGGGGGGGGGGGGGGk..',
    '..kGGGlGGGGggggGGGGGGGGGk.',
    '.kGGGGgGGGggggggGGgGGGGGgk',
    '.kGGGggkkwwkggkkwwkgGGGGgk',
    '.kGGGggkwwkkggkwwkkgGGGGdk',
    '.kGGGggkkyykggkkyykgGGGGdk',
    'kGGgggggkkkkggkkkkgggGGGdk',
    'kGgggggggGGGGGGGGggggggddk',
    'kGggdddggkGGGGGGkggdddgddk',
    'kGggdddgggkkkkkkgggdddgddk',
    '.kggdddddgggggggggddddddk.',
    '.kddddddddddddddddddddddk.',
    '..kkddddddddddddddddddkk..',
    '....kkkkkkkkkkkkkkkkkk....',
  ];

  const MINI_SLIME = [
    '....kkkk....',
    '..kkGllGkk..',
    '.kGlGGGGGGk.',
    '.kGGkGGkGGk.',
    'kGGgGGGGgGdk',
    'kGggggggggdk',
    '.kddddddddk.',
    '..kkkkkkkk..',
  ];

  // BOSS 2: ORPHAN SPECTER (26x26) — Floating Hooded Wraith with Broken Link Chains
  const SPECTER_COLORS = {
    'k': '#14101c',
    'p': '#4b3375',
    'P': '#7d59b3',
    'd': '#281b45',
    'c': '#4ec2d6',
    'C': '#bdf8ff',
    'y': '#ffba42',
    'Y': '#fff4a3',
    's': '#8b9bb4',
    'S': '#d4e0f0',
    'a': '#49546e',
  };

  const SPECTER_A = [
    '..........kkkkkk..........',
    '........kkPPPPPPkk........',
    '.......kPPppppppPPk.......',
    '......kPppddddddppPk......',
    '.....kPppdkkkkkkdppPk.....',
    '.....kPpdkkkkkkkkdppk.....',
    '....kPppdkkYkkYkkdppPk....',
    '....kPppdkkykkykkdppPk....',
    '....kPppdkkkkkkkkdppPk....',
    '.....kPppddkkkkddppPk.....',
    '..kk..kPppddddddppPk..kk..',
    '.kSSk..kPPppppppPPk..kSSk.',
    '.kSak.kkPpppccpppPkk.kSak.',
    '..kk.kPPpppcCCcpppPPk.kk..',
    '.kSSkkPppppcCCcppppPkkSSk.',
    '.kSak.kPppppccppppPk.kSak.',
    '..kk...kPppddddppPk...kk..',
    '.......kPppddddppPk.......',
    '......kPppdPppdPppPk......',
    '......kPpd.kPpk.dpPk......',
    '.....kPpd..kPpk..dpPk.....',
    '.....kdk...kPpk...kdk.....',
    '......k....kdk.....k......',
    '............k.............',
  ];

  const SPECTER_B = [
    '..........................',
    '..........kkkkkk..........',
    '........kkPPPPPPkk........',
    '.......kPPppppppPPk.......',
    '......kPppddddddppPk......',
    '.....kPppdkkkkkkdppPk.....',
    '.....kPpdkkkkkkkkdppk.....',
    '....kPppdkkYkkYkkdppPk....',
    '....kPppdkkykkykkdppPk....',
    '....kPppdkkkkkkkkdppPk....',
    '.kk..kPppddkkkkddppPk..kk.',
    'kSSk..kPppddddddppPk..kSSk',
    'kSak..kPPppppppPPk..kSak..',
    '.kk..kkPpppccpppPkk..kk...',
    'kSSkkPPpppcCCcpppPPkkSSk..',
    'kSak.kPpppcCCcppppPk.kSak.',
    '.kk...kPpppccppppPk...kk..',
    '......kPppddddppPk........',
    '.....kPppdPppdPppPk.......',
    '.....kPpd.kPpk.dpPk.......',
    '....kPpd..kPpk..dpPk......',
    '....kdk...kPpk...kdk......',
    '.....k....kdk.....k.......',
    '...........k..............',
  ];

  // BOSS 3: CORE WEB VITALS GOLEM (28x26) — Basalt Rune Colossus with Tri-Color Metric Core
  const GOLEM_COLORS = {
    'k': '#14101c',
    's': '#5a5f78',
    'S': '#8e95b3',
    'd': '#313447',
    'm': '#3d7a47',
    'M': '#68b866',
    'g': '#38c768', // LCP green
    'y': '#f5b335', // INP amber
    'r': '#eb424d', // CLS red
    'w': '#fff4cc',
    'c': '#52c3d6',
  };

  const GOLEM_A = [
    '.........kkkkkkkkkk.........',
    '.......kkSSmMMmSSSSkk.......',
    '......kSSmmMssSSsSSSSk......',
    '......kSssssddssssSSSk......',
    '......kSskkwwwwwwkSSSk......',
    '......kSskwrygwwrkSSSk......',
    '......kSskkkkkkkkssSSk......',
    '....kkkSssssssssssssSkkk....',
    '..kkSSmMssssssssssssSSmMkk..',
    '.kSSmmMssddkkkkkkddssSSmmSk.',
    '.kSssssssdkggggggkdssssSSSk.',
    '.kSsssddsdkgyyyggkdssddSSSk.',
    '.kSssddssdkgyrrgykdsssddSSk.',
    '.kSssdsssdkgrrrrgkdssssdSSk.',
    'kkSsskkkssdkkkkkkdsskkkssSkk',
    'kSSsk..kssddddddddssk..kSSSk',
    'kSssk..kssddssssddssk..kSSSk',
    'kddsk..kssddkkkkddssk..kddsk',
    'kkkk...kssdk....kdssk...kkkk',
    '.......kssdk....kdssk.......',
    '.......kdddk....kdddk.......',
    '......kSSddk....kddSSk......',
    '......kddddk....kddddk......',
    '......kkkkkk....kkkkkk......',
  ];

  const GOLEM_B = [
    '............................',
    '.........kkkkkkkkkk.........',
    '.......kkSSmMMmSSSSkk.......',
    '......kSSmmMssSSsSSSSk......',
    '......kSssssddssssSSSk......',
    '......kSskkwwwwwwkSSSk......',
    '......kSskwgrwwyrkSSSk......',
    '....kkkSskkkkkkkkssSSkkk....',
    '..kkSSmMssssssssssssSSmMkk..',
    '.kSSmmMssddkkkkkkddssSSmmSk.',
    '.kSssssssdkggyyggkdssssSSSk.',
    '.kSsssddsdkgyyyygkdssddSSSk.',
    '.kSssddssdkgyrrgykdsssddSSk.',
    'kkSssdsssdkgrrrrgkdssssdSSkk',
    'kSSsskkkssdkkkkkkdsskkkssSSk',
    'kSssk..kssddddddddssk..kSSSk',
    'kddsk..kssddssssddssk..kddsk',
    'kkkk...kssddkkkkddssk...kkkk',
    '.......kssdk....kdssk.......',
    '.......kssdk....kdssk.......',
    '.......kdddk....kdddk.......',
    '......kSSddk....kddSSk......',
    '......kddddk....kddddk......',
    '......kkkkkk....kkkkkk......',
  ];

  // BOSS 4: CRAWL-BUDGET DRAGON (32x26) — Winged Crimson-Obsidian Drake
  const DRAGON_COLORS = {
    'k': '#14101c',
    'r': '#b82838',
    'R': '#e84a50',
    'd': '#691426',
    'w': '#3c253d', // wing membrane
    'W': '#663d61',
    'y': '#f0b63a',
    'Y': '#fff29c',
    'o': '#eb7628',
    'h': '#d6cdb8', // horns & claws
  };

  const DRAGON_A = [
    '..kk.......................kk...',
    '.kRRkk...................kkRRk..',
    '.kRWWwkk...............kkwWWRk..',
    '.kRWWWwwkk...kh..kh..kkwwWWWRk..',
    '..kRWWWWwwk..khkkhk.kwwWWWWRk...',
    '..kRRWWWWwwkkRRRRRRkwwWWWWRRk...',
    '...kRRWWWwwkRRrRRrRRkwwWWWRk....',
    '....kRRWWwwkRrYrrYrRkwwWWRk.....',
    '.....kRRWwkRRrrrrrrRRkwWRk......',
    '......kkRRkRrrddddrrRkRRkk......',
    '........kkRRrkhhhhkrRRkk........',
    '.........kRRrkkYYkkrRRk.........',
    '........kRRrrkYYYYkrrRRk........',
    '.......kRRrrrkYooYkrrrRRk.......',
    '......kRRrrddkYYYYkddrrRRk......',
    '......kRrrdddkYooYkdddrrRk......',
    '.....kRRrdddkkYYYYkkdddrrRk.....',
    '.....kRrrddk.kYooYk.kddrrRk.....',
    '....kRRrddk..kYYYYk..kddrrRk....',
    '....kRrrdk...kkddkk...kdrRRk....',
    '...khhkdk.....kddk.....kdkhhk...',
    '...kkkkk....kkdddkk.....kkkkk...',
    '...........kRRr..rRRk...........',
    '..........khhk....khhk..........',
    '..........kkkk....kkkk..........',
  ];

  const DRAGON_B = [
    '................................',
    '.............kh..kh.............',
    '.............khkkhk.............',
    '............kRRRRRRk............',
    '...........kRRrRRrRRk...........',
    '..........kRRrYrrYrRRk..........',
    '..kkkk....kRRrrrrrrRRk....kkkk..',
    '.kRRRRkk..kRrrddddrrRk..kkRRRRk.',
    'kRRWWWwwkkRRrkhhhhkrRRkkwwWWWRRk',
    'kRWWWWwwwkRRrkkYYkkrRRkwwwWWWWRk',
    'kRWWWWwwkRRrrkYYYYkrrRRkwwWWWWRk',
    '.kRRWWwwkRrrrkYooYkrrrRkwwWWRRk.',
    '..kRRWwkRRrddkYYYYkddrRRkwWRRk..',
    '...kkRwkRrrddkYooYkddrrRkwRkk...',
    '.....kkkRRddkkYYYYkkddRRkkk.....',
    '.......kRrrdkkYooYkkdrrRk.......',
    '......kRRrddk.kYYk.kddrRRk......',
    '......kRrrdk..kddk..kdrrRk......',
    '.....khhkdk...kddk...kdkhhk.....',
    '.....kkkkk...kkddkk...kkkkk.....',
    '............kRRddRRk............',
    '...........kRRr..rRRk...........',
    '..........khhk....khhk..........',
    '..........kkkk....kkkk..........',
    '................................',
  ];

  // BOSS 5: THE ALGORITHM BOSS (30x26) — Radiant Golden-Obsidian Core Seraph Monolith
  const ALGO_COLORS = {
    'k': '#14101c',
    'g': '#e8b741',
    'G': '#fff299',
    'b': '#9e6825',
    'n': '#222842',
    'N': '#3b4973',
    'c': '#4ec2d6',
    'C': '#c7fbff',
    'r': '#e34252',
    'w': '#ffffff',
  };

  const ALGO_A = [
    '..............kk..............',
    '.............kGGk.............',
    '.....kk.....kGggGk.....kk.....',
    '....kGGk...kGggggGk...kGGk....',
    '...kGggGk..kggNNggk..kGggGk...',
    '..kGgbbgGkkgNNNNNNgkkGgbbgGk..',
    '.kGgb..bgkkNNNnnNNNkkbg..bgGk.',
    '.kGb....kNNNNnnnnNNNNk....bGk.',
    '.kk....kNNNnnkkkkknNNNk....kk.',
    '......kNNnnkkCCCCkknnNNk......',
    '..kCk.kNNnkCCcwwcCCknNNk.kCk..',
    '.kCCckkNNnkCcwrrwcCknNNkkcCCk.',
    '..kCk.kNNnkCCcwwcCCknNNk.kCk..',
    '......kNNnnkkCCCCkknnNNk......',
    '.......kNNNnnkkkkknNNNk.......',
    '...kk...kNNNNnnnnNNNNk...kk...',
    '..kGGk...kggNNNNNNggk...kGGk..',
    '..kggk....kggGggGggk....kggk..',
    '...kk......kggGGggk......kk...',
    '............kGggGk............',
    '.............kggk.............',
    '......kCk....kbbk....kCk......',
    '.......k......kk......k.......',
    '..............................',
  ];

  const ALGO_B = [
    '.............kGGk.............',
    '............kGggGk............',
    '....kk.....kGggggGk.....kk....',
    '...kGGk....kggNNggk....kGGk...',
    '..kGggGk..kgNNNNNNgk..kGggGk..',
    '.kGgbbgGk.kNNNnnNNNk.kGgbbgGk.',
    '.kGb..bgkkNNNnnnnNNNkkbg..bGk.',
    '.kk....kNNNNnkkkkknNNNk....kk.',
    '......kNNNnnkCCCCknnNNNk......',
    '..kGk.kNNnkCCcwwcCCknNNk.kGk..',
    '.kGGgkkNNnkCcwrrwcCknNNkkgGGk.',
    '..kGk.kNNnkCCcwwcCCknNNk.kGk..',
    '......kNNnnkkCCCCkknnNNk......',
    '.......kNNNnnkkkkknNNNk.......',
    '........kNNNNnnnnNNNNk........',
    '..kCk....kggNNNNNNggk....kCk..',
    '..kck.....kggGggGggk.....kck..',
    '...k.......kggGGggk.......k...',
    '............kGggGk............',
    '.............kggk.............',
    '.....kGGk....kbbk....kGGk.....',
    '......kk......kk......kk......',
    '..............................',
    '..............................',
  ];

  // Crisp UI Icons (1x scale)
  const ICONS = {
    heartFull: {
      c: { k: '#14101c', r: '#d13b46', R: '#ff6e72', w: '#fff2e6', d: '#7a1c2f' },
      m: [
        '.kk...kk.',
        'kRRk.kRRk',
        'kRwRkRRR k'.replace(' ', ''),
        'kRRRRRRrk',
        'kRRRRrrdk',
        '.kRRrrdk.',
        '..krrdk..',
        '...kdk...',
        '....k....',
      ]
    },
    heartEmpty: {
      c: { k: '#14101c', a: '#2b3048', b: '#434b6b' },
      m: [
        '.kk...kk.',
        'kbbk.kbbk',
        'kbaakbaak',
        'kaaaaaaak',
        'kaaaaaaak',
        '.kaaaaak.',
        '..kaaak..',
        '...kak...',
        '....k....',
      ]
    },
    flame: {
      c: { k: '#14101c', r: '#d13b46', o: '#f07829', y: '#ffe066' },
      m: [
        '....k....',
        '...kok...',
        '..koyok..',
        '.koryrok.',
        'kroyyyork',
        'krooyyork',
        'krrroorrk',
        '.krrrrrk.',
        '..kkkkk..',
      ]
    },
    crown: {
      c: { k: '#14101c', g: '#e8b741', G: '#fff299', b: '#9e6825', r: '#d13b46', c: '#52c3d6' },
      m: [
        'k...k...k..',
        'kGk.kGk.kGk',
        'kGgkGGgkGgk',
        'kGgrGcgrGgk',
        'kgggggggggk',
        'kbbbbbbbbbk',
        'kkkkkkkkkkk',
      ]
    },
    soundOn: {
      c: { k: '#14101c', w: '#f6f2e8', g: '#e8b741' },
      m: [
        '....kk....',
        '...kwk.g..',
        '.kkwwk..g.',
        'kwwwwk.g.g',
        'kwwwwk.g.g',
        '.kkwwk..g.',
        '...kwk.g..',
        '....kk....',
      ]
    },
    soundOff: {
      c: { k: '#14101c', a: '#8b9bb4', r: '#e04850' },
      m: [
        '....kk....',
        '...kakr..r',
        '.kkaak.rr.',
        'kaaaak.rr.',
        'kaaaak.rr.',
        '.kkaakr..r',
        '...kak....',
        '....kk....',
      ]
    },
    prune: {
      c: { k: '#14101c', s: '#c0cbdc', g: '#e8b741', r: '#ff6e72' },
      m: [
        'k.......k',
        'ks.....sk',
        '.ks...sk.',
        '..ks.sk..',
        '...ksk...',
        '..kgkgk..',
        '.kgk.kgk.',
        '.kkk.kkk.',
      ]
    },
    hint: {
      c: { k: '#14101c', p: '#f3e7cb', d: '#c9ae7d', c: '#52c3d6' },
      m: [
        '.kkkkkkk.',
        'kpppppppk',
        'kpcppcppk',
        'kpppppppk',
        'kppcccppk',
        'kppdddppk',
        'kdddddpdk',
        '.kkkkkkk.',
      ]
    },
    shield: {
      c: { k: '#14101c', g: '#e8b741', G: '#fff299', b: '#8f5922', f: '#2e5c8a', F: '#52c3d6' },
      m: [
        '..kkkkkkkkkk..',
        '.kGGGGGGGGGGk.',
        'kGgFFFFFFFFgGk',
        'kGgFFGGGGFFgGk',
        'kGgFFGffGFFgGk',
        'kGgffGffGffgGk',
        'kGbffGGGGffbGk',
        '.kGbffffffbGk.',
        '.kGbffffffbGk.',
        '..kGbffffbGk..',
        '...kGbffbGk...',
        '....kGbbGk....',
        '.....kGGk.....',
        '......kk......',
      ]
    },
  };

  function drawHero(ctx, pose, x, y, scale = 2, opts = {}) {
    let m = HERO_IDLE_A;
    let key = 'hero_a';
    if (pose === 'idleB') { m = HERO_IDLE_B; key = 'hero_b'; }
    else if (pose === 'attack') { m = HERO_ATTACK; key = 'hero_atk'; }
    else if (pose === 'victory') { m = HERO_VICTORY; key = 'hero_vic'; }
    draw(ctx, key, m, HERO_COLORS, x, y, scale, opts);
  }

  function drawBoss(ctx, bossId, frame, x, y, scale = 2, opts = {}) {
    const alt = frame % 2 === 1;
    if (bossId === 'slime') {
      draw(ctx, alt ? 'slime_b' : 'slime_a', alt ? SLIME_B : SLIME_A, SLIME_COLORS, x, y, scale, opts);
      // Twin mini-slime duplicates bobbing around the boss!
      if (!opts.noExtras) {
        const bob = alt ? -2 : 1;
        draw(ctx, 'mini_slime', MINI_SLIME, SLIME_COLORS, x - 18, y + 26 + bob, Math.max(1, scale - 0.5), opts);
        draw(ctx, 'mini_slime', MINI_SLIME, SLIME_COLORS, x + 46, y + 28 - bob, Math.max(1, scale - 0.5), opts);
      }
    } else if (bossId === 'specter') {
      draw(ctx, alt ? 'spec_b' : 'spec_a', alt ? SPECTER_B : SPECTER_A, SPECTER_COLORS, x, y, scale, opts);
    } else if (bossId === 'golem') {
      draw(ctx, alt ? 'golem_b' : 'golem_a', alt ? GOLEM_B : GOLEM_A, GOLEM_COLORS, x, y, scale, opts);
    } else if (bossId === 'dragon') {
      draw(ctx, alt ? 'drag_b' : 'drag_a', alt ? DRAGON_B : DRAGON_A, DRAGON_COLORS, x, y, scale, opts);
    } else {
      draw(ctx, alt ? 'algo_b' : 'algo_a', alt ? ALGO_B : ALGO_A, ALGO_COLORS, x, y, scale, opts);
    }
  }

  function drawIcon(ctx, name, x, y, scale = 1, opts = {}) {
    const ic = ICONS[name];
    if (!ic) return;
    draw(ctx, 'ic_' + name, ic.m, ic.c, x, y, scale, opts);
  }

  return { drawHero, drawBoss, drawIcon };
})();
