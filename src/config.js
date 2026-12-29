// Parámetros del modelo. Todo lo que es una "creencia" del modelo vive aquí,
// para poder discutirlo y cambiarlo sin tocar el motor (ver docs/MODELO.md).

export const SECTOR_KEYS = ['agro', 'manufactura', 'tecnologia', 'servicios', 'mineria'];
export const TAX_KEYS = ['corpTax', 'vat', 'payrollTax', 'royalty', 'tariff'];
export const SPEND_KEYS = ['transfers', 'infra', 'education', 'security', 'health', 'fire', 'enforcement', 'competition'];

// Regiones de Colombia (estilizadas). pop = participación en la población,
// infra/hc/sec/health = índices de infraestructura, capital humano, seguridad y salud (Andina = 1),
// res = dotación de recursos naturales, u0 = desempleo del año base.
export const REGIONS = [
  { id: 'caribe',      name: 'Caribe',                   u0: 0.110, pop: 0.22, infra: 0.70, hc: 0.75, sec: 0.60, res: 0.45, health: 0.75 },
  { id: 'antioquia',   name: 'Antioquia y Eje Cafetero', u0: 0.090, pop: 0.19, infra: 0.90, hc: 0.95, sec: 0.70, res: 0.35, health: 0.90 },
  { id: 'andina',      name: 'Andina (Bogotá)',          u0: 0.095, pop: 0.34, infra: 1.00, hc: 1.00, sec: 0.80, res: 0.15, health: 1.00 },
  { id: 'santanderes', name: 'Santanderes',              u0: 0.090, pop: 0.07, infra: 0.80, hc: 0.85, sec: 0.65, res: 0.50, health: 0.85 },
  { id: 'pacifico',    name: 'Pacífico',                 u0: 0.130, pop: 0.14, infra: 0.65, hc: 0.75, sec: 0.50, res: 0.25, health: 0.60 },
  { id: 'llanos',      name: 'Orinoquía y Amazonía',     u0: 0.120, pop: 0.04, infra: 0.45, hc: 0.65, sec: 0.45, res: 1.00, health: 0.55 },
];

// kind: tradable = mercado nacional que compite con importaciones (Cournot),
//       local = mercado regional sin importaciones (Cournot), commodity = tomador de precio.
// lambda = peso del trabajo en el costo, kappa = intensidad de capital,
// va = valor agregado por unidad, entryCost/fixed = en trimestres de ventas típicas,
// mobility = fracción del valor que se pierde al mudarse al vecino,
// import0 = penetración de importaciones del año base (calibra el costo de los importados).
export const SECTORS = {
  agro:        { name: 'Agro',                    color: '#7cb342', kind: 'tradable',  share: 0.10, lambda: 0.55, kappa: 2.0, va: 0.55, n0: 44, regionSens: 0.3, entryRate: 1.0,  entryCost: 1.0, fixed: 0.025, mobility: 0.60, import0: 0.12, nForeign: 3, emax: 0.85 },
  manufactura: { name: 'Manufactura',             color: '#a1887f', kind: 'tradable',  share: 0.17, lambda: 0.45, kappa: 3.0, va: 0.40, n0: 40, regionSens: 1.0, entryRate: 1.0,  entryCost: 1.6, fixed: 0.030, mobility: 0.35, import0: 0.38, nForeign: 6, emax: 0.60 },
  tecnologia:  { name: 'Tecnología',              color: '#42a5f5', kind: 'tradable',  share: 0.06, lambda: 0.60, kappa: 1.5, va: 0.65, n0: 26, regionSens: 1.0, entryRate: 1.0,  entryCost: 0.8, fixed: 0.025, mobility: 0.15, import0: 0.45, nForeign: 4, emax: 0.40 },
  servicios:   { name: 'Comercio y servicios',    color: '#ffb300', kind: 'local',     share: 0.50, lambda: 0.55, kappa: 1.5, va: 0.60, n0: 0,  regionSens: 1.0, entryRate: 0.5,  entryCost: 0.6, fixed: 0.025, mobility: null, emax: 0.85 },
  mineria:     { name: 'Minería e hidrocarburos', color: '#78909c', kind: 'commodity', share: 0.08, lambda: 0.20, kappa: 5.0, va: 0.65, n0: 14, regionSens: 0.5, entryRate: 0.35, entryCost: 4.0, fixed: 0.040, mobility: null, emax: 0.15, unitCost: 0.62 },
};

export const NEIGHBOR = {
  id: 'ecuador',
  name: 'Ecuador',    // el país de al lado adonde se mudan las empresas: estable y con renta de 25 %
  corpTax: 0.25,      // renta empresarial estable
  riskPremium: 0.02,  // prima sobre la tasa mundial (anual)
  laborCost: 1.30,    // costo laboral total / salario (Colombia formal ≈ 1.44)
  regionFactor: 1.0,
  transport: 0.04,    // costo de exportar de vuelta a Colombia
};

