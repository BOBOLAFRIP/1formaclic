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

  // Processeurs : socket, puissance max estimée (W), partie graphique, ventirad fourni
  function cpu(id, brand, name, price, cores, freq, cache, socket, tdp, watts, igpu, boxCooler) {
    return { cat: 'cpu', id: id, brand: brand, name: name, price: price, socket: socket, watts: watts, igpu: igpu, boxCooler: boxCooler,
      specs: [['Cœurs / threads', cores], ['Fréquence', freq], ['Cache', cache], ['Socket', socket], ['TDP', tdp],
              ['Graphique intégré', igpu ? 'Oui' : 'Non'], ['Ventirad fourni', boxCooler ? 'Oui' : 'Non']] };
  }

  var CATALOGUE = [
    cpu('r5-7600',   'AMD',   'Ryzen 5 7600',          198, '6 / 12',  '3,8 à 5,1 GHz', '32 Mo',  'AM5',     '65 W',       88,  true,  true),
    cpu('r5-9600x',  'AMD',   'Ryzen 5 9600X',         149, '6 / 12',  '3,9 à 5,4 GHz', '32 Mo',  'AM5',     '65 W',       88,  true,  false),
    cpu('r7-9700x',  'AMD',   'Ryzen 7 9700X',         255, '8 / 16',  '3,8 à 5,5 GHz', '32 Mo',  'AM5',     '65 W',       88,  true,  false),
    cpu('r7-7800x3d','AMD',   'Ryzen 7 7800X3D',       316, '8 / 16',  '4,2 à 5,0 GHz', '96 Mo',  'AM5',     '120 W',      162, true,  false),
    cpu('r7-9800x3d','AMD',   'Ryzen 7 9800X3D',       389, '8 / 16',  '4,7 à 5,2 GHz', '96 Mo',  'AM5',     '120 W',      162, true,  false),
    cpu('r9-9900x',  'AMD',   'Ryzen 9 9900X',         339, '12 / 24', '4,4 à 5,6 GHz', '64 Mo',  'AM5',     '120 W',      162, true,  false),
    cpu('r9-9950x',  'AMD',   'Ryzen 9 9950X',         509, '16 / 32', '4,3 à 5,7 GHz', '64 Mo',  'AM5',     '170 W',      230, true,  false),
    cpu('r9-9950x3d','AMD',   'Ryzen 9 9950X3D',       597, '16 / 32', '4,3 à 5,7 GHz', '128 Mo', 'AM5',     '170 W',      230, true,  false),
    cpu('i5-14400f', 'Intel', 'Core i5-14400F',        158, '10 / 16', '2,5 à 4,7 GHz', '20 Mo',  'LGA1700', '65 à 148 W', 148, false, true),
    cpu('i7-14700k', 'Intel', 'Core i7-14700K',        372, '20 / 28', '3,4 à 5,6 GHz', '33 Mo',  'LGA1700', '125 à 253 W',253, true,  false),
    cpu('u5-245k',   'Intel', 'Core Ultra 5 245K',     199, '14 / 14', '4,2 à 5,2 GHz', '24 Mo',  'LGA1851', '125 à 159 W',159, true,  false),
    cpu('u7-265k',   'Intel', 'Core Ultra 7 265K',     424, '20 / 20', '3,9 à 5,5 GHz', '30 Mo',  'LGA1851', '125 à 250 W',250, true,  false),
    cpu('u9-285k',   'Intel', 'Core Ultra 9 285K',     548, '24 / 24', '3,7 à 5,7 GHz', '36 Mo',  'LGA1851', '125 à 250 W',250, true,  false),
    cpu('r5-7500f',  'AMD',   'Ryzen 5 7500F',         144, '6 / 12',  '3,7 à 5,0 GHz', '32 Mo',  'AM5',     '65 W',       88,  false, true),
    cpu('r7-7700',   'AMD',   'Ryzen 7 7700',          206, '8 / 16',  '3,8 à 5,3 GHz', '32 Mo',  'AM5',     '65 W',       88,  true,  true),
    cpu('r9-7950x3d','AMD',   'Ryzen 9 7950X3D',       695, '16 / 32', '4,2 à 5,7 GHz', '128 Mo', 'AM5',     '120 W',      162, true,  false),
    cpu('i5-12400f', 'Intel', 'Core i5-12400F',        155, '6 / 12',  '2,5 à 4,4 GHz', '18 Mo',  'LGA1700', '65 à 117 W', 117, false, true),
    cpu('i5-14600k', 'Intel', 'Core i5-14600K',        280, '14 / 20', '3,5 à 5,3 GHz', '24 Mo',  'LGA1700', '125 à 181 W',181, true,  false),
    cpu('i9-14900k', 'Intel', 'Core i9-14900K',        547, '24 / 32', '3,2 à 6,0 GHz', '36 Mo',  'LGA1700', '125 à 253 W',253, true,  false)
  ];

  // Refroidissement : ventirad (hauteur en mm) ou watercooling AIO (taille du radiateur)
  function air(id, brand, name, price, height, fans) {
    return { cat: 'cooler', id: id, brand: brand, name: name, price: price, kind: 'air', height: height,
      specs: [['Type', 'Ventirad'], ['Hauteur', height + ' mm'], ['Ventilation', fans], ['Sockets', 'AM5, LGA1700, LGA1851']] };
  }
  function aio(id, brand, name, price, radiator, extra) {
    var fanSize = radiator % 140 === 0 ? 140 : 120;
    return { cat: 'cooler', id: id, brand: brand, name: name, price: price, kind: 'aio', radiator: radiator,
      specs: [['Type', 'Watercooling AIO'], ['Radiateur', radiator + ' mm'], ['Ventilation', (radiator / fanSize) + ' × ' + fanSize + ' mm'], ['Particularité', extra]] };
  }
  CATALOGUE.push(
    air('fz36',    'Arctic',      'Freezer 36',                  27,  159, '2 × 120 mm'),
    air('pa120se', 'Thermalright','Peerless Assassin 120 SE',    38,  155, '2 × 120 mm, double tour'),
    air('nhd15g2', 'Noctua',      'NH-D15 G2',                   149, 168, '2 × 140 mm, double tour'),
    aio('lf3-240', 'Arctic',      'Liquid Freezer III Pro 240',  68,  240, 'Ventilateur de pompe intégré'),
    aio('lf3-360', 'Arctic',      'Liquid Freezer III Pro 360',  81, 360, 'Ventilateur de pompe intégré'),
    aio('kraken360','NZXT',       'Kraken Plus 360',             152, 360, 'Écran LCD sur la pompe'),
    air('nhu12a',  'Noctua',      'NH-U12A',                     120, 158, '2 × 120 mm'),
    air('ag400v2', 'DeepCool',    'AG400 ARGB V2',               54,  154, '1 × 120 mm, éclairage ARGB'),
    air('purerock3','be quiet!',  'Pure Rock 3',                 23,  154, '1 × 120 mm, très silencieux'),
    aio('lf3-280', 'Arctic',      'Liquid Freezer III Pro 280',  77, 280, 'Ventilateur de pompe intégré'),
    aio('nautilus360','Corsair',  'NAUTILUS 360 RS',             115, 360, 'Ventilateurs RGB')
  );

  // Cartes mères
  function mb(id, brand, name, price, socket, chipset, format, wifi) {
    return { cat: 'mb', id: id, brand: brand, name: name, price: price, socket: socket, format: format, mem: 'DDR5',
      specs: [['Socket', socket], ['Chipset', chipset], ['Format', format], ['Mémoire', 'DDR5, 4 emplacements'], ['Wi-Fi', wifi]] };
  }
  CATALOGUE.push(
    mb('b650m-prors',  'ASRock',  'B650M Pro RS',                 139, 'AM5',     'B650',  'Micro-ATX', 'Non'),
    mb('b650-gp',      'MSI',     'B650 GAMING PLUS WIFI',        185, 'AM5',     'B650',  'ATX',       'Wi-Fi 6E'),
    mb('b850-tuf',     'ASUS',    'TUF GAMING B850-PLUS WIFI',    199, 'AM5',     'B850',  'ATX',       'Wi-Fi 7'),
    mb('x870-tomahawk','MSI',     'MAG X870 TOMAHAWK WIFI',       403, 'AM5',     'X870',  'ATX',       'Wi-Fi 7'),
    mb('x870e-strix',  'ASUS',    'ROG STRIX X870E-E GAMING WIFI',425, 'AM5',     'X870E', 'ATX',       'Wi-Fi 7'),
    mb('b760m-gx',     'Gigabyte','B760M GAMING X AX',            141, 'LGA1700', 'B760',  'Micro-ATX', 'Wi-Fi 6E'),
    mb('z790-tomahawk','MSI',     'MAG Z790 TOMAHAWK WIFI',       212, 'LGA1700', 'Z790',  'ATX',       'Wi-Fi 6E'),
    mb('b860-p',       'MSI',     'PRO B860-P WIFI',              168, 'LGA1851', 'B860',  'ATX',       'Wi-Fi 6E'),
    mb('z890-tuf',     'ASUS',    'TUF GAMING Z890-PLUS WIFI',    255, 'LGA1851', 'Z890',  'ATX',       'Wi-Fi 7'),
    mb('b850m-p',      'MSI',     'PRO B850M-P WIFI',             168, 'AM5',     'B850',  'Micro-ATX', 'Wi-Fi 7'),
    mb('b650-eagle',  'Gigabyte','B650 EAGLE AX',                145, 'AM5',     'B650',  'ATX',       'Wi-Fi 6E'),
    mb('b850-i',       'ASUS',    'ROG STRIX B850-I GAMING WIFI', 246, 'AM5',     'B850',  'Mini-ITX',  'Wi-Fi 7'),
    mb('x870-elite',   'Gigabyte','X870 AORUS ELITE WIFI7',       253, 'AM5',     'X870',  'ATX',       'Wi-Fi 7'),
    mb('b760m-a',      'ASUS',    'PRIME B760M-A WIFI',           98, 'LGA1700', 'B760',  'Micro-ATX', 'Wi-Fi 6'),
    mb('b860-strix',   'ASUS',    'ROG STRIX B860-F GAMING WIFI', 267, 'LGA1851', 'B860',  'ATX',       'Wi-Fi 7'),
    mb('z890-elite',   'Gigabyte','Z890 AORUS ELITE WIFI7',       270, 'LGA1851', 'Z890',  'ATX',       'Wi-Fi 7')
  );

  // Mémoire vive
  function ram(id, brand, name, price, size, kit, speed, cl, rgb) {
    return { cat: 'ram', id: id, brand: brand, name: name, price: price, mem: 'DDR5',
      specs: [['Capacité', size + ' (' + kit + ')'], ['Type', 'DDR5'], ['Fréquence', speed], ['Latence', cl], ['Éclairage RGB', rgb ? 'Oui' : 'Non']] };
  }
  CATALOGUE.push(
    ram('fury-16-5600',   'Kingston','FURY Beast 16 Go DDR5-5600',            375,  '16 Go', '2 × 8 Go',  '5600 MT/s', 'CL36', false),
    ram('fury-32-5600',   'Kingston','FURY Beast 32 Go DDR5-5600',            700, '32 Go', '2 × 16 Go', '5600 MT/s', 'CL36', false),
    ram('veng-32-6000',   'Corsair', 'Vengeance 32 Go DDR5-6000',             636, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL30', false),
    ram('flare-32-6000',  'G.Skill', 'Flare X5 32 Go DDR5-6000',              767, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL30', false),
    ram('trident-32-6000','G.Skill', 'Trident Z5 Neo RGB 32 Go DDR5-6000',    700, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL30', true),
    ram('veng-64-6000',   'Corsair', 'Vengeance RGB 64 Go DDR5-6000',         1221, '64 Go', '2 × 32 Go', '6000 MT/s', 'CL30', true),
    ram('crucial-32-5600','Crucial', 'Pro 32 Go DDR5-5600',                   599, '32 Go', '2 × 16 Go', '5600 MT/s', 'CL46', false),
    ram('ripjaws-32-6000','G.Skill', 'Ripjaws S5 32 Go DDR5-6000',            686, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL30', false),
    ram('furyrgb-32-6000','Kingston','FURY Beast RGB 32 Go DDR5-6000',        800, '32 Go', '2 × 16 Go', '6000 MT/s', 'CL30', true),
    ram('fury-64-5600',   'Kingston','FURY Beast 64 Go DDR5-5600',            1468, '64 Go', '2 × 32 Go', '5600 MT/s', 'CL36', false),
    ram('trident-64-6400','G.Skill', 'Trident Z5 RGB 64 Go DDR5-6400',        2037, '64 Go', '2 × 32 Go', '6400 MT/s', 'CL32', true)
  );

  // Cartes graphiques : longueur maximale courante selon les modèles, consommation (W)
  function gpu(id, brand, name, price, vram, tbp, length) {
    return { cat: 'gpu', id: id, brand: brand, name: name, price: price, tbp: tbp, length: length,
      specs: [['Mémoire vidéo', vram], ['Consommation', tbp + ' W'], ['Longueur', "jusqu'à " + length + ' mm selon modèle'], ['Sorties', 'HDMI et DisplayPort']] };
  }
  CATALOGUE.push(
    gpu('rtx5060',    'NVIDIA','GeForce RTX 5060',       560,  '8 Go GDDR7',  145, 250),
    gpu('rtx5060ti',  'NVIDIA','GeForce RTX 5060 Ti',    930,  '16 Go GDDR7', 180, 280),
    gpu('rtx5070',    'NVIDIA','GeForce RTX 5070',       1000,  '12 Go GDDR7', 250, 300),
    gpu('rtx5070ti',  'NVIDIA','GeForce RTX 5070 Ti',    1679,  '16 Go GDDR7', 300, 330),
    gpu('rtx5080',    'NVIDIA','GeForce RTX 5080',       2100, '16 Go GDDR7', 360, 340),
    gpu('rtx5090',    'NVIDIA','GeForce RTX 5090',       8500, '32 Go GDDR7', 575, 360),
    gpu('rx9060xt',   'AMD',   'Radeon RX 9060 XT 16 Go',759,  '16 Go GDDR6', 160, 280),
    gpu('rx9070',     'AMD',   'Radeon RX 9070',         1050,  '16 Go GDDR6', 220, 320),
    gpu('rx9070xt',   'AMD',   'Radeon RX 9070 XT',      1049,  '16 Go GDDR6', 304, 330),
    gpu('arcb580',    'Intel', 'Arc B580',               741,  '12 Go GDDR6', 190, 272),
    gpu('rtx5050',    'NVIDIA','GeForce RTX 5050',       480,  '8 Go GDDR6',  130, 230),
    gpu('rtx4060',    'NVIDIA','GeForce RTX 4060',       649,  '8 Go GDDR6',  115, 240),
    gpu('rx7600',     'AMD',   'Radeon RX 7600',         448,  '8 Go GDDR6',  165, 260),
    gpu('rx9060xt8',  'AMD',   'Radeon RX 9060 XT 8 Go', 549,  '8 Go GDDR6',  150, 280),
    gpu('arcb570',    'Intel', 'Arc B570',               355,  '10 Go GDDR6', 150, 260)
  );

  // Stockage
  function ssd(id, brand, name, price, size, iface, read) {
    return { cat: 'ssd', id: id, brand: brand, name: name, price: price,
      specs: [['Capacité', size], ['Format', 'M.2 NVMe'], ['Interface', iface], ['Lecture', read]] };
  }
  CATALOGUE.push(
    ssd('nv3-1',      'Kingston', 'NV3 1 To',          150,  '1 To', 'PCIe 4.0', "jusqu'à 6 000 Mo/s"),
    ssd('sn850x-2',   'WD',       'Black SN850X 2 To', 460,'2 To','PCIe 4.0', "jusqu'à 7 300 Mo/s"),
    ssd('990pro-2',   'Samsung',  '990 PRO 2 To',      440, '2 To', 'PCIe 4.0', "jusqu'à 7 450 Mo/s"),
    ssd('990pro-4',   'Samsung',  '990 PRO 4 To',      767, '4 To', 'PCIe 4.0', "jusqu'à 7 450 Mo/s"),
    ssd('t705-2',     'Crucial',  'T705 2 To',         459, '2 To', 'PCIe 5.0', "jusqu'à 14 500 Mo/s"),
    ssd('nv3-2',      'Kingston', 'NV3 2 To',          290, '2 To', 'PCIe 4.0', "jusqu'à 6 000 Mo/s"),
    ssd('990evop-1',  'Samsung',  '990 EVO Plus 1 To', 249,  '1 To', 'PCIe 4.0', "jusqu'à 7 150 Mo/s"),
    ssd('sn7100-2',   'WD',       'Black SN7100 2 To',  551,'2 To','PCIe 4.0', "jusqu'à 7 250 Mo/s"),
    ssd('renegade-2', 'Kingston', 'FURY Renegade 2 To',667, '2 To', 'PCIe 4.0', "jusqu'à 7 300 Mo/s"),
    ssd('9100pro-2',  'Samsung',  '9100 PRO 2 To',     488, '2 To', 'PCIe 5.0', "jusqu'à 14 700 Mo/s"),
    ssd('p310-2',     'Crucial',  'P310 2 To',         332, '2 To', 'PCIe 4.0', "jusqu'à 7 100 Mo/s"),
    ssd('p310-4',     'Crucial',  'P310 4 To',         1000,'4 To', 'PCIe 4.0', "jusqu'à 7 100 Mo/s"),
    ssd('990-2',      'Samsung',  '990 2 To',          381, '2 To', 'PCIe 4.0', "jusqu'à 7 250 Mo/s"),
    ssd('t710-2',     'Crucial',  'T710 2 To',         447, '2 To', 'PCIe 5.0', "jusqu'à 14 500 Mo/s")
  );

  // Alimentations
  function psu(id, brand, name, price, watts, cert, std) {
    return { cat: 'psu', id: id, brand: brand, name: name, price: price, watts: watts,
      specs: [['Puissance', watts + ' W'], ['Certification', cert], ['Câbles', 'Modulaires'], ['Norme', std]] };
  }
  CATALOGUE.push(
    psu('rm750e',    'Corsair',  'RM750e',                 105, 750,  '80 Plus Gold',     'ATX 3.1'),
    psu('a850gl',    'MSI',      'MAG A850GL PCIE5',       107, 850,  '80 Plus Gold',     'ATX 3.1'),
    psu('focusgx850','Seasonic', 'FOCUS GX-850',           173, 850,  '80 Plus Gold',     'ATX 3.0'),
    psu('rm1000x',   'Corsair',  'RM1000x',                165, 1000, '80 Plus Gold',     'ATX 3.1'),
    psu('rm650e',    'Corsair',  'RM650e',                 79,  650,  '80 Plus Gold',     'ATX 3.1'),
    psu('a750gl',    'MSI',      'MAG A750GL PCIE5',       99,  750,  '80 Plus Gold',     'ATX 3.0'),
    psu('rm850e',    'Corsair',  'RM850e',                 118, 850,  '80 Plus Gold',     'ATX 3.1'),
    psu('pp12m-850', 'be quiet!','Pure Power 12 M 850W',   168, 850,  '80 Plus Gold',     'ATX 3.0'),
    psu('focusgx1000','Seasonic','FOCUS GX-1000',          186, 1000, '80 Plus Gold',     'ATX 3.0'),
    psu('hx1500i',   'Corsair',  'HX1500i',                303, 1500, '80 Plus Platinum', 'ATX 3.0'),
    psu('pp13m-650', 'be quiet!','Pure Power 13 M 650W',   104, 650,  '80 Plus Gold',     'ATX 3.1'),
    psu('dp14-1000', 'be quiet!','Dark Power 14 1000W',    236, 1000, '80 Plus Titanium', 'ATX 3.1')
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
    return { cat: 'case', id: id, brand: brand, name: name, price: price, formats: s.formats,
      gpuMax: gpuMax, coolerMax: coolerMax, radMax: radMax,
      specs: [['Format', s.label + ' (' + s.formats.join(', ') + ')'], ['Carte graphique', "jusqu'à " + gpuMax + ' mm'],
              ['Ventirad', "jusqu'à " + coolerMax + ' mm'], ['Radiateur', radMax ? "jusqu'à " + radMax + ' mm' : 'Non'], ['Style', look]] };
  }
  CATALOGUE.push(
    box('h5flow',      'NZXT',        'H5 Flow',               96, 365, 165, 280, 'Façade aérée, vitre latérale'),
    box('lancool216',  'Lian Li',     'LANCOOL 216',           88, 392, 180, 360, 'Deux ventilateurs de 160 mm'),
    box('pb500dx',     'be quiet!',   'Pure Base 500DX',       120, 369, 190, 360, 'Éclairage en façade'),
    box('north',       'Fractal Design','North',               112, 355, 170, 360, 'Façade en bois'),
    box('3500x',       'Corsair',     '3500X',                 100, 410, 170, 360, 'Aquarium, deux vitres'),
    box('h6flow',      'NZXT',        'H6 Flow',               100, 365, 163, 360, 'Aquarium, façade d\'angle'),
    box('xtproultra',  'Phanteks',    'XT PRO Ultra',          98, 415, 184, 360, 'Façade aérée, quatre ventilateurs'),
    box('o11evo',      'Lian Li',     'O11 Dynamic EVO',       148, 426, 167, 360, 'Aquarium, configuration inversable'),
    box('air903max',   'Montech',     'AIR 903 MAX',           133, 400, 180, 360, 'Façade aérée, ventilateurs de 140 mm'),
    box('a3matx',      'Lian Li',     'A3-mATX',               73,  415, 165, 360, 'Compact, vitre latérale', 'matx'),
    box('frame4000d',  'Corsair',     'FRAME 4000D',           87,  430, 170, 360, 'Façade aérée, rails de ventilation réglables'),
    box('o11visionm',  'Lian Li',     'O11 Vision-M',          70,  410, 162, 360, 'Aquarium, double chambre', 'matx'),
    box('terra',       'Fractal Design','Terra',               234, 322, 77,  120, 'Petit format en aluminium et bois', 'itx')
  );

  // Prix relevés sur PcComponentes.fr (produit neuf), par identifiant : { 'r5-9600x': 149, ... }.
  // Vide pour l'instant : seul le lien de recherche PcComponentes est affiché.
  var PCC = {};

  // Le prix donné dans le catalogue est celui d'Amazon.fr ; le prix retenu est le moins cher des deux.
  var BY_ID = {};
  CATALOGUE.forEach(function (p) {
    p.amz = p.price;
    p.pcc = PCC[p.id] || null;
    p.price = p.pcc ? Math.min(p.amz, p.pcc) : p.amz;
    BY_ID[p.id] = p;
  });

  var PRESETS = {
    bureau:   { cpu: 'r5-7600',    mb: 'b650m-prors',  ram: 'fury-16-5600', ssd: 'nv3-1',    psu: 'rm650e', 'case': 'h5flow' },
    jeu:      { cpu: 'r7-9800x3d', cooler: 'pa120se',  mb: 'b850-tuf',      ram: 'flare-32-6000', gpu: 'rtx5070ti', ssd: 'sn850x-2', psu: 'rm750e', 'case': 'lancool216' },
    creation: { cpu: 'r9-9950x',   cooler: 'lf3-360',  mb: 'x870-tomahawk', ram: 'veng-64-6000',  gpu: 'rtx5080',   ssd: '990pro-4', psu: 'rm1000x', 'case': 'o11evo' }
  };
  return { CATS: CATS, CATALOGUE: CATALOGUE, BY_ID: BY_ID, PRESETS: PRESETS };
})();
