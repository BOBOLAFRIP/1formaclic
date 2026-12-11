/* 1Formaclic - catalogue des composants
   Partagé par le configurateur (configurateur.html) et la page Lives (lives.html).
   Prix en euros TTC : voir la date du relevé sous le configurateur. */

var PC_DATA = (function () {
  'use strict';

  var CATS = [
    { id: 'cpu',    label: 'Processeur',      required: true },
    { id: 'cooler', label: 'Refroidissement', required: false },
    { id: 'mb',     label: 'Carte mère',      required: true },
    { id: 'ram',    label: 'Mémoire vive',    required: true },
    { id: 'gpu',    label: 'Carte graphique', required: false },
    { id: 'ssd',    label: 'Stockage',        required: true },
    { id: 'psu',    label: 'Alimentation',    required: true },
    { id: 'case',   label: 'Boîtier',         required: true }
  ];

  // Prix relevé chez un revendeur : from(page du relevé, produit). Sans from, le prix est celui d'Amazon.fr du 3 décembre 2026.
  var SHOP_NAMES = { 'amazon.fr': 'Amazon', 'ldlc.com': 'LDLC', 'materiel.net': 'Materiel.net', 'topachat.com': 'TopAchat',
    'grosbill.com': 'Grosbill', 'rueducommerce.fr': 'Rue du Commerce', 'ledenicheur.fr': 'LeDénicheur', 'idealo.fr': 'idealo',
    'pccomponentes.fr': 'PcComponentes', 'cdiscount.com': 'Cdiscount', 'fnac.com': 'Fnac', 'boulanger.com': 'Boulanger' };
  function from(url, p) {
    var host = url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
    p.src = { url: url, name: SHOP_NAMES[host] || host };
    return p;
  }

  // Processeurs : socket, puissance max estimée (W), partie graphique, ventirad fourni
  function cpu(id, brand, name, price, cores, freq, cache, socket, tdp, watts, igpu, boxCooler) {
    return { cat: 'cpu', id: id, brand: brand, name: name, price: price, socket: socket, watts: watts, igpu: igpu, boxCooler: boxCooler,
      specs: [['Cœurs / threads', cores], ['Fréquence', freq], ['Cache', cache], ['Socket', socket], ['TDP', tdp],
              ['Graphique intégré', igpu ? 'Oui' : 'Non'], ['Ventirad fourni', boxCooler ? 'Oui' : 'Non']] };
  }

  var CATALOGUE = [
    cpu('r5-7600',   'AMD',   'Ryzen 5 7600',          198, '6 / 12',  '3,8 à 5,1 GHz', '32 Mo',  'AM5',     '65 W',       88,  true,  true),
    from('https://www.ldlc.com/fiche/PB00622385.html', cpu('r5-9600x',  'AMD',   'Ryzen 5 9600X',         250, '6 / 12',  '3,9 à 5,4 GHz', '32 Mo',  'AM5',     '65 W',       88,  true,  false)),
    from('https://www.ldlc.com/fiche/PB00622381.html', cpu('r7-9700x',  'AMD',   'Ryzen 7 9700X',         360, '8 / 16',  '3,8 à 5,5 GHz', '32 Mo',  'AM5',     '65 W',       88,  true,  false)),
    from('https://www.ldlc.com/fiche/PB00546345.html', cpu('r7-7800x3d','AMD',   'Ryzen 7 7800X3D',       450, '8 / 16',  '4,2 à 5,0 GHz', '96 Mo',  'AM5',     '120 W',      162, true,  false)),
    from('https://www.ldlc.com/fiche/PB00664304.html', cpu('r7-9800x3d','AMD',   'Ryzen 7 9800X3D',       470, '8 / 16',  '4,7 à 5,2 GHz', '96 Mo',  'AM5',     '120 W',      162, true,  false)),
    from('https://www.ldlc.com/fiche/PB00622378.html', cpu('r9-9900x',  'AMD',   'Ryzen 9 9900X',         430, '12 / 24', '4,4 à 5,6 GHz', '64 Mo',  'AM5',     '120 W',      162, true,  false)),
    from('https://www.ldlc.com/fiche/PB00622376.html', cpu('r9-9950x',  'AMD',   'Ryzen 9 9950X',         650, '16 / 32', '4,3 à 5,7 GHz', '64 Mo',  'AM5',     '170 W',      230, true,  false)),
    from('https://www.ldlc.com/fiche/PB00671418.html', cpu('r9-9950x3d','AMD',   'Ryzen 9 9950X3D',       780, '16 / 32', '4,3 à 5,7 GHz', '128 Mo', 'AM5',     '170 W',      230, true,  false)),
    from('https://www.ldlc.com/fiche/PB00587787.html', cpu('i5-14400f', 'Intel', 'Core i5-14400F',        190, '10 / 16', '2,5 à 4,7 GHz', '20 Mo',  'LGA1700', '65 à 148 W', 148, false, true)),
    from('https://www.ldlc.com/fiche/PB00577022.html', cpu('i7-14700k', 'Intel', 'Core i7-14700K',        440, '20 / 28', '3,4 à 5,6 GHz', '33 Mo',  'LGA1700', '125 à 253 W',253, true,  false)),
    from('https://www.ldlc.com/fiche/PB00648125.html', cpu('u5-245k',   'Intel', 'Core Ultra 5 245K',     270, '14 / 14', '4,2 à 5,2 GHz', '24 Mo',  'LGA1851', '125 à 159 W',159, true,  false)),
    cpu('u7-265k',   'Intel', 'Core Ultra 7 265K',     424, '20 / 20', '3,9 à 5,5 GHz', '30 Mo',  'LGA1851', '125 à 250 W',250, true,  false),
    from('https://www.ldlc.com/fiche/PB00648134.html', cpu('u9-285k',   'Intel', 'Core Ultra 9 285K',     720, '24 / 24', '3,7 à 5,7 GHz', '36 Mo',  'LGA1851', '125 à 250 W',250, true,  false)),
    from('https://www.ldlc.com/fiche/PB00672497.html', cpu('r5-7500f',  'AMD',   'Ryzen 5 7500F',         180, '6 / 12',  '3,7 à 5,0 GHz', '32 Mo',  'AM5',     '65 W',       88,  false, true)),
    from('https://www.ldlc.com/fiche/PB00536101.html', cpu('r7-7700',   'AMD',   'Ryzen 7 7700',          370, '8 / 16',  '3,8 à 5,3 GHz', '32 Mo',  'AM5',     '65 W',       88,  true,  true)),
    cpu('r9-7950x3d','AMD',   'Ryzen 9 7950X3D',       695, '16 / 32', '4,2 à 5,7 GHz', '128 Mo', 'AM5',     '120 W',      162, true,  false),
    from('https://www.ldlc.com/fiche/PB00473444.html', cpu('i5-12400f', 'Intel', 'Core i5-12400F',        170, '6 / 12',  '2,5 à 4,4 GHz', '18 Mo',  'LGA1700', '65 à 117 W', 117, false, true)),
    from('https://www.ldlc.com/fiche/PB00577078.html', cpu('i5-14600k', 'Intel', 'Core i5-14600K',        330, '14 / 20', '3,5 à 5,3 GHz', '24 Mo',  'LGA1700', '125 à 181 W',181, true,  false)),
    from('https://www.ldlc.com/fiche/PB00577124.html', cpu('i9-14900k', 'Intel', 'Core i9-14900K',        600, '24 / 32', '3,2 à 6,0 GHz', '36 Mo',  'LGA1700', '125 à 253 W',253, true,  false))
  ];

  // Refroidissement : ventirad (hauteur en mm) ou watercooling AIO (taille du radiateur)
  function air(id, brand, name, price, height, fans) {
    return { cat: 'cooler', id: id, brand: brand, name: name, price: price, kind: 'air', height: height,
      specs: [['Type', 'Ventirad'], ['Hauteur', height + ' mm'], ['Ventilation', fans], ['Sockets', 'AM4, AM5, LGA1700, LGA1851']] };
  }
  function aio(id, brand, name, price, radiator, extra) {
    var fanSize = radiator % 140 === 0 ? 140 : 120;
    return { cat: 'cooler', id: id, brand: brand, name: name, price: price, kind: 'aio', radiator: radiator,
      specs: [['Type', 'Watercooling AIO'], ['Radiateur', radiator + ' mm'], ['Ventilation', (radiator / fanSize) + ' × ' + fanSize + ' mm'], ['Particularité', extra]] };
  }
  CATALOGUE.push(
    air('fz36',    'Arctic',      'Freezer 36',                  27,  159, '2 × 120 mm'),
    from('https://www.ldlc.com/fiche/PB00581740.html', air('pa120se', 'Thermalright','Peerless Assassin 120 SE',    45,  155, '2 × 120 mm, double tour')),
    from('https://www.ldlc.com/fiche/PB00644070.html', air('nhd15g2', 'Noctua',      'NH-D15 G2',                   180, 168, '2 × 140 mm, double tour')),
    from('https://www.ldlc.com/fiche/PB00686432.html', aio('lf3-240', 'Arctic',      'Liquid Freezer III Pro 240',  80,  240, 'Ventilateur de pompe intégré')),
    from('https://www.ldlc.com/fiche/PB00699304.html', aio('lf3-360', 'Arctic',      'Liquid Freezer III Pro 360',  95, 360, 'Ventilateur de pompe intégré')),
    aio('kraken360','NZXT',       'Kraken Plus 360',             152, 360, 'Écran LCD sur la pompe'),
    from('https://www.ldlc.com/fiche/PB00272562.html', air('nhu12a',  'Noctua',      'NH-U12A',                     145, 158, '2 × 120 mm')),
    air('ag400v2', 'DeepCool',    'AG400 ARGB V2',               54,  154, '1 × 120 mm, éclairage ARGB'),
    air('purerock3','be quiet!',  'Pure Rock 3',                 23,  154, '1 × 120 mm, très silencieux'),
    from('https://www.ldlc.com/fiche/PB00696912.html', aio('lf3-280', 'Arctic',      'Liquid Freezer III Pro 280',  90, 280, 'Ventilateur de pompe intégré')),
    from('https://www.ldlc.com/fiche/PB00702772.html', aio('nautilus360','Corsair',  'NAUTILUS 360 RS',             114, 360, 'Ventilateurs RGB'))
  );

  // Cartes mères
  function mb(id, brand, name, price, socket, chipset, format, wifi, mem) {
    mem = mem || 'DDR5';
    return { cat: 'mb', id: id, brand: brand, name: name, price: price, socket: socket, format: format, mem: mem,
      specs: [['Socket', socket], ['Chipset', chipset], ['Format', format], ['Mémoire', mem + (format === 'Mini-ITX' ? ', 2 emplacements' : '')], ['Wi-Fi', wifi]] };
  }
  CATALOGUE.push(
    mb('b650m-prors',  'ASRock',  'B650M Pro RS',                 139, 'AM5',     'B650',  'Micro-ATX', 'Non'),
    mb('b650-gp',      'MSI',     'B650 GAMING PLUS WIFI',        185, 'AM5',     'B650',  'ATX',       'Wi-Fi 6E'),
    from('https://www.ldlc.com/fiche/PB00659304.html', mb('b850-tuf',     'ASUS',    'TUF GAMING B850-PLUS WIFI',    260, 'AM5',     'B850',  'ATX',       'Wi-Fi 7')),
    mb('x870-tomahawk','MSI',     'MAG X870 TOMAHAWK WIFI',       403, 'AM5',     'X870',  'ATX',       'Wi-Fi 7'),
    from('https://www.ldlc.com/fiche/PB00640219.html', mb('x870e-strix',  'ASUS',    'ROG STRIX X870E-E GAMING WIFI',520, 'AM5',     'X870E', 'ATX',       'Wi-Fi 7')),
    mb('b760m-gx',     'Gigabyte','B760M GAMING X AX',            141, 'LGA1700', 'B760',  'Micro-ATX', 'Wi-Fi 6E'),
    from('https://www.ldlc.com/fiche/PB00519600.html', mb('z790-tomahawk','MSI',     'MAG Z790 TOMAHAWK WIFI',       265, 'LGA1700', 'Z790',  'ATX',       'Wi-Fi 6E')),
    from('https://www.ldlc.com/fiche/PB00660282.html', mb('b860-p',       'MSI',     'PRO B860-P WIFI',              200, 'LGA1851', 'B860',  'ATX',       'Wi-Fi 6E')),
    from('https://www.ldlc.com/fiche/PB00648622.html', mb('z890-tuf',     'ASUS',    'TUF GAMING Z890-PLUS WIFI',    300, 'LGA1851', 'Z890',  'ATX',       'Wi-Fi 7')),
    from('https://www.ldlc.com/fiche/PB00696454.html', mb('b850m-p',      'MSI',     'PRO B850M-P WIFI',             185, 'AM5',     'B850',  'Micro-ATX', 'Wi-Fi 7')),
    from('https://www.ldlc.com/fiche/PB00588326.html', mb('b650-eagle',  'Gigabyte','B650 EAGLE AX',                180, 'AM5',     'B650',  'ATX',       'Wi-Fi 6E')),
    from('https://www.ldlc.com/fiche/PB00659302.html', mb('b850-i',       'ASUS',    'ROG STRIX B850-I GAMING WIFI', 300, 'AM5',     'B850',  'Mini-ITX',  'Wi-Fi 7')),
    from('https://www.ldlc.com/fiche/PB00632591.html', mb('x870-elite',   'Gigabyte','X870 AORUS ELITE WIFI7',       350, 'AM5',     'X870',  'ATX',       'Wi-Fi 7')),
    from('https://www.ldlc.com/fiche/PB00582280.html', mb('b760m-a',      'ASUS',    'PRIME B760M-A WIFI',           165, 'LGA1700', 'B760',  'Micro-ATX', 'Wi-Fi 6')),
    from('https://www.ldlc.com/fiche/PB00660875.html', mb('b860-strix',   'ASUS',    'ROG STRIX B860-F GAMING WIFI', 330, 'LGA1851', 'B860',  'ATX',       'Wi-Fi 7')),
    mb('z890-elite',   'Gigabyte','Z890 AORUS ELITE WIFI7',       270, 'LGA1851', 'Z890',  'ATX',       'Wi-Fi 7')
  );

  // Mémoire vive
  function ram(id, brand, name, price, size, kit, speed, cl, rgb, mem) {
    mem = mem || 'DDR5';
    return { cat: 'ram', id: id, brand: brand, name: name, price: price, mem: mem,
      specs: [['Capacité', size + ' (' + kit + ')'], ['Type', mem], ['Fréquence', speed], ['Latence', cl], ['Éclairage RGB', rgb ? 'Oui' : 'Non']] };
  }
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00519264.html', ram('fury-16-5600',   'Kingston','FURY Beast 16 Go DDR5-5600',            400,  '16 Go', '2 × 8 Go',  '5600 MT/s', 'CL36', false)),
    from('https://www.ldlc.com/fiche/PB00692532.html', ram('fury-32-5600',   'Kingston','FURY Beast 32 Go DDR5-5600',            698, '32 Go', '2 × 16 Go', '5600 MT/s', 'CL36', false)),
    ram('veng-32-6000',   'Corsair', 'Vengeance 32 Go DDR5-6000',             636, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL30', false),
    from('https://www.ldlc.com/fiche/PB00548235.html', ram('flare-32-6000',  'G.Skill', 'Flare X5 32 Go DDR5-6000',              866, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL30', false)),
    from('https://www.ldlc.com/fiche/PB00519099.html', ram('trident-32-6000','G.Skill', 'Trident Z5 Neo RGB 32 Go DDR5-6000',    894, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL30', true)),
    ram('veng-64-6000',   'Corsair', 'Vengeance RGB 64 Go DDR5-6000',         1221, '64 Go', '2 × 32 Go', '6000 MT/s', 'CL30', true),
    ram('crucial-32-5600','Crucial', 'Pro 32 Go DDR5-5600',                   599, '32 Go', '2 × 16 Go', '5600 MT/s', 'CL46', false),
    from('https://www.ldlc.com/fiche/PB00645669.html', ram('ripjaws-32-6000','G.Skill', 'Ripjaws S5 32 Go DDR5-6000',            880, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL30', false)),
    from('https://www.ldlc.com/fiche/PB00630878.html', ram('furyrgb-32-6000','Kingston','FURY Beast RGB 32 Go DDR5-6000',        864, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL30', true)),
    from('https://www.ldlc.com/fiche/PB00761530.html', ram('fury-64-5600',   'Kingston','FURY Beast 64 Go DDR5-5600',            1344, '64 Go', '2 × 32 Go', '5600 MT/s', 'CL36', false)),
    ram('trident-64-6400','G.Skill', 'Trident Z5 RGB 64 Go DDR5-6400',        2037, '64 Go', '2 × 32 Go', '6400 MT/s', 'CL32', true)
  );

  // Cartes graphiques : longueur maximale courante selon les modèles, consommation (W)
  function gpu(id, brand, name, price, vram, tbp, length) {
    return { cat: 'gpu', id: id, brand: brand, name: name, price: price, tbp: tbp, length: length,
      specs: [['Mémoire vidéo', vram], ['Consommation', tbp + ' W'], ['Longueur', "jusqu'à " + length + ' mm selon modèle'], ['Sorties', 'HDMI et DisplayPort']] };
  }
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00683652.html', gpu('rtx5060',    'NVIDIA','GeForce RTX 5060',       700,  '8 Go GDDR7',  145, 250)),
    from('https://www.ldlc.com/fiche/PB00705803.html', gpu('rtx5060ti',  'NVIDIA','GeForce RTX 5060 Ti',    1020,  '16 Go GDDR7', 180, 280)),
    from('https://www.ldlc.com/fiche/PB00671172.html', gpu('rtx5070',    'NVIDIA','GeForce RTX 5070',       1120,  '12 Go GDDR7', 250, 300)),
    from('https://www.ldlc.com/fiche/PB00666550.html', gpu('rtx5070ti',  'NVIDIA','GeForce RTX 5070 Ti',    1700,  '16 Go GDDR7', 300, 330)),
    from('https://www.ldlc.com/fiche/PB00753812.html', gpu('rtx5080',    'NVIDIA','GeForce RTX 5080',       2230, '16 Go GDDR7', 360, 340)),
    from('https://www.ldlc.com/fiche/PB00661910.html', gpu('rtx5090',    'NVIDIA','GeForce RTX 5090',       9300, '32 Go GDDR7', 575, 360)),
    from('https://www.ldlc.com/fiche/PB00686779.html', gpu('rx9060xt',   'AMD',   'Radeon RX 9060 XT 16 Go',950,  '16 Go GDDR6', 160, 280)),
    from('https://www.ldlc.com/fiche/PB00671036.html', gpu('rx9070',     'AMD',   'Radeon RX 9070',         1130,  '16 Go GDDR6', 220, 320)),
    from('https://www.ldlc.com/fiche/PB00715126.html', gpu('rx9070xt',   'AMD',   'Radeon RX 9070 XT',      1350,  '16 Go GDDR6', 304, 330)),
    gpu('arcb580',    'Intel', 'Arc B580',               741,  '12 Go GDDR6', 190, 272),
    from('https://www.ldlc.com/fiche/PB00703194.html', gpu('rtx5050',    'NVIDIA','GeForce RTX 5050',       520,  '8 Go GDDR6',  130, 230)),
    gpu('rtx4060',    'NVIDIA','GeForce RTX 4060',       649,  '8 Go GDDR6',  115, 240),
    from('https://www.ldlc.com/fiche/PB00555974.html', gpu('rx7600',     'AMD',   'Radeon RX 7600',         500,  '8 Go GDDR6',  165, 260)),
    from('https://www.ldlc.com/fiche/PB00686780.html', gpu('rx9060xt8',  'AMD',   'Radeon RX 9060 XT 8 Go', 640,  '8 Go GDDR6',  150, 280)),
    from('https://www.ldlc.com/fiche/PB00657520.html', gpu('arcb570',    'Intel', 'Arc B570',               400,  '10 Go GDDR6', 150, 260))
  );

  // Stockage
  function ssd(id, brand, name, price, size, iface, read, format) {
    return { cat: 'ssd', id: id, brand: brand, name: name, price: price,
      specs: [['Capacité', size], ['Format', format || 'M.2 NVMe'], ['Interface', iface], ['Lecture', read]] };
  }
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00630081.html', ssd('nv3-1',      'Kingston', 'NV3 1 To',          190,  '1 To', 'PCIe 4.0', "jusqu'à 6 000 Mo/s")),
    ssd('sn850x-2',   'WD',       'Black SN850X 2 To', 460,'2 To','PCIe 4.0', "jusqu'à 7 300 Mo/s"),
    from('https://www.ldlc.com/fiche/PB00512964.html', ssd('990pro-2',   'Samsung',  '990 PRO 2 To',      600, '2 To', 'PCIe 4.0', "jusqu'à 7 450 Mo/s")),
    from('https://www.ldlc.com/fiche/PB00574041.html', ssd('990pro-4',   'Samsung',  '990 PRO 4 To',      950, '4 To', 'PCIe 4.0', "jusqu'à 7 450 Mo/s")),
    ssd('t705-2',     'Crucial',  'T705 2 To',         459, '2 To', 'PCIe 5.0', "jusqu'à 14 500 Mo/s"),
    from('https://www.ldlc.com/fiche/PB00630082.html', ssd('nv3-2',      'Kingston', 'NV3 2 To',          320, '2 To', 'PCIe 4.0', "jusqu'à 6 000 Mo/s")),
    from('https://www.ldlc.com/fiche/PB00653106.html', ssd('990evop-1',  'Samsung',  '990 EVO Plus 1 To', 240,  '1 To', 'PCIe 4.0', "jusqu'à 7 150 Mo/s")),
    ssd('sn7100-2',   'WD',       'Black SN7100 2 To',  551,'2 To','PCIe 4.0', "jusqu'à 7 250 Mo/s"),
    ssd('renegade-2', 'Kingston', 'FURY Renegade 2 To',667, '2 To', 'PCIe 4.0', "jusqu'à 7 300 Mo/s"),
    from('https://www.ldlc.com/fiche/PB00736398.html', ssd('9100pro-2',  'Samsung',  '9100 PRO 2 To',     494, '2 To', 'PCIe 5.0', "jusqu'à 14 700 Mo/s")),
    from('https://www.ldlc.com/fiche/PB00662805.html', ssd('p310-2',     'Crucial',  'P310 2 To',         360, '2 To', 'PCIe 4.0', "jusqu'à 7 100 Mo/s")),
    ssd('p310-4',     'Crucial',  'P310 4 To',         1000,'4 To', 'PCIe 4.0', "jusqu'à 7 100 Mo/s"),
    ssd('990-2',      'Samsung',  '990 2 To',          381, '2 To', 'PCIe 4.0', "jusqu'à 7 250 Mo/s"),
    ssd('t710-2',     'Crucial',  'T710 2 To',         447, '2 To', 'PCIe 5.0', "jusqu'à 14 500 Mo/s")
  );

  // Alimentations
  function psu(id, brand, name, price, watts, cert, std, cables) {
    return { cat: 'psu', id: id, brand: brand, name: name, price: price, watts: watts, sfx: std === 'SFX',
      specs: [['Puissance', watts + ' W'], ['Certification', cert], ['Câbles', cables || 'Modulaires'], ['Norme', std]] };
  }
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00663403.html', psu('rm750e',    'Corsair',  'RM750e',                 120, 750,  '80 Plus Gold',     'ATX 3.1')),
    from('https://www.ldlc.com/fiche/PB00562324.html', psu('a850gl',    'MSI',      'MAG A850GL PCIE5',       110, 850,  '80 Plus Gold',     'ATX 3.1')),
    from('https://www.ldlc.com/fiche/PB00647652.html', psu('focusgx850','Seasonic', 'FOCUS GX-850',           200, 850,  '80 Plus Gold',     'ATX 3.0')),
    from('https://www.ldlc.com/fiche/PB00656152.html', psu('rm1000x',   'Corsair',  'RM1000x',                200, 1000, '80 Plus Gold',     'ATX 3.1')),
    from('https://www.ldlc.com/fiche/PB00672682.html', psu('rm650e',    'Corsair',  'RM650e',                 100,  650,  '80 Plus Gold',     'ATX 3.1')),
    from('https://www.ldlc.com/fiche/PB00562322.html', psu('a750gl',    'MSI',      'MAG A750GL PCIE5',       120,  750,  '80 Plus Gold',     'ATX 3.0')),
    from('https://www.ldlc.com/fiche/PB00663406.html', psu('rm850e',    'Corsair',  'RM850e',                 135, 850,  '80 Plus Gold',     'ATX 3.1')),
    psu('pp12m-850', 'be quiet!','Pure Power 12 M 850W',   168, 850,  '80 Plus Gold',     'ATX 3.0'),
    from('https://www.ldlc.com/fiche/PB00647654.html', psu('focusgx1000','Seasonic','FOCUS GX-1000',          225, 1000, '80 Plus Gold',     'ATX 3.0')),
    from('https://www.ldlc.com/fiche/PB00709282.html', psu('hx1500i',   'Corsair',  'HX1500i',                335, 1500, '80 Plus Platinum', 'ATX 3.0')),
    from('https://www.ldlc.com/fiche/PB00696817.html', psu('pp13m-650', 'be quiet!','Pure Power 13 M 650W',   110, 650,  '80 Plus Gold',     'ATX 3.1')),
    from('https://www.ldlc.com/fiche/PB00712442.html', psu('dp14-1000', 'be quiet!','Dark Power 14 1000W',    280, 1000, '80 Plus Titanium', 'ATX 3.1'))
  );

  // Boîtiers : formats acceptés, place pour la carte graphique, le ventirad et le radiateur
  // size : 'atx' (moyen tour), 'matx' (cartes Micro-ATX et Mini-ITX) ou 'itx' (Mini-ITX seulement)
  var CASE_SIZES = {
    atx:  { label: 'Moyen tour', formats: ['ATX', 'Micro-ATX', 'Mini-ITX'] },
    matx: { label: 'Compact',    formats: ['Micro-ATX', 'Mini-ITX'] },
    itx:  { label: 'Mini',       formats: ['Mini-ITX'] }
  };
  function box(id, brand, name, price, gpuMax, coolerMax, radMax, look, size) {
    var s = CASE_SIZES[size || 'atx'];
    return { cat: 'case', id: id, brand: brand, name: name, price: price, formats: s.formats, sfxOnly: size === 'itx',
      gpuMax: gpuMax, coolerMax: coolerMax, radMax: radMax,
      specs: [['Format', s.label + ' (' + s.formats.join(', ') + ')'], ['Carte graphique', "jusqu'à " + gpuMax + ' mm'],
              ['Ventirad', "jusqu'à " + coolerMax + ' mm'], ['Radiateur', radMax ? "jusqu'à " + radMax + ' mm' : 'Non'], ['Alimentation', size === 'itx' ? 'SFX uniquement' : 'ATX'], ['Style', look]] };
  }
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00650334.html', box('h5flow',      'NZXT',        'H5 Flow',               80, 365, 165, 280, 'Façade aérée, vitre latérale')),
    box('lancool216',  'Lian Li',     'LANCOOL 216',           88, 392, 180, 360, 'Deux ventilateurs de 160 mm'),
    from('https://www.ldlc.com/fiche/PB00581487.html', box('pb500dx',     'be quiet!',   'Pure Base 500DX',       135, 369, 190, 360, 'Éclairage en façade')),
    from('https://www.ldlc.com/fiche/PB00557872.html', box('north',       'Fractal Design','North',               133, 355, 170, 360, 'Façade en bois')),
    from('https://www.ldlc.com/fiche/PB00750909.html', box('3500x',       'Corsair',     '3500X',                 90, 410, 170, 360, 'Aquarium, deux vitres')),
    from('https://www.ldlc.com/fiche/PB00579920.html', box('h6flow',      'NZXT',        'H6 Flow',               100, 365, 163, 360, 'Aquarium, façade d\'angle')),
    from('https://www.ldlc.com/fiche/PB00607378.html', box('xtproultra',  'Phanteks',    'XT PRO Ultra',          90, 415, 184, 360, 'Façade aérée, quatre ventilateurs')),
    box('o11evo',      'Lian Li',     'O11 Dynamic EVO',       148, 426, 167, 360, 'Aquarium, configuration inversable'),
    box('air903max',   'Montech',     'AIR 903 MAX',           133, 400, 180, 360, 'Façade aérée, ventilateurs de 140 mm'),
    from('https://www.ldlc.com/fiche/PB00630719.html', box('a3matx',      'Lian Li',     'A3-mATX',               100,  415, 165, 360, 'Compact, vitre latérale', 'matx')),
    from('https://www.ldlc.com/fiche/PB00669910.html', box('frame4000d',  'Corsair',     'FRAME 4000D',           100,  430, 170, 360, 'Façade aérée, rails de ventilation réglables')),
    from('https://www.ldlc.com/fiche/PB00744769.html', box('o11visionm',  'Lian Li',     'O11 Vision-M',          75,  410, 162, 360, 'Aquarium, double chambre', 'matx')),
    box('terra',       'Fractal Design','Terra',               234, 322, 77,  120, 'Petit format en aluminium et bois', 'itx')
  );


  /* NOUVEAUX PRODUITS (relevé du 11 décembre 2026) */

  // Processeurs ajoutés
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00656404.html', cpu('r5-5500', 'AMD', 'Ryzen 5 5500', 120, '6 / 12', '3,6 à 4,2 GHz', '16 Mo', 'AM4', '65 W', 88, false, false)),
    from('https://www.ldlc.com/fiche/PB00696914.html', cpu('r5-5600', 'AMD', 'Ryzen 5 5600', 125, '6 / 12', '3,5 à 4,4 GHz', '32 Mo', 'AM4', '65 W', 88, false, false)),
    from('https://www.ldlc.com/fiche/PB00387517.html', cpu('r5-5600x', 'AMD', 'Ryzen 5 5600X', 188, '6 / 12', '3,7 à 4,6 GHz', '32 Mo', 'AM4', '65 W', 88, false, true)),
    from('https://www.ldlc.com/fiche/PB00760169.html', cpu('r5-5600xt', 'AMD', 'Ryzen 5 5600XT', 190, '6 / 12', '3,7 à 4,7 GHz', '32 Mo', 'AM4', '65 W', 88, false, true)),
    from('https://www.ldlc.com/fiche/PB00712942.html', cpu('r7-5700x', 'AMD', 'Ryzen 7 5700X', 200, '8 / 16', '3,4 à 4,6 GHz', '32 Mo', 'AM4', '65 W', 88, false, false)),
    from('https://www.ldlc.com/fiche/PB00452970.html', cpu('r7-5700g', 'AMD', 'Ryzen 7 5700G', 250, '8 / 16', '3,8 à 4,6 GHz', '16 Mo', 'AM4', '65 W', 88, true, true)),
    from('https://www.ldlc.com/fiche/PB00745911.html', cpu('r7-5800x3d', 'AMD', 'Ryzen 7 5800X3D', 400, '8 / 16', '3,4 à 4,5 GHz', '96 Mo', 'AM4', '105 W', 142, false, false)),
    from('https://www.ldlc.com/fiche/PB00588191.html', cpu('r5-8500g', 'AMD', 'Ryzen 5 8500G', 185, '6 / 12', '3,5 à 5,0 GHz', '16 Mo', 'AM5', '65 W', 88, true, true)),
    from('https://www.ldlc.com/fiche/PB00588190.html', cpu('r5-8600g', 'AMD', 'Ryzen 5 8600G', 230, '6 / 12', '4,3 à 5,0 GHz', '16 Mo', 'AM5', '65 W', 88, true, true)),
    from('https://www.ldlc.com/fiche/PB00718975.html', cpu('r7-8700g', 'AMD', 'Ryzen 7 8700G', 330, '8 / 16', '4,2 à 5,1 GHz', '16 Mo', 'AM5', '65 W', 88, true, false)),
    from('https://www.ldlc.com/fiche/PB00663741.html', cpu('r5-9600', 'AMD', 'Ryzen 5 9600', 260, '6 / 12', '3,8 à 5,2 GHz', '32 Mo', 'AM5', '65 W', 88, true, true)),
    from('https://www.ldlc.com/fiche/PB00515316.html', cpu('r5-7600x', 'AMD', 'Ryzen 5 7600X', 260, '6 / 12', '4,7 à 5,3 GHz', '32 Mo', 'AM5', '105 W', 142, true, false)),
    from('https://www.ldlc.com/fiche/PB00516610.html', cpu('r7-7700x', 'AMD', 'Ryzen 7 7700X', 350, '8 / 16', '4,5 à 5,4 GHz', '32 Mo', 'AM5', '105 W', 142, true, false)),
    from('https://www.ldlc.com/fiche/PB00516611.html', cpu('r9-7900x', 'AMD', 'Ryzen 9 7900X', 440, '12 / 24', '4,7 à 5,6 GHz', '64 Mo', 'AM5', '170 W', 230, true, false)),
    from('https://www.ldlc.com/fiche/PB00671165.html', cpu('r9-9900x3d', 'AMD', 'Ryzen 9 9900X3D', 660, '12 / 24', '4,4 à 5,5 GHz', '128 Mo', 'AM5', '120 W', 162, true, false)),
    from('https://www.ldlc.com/fiche/PB00587862.html', cpu('i3-14100f', 'Intel', 'Core i3-14100F', 115, '4 / 8', '3,5 à 4,7 GHz', '12 Mo', 'LGA1700', '58 à 110 W', 110, false, true)),
    from('https://www.ldlc.com/fiche/PB00464927.html', cpu('i5-12600k', 'Intel', 'Core i5-12600K', 250, '10 / 16', '3,7 à 4,9 GHz', '20 Mo', 'LGA1700', '125 à 150 W', 150, true, false)),
    from('https://www.ldlc.com/fiche/PB00736222.html', cpu('i5-14600kf', 'Intel', 'Core i5-14600KF', 280, '14 / 20', '3,5 à 5,3 GHz', '24 Mo', 'LGA1700', '125 à 181 W', 181, false, false)),
    from('https://www.ldlc.com/fiche/PB00737180.html', cpu('i7-14700f', 'Intel', 'Core i7-14700F', 350, '20 / 28', '2,1 à 5,4 GHz', '33 Mo', 'LGA1700', '65 à 219 W', 219, false, false)),
    from('https://www.ldlc.com/fiche/PB00728598.html', cpu('i7-14700kf', 'Intel', 'Core i7-14700KF', 400, '20 / 28', '3,4 à 5,6 GHz', '33 Mo', 'LGA1700', '125 à 253 W', 253, false, false)),
    from('https://www.ldlc.com/fiche/PB00765444.html', cpu('i9-14900kf', 'Intel', 'Core i9-14900KF', 550, '24 / 32', '3,2 à 6,0 GHz', '36 Mo', 'LGA1700', '125 à 253 W', 253, false, false)),
    from('https://www.ldlc.com/fiche/PB00711674.html', cpu('u5-225', 'Intel', 'Core Ultra 5 225', 210, '10 / 10', '3,3 à 4,9 GHz', '20 Mo', 'LGA1851', '65 à 121 W', 121, true, false)),
    from('https://www.ldlc.com/fiche/PB00660276.html', cpu('u5-225f', 'Intel', 'Core Ultra 5 225F', 200, '10 / 10', '3,3 à 4,9 GHz', '20 Mo', 'LGA1851', '65 à 121 W', 121, false, true)),
    from('https://www.ldlc.com/fiche/PB00650014.html', cpu('u7-265kf', 'Intel', 'Core Ultra 7 265KF', 350, '20 / 20', '3,9 à 5,5 GHz', '30 Mo', 'LGA1851', '125 à 250 W', 250, false, false)),
    from('https://www.ldlc.com/fiche/PB00660278.html', cpu('u7-265f', 'Intel', 'Core Ultra 7 265F', 430, '20 / 20', '2,4 à 5,3 GHz', '30 Mo', 'LGA1851', '65 à 182 W', 182, false, true)),
    from('https://www.ldlc.com/fiche/PB00660280.html', cpu('u9-285', 'Intel', 'Core Ultra 9 285', 740, '24 / 24', '2,5 à 5,6 GHz', '36 Mo', 'LGA1851', '65 à 182 W', 182, true, true))
  );

  // Cartes mères AM4 et LGA1700 en DDR4
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00357333.html', mb('a520m-hdv', 'ASRock', 'A520M-HDV', 65, 'AM4', 'A520', 'Micro-ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00383500.html', mb('a520m-a-pro', 'MSI', 'A520M-A PRO', 67, 'AM4', 'A520', 'Micro-ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00569529.html', mb('b550m-k-argb', 'ASUS', 'PRIME B550M-K ARGB', 95, 'AM4', 'B550', 'Micro-ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00697450.html', mb('b550m-ds3h-r2', 'Gigabyte', 'B550M DS3H R2', 105, 'AM4', 'B550', 'Micro-ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00747993.html', mb('pro-b550m-p', 'MSI', 'PRO B550M-P', 110, 'AM4', 'B550', 'Micro-ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00691313.html', mb('b550m-gx-wifi6', 'Gigabyte', 'B550M GAMING X WIFI6', 130, 'AM4', 'B550', 'Micro-ATX', 'Wi-Fi 6', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00346492.html', mb('prime-b550-plus', 'ASUS', 'PRIME B550-PLUS', 120, 'AM4', 'B550', 'ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00346166.html', mb('tuf-b550-plus', 'ASUS', 'TUF GAMING B550-PLUS', 125, 'AM4', 'B550', 'ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00748053.html', mb('msi-b550-gaming', 'MSI', 'B550 GAMING', 130, 'AM4', 'B550', 'ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00762790.html', mb('pro-b550-s-wifi6e', 'MSI', 'PRO B550-S WIFI6E', 145, 'AM4', 'B550', 'ATX', 'Wi-Fi 6E', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00486410.html', mb('tuf-b550-plus-wifi2', 'ASUS', 'TUF GAMING B550-PLUS WIFI II', 160, 'AM4', 'B550', 'ATX', 'Wi-Fi 6', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00755455.html', mb('b550x-gaming-wifi7', 'Gigabyte', 'B550 X GAMING WIFI7', 175, 'AM4', 'B550', 'ATX', 'Wi-Fi 7', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00474551.html', mb('strix-b550-f-wifi2', 'ASUS', 'ROG STRIX B550-F GAMING (WI-FI) II', 190, 'AM4', 'B550', 'ATX', 'Wi-Fi 6', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00536771.html', mb('b760m-ds3h-d4', 'Gigabyte', 'B760M DS3H DDR4', 120, 'LGA1700', 'B760', 'Micro-ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00537254.html', mb('pro-b760m-p-d4', 'MSI', 'PRO B760M-P DDR4', 120, 'LGA1700', 'B760', 'Micro-ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00669642.html', mb('b760m-gp-wifi-d4', 'Gigabyte', 'B760M GAMING PLUS WIFI DDR4', 130, 'LGA1700', 'B760', 'Micro-ATX', 'Wi-Fi 6', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00536056.html', mb('prime-b760-plus-d4', 'ASUS', 'PRIME B760-PLUS D4', 140, 'LGA1700', 'B760', 'ATX', 'Non', 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00536078.html', mb('prime-b760m-a-wifi-d4', 'ASUS', 'PRIME B760M-A WIFI D4', 155, 'LGA1700', 'B760', 'Micro-ATX', 'Wi-Fi 6', 'DDR4'))
  );

  // Mémoire DDR4
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00278892.html', ram('aegis-16-3200', 'G.Skill', 'Aegis 16 Go DDR4-3200', 175, '16 Go', '2 × 8 Go', '3200 MT/s', 'CL16', false, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00194889.html', ram('ripjawsv-16-3200', 'G.Skill', 'Ripjaws V 16 Go DDR4-3200', 186, '16 Go', '2 × 8 Go', '3200 MT/s', 'CL16', false, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00222334.html', ram('tridentz-rgb-16-3200', 'G.Skill', 'Trident Z RGB 16 Go DDR4-3200', 206, '16 Go', '2 × 8 Go', '3200 MT/s', 'CL16', true, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00271618.html', ram('lpx-16-3200', 'Corsair', 'Vengeance LPX 16 Go DDR4-3200', 218, '16 Go', '2 × 8 Go', '3200 MT/s', 'CL16', false, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00457646.html', ram('vengeance-rgb-rs-16-3200', 'Corsair', 'Vengeance RGB RS 16 Go DDR4-3200', 235, '16 Go', '2 × 8 Go', '3200 MT/s', 'CL16', true, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00447676.html', ram('fury-beast-16-3200', 'Kingston', 'FURY Beast 16 Go DDR4-3200', 260, '16 Go', '2 × 8 Go', '3200 MT/s', 'CL16', false, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00278888.html', ram('ripjawsv-16-3600', 'G.Skill', 'Ripjaws V 16 Go DDR4-3600', 193, '16 Go', '2 × 8 Go', '3600 MT/s', 'CL16', false, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00278893.html', ram('aegis-32-3200', 'G.Skill', 'Aegis 32 Go DDR4-3200', 325, '32 Go', '2 × 16 Go', '3200 MT/s', 'CL16', false, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00271616.html', ram('lpx-32-3200', 'Corsair', 'Vengeance LPX 32 Go DDR4-3200', 378, '32 Go', '2 × 16 Go', '3200 MT/s', 'CL16', false, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00447677.html', ram('fury-beast-32-3200', 'Kingston', 'FURY Beast 32 Go DDR4-3200', 450, '32 Go', '2 × 16 Go', '3200 MT/s', 'CL16', false, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00278896.html', ram('ripjawsv-32-3600', 'G.Skill', 'Ripjaws V 32 Go DDR4-3600', 330, '32 Go', '2 × 16 Go', '3600 MT/s', 'CL18', false, 'DDR4')),
    from('https://www.ldlc.com/fiche/PB00278844.html', ram('tridentz-rgb-32-3600', 'G.Skill', 'Trident Z RGB 32 Go DDR4-3600', 350, '32 Go', '2 × 16 Go', '3600 MT/s', 'CL18', true, 'DDR4'))
  );

  // Cartes mères DDR5
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00705582.html', mb('a620am-hvs', 'ASRock', 'A620AM-HVS', 85, 'AM5', 'A620', 'Micro-ATX', 'Non', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00697308.html', mb('a620am-prorswifi', 'ASRock', 'A620AM PRO RS WIFI', 135, 'AM5', 'A620', 'Micro-ATX', 'Wi-Fi 6E', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00663113.html', mb('b650m-gamingpluswifi', 'Gigabyte', 'B650M GAMING PLUS WIFI', 155, 'AM5', 'B650', 'Micro-ATX', 'Wi-Fi 6', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00520904.html', mb('tuf-b650-pluswifi', 'ASUS', 'TUF GAMING B650-PLUS WIFI', 185, 'AM5', 'B650', 'ATX', 'Wi-Fi 6', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00665925.html', mb('b650e-maxgamingwifi', 'ASUS', 'B650E MAX GAMING WIFI', 165, 'AM5', 'B650E', 'ATX', 'Wi-Fi 6E', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00696917.html', mb('pro-b850-swifi6e', 'MSI', 'PRO B850-S WIFI6E', 160, 'AM5', 'B850', 'ATX', 'Wi-Fi 6E', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00696453.html', mb('b850m-gamingplus-wifi6e', 'MSI', 'B850M GAMING PLUS WIFI6E', 165, 'AM5', 'B850', 'Micro-ATX', 'Wi-Fi 6E', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00660692.html', mb('b850-eaglewifi6e', 'Gigabyte', 'B850 EAGLE WIFI6E', 190, 'AM5', 'B850', 'ATX', 'Wi-Fi 6E', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00678147.html', mb('tuf-b850-ewifi', 'ASUS', 'TUF GAMING B850-E WIFI', 220, 'AM5', 'B850', 'ATX', 'Wi-Fi 6E', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00659177.html', mb('b850-gamingpluswifi', 'MSI', 'B850 GAMING PLUS WIFI', 230, 'AM5', 'B850', 'ATX', 'Wi-Fi 7', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00760789.html', mb('b850i-lightningwifi', 'ASRock', 'B850I Lightning WiFi', 244, 'AM5', 'B850', 'Mini-ITX', 'Wi-Fi 6E', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00633568.html', mb('tuf-x870-pluswifi', 'ASUS', 'TUF GAMING X870-PLUS WIFI', 320, 'AM5', 'X870', 'ATX', 'Wi-Fi 7', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00644012.html', mb('proart-x870e-creator', 'ASUS', 'ProArt X870E-CREATOR WIFI', 550, 'AM5', 'X870E', 'ATX', 'Wi-Fi 7', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00589155.html', mb('b760m-gamingpluswifi', 'MSI', 'B760M GAMING PLUS WIFI', 170, 'LGA1700', 'B760', 'Micro-ATX', 'Wi-Fi 6E', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00519417.html', mb('pro-z790-pwifi', 'MSI', 'PRO Z790-P WIFI', 230, 'LGA1700', 'Z790', 'ATX', 'Wi-Fi 6E', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00760188.html', mb('b860m-proawifi', 'ASRock', 'B860M Pro-A WiFi', 160, 'LGA1851', 'B860', 'Micro-ATX', 'Wi-Fi 6E', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00648591.html', mb('prime-z890-pwifi', 'ASUS', 'PRIME Z890-P WIFI', 270, 'LGA1851', 'Z890', 'ATX', 'Wi-Fi 7', 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00655365.html', mb('mpg-z890i-edgetiwifi', 'MSI', 'MPG Z890I EDGE TI WIFI', 400, 'LGA1851', 'Z890', 'Mini-ITX', 'Wi-Fi 7', 'DDR5'))
  );

  // Mémoire DDR5
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00720778.html', ram('veng-16-5200', 'Corsair', 'Vengeance 16 Go DDR5-5200', 364, '16 Go', '2 × 8 Go', '5200 MT/s', 'CL40', false, 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00718536.html', ram('flarex5-16-6000', 'G.Skill', 'Flare X5 16 Go DDR5-6000', 364, '16 Go', '2 × 8 Go', '6000 MT/s', 'CL30', false, 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00541362.html', ram('furybeast-rgb-16-5600', 'Kingston', 'FURY Beast RGB 16 Go DDR5-5600', 400, '16 Go', '2 × 8 Go', '5600 MT/s', 'CL36', true, 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00645487.html', ram('furybeast-32-6000', 'Kingston', 'FURY Beast 32 Go DDR5-6000', 787, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL36', false, 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00648119.html', ram('ripjawsm5neo-32-6000', 'G.Skill', 'Ripjaws M5 Neo RGB 32 Go DDR5-6000', 696, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL36', true, 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00668641.html', ram('ripjawsm5rgb-48-5200', 'G.Skill', 'Ripjaws M5 RGB 48 Go DDR5-5200', 952, '48 Go', '2 × 24 Go', '5200 MT/s', 'CL40', true, 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00707522.html', ram('tz5rgb-48-6400', 'G.Skill', 'Trident Z5 RGB 48 Go DDR5-6400', 1332, '48 Go', '2 × 24 Go', '6400 MT/s', 'CL30', true, 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00665066.html', ram('flarex5-64-5200', 'G.Skill', 'Flare X5 64 Go DDR5-5200', 1240, '64 Go', '2 × 32 Go', '5200 MT/s', 'CL40', false, 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00669811.html', ram('aegis5-64-6000', 'G.Skill', 'Aegis 5 64 Go DDR5-6000', 1300, '64 Go', '2 × 32 Go', '6000 MT/s', 'CL36', false, 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00545880.html', ram('veng-96-5600', 'Corsair', 'Vengeance 96 Go DDR5-5600', 1690, '96 Go', '2 × 48 Go', '5600 MT/s', 'CL40', false, 'DDR5')),
    from('https://www.ldlc.com/fiche/PB00545894.html', ram('vengrgb-96-5200', 'Corsair', 'Vengeance RGB 96 Go DDR5-5200', 1724, '96 Go', '2 × 48 Go', '5200 MT/s', 'CL38', true, 'DDR5'))
  );

  // Refroidissement
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00744012.html', air('ax120-refinedse-argb', 'Thermalright', 'Assassin X 120 Refined SE ARGB', 20, 148, '1 × 120 mm ARGB, tour simple')),
    from('https://www.ldlc.com/fiche/PB00606900.html', air('freezer36-argb', 'Arctic', 'Freezer 36 A-RGB', 45, 159, '2 × 120 mm A-RGB push-pull, tour simple')),
    from('https://www.ldlc.com/fiche/PB00744007.html', air('pa140se', 'Thermalright', 'Peerless Assassin 140 SE', 50, 158, '1 × 140 mm + 1 × 120 mm, double tour')),
    from('https://www.ldlc.com/fiche/PB00672815.html', air('purerockpro3', 'be quiet!', 'Pure Rock Pro 3', 50, 155, '2 × 120 mm, double tour')),
    from('https://www.ldlc.com/fiche/PB00581811.html', air('phantomspirit120', 'Thermalright', 'Phantom Spirit 120', 65, 157, '2 × 120 mm, double tour')),
    from('https://www.ldlc.com/fiche/PB00433276.html', air('nhu12s-redux', 'Noctua', 'NH-U12S Redux', 67, 158, '1 × 120 mm, tour simple')),
    from('https://www.ldlc.com/fiche/PB00623910.html', air('darkrock5', 'be quiet!', 'Dark Rock 5', 70, 161, '1 × 120 mm, tour simple')),
    from('https://www.ldlc.com/fiche/PB00741928.html', air('darkrockpro6', 'be quiet!', 'Dark Rock Pro 6', 110, 169, '1 × 135 mm + 1 × 120 mm, tour simple')),
    from('https://www.ldlc.com/fiche/PB00627313.html', aio('aquaelite240v3', 'Thermalright', 'Aqua Elite 240 V3 Blanc', 65, 240, 'Ventilateurs ARGB, version blanche')),
    from('https://www.ldlc.com/fiche/PB00655315.html', aio('coreliquid-a13-240', 'MSI', 'MAG CORELIQUID A13 240', 80, 240, 'Ventilateurs ARGB à pales annulaires')),
    from('https://www.ldlc.com/fiche/PB00708302.html', aio('pureloop3-240', 'be quiet!', 'Pure Loop 3 240', 85, 240, 'Silencieux, remplissable, sans RGB')),
    from('https://www.ldlc.com/fiche/PB00650674.html', aio('frozeninfinity360', 'Thermalright', 'Frozen Infinity 360', 100, 360, 'Ventilateurs ARGB effet infini')),
    from('https://www.ldlc.com/fiche/PB00699318.html', aio('kraken-plus-240', 'NZXT', 'Kraken Plus 240 RGB', 129, 240, 'Écran LCD 1,54" sur la pompe')),
    from('https://www.ldlc.com/fiche/PB00661515.html', aio('warframe420', 'Thermalright', 'Frozen Warframe 420 ARGB Blanc', 135, 420, 'Écran LCD 2,4" sur la pompe')),
    from('https://www.ldlc.com/fiche/PB00628383.html', aio('coreliquid-i360', 'MSI', 'MAG CORELIQUID I360', 136, 360, 'Pompe effet miroir infini, ARGB')),
    from('https://www.ldlc.com/fiche/PB00701446.html', aio('kraken-elite-280', 'NZXT', 'Kraken Elite 280 RGB', 200, 280, 'Écran LCD 2,72" sur la pompe'))
  );

  // Alimentations
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00656151.html', psu('rm850x', 'Corsair', 'RM850x (2024)', 165, 850, 'Cybenetics Gold', 'ATX 3.1', 'Modulaires')),
    from('https://www.ldlc.com/fiche/PB00580851.html', psu('cx650', 'Corsair', 'CX650 (2023)', 80, 650, '80 Plus Bronze', 'ATX 2.x', 'Non modulaires')),
    from('https://www.ldlc.com/fiche/PB00696819.html', psu('purepower13m750', 'be quiet!', 'Pure Power 13 M 750W', 120, 750, '80 Plus Gold', 'ATX 3.1', 'Modulaires')),
    from('https://www.ldlc.com/fiche/PB00696824.html', psu('purepower13m1000', 'be quiet!', 'Pure Power 13 M 1000W', 170, 1000, '80 Plus Gold', 'ATX 3.1', 'Modulaires')),
    from('https://www.ldlc.com/fiche/PB00730990.html', psu('purepower13m1200', 'be quiet!', 'Pure Power 13 M 1200W', 160, 1200, '80 Plus Gold', 'ATX 3.1', 'Modulaires')),
    from('https://www.ldlc.com/fiche/PB00686561.html', psu('systempower11650', 'be quiet!', 'System Power 11 650W', 70, 650, '80 Plus Bronze', 'ATX 3.1', 'Non modulaires')),
    from('https://www.ldlc.com/fiche/PB00460057.html', psu('maga650bn', 'MSI', 'MAG A650BN', 60, 650, '80 Plus Bronze', 'ATX 2.x', 'Non modulaires')),
    from('https://www.ldlc.com/fiche/PB00718965.html', psu('maga1000gl', 'MSI', 'MAG A1000GL PCIE5', 190, 1000, '80 Plus Gold', 'ATX 3.1', 'Modulaires')),
    from('https://www.ldlc.com/fiche/PB00711727.html', psu('mwegold750v3', 'Cooler Master', 'MWE Gold 750 V3', 80, 750, '80 Plus Gold', 'ATX 3.1', 'Non modulaires')),
    from('https://www.ldlc.com/fiche/PB00697440.html', psu('mwegold850v3', 'Cooler Master', 'MWE Gold 850 V3 Full Modular', 117, 850, '80 Plus Gold', 'ATX 3.1', 'Modulaires')),
    from('https://www.ldlc.com/fiche/PB00744797.html', psu('vsfxgold750', 'Cooler Master', 'V SFX Gold 750', 160, 750, '80 Plus Gold', 'SFX', 'Modulaires')),
    from('https://www.ldlc.com/fiche/PB00711728.html', psu('vsfxgold850', 'Cooler Master', 'V SFX Gold 850', 170, 850, '80 Plus Gold', 'SFX', 'Modulaires'))
  );

  // Boîtiers
  CATALOGUE.push(
    from('https://www.ldlc.com/fiche/PB00562988.html', box('3000dairflow', 'Corsair', '3000D Airflow', 80, 360, 170, 360, 'Façade mesh, petit prix', 'atx')),
    from('https://www.ldlc.com/fiche/PB00519438.html', box('popair', 'Fractal Design', 'Pop Air', 100, 405, 170, 280, 'Façade nid d\'abeille, panneau plein', 'atx')),
    from('https://www.ldlc.com/fiche/PB00624371.html', box('h7flow', 'NZXT', 'H7 Flow (2024)', 100, 410, 185, 420, 'Sobre, façade perforée, grand volume', 'atx')),
    from('https://www.ldlc.com/fiche/PB00609723.html', box('antecc3', 'Antec', 'C3 ARGB', 100, 415, 160, 360, 'Vitré panoramique, 4 ventilateurs ARGB', 'atx')),
    from('https://www.ldlc.com/fiche/PB00651657.html', box('lancool207', 'Lian Li', 'LANCOOL 207', 90, 375, 180, 360, 'Façade mesh, 4 ventilateurs fournis', 'atx')),
    from('https://www.ldlc.com/fiche/PB00698561.html', box('lancool217', 'Lian Li', 'LANCOOL 217', 140, 380, 180, 360, 'Façade mesh, touches bois, 5 ventilateurs', 'atx')),
    from('https://www.ldlc.com/fiche/PB00710741.html', box('vectorv100r', 'Lian Li', 'Vector V100R', 80, 420, 178, 360, 'Vitré, 4 ventilateurs fournis', 'atx')),
    from('https://www.ldlc.com/fiche/PB00711021.html', box('o11dminiv2flow', 'Lian Li', 'O11 Dynamic Mini V2 Flow', 110, 400, 160, 360, 'Aquarium compact, 5 ventilateurs', 'atx')),
    from('https://www.ldlc.com/fiche/PB00597765.html', box('northxl', 'Fractal Design', 'North XL', 190, 413, 185, 420, 'Grand format, façade bois', 'atx')),
    from('https://www.ldlc.com/fiche/PB00711269.html', box('xtv3', 'Phanteks', 'XT V3', 70, 430, 175, 360, 'Aquarium compact, petit prix', 'matx')),
    from('https://www.ldlc.com/fiche/PB00608429.html', box('d31std', 'Jonsbo', 'D31 STD', 65, 330, 168, 360, 'Compact vitré, alimentation à l\'avant', 'matx')),
    from('https://www.ldlc.com/fiche/PB00560861.html', box('2000dairflow', 'Corsair', '2000D RGB Airflow', 123, 365, 165, 360, 'Mini-ITX tout mesh, alimentation SFX', 'itx'))
  );

  // Cartes graphiques ajoutées (prix : modèle le moins cher de la puce)
  CATALOGUE.push(
    from('https://www.ldlc.com/recherche/rtx%205060%20ti%208go/', gpu('rtx5060ti8', 'NVIDIA', 'GeForce RTX 5060 Ti 8 Go', 760, '8 Go GDDR7', 180, 280)),
    from('https://www.ldlc.com/recherche/rtx%203050/', gpu('rtx3050-6', 'NVIDIA', 'GeForce RTX 3050 6 Go', 325, '6 Go GDDR6', 70, 210)),
    from('https://www.ldlc.com/recherche/rtx%203050/', gpu('rtx3050-8', 'NVIDIA', 'GeForce RTX 3050 8 Go', 420, '8 Go GDDR6', 130, 220)),
    from('https://www.ldlc.com/recherche/rtx%203060/', gpu('rtx3060', 'NVIDIA', 'GeForce RTX 3060 12 Go', 580, '12 Go GDDR6', 170, 285)),
    from('https://www.topachat.com/pages/produits_cat_est_micro_puis_rubrique_est_wgfx_pcie.html', gpu('gt1030', 'NVIDIA', 'GeForce GT 1030', 130, '2 Go DDR4', 20, 180)),
    from('https://www.topachat.com/pages/produits_cat_est_micro_puis_rubrique_est_wgfx_pcie.html', gpu('rx9070gre', 'AMD', 'Radeon RX 9070 GRE', 970, '12 Go GDDR6', 220, 305)),
    from('https://www.ldlc.com/recherche/r9700/', gpu('r9700', 'AMD', 'Radeon AI PRO R9700', 2800, '32 Go GDDR6', 300, 300))
  );

  // Stockage ajouté
  CATALOGUE.push(
    from('https://www.ldlc.com/recherche/990%20evo%20plus/', ssd('990evop-2', 'Samsung', '990 EVO Plus 2 To', 400, '2 To', 'PCIe 4.0', "jusqu'à 7 250 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/990%20evo%20plus/', ssd('990evop-4', 'Samsung', '990 EVO Plus 4 To', 700, '4 To', 'PCIe 4.0', "jusqu'à 7 250 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/990%20pro/', ssd('990pro-1', 'Samsung', '990 PRO 1 To', 270, '1 To', 'PCIe 4.0', "jusqu'à 7 450 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/9100%20pro/', ssd('9100pro-1', 'Samsung', '9100 PRO 1 To', 240, '1 To', 'PCIe 5.0', "jusqu'à 14 700 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/sn5000/', ssd('sn5000-4', 'WD', 'Blue SN5000 4 To', 780, '4 To', 'PCIe 4.0', "jusqu'à 5 500 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/nv3/', ssd('nv3-500', 'Kingston', 'NV3 500 Go', 130, '500 Go', 'PCIe 4.0', "jusqu'à 5 000 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/kc3000/', ssd('kc3000-512', 'Kingston', 'KC3000 512 Go', 220, '512 Go', 'PCIe 4.0', "jusqu'à 7 000 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/kc3000/', ssd('kc3000-1', 'Kingston', 'KC3000 1 To', 280, '1 To', 'PCIe 4.0', "jusqu'à 7 000 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/kc3000/', ssd('kc3000-2', 'Kingston', 'KC3000 2 To', 450, '2 To', 'PCIe 4.0', "jusqu'à 7 000 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/crucial%20ssd/', ssd('p510-1', 'Crucial', 'P510 1 To', 270, '1 To', 'PCIe 5.0', "jusqu'à 11 000 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/crucial%20ssd/', ssd('t705-1', 'Crucial', 'T705 1 To', 280, '1 To', 'PCIe 5.0', "jusqu'à 13 600 Mo/s", 'M.2 NVMe')),
    from('https://www.ldlc.com/recherche/870%20evo/', ssd('870evo-500', 'Samsung', '870 EVO 500 Go', 220, '500 Go', 'SATA III', "jusqu'à 560 Mo/s", 'SATA 2,5 pouces')),
    from('https://www.ldlc.com/recherche/870%20evo/', ssd('870evo-1', 'Samsung', '870 EVO 1 To', 400, '1 To', 'SATA III', "jusqu'à 560 Mo/s", 'SATA 2,5 pouces')),
    from('https://www.ldlc.com/recherche/crucial%20ssd/', ssd('bx500-2', 'Crucial', 'BX500 2 To', 270, '2 To', 'SATA III', "jusqu'à 540 Mo/s", 'SATA 2,5 pouces')),
    from('https://www.ldlc.com/recherche/barracuda/', ssd('barracuda-2', 'Seagate', 'BarraCuda 2 To', 190, '2 To', 'SATA III, 7200 tr/min', "jusqu'à 220 Mo/s", 'Disque dur 3,5 pouces')),
    from('https://www.ldlc.com/recherche/barracuda/', ssd('barracuda-4', 'Seagate', 'BarraCuda 4 To', 280, '4 To', 'SATA III, 5400 tr/min', "jusqu'à 190 Mo/s", 'Disque dur 3,5 pouces')),
    from('https://www.topachat.com/pages/produits_cat_est_micro_puis_rubrique_est_wdi_sata.html', ssd('wdblue-6', 'WD', 'Blue 6 To', 390, '6 To', 'SATA III, 5400 tr/min', "jusqu'à 180 Mo/s", 'Disque dur 3,5 pouces'))
  );

  // Prix relevés sur PcComponentes.fr (produit neuf), par identifiant : { 'r5-9600x': 149, ... }.
  // Vide pour l'instant : seul le lien de recherche PcComponentes est affiché.
  var PCC = {};

  // Le prix donné dans le catalogue est celui d'Amazon.fr, sauf pour les produits relevés ailleurs
  // (from) : leur prix est celui du revendeur indiqué. Le prix retenu est le moins cher.
  var BY_ID = {};
  CATALOGUE.forEach(function (p) {
    var given = p.price;
    p.amz = !p.src || p.src.name === 'Amazon' ? given : null;
    p.pcc = PCC[p.id] || (p.src && p.src.name === 'PcComponentes' ? given : null);
    p.price = Math.min.apply(null, [given, p.amz, p.pcc].filter(function (v) { return v; }));
    BY_ID[p.id] = p;
  });

  var PRESETS = {
    bureau:   { cpu: 'r5-7600',    mb: 'b650m-prors',  ram: 'fury-16-5600', ssd: 'nv3-1',    psu: 'rm650e', 'case': 'h5flow' },
    jeu:      { cpu: 'r7-9800x3d', cooler: 'pa120se',  mb: 'b850-tuf',      ram: 'flare-32-6000', gpu: 'rtx5070ti', ssd: 'sn850x-2', psu: 'rm750e', 'case': 'lancool216' },
    creation: { cpu: 'r9-9950x',   cooler: 'lf3-360',  mb: 'x870-tomahawk', ram: 'veng-64-6000',  gpu: 'rtx5080',   ssd: '990pro-4', psu: 'rm1000x', 'case': 'o11evo' }
  };
  return { CATS: CATS, CATALOGUE: CATALOGUE, BY_ID: BY_ID, PRESETS: PRESETS };
})();