// Los cinco países con frontera terrestre (src/fronteras.js, docs/MODELO.md sección 19). Solo entran con createWorld({ fronteras: true }).
// T0 = tensión del año base (0-1), refugio0 = fracción de los combatientes a su alcance que está al otro lado, coca0 y contra0 = parte de la
// cocaína y del contrabando que sale o entra por ahí, entran0 = migrantes al año y viven0 = los que ya viven aquí (fracciones de la población),
// exodo = probabilidad trimestral de un éxodo, alcance = parte de la presencia armada de la región que llega a esa frontera, llegan = a dónde van los migrantes.
export const BORDERS = [
  { id: 'venezuela', name: 'Venezuela', T0: 0.45, refugio0: 0.30, coca0: 0.15, contra0: 0.30, entran0: 0.0030, viven0: 0.0536, exodo: 0.0044,
    alcance: { caribe: 0.30, santanderes: 0.80, llanos: 0.45 }, llegan: { caribe: 0.227, antioquia: 0.169, andina: 0.289, santanderes: 0.158, pacifico: 0.095, llanos: 0.062 } },
  { id: 'ecuador',   name: 'Ecuador',   T0: 0.30, refugio0: 0.15, coca0: 0.15, contra0: 0.15, entran0: 0.0002, viven0: 0.0010, exodo: 0.0015,
    alcance: { pacifico: 0.50, llanos: 0.15 }, llegan: { pacifico: 0.5, andina: 0.3, llanos: 0.2 } },
  { id: 'peru',      name: 'Perú',      T0: 0.15, refugio0: 0.10, coca0: 0.01, contra0: 0.03, entran0: 0.0001, viven0: 0.0005, exodo: 0.0005,
    alcance: { llanos: 0.15 }, llegan: { andina: 0.5, llanos: 0.3, pacifico: 0.2 } },
  { id: 'brasil',    name: 'Brasil',    T0: 0.10, refugio0: 0.10, coca0: 0.05, contra0: 0.02, entran0: 0.0001, viven0: 0.0003, exodo: 0.0005,
    alcance: { llanos: 0.15 }, llegan: { llanos: 0.7, andina: 0.3 } },
  { id: 'panama',    name: 'Panamá',    T0: 0.25, refugio0: 0.10, coca0: 0.04, contra0: 0.15, entran0: 0.0001, viven0: 0.0003, exodo: 0.0005,
    alcance: { pacifico: 0.10, antioquia: 0.25 }, llegan: { antioquia: 0.5, caribe: 0.3, andina: 0.2 } },
];

// Lo que src/fronteras.js necesita de cada región en el año base: coca = parte del área sembrada del país, armados = parte de la presencia armada,
// desplaza = desplazados al año (fracción de su población), superior = adultos con educación superior, anios = escolaridad media, cobertura = cobertura neta en secundaria.
export const TERRITORY = {
  caribe:      { coca: 0.065, armados: 0.15, desplaza: 0.0051, superior: 0.21, anios: 7.2,  cobertura: 0.745 },
  antioquia:   { coca: 0.066, armados: 0.13, desplaza: 0.0028, superior: 0.27, anios: 9.6,  cobertura: 0.768 },
  andina:      { coca: 0.0003, armados: 0.02, desplaza: 0.0005, superior: 0.36, anios: 10.1, cobertura: 0.826 },
  santanderes: { coca: 0.187, armados: 0.15, desplaza: 0.0112, superior: 0.26, anios: 8.5,  cobertura: 0.783 },
  pacifico:    { coca: 0.465, armados: 0.35, desplaza: 0.0165, superior: 0.20, anios: 7.2,  cobertura: 0.652 },
  llanos:      { coca: 0.217, armados: 0.20, desplaza: 0.0129, superior: 0.15, anios: 5.8,  cobertura: 0.676 },
};

// Comercio exterior (src/comercio.js, docs/MODELO.md sección 20). Solo entra con createWorld({ comercio: true }).
// INV: las listas de PRODUCTOS y de P.comercio.importa van en este orden de socios.
// recargo: lo que un socio cobra encima de lo pactado (base: hoy; alto: si lo sube). tierra: lo que se le vende pasa por la frontera y un cierre lo frena.
export const SOCIOS = [
  { id: 'eeuu', name: 'Estados Unidos', recargo: { base: 0.125, alto: 0.25, sube: 0.02, baja: 0.10, por: 'coca', razon: 'reclama por la cocaína que sale' } },
  { id: 'ue', name: 'Unión Europea y vecinos' },
  { id: 'ecuador', name: 'Ecuador', tierra: true, recargo: { base: 0, alto: 0.30, sube: 0.02, baja: 0.25, por: 'tension', razon: 'reclama por la seguridad en la frontera' } },
  { id: 'peru', name: 'Perú' }, { id: 'venezuela', name: 'Venezuela', tierra: true }, { id: 'brasil', name: 'Brasil y Mercosur' }, { id: 'panama', name: 'Panamá' }, { id: 'mexico', name: 'México' },
  { id: 'chile', name: 'Chile' }, { id: 'china', name: 'China' }, { id: 'cac', name: 'Centroamérica y Caribe' }, { id: 'resto', name: 'Otros países' },
];
// aviso: trimestres entre la denuncia y el día en que deja de regir. tarda: trimestres para firmarlo y aprobarlo. recargo: true = no baja el arancel, quita el recargo.
export const ACUERDOS = [
  { id: 'eeuu', name: 'el TLC con Estados Unidos', corto: 'TLC con Estados Unidos', nota: 'Rige desde 2012.', socios: ['eeuu'], vigente: true, aviso: 2, tarda: 15 },
  { id: 'reciproco', name: 'el acuerdo recíproco con Estados Unidos', corto: 'Acuerdo recíproco con Estados Unidos', nota: 'Marco anunciado en diciembre de 2026, sin firmar. Quita el recargo del 12,5 %; el del acero y el aluminio sigue.', socios: ['eeuu'], vigente: false, aviso: 2, tarda: 4, recargo: true },
  { id: 'ue', name: 'el acuerdo con la Unión Europea', corto: 'Unión Europea, Reino Unido y Suiza', nota: 'Rigen desde 2013, 2022 y 2011. El banano sigue pagando 75 euros por tonelada.', socios: ['ue'], vigente: true, aviso: 2, tarda: 15 },
  { id: 'can', name: 'la Comunidad Andina', corto: 'Comunidad Andina', nota: 'Con Ecuador, Perú y Bolivia. Todo entra sin arancel.', socios: ['ecuador', 'peru'], vigente: true, aviso: 20, tarda: 15 },
  { id: 'alianza', name: 'la Alianza del Pacífico', corto: 'Alianza del Pacífico', nota: 'Con México, Chile y Perú, desde 2016.', socios: ['mexico', 'chile', 'peru'], vigente: true, aviso: 2, tarda: 13 },
  { id: 'mercosur', name: 'el acuerdo con Mercosur', corto: 'Acuerdo con Mercosur', nota: 'Con Brasil, Argentina, Uruguay y Paraguay, desde 2017.', socios: ['brasil'], vigente: true, aviso: 5, tarda: 6 },
  { id: 'cac', name: 'los acuerdos con Centroamérica y el Caribe', corto: 'Centroamérica y el Caribe', nota: 'Con Guatemala, El Salvador, Honduras, Costa Rica y Caricom. Rebaja parcial.', socios: ['cac'], vigente: true, aviso: 2, tarda: 14 },
  { id: 'venezuela', name: 'el acuerdo con Venezuela', corto: 'Acuerdo con Venezuela', nota: 'De alcance parcial, desde 2012.', socios: ['venezuela'], vigente: true, aviso: 2, tarda: 8 },
  { id: 'panama', name: 'el TLC con Panamá', corto: 'TLC con Panamá', nota: 'Firmado en 2013 y nunca tramitado en el Congreso.', socios: ['panama'], vigente: false, aviso: 2, tarda: 11 },
  { id: 'china', name: 'un acuerdo con China', corto: 'Acuerdo con China', nota: 'No hay acuerdo ni negociación.', socios: ['china'], vigente: false, aviso: 2, tarda: 15 },
];
// Lo que se exporta sin minas, petróleo ni oro. x: parte del PIB. us: recargo medio que paga hoy en Estados Unidos y qué parte paga el general de 12,5 %.
// Por socio: parte de las ventas, arancel sin acuerdo y arancel con acuerdo.
const producto = (id, name, sector, x, regiones, us, parte, sin, con) => ({ id, name, sector, x, regiones, us, destinos: Object.fromEntries(SOCIOS.flatMap((s, i) => (parte[i] > 0 ? [[s.id, { parte: parte[i], sin: sin[i], con: con[i] }]] : []))) });
export const PRODUCTOS = [
  producto('cafe', 'Café', 'agro', 0.0141, { andina: 0.34, antioquia: 0.31, pacifico: 0.22, santanderes: 0.09, caribe: 0.04 }, [0, 0],
    [0.397, 0.29, 0.009, 0.002, 0, 0.005, 0, 0.018, 0.007, 0.026, 0.005, 0.241],
    [0, 0, 0.152, 0.101, 0.108, 0.105, 0.115, 0.224, 0.06, 0.121, 0.1, 0],
    [0, 0, 0, 0, 0.002, 0, 0.115, 0.008, 0, 0.121, 0.05, 0]),
  producto('flores', 'Flores', 'agro', 0.0053, { andina: 0.82, antioquia: 0.18 }, [0.125, 1],
    [0.785, 0.109, 0.003, 0, 0, 0.002, 0.003, 0, 0.006, 0.002, 0.002, 0.088],
    [0.061, 0.041, 0.199, 0.06, 0.099, 0.099, 0.054, 0.199, 0.06, 0.105, 0.038, 0.053],
    [0, 0, 0, 0, 0.064, 0, 0.054, 0, 0, 0.105, 0.019, 0.053]),
  producto('banano', 'Banano', 'agro', 0.0034, { antioquia: 0.61, caribe: 0.39 }, [0, 0],
    [0.213, 0.766, 0, 0, 0, 0.001, 0, 0, 0, 0, 0.001, 0.019],
    [0.001, 0.17, 0.25, 0.06, 0.106, 0.1, 0.116, 0.2, 0.06, 0.128, 0.151, 0.067],
    [0, 0.11, 0, 0, 0, 0, 0.116, 0.144, 0, 0.128, 0.075, 0.067]),
  producto('azucar', 'Azúcar', 'agro', 0.001, { pacifico: 0.96, antioquia: 0.02, llanos: 0.02 }, [0.002, 0.02],
    [0.298, 0.187, 0.088, 0.113, 0.001, 0, 0.002, 0.001, 0.101, 0, 0.131, 0.078],
    [0.002, 0.181, 0.155, 0, 0.39, 0.16, 0.328, 0.005, 0.06, 0.287, 0.146, 0.126],
    [0.001, 0, 0, 0, 0, 0.111, 0.328, 0.004, 0.04, 0.287, 0.073, 0.126]),
  producto('palma', 'Aceite de palma', 'agro', 0.0018, { llanos: 0.47, caribe: 0.27, santanderes: 0.23, pacifico: 0.03 }, [0.125, 1],
    [0.022, 0.284, 0.033, 0, 0.029, 0.117, 0.008, 0.223, 0.004, 0.001, 0.135, 0.144],
    [0, 0.072, 0.188, 0.046, 0.4, 0.1, 0.088, 0.033, 0.06, 0.118, 0.069, 0.077],
    [0, 0, 0, 0, 0.075, 0, 0.088, 0, 0, 0.118, 0.034, 0.077]),
  producto('frutas', 'Aguacate y otras frutas', 'agro', 0.0014, { antioquia: 0.55, andina: 0.25, pacifico: 0.09, santanderes: 0.08, caribe: 0.03 }, [0.002, 0.01],
    [0.367, 0.548, 0.002, 0, 0, 0.002, 0.003, 0, 0.001, 0.015, 0.02, 0.042],
    [0.005, 0.114, 0.248, 0.061, 0.149, 0.1, 0.116, 0.184, 0.06, 0.128, 0.151, 0.067],
    [0, 0, 0, 0, 0.001, 0, 0.116, 0, 0, 0.128, 0.075, 0.067]),
  producto('carne', 'Carne y ganado', 'agro', 0.0008, { caribe: 0.59, santanderes: 0.35, andina: 0.06 }, [0.125, 1],
    [0.001, 0, 0.041, 0, 0.029, 0, 0.001, 0.002, 0.026, 0.253, 0.026, 0.621],
    [0.045, 0.154, 0.141, 0.06, 0.064, 0.064, 0.189, 0.133, 0.06, 0.132, 0.175, 0.158],
    [0, 0, 0, 0, 0.004, 0, 0.189, 0.072, 0.004, 0.132, 0.087, 0.158]),
  producto('procesados', 'Alimentos procesados', 'agro', 0.0038, { antioquia: 0.34, andina: 0.28, pacifico: 0.2, caribe: 0.09, santanderes: 0.09 }, [0.064, 0.51],
    [0.313, 0.108, 0.089, 0.048, 0.137, 0.013, 0.035, 0.031, 0.028, 0.006, 0.117, 0.075],
    [0.054, 0.113, 0.209, 0.033, 0.184, 0.152, 0.17, 0.078, 0.06, 0.184, 0.12, 0.109],
    [0.003, 0, 0, 0, 0.009, 0.028, 0.17, 0.002, 0, 0.184, 0.06, 0.109]),
  producto('otros_agro', 'Pescado, lácteos y otros', 'agro', 0.0011, { andina: 0.39, antioquia: 0.29, caribe: 0.15, pacifico: 0.13, santanderes: 0.04 }, [0.107, 0.85],
    [0.475, 0.069, 0.066, 0.028, 0.095, 0.019, 0.012, 0.002, 0.031, 0.002, 0.092, 0.109],
    [0.031, 0.167, 0.186, 0.015, 0.139, 0.104, 0.184, 0.139, 0.06, 0.106, 0.178, 0.491],
    [0.001, 0, 0, 0, 0.027, 0.001, 0.184, 0.029, 0, 0.106, 0.089, 0.491]),
  producto('confecciones', 'Textiles y confecciones', 'manufactura', 0.0016, { antioquia: 0.43, andina: 0.32, pacifico: 0.12, caribe: 0.11, santanderes: 0.02 }, [0.125, 1],
    [0.299, 0.05, 0.17, 0.078, 0.037, 0.033, 0.023, 0.111, 0.029, 0.011, 0.123, 0.036],
    [0.122, 0.091, 0.212, 0.1, 0.317, 0.316, 0.066, 0.186, 0.06, 0.069, 0.114, 0.083],
    [0.001, 0, 0, 0, 0.036, 0.004, 0.066, 0, 0.001, 0.069, 0.057, 0.083]),
  producto('quimicos', 'Plásticos y químicos', 'manufactura', 0.0066, { caribe: 0.62, andina: 0.14, antioquia: 0.13, pacifico: 0.09, santanderes: 0.02 }, [0.079, 0.63],
    [0.134, 0.027, 0.099, 0.067, 0.079, 0.309, 0.017, 0.083, 0.035, 0.002, 0.132, 0.016],
    [0.043, 0.046, 0.027, 0.019, 0.127, 0.124, 0.011, 0.033, 0.06, 0.063, 0.019, 0.014],
    [0.001, 0, 0, 0, 0.025, 0.003, 0.011, 0, 0.001, 0.063, 0.01, 0.014]),
  producto('farma', 'Medicinas y cosméticos', 'manufactura', 0.0034, { andina: 0.5, pacifico: 0.33, antioquia: 0.11, caribe: 0.06 }, [0.115, 0.92],
    [0.051, 0.015, 0.198, 0.171, 0.093, 0.049, 0.057, 0.102, 0.065, 0, 0.179, 0.02],
    [0.005, 0.046, 0.132, 0.059, 0.147, 0.147, 0.011, 0.079, 0.06, 0.063, 0.019, 0.014],
    [0.002, 0, 0, 0, 0.011, 0.01, 0.011, 0, 0.005, 0.063, 0.01, 0.014]),
  producto('vehiculos', 'Vehículos y autopartes', 'manufactura', 0.0011, { antioquia: 0.53, andina: 0.31, pacifico: 0.09, caribe: 0.07 }, [0.158, 0.66],
    [0.119, 0.006, 0.274, 0.038, 0.032, 0.148, 0.008, 0.24, 0.081, 0.001, 0.036, 0.017],
    [0.041, 0.051, 0.161, 0.026, 0.18, 0.277, 0.037, 0.211, 0.059, 0.089, 0.049, 0.025],
    [0, 0, 0, 0, 0.002, 0, 0.037, 0, 0, 0.089, 0.024, 0.025]),
  producto('otras_manuf', 'Metal, eléctricos, papel y muebles', 'manufactura', 0.0101, { andina: 0.31, caribe: 0.29, antioquia: 0.23, pacifico: 0.14, santanderes: 0.03 }, [0.305, 0.24],
    [0.376, 0.022, 0.101, 0.06, 0.058, 0.056, 0.028, 0.077, 0.024, 0.004, 0.159, 0.035],
    [0.023, 0.018, 0.122, 0.02, 0.143, 0.142, 0.045, 0.067, 0.059, 0.056, 0.048, 0.009],
    [0, 0, 0, 0, 0.01, 0.005, 0.045, 0, 0.002, 0.056, 0.024, 0.009]),
];

// Tipos de prestamistas. gamma = aversión al riesgo, rec = recuperación esperada si hay default,
// wmax = máximo del capital que ponen en este país, W = capital (fracción del PIB anual),
// mandate = cuánto pueden mantener según la calificación.
export const LENDER_TYPES = {
  local:  { name: 'Pensiones y bancos locales', color: '#5c6bc0', gamma: 6.0, rec: 0.35, wmax: 0.55, W: 0.15, bias: 0.0,
            mandate: { 'A-': 1, BBB: 1, 'BB+': 1, 'BB-': 0.9, B: 0.6, CCC: 0.3, CC: 0.15, D: 0 } },
  global: { name: 'Fondos globales',            color: '#26a69a', gamma: 4.0, rec: 0.40, wmax: 0.30, W: 0.09, bias: 0.0,
            mandate: { 'A-': 1, BBB: 1, 'BB+': 0.8, 'BB-': 0.6, B: 0.35, CCC: 0.1, CC: 0.05, D: 0 } },
  hedge:  { name: 'Hedge funds (alto rendimiento)', color: '#ffa726', gamma: 1.5, rec: 0.40, wmax: 0.60, W: 0.04, bias: -0.3, mandate: null },
  buitre: { name: 'Fondos buitre',              color: '#ef5350', gamma: 0.6, rec: 0.70, wmax: 0.90, W: 0.03, bias: -0.2, mandate: null },
};

export const RATINGS = [
  [0.004, 'A-'], [0.009, 'BBB'], [0.018, 'BB+'], [0.035, 'BB-'], [0.07, 'B'], [0.15, 'CCC'], [1.01, 'CC'],
];

export const DEFAULT_POLICY = {
  corpTax: 0.35, vat: 0.19, payrollTax: 0.09, royalty: 0.08, tariff: 0.08,
  minWage: 0.95, regulation: 0.5, competition: 0.0005,
  transfers: 0.07, infra: 0.025, education: 0.045, security: 0.02, health: 0.03, fire: 0.002, enforcement: 0.003,
  monetization: 0, pledge: false, cac: true, autopilot: true,
  focus: {},  // prioridad de inversión por región (1 = según población)
};

export const P = {
  // demanda y crecimiento
  demandA: 3.5,          // intercepto de demanda (costo unitario de referencia = 1)
  marketScale: 1000,
  gM: 0.0065,            // crecimiento trimestral del tamaño de mercado (~2.6% anual)
  gLF: 0.0065,           // crecimiento trimestral de la fuerza laboral
  subsistence: 0.5,      // fracción de quienes no consiguen empleo en empresas que se rebusca (informal)
  migration: 0.03,       // velocidad de migración interna hacia regiones con menos desempleo
  incomeElasticity: 0.7, // respuesta de la demanda al ingreso de los hogares
  trendSpeed: 0.08,      // qué tan rápido el ingreso "normal" se ajusta al observado
  consShare: 0.45,       // fracción de las ventas que es consumo final (base del IVA)
  // productividad regional
  phiInfra: 0.08, phiHc: 0.08, phiSec: 0.04, phiHealth: 0.04,
  // costos
  nonWageCost: 0.35,     // prestaciones (prima, cesantías, salud, pensión) sin contar parafiscales
  lcRef: 1.44,
  rRef: 0.08,
  depAllow: 0.5,         // valor presente de las deducciones por depreciación
  shift: 1.2,            // traslado de utilidades por cada punto de diferencia con el vecino
  regCost: 0.03,
  inf: { s0: 0.05, kEnf: 15, enfRef: 0.003, theta: 0.35 },
  // dinámica de empresas
  firmDeath: 0.008, exitStreak: 3, depletion: 0.012,
  frontierGrowth: 0.001, growthHc: 0.004, growthInfra: 0.002, worldCostGrowth: 0.0017, entrantSigma: 0.10,
  lobby: { decay: 0.04, gain: 0.8, threshold: 0.11 },
  reloc: { hmax: 0.10, threshold: 0.15, width: 0.05 },
  cap: { spreadPass: 0.7, policyVol: 0.4, security: 0.03 },
  // regiones
  infraSpeed: 0.03, hcSpeed: 0.012, secSpeed: 0.08, healthSpeed: 0.04, fireSpeed: 0.1,
  spendRef: { infra: 0.025, education: 0.045, security: 0.02, health: 0.03, fire: 0.002 },
  // vida urbana: crimen, incendios, epidemias y huelgas
  crime: { theft: 0.015, speed: 0.3, eU: 0.5, ePov: 0.5, eSec: 1.0 },
  fireRisk: { p0: 0.0008, max: 0.04 },
  epidemic: { p0: 0.008, hit: 0.06, decay: 0.6 },
  strike: { pmax: 0.25, mid: 0.6, width: 0.12, decay: 0.75, settle: 0.01 },
  // fiscal
  inflexibleSpending: 0.023,  // pensiones, nómina y otros gastos que no se pueden mover
  targetRevenue: 0.225,
  targetUnemployment: 0.105,
  initialDebtGDP: 0.55, multiShare: 0.12, fxShare: 0.35, maturityQ: 24,
  rf0: 0.04, inflTargetA: 0.03, worldInflQ: 0.005,
  maxSpread: 0.40,
  // Riesgo común percibido (logit anual de default, commonZ en debt.js). Antes escritos a mano; se leen del mundo
  // (w.par) para poder darle a cada mundo un juego de parámetros aparte. Referencias fijas: deuda 0,6, déficit 0,04,
  // aprobación 0,4 e inflación 0,06 (ver docs/MODELO.md, «Arranque en un año real (anclas) y juego de parámetros»).
  risk: { c0: -4.3, cb: 3.5, cd: 12, cv: 6, ca: 3, cP: 0.8, cPi: 8, cr: 10 },
  domPremium: 0.01,      // prima de la deuda nueva en pesos sobre la tasa mundial más el spread (anual)
  gA: 1,                 // escala de la deriva de productividad (frontierGrowth, growthHc, growthInfra); 1 = los valores de arriba
  bridge: { quarters: 2, max: 0.04, regen: 0.125 },  // línea de crédito flexible del multilateral (puente antes del default)
  // Fronteras, grupos armados y migración (src/fronteras.js). Cada número con su fuente, o marcado como supuesto, en docs/MODELO.md, sección 19.
  fronteras: {
    situacion: { rho: 0.92, sigma: 0.04 }, diplomacia: { rho: 0.85, sigma: 0.25 },
    exodo: { empuje: 2.2, apaga: 0.90, sube: 0.15 },
    refugio: { presion: 1.5, tension: 1.5, vecino: 0.5 },
    tension: { refugio: 0.8, narco: 0.4, contrabando: 0.3, migracion: 0.3, speed: 0.25 },
    cierre: { p0: 0.0088, T: 0.45, exp: 4, abre: 0.06, trochas: 0.25, servicios: 0.06 },
    armados: { rentas: 0.5, u: 0.3, escuela: 0.06, seguridad: 0.6, speed: 0.10 },
    rentas: { narco: 0.015, contrabando: 0.0017, otras: 0.005 },          // fracciones del PIB
    coca: { q0: 0.52, u: 0.3, area: 0.4, speed: 0.15, tension: 1.5, seguridad: 1.0, pacifico: 0.6, enCasa: 0.5 },
    contrabando: { k0: 0.10, max: 0.6, cuna: 3.0, dian: 0.3, seguridad: 0.3, vecino: 0.5, cierre: 0.5 },
    violencia: { armados: 0.7, crimen: 0.25 },
    desplazados: { elast: 0.63, lejos: 0.35, cruzan: 0.05, pobreza: 0.37, trimestres: 8, superior: 0.35 },
    entran: { vecino: 1.9, vuelven: 1.0, u: 4, superior: 0.18, anios: 8 },
    salen: { x0: 0.0046, superior0: 0.42, afuera0: 0.055,
      superior: { brecha: 1.5, violencia: 0.3, u: 3, red: 0.4 }, resto: { brecha: 0.7, violencia: 0.6, u: 4, red: 0.5 } },
    mercado: 0.75, remesas: 0.0287, cambio: 4, costoMigrante: 0.07, costoDesplazado: 0.10,
    aprobacion: { desplazados: 0.10, tension: 0.2 }, habitantes: 53e6,
  },
  // Lo que rinden la educación, las obras, la salud y el salario mínimo (createWorld({ estudios: true })). El IVA también cambia con la opción, sin número propio: usa consShare. Cada número con su fuente en docs/MODELO.md, sección 21.
  // hc, infra y health: exponentes con que crecen los mercados. TRAMPA: el PIB responde más que el exponente, porque el motor suma costos y demanda; al tocarlos se vuelve a medir (motores/pruebas/estudios.prueba.js).
  // minimo: parte de la nómina formal que se mueve con el salario mínimo. renta: parte de la respuesta de la informalidad a la renta de empresas que se conserva. nomina: lo mismo con los parafiscales.
  estudios: { hc: 0.56, infra: 0.13, health: 0.08, minimo: 0.3, renta: 0.3, nomina: 0.3 },
  // Comercio exterior (src/comercio.js). Fuentes y supuestos en docs/MODELO.md, sección 20.
  comercio: {
    // Por origen de lo que se importa: parte, arancel que paga hoy y el que pagaría sin acuerdo.
    importa: {
      agro: { origen: [0.473, 0.093, 0.05, 0.04, 0.001, 0.145, 0, 0.041, 0.05, 0.021, 0.004, 0.082],
        paga: [0.001, 0.017, 0, 0.001, 0.007, 0.016, 0.029, 0.009, 0.002, 0.146, 0.058, 0.036],
        sin: [0.174, 0.169, 0.164, 0.151, 0.181, 0.169, 0.142, 0.153, 0.153, 0.15, 0.142, 0.087] },
      manufactura: { origen: [0.155, 0.184, 0.007, 0.015, 0.002, 0.076, 0, 0.055, 0.008, 0.317, 0.009, 0.172],
        paga: [0.008, 0.011, 0.001, 0.002, 0.007, 0.007, 0.043, 0.007, 0.002, 0.07, 0.016, 0.07],
        sin: [0.045, 0.061, 0.1, 0.059, 0.058, 0.138, 0.062, 0.152, 0.047, 0.071, 0.044, 0.101] },
      tecnologia: { origen: [0.039, 0.032, 0, 0, 0, 0.002, 0, 0.084, 0, 0.667, 0, 0.176],
        paga: [0, 0.001, 0, 0.004, 0, 0.001, 0.069, 0, 0, 0.006, 0, 0.001],
        sin: [0, 0.001, 0, 0.004, 0, 0.002, 0.076, 0.086, 0, 0.006, 0, 0.002] },
    },
    nuevo: 0.1,          // lo que queda del arancel al firmar con quien hoy no tiene acuerdo
    compite: { agro: 0.40, manufactura: 0.29, tecnologia: 0.12 },   // bienes de consumo: compiten con lo de aquí; el resto son insumos y maquinaria
    insumos: { agro: 0.12, manufactura: 0.25, tecnologia: 0.15, servicios: 0.05, mineria: 0.10 }, traspaso: 0.15,
    sigmaVende: 3, sigmaTrae: 4.4, cambioReal: 1, speed: 0.15, tope: 0.6,
    // INV: van juntos. demanda: lo que responden las importaciones en los mercados de este motor. cambio: lo que se mueve el dólar para cuadrarlas. Medidos con tools/comercio.js: con un cambio de 1 o más, exportar más bajaría la producción.
    demanda: 8, cambio: 0.5,
    motivo: 2, deUna: 0.4, plazo: 20, cierre: { vende: 0.3, trae: 0.10 },
  },
  escuela: { retorno: 0.10, aniosSuperior: 16, calidad: 0.33, gasto: 0.8, violencia: 0.35, pobreza: 1.5, transferencias: 0.37 },
  // política
  electionEvery: 16,
  poverty0: 0.33,        // pobreza monetaria del año base
  displayGDP: 1600,      // PIB anual inicial en billones de COP (solo para mostrar)
};

// Palancas que ve el jugador (la interfaz se genera a partir de esta lista).
export const LEVERS = [
  { key: 'corpTax', group: 'Impuestos', label: 'Renta de empresas', min: 0, max: 0.7, step: 0.01, unit: 'pct', help: 'Sobre la utilidad de la parte formal de cada empresa.' },
  { key: 'vat', group: 'Impuestos', label: 'IVA', min: 0, max: 0.3, step: 0.01, unit: 'pct', help: 'Encarece el consumo y baja el precio que recibe el productor.' },
  { key: 'payrollTax', group: 'Impuestos', label: 'Parafiscales a la nómina', min: 0, max: 0.3, step: 0.01, unit: 'pct', help: 'Sobre el salario formal. Encarece contratar formalmente.' },
  { key: 'royalty', group: 'Impuestos', label: 'Regalías mineras', min: 0, max: 0.3, step: 0.01, unit: 'pct', help: 'Sobre las ventas de minería e hidrocarburos.' },
  { key: 'tariff', group: 'Comercio y competencia', label: 'Arancel promedio', min: 0, max: 0.6, step: 0.01, unit: 'pct', help: 'Protege a las empresas locales de las importaciones. En el juego lo pagan solo los países sin acuerdo comercial, y encarece los insumos.' },
  { key: 'regulation', group: 'Comercio y competencia', label: 'Trámites y regulación', min: 0, max: 1, step: 0.05, unit: 'idx', help: 'Sube el costo de entrar a un mercado y el costo de operar.' },
  { key: 'competition', group: 'Comercio y competencia', label: 'Autoridad de competencia', min: 0, max: 0.003, step: 0.0001, unit: 'pib', help: 'Frena el cabildeo de los incumbentes por más barreras.' },
  { key: 'minWage', group: 'Trabajo', label: 'Salario mínimo / salario de mercado', min: 0.6, max: 1.3, step: 0.01, unit: 'x', help: 'Si supera el salario de mercado de una región, empuja a la informalidad.' },
  { key: 'transfers', group: 'Gasto (% del PIB)', label: 'Transferencias y subsidios', min: 0, max: 0.15, step: 0.005, unit: 'pib', help: 'Sube ingreso y aprobación, baja la pobreza.' },
  { key: 'infra', group: 'Gasto (% del PIB)', label: 'Infraestructura', min: 0, max: 0.08, step: 0.0025, unit: 'pib', help: 'Baja costos de las empresas, con rezago de años.' },
  { key: 'education', group: 'Gasto (% del PIB)', label: 'Educación', min: 0, max: 0.09, step: 0.0025, unit: 'pib', help: 'Sube el capital humano muy lentamente (más que un periodo de gobierno).' },
  { key: 'security', group: 'Gasto (% del PIB)', label: 'Policía y justicia', min: 0, max: 0.05, step: 0.0025, unit: 'pib', help: 'Baja el crimen y la prima de riesgo de invertir en las regiones.' },
  { key: 'health', group: 'Gasto (% del PIB)', label: 'Salud', min: 0, max: 0.08, step: 0.0025, unit: 'pib', help: 'Hospitales: menos epidemias, trabajadores más productivos y menos pobreza.' },
  { key: 'fire', group: 'Gasto (% del PIB)', label: 'Bomberos y gestión del riesgo', min: 0, max: 0.006, step: 0.0005, unit: 'pib', help: 'Menos incendios que destruyen empresas.' },
  { key: 'enforcement', group: 'Gasto (% del PIB)', label: 'Fiscalización (DIAN)', min: 0, max: 0.01, step: 0.0005, unit: 'pib', help: 'Encarece la evasión, con rendimientos decrecientes.' },
  { key: 'monetization', group: 'Deuda y dinero', label: 'Emisión para financiar al gobierno', min: 0, max: 0.06, step: 0.0025, unit: 'pib', help: 'Plata sin deuda... pagada con inflación.' },
];

export const TOGGLES = [
  { key: 'pledge', label: 'Pignorar regalías como garantía', help: 'Baja el spread hoy; en un default los acreedores embargan las regalías. Queda amarrado 5 años.' },
  { key: 'cac', label: 'Cláusulas de acción colectiva', help: 'Si el 75% acepta una reestructuración, obliga al resto (incluidos los buitres).' },
  { key: 'autopilot', label: 'Piloto automático en crisis', help: 'Reestructura y negocia con holdouts por ti.' },
];
