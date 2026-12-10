// src/lib/geo.ts
// [nombre, provincia, lat, lon, radio de influencia en km]
export type CiudadGeo = [string, string, number, number, number];

export interface CiudadResuelta {
  nombre: string;
  provincia: string;
  exacta: boolean;
}

export const PROVINCIAS = [
  'Buenos Aires', 'CABA', 'Catamarca', 'Chaco', 'Chubut', 'Córdoba', 'Corrientes', 'Entre Ríos', 'Formosa', 'Jujuy',
  'La Pampa', 'La Rioja', 'Mendoza', 'Misiones', 'Neuquén', 'Río Negro', 'Salta', 'San Juan', 'San Luis', 'Santa Cruz',
  'Santa Fe', 'Santiago del Estero', 'Tierra del Fuego', 'Tucumán'
] as const;

export const CIUDADES_GEO: CiudadGeo[] = [
  // Buenos Aires
  ['Mar del Plata', 'Buenos Aires', -38.002, -57.556, 22],
  ['La Plata', 'Buenos Aires', -34.921, -57.954, 16],
  ['Miramar', 'Buenos Aires', -38.268, -57.841, 8],
  ['Chapadmalal', 'Buenos Aires', -38.17, -57.64, 9],
  ['Santa Clara del Mar', 'Buenos Aires', -37.84, -57.5, 6],
  ['Mar Chiquita', 'Buenos Aires', -37.74, -57.44, 8],
  ['Balcarce', 'Buenos Aires', -37.845, -58.255, 8],
  ['Necochea', 'Buenos Aires', -38.554, -58.739, 10],
  ['Tres Arroyos', 'Buenos Aires', -38.378, -60.279, 10],
  ['Gonzales Chaves', 'Buenos Aires', -38.03, -60.1, 8],
  ['Coronel Dorrego', 'Buenos Aires', -38.72, -61.29, 8],
  ['Monte Hermoso', 'Buenos Aires', -38.98, -61.29, 8],
  ['Bahía Blanca', 'Buenos Aires', -38.718, -62.266, 16],
  ['Punta Alta', 'Buenos Aires', -38.88, -62.07, 7],
  ['Coronel Pringles', 'Buenos Aires', -37.99, -61.355, 8],
  ['Coronel Suárez', 'Buenos Aires', -37.456, -61.93, 8],
  ['Pigüé', 'Buenos Aires', -37.6, -62.4, 8],
  ['Tandil', 'Buenos Aires', -37.32, -59.134, 12],
  ['Azul', 'Buenos Aires', -36.777, -59.858, 10],
  ['Olavarría', 'Buenos Aires', -36.893, -60.323, 12],
  ['Bolívar', 'Buenos Aires', -36.23, -61.11, 8],
  ['Trenque Lauquen', 'Buenos Aires', -35.97, -62.73, 10],
  ['Pehuajó', 'Buenos Aires', -35.81, -61.9, 8],
  ['9 de Julio', 'Buenos Aires', -35.445, -60.884, 8],
  ['Bragado', 'Buenos Aires', -35.12, -60.49, 8],
  ['Chivilcoy', 'Buenos Aires', -34.896, -60.017, 10],
  ['Chacabuco', 'Buenos Aires', -34.64, -60.47, 8],
  ['Junín', 'Buenos Aires', -34.585, -60.953, 12],
  ['General Villegas', 'Buenos Aires', -35.03, -63.01, 8],
  ['Lincoln', 'Buenos Aires', -34.865, -61.53, 8],
  ['Pergamino', 'Buenos Aires', -33.89, -60.573, 12],
  ['Arrecifes', 'Buenos Aires', -34.065, -60.105, 8],
  ['Salto', 'Buenos Aires', -34.29, -60.25, 8],
  ['San Pedro', 'Buenos Aires', -33.68, -59.665, 8],
  ['Baradero', 'Buenos Aires', -33.81, -59.507, 8],
  ['San Nicolás de los Arroyos', 'Buenos Aires', -33.335, -60.225, 12],
  ['Ramallo', 'Buenos Aires', -33.485, -60.0, 8],
  ['San Antonio de Areco', 'Buenos Aires', -34.253, -59.47, 8],
  ['Exaltación de la Cruz', 'Buenos Aires', -34.3, -59.1, 8],
  ['Zárate', 'Buenos Aires', -34.098, -59.027, 8],
  ['Campana', 'Buenos Aires', -34.165, -58.96, 12],
  ['Luján', 'Buenos Aires', -34.57, -59.105, 10],
  ['Mercedes', 'Buenos Aires', -34.65, -59.43, 8],
  ['General Rodríguez', 'Buenos Aires', -34.61, -58.95, 7],
  ['Saladillo', 'Buenos Aires', -35.64, -59.78, 8],
  ['Lobos', 'Buenos Aires', -35.185, -59.095, 8],
  ['Monte', 'Buenos Aires', -35.45, -58.81, 8],
  ['Cañuelas', 'Buenos Aires', -35.05, -58.76, 8],
  ['Chascomús', 'Buenos Aires', -35.575, -58.01, 9],
  ['Dolores', 'Buenos Aires', -36.313, -57.677, 8],
  ['Castelli', 'Buenos Aires', -36.09, -57.81, 7],
  ['Las Flores', 'Buenos Aires', -36.015, -59.1, 8],
  ['Rauch', 'Buenos Aires', -36.78, -59.09, 8],
  ['General Madariaga', 'Buenos Aires', -37.0, -57.14, 8],
  ['Pinamar', 'Buenos Aires', -37.12, -56.87, 10],
  ['Villa Gesell', 'Buenos Aires', -37.263, -56.973, 8],
  ['San Clemente del Tuyú', 'Buenos Aires', -36.357, -56.72, 6],
  ['Santa Teresita', 'Buenos Aires', -36.54, -56.7, 5],
  ['Mar del Tuyú', 'Buenos Aires', -36.58, -56.68, 5],
  ['San Bernardo', 'Buenos Aires', -36.69, -56.69, 7],
  ['Mar de las Pampas', 'Buenos Aires', -37.33, -57.02, 6],
  ['Carlos Casares', 'Buenos Aires', -35.62, -61.36, 7],
  ['Ayacucho', 'Buenos Aires', -37.15, -58.49, 7],
  ['Balneario San Cayetano', 'Buenos Aires', -38.75, -59.43, 6],
  ['Ezeiza', 'Buenos Aires', -34.85, -58.52, 12],
  ['Presidente Perón', 'Buenos Aires', -34.92, -58.38, 7],
  ['San Vicente', 'Buenos Aires', -35.02, -58.42, 8],
  ['Marcos Paz', 'Buenos Aires', -34.78, -58.84, 8],
  ['Brandsen', 'Buenos Aires', -35.17, -58.23, 8],
  ['Vicente López', 'Buenos Aires', -34.526, -58.479, 7],
  ['San Isidro', 'Buenos Aires', -34.471, -58.527, 7],
  ['San Fernando', 'Buenos Aires', -34.44, -58.56, 6],
  ['Tigre', 'Buenos Aires', -34.426, -58.58, 13],
  ['Escobar', 'Buenos Aires', -34.35, -58.79, 14],
  ['Pilar', 'Buenos Aires', -34.458, -58.914, 12],
  ['San Martín', 'Buenos Aires', -34.575, -58.536, 6],
  ['Tres de Febrero', 'Buenos Aires', -34.603, -58.563, 6],
  ['Hurlingham', 'Buenos Aires', -34.588, -58.64, 5],
  ['Morón', 'Buenos Aires', -34.651, -58.619, 6],
  ['Ituzaingó', 'Buenos Aires', -34.66, -58.67, 5],
  ['San Miguel', 'Buenos Aires', -34.543, -58.712, 6],
  ['José C. Paz', 'Buenos Aires', -34.51, -58.77, 5],
  ['Malvinas Argentinas', 'Buenos Aires', -34.5, -58.69, 5],
  ['Merlo', 'Buenos Aires', -34.665, -58.73, 6],
  ['Moreno', 'Buenos Aires', -34.65, -58.79, 7],
  ['La Matanza', 'Buenos Aires', -34.68, -58.56, 9],
  ['Avellaneda', 'Buenos Aires', -34.66, -58.365, 6],
  ['Lanús', 'Buenos Aires', -34.7, -58.39, 6],
  ['Lomas de Zamora', 'Buenos Aires', -34.76, -58.4, 7],
  ['Almirante Brown', 'Buenos Aires', -34.8, -58.39, 7],
  ['Esteban Echeverría', 'Buenos Aires', -34.82, -58.47, 7],
  ['Quilmes', 'Buenos Aires', -34.72, -58.255, 8],
  ['Berazategui', 'Buenos Aires', -34.762, -58.21, 8],
  ['Florencio Varela', 'Buenos Aires', -34.8, -58.28, 7],

  // Córdoba
  ['Córdoba Capital', 'Córdoba', -31.42, -64.19, 16],
  ['Villa Allende', 'Córdoba', -31.295, -64.29, 5],
  ['Saldán', 'Córdoba', -31.31, -64.31, 4],
  ['La Calera', 'Córdoba', -31.34, -64.34, 5],
  ['Unquillo', 'Córdoba', -31.23, -64.32, 5],
  ['Río Ceballos', 'Córdoba', -31.165, -64.32, 5],
  ['Malagueño', 'Córdoba', -31.46, -64.36, 6],
  ['Alta Gracia', 'Córdoba', -31.655, -64.43, 9],
  ['Villa Carlos Paz', 'Córdoba', -31.42, -64.5, 8],
  ['Cosquín', 'Córdoba', -31.245, -64.465, 7],
  ['La Falda', 'Córdoba', -31.09, -64.485, 6],
  ['La Cumbre', 'Córdoba', -30.98, -64.49, 6],
  ['Capilla del Monte', 'Córdoba', -30.86, -64.52, 6],
  ['Jesús María', 'Córdoba', -30.98, -64.095, 7],
  ['Colonia Caroya', 'Córdoba', -31.03, -64.09, 5],
  ['Monte Cristo', 'Córdoba', -31.34, -63.945, 7],
  ['Río Primero', 'Córdoba', -31.33, -63.62, 7],
  ['Oncativo', 'Córdoba', -31.91, -63.68, 7],
  ['Pilar (Córdoba)', 'Córdoba', -31.68, -63.88, 7],
  ['Villa María', 'Córdoba', -32.41, -63.24, 10],
  ['Río Tercero', 'Córdoba', -32.174, -64.114, 8],
  ['Villa General Belgrano', 'Córdoba', -31.975, -64.56, 8],
  ['Santa Rosa de Calamuchita', 'Córdoba', -32.07, -64.54, 6],
  ['Río Cuarto', 'Córdoba', -33.13, -64.35, 12],
  ['San Francisco', 'Córdoba', -31.43, -62.08, 10],
  ['Las Varillas', 'Córdoba', -31.87, -62.72, 7],
  ['Villa Dolores', 'Córdoba', -31.945, -65.19, 8],
  ['Mina Clavero', 'Córdoba', -31.72, -65.0, 7],
  ['Bell Ville', 'Córdoba', -32.63, -62.69, 8],
  ['Marcos Juárez', 'Córdoba', -32.7, -62.1, 8],
  ['Laboulaye', 'Córdoba', -34.12, -63.39, 8],
  ['Deán Funes', 'Córdoba', -30.42, -64.35, 8],
  ['Cruz del Eje', 'Córdoba', -30.73, -64.8, 8],

  // Santa Fe
  ['Rosario', 'Santa Fe', -32.947, -60.65, 16],
  ['Granadero Baigorria', 'Santa Fe', -32.85, -60.71, 4],
  ['Capitán Bermúdez', 'Santa Fe', -32.82, -60.72, 4],
  ['San Lorenzo', 'Santa Fe', -32.75, -60.735, 6],
  ['Funes', 'Santa Fe', -32.917, -60.81, 6],
  ['Roldán', 'Santa Fe', -32.9, -60.905, 6],
  ['Pérez', 'Santa Fe', -33.0, -60.77, 5],
  ['Villa Gobernador Gálvez', 'Santa Fe', -33.03, -60.64, 6],
  ['Alvear', 'Santa Fe', -33.09, -60.57, 5],
  ['Arroyo Seco', 'Santa Fe', -33.15, -60.51, 7],
  ['Villa Constitución', 'Santa Fe', -33.23, -60.33, 8],
  ['Casilda', 'Santa Fe', -33.044, -61.168, 8],
  ['Cañada de Gómez', 'Santa Fe', -32.82, -61.395, 8],
  ['Venado Tuerto', 'Santa Fe', -33.745, -61.97, 10],
  ['Rufino', 'Santa Fe', -34.263, -62.713, 12],
  ['Santa Fe Capital', 'Santa Fe', -31.63, -60.7, 12],
  ['Santo Tomé', 'Santa Fe', -31.665, -60.765, 6],
  ['Esperanza', 'Santa Fe', -31.45, -60.93, 8],
  ['Rafaela', 'Santa Fe', -31.25, -61.49, 10],
  ['Sunchales', 'Santa Fe', -30.945, -61.56, 7],
  ['Coronda', 'Santa Fe', -31.97, -60.92, 7],
  ['Reconquista', 'Santa Fe', -29.15, -59.65, 10],

  // Mendoza
  ['Mendoza Capital', 'Mendoza', -32.89, -68.845, 5],
  ['Godoy Cruz', 'Mendoza', -32.93, -68.85, 5],
  ['Guaymallén', 'Mendoza', -32.9, -68.78, 6],
  ['Las Heras', 'Mendoza', -32.85, -68.83, 6],
  ['Maipú', 'Mendoza', -32.98, -68.79, 7],
  ['Luján de Cuyo', 'Mendoza', -33.0, -68.88, 10],
  ['San Rafael', 'Mendoza', -34.617, -68.33, 12],
  ['General Alvear', 'Mendoza', -34.98, -67.69, 8],
  ['San Martín (Mendoza)', 'Mendoza', -33.08, -68.47, 8],
  ['Tunuyán', 'Mendoza', -33.57, -69.02, 8],
  ['Tupungato', 'Mendoza', -33.37, -69.15, 8],
  ['Malargüe', 'Mendoza', -35.47, -69.58, 10],
  ['Uspallata', 'Mendoza', -32.59, -69.35, 8],

  // Neuquén y Río Negro
  ['Neuquén Capital', 'Neuquén', -38.951, -68.06, 10],
  ['Plottier', 'Neuquén', -38.96, -68.23, 7],
  ['Centenario', 'Neuquén', -38.83, -68.13, 6],
  ['Senillosa', 'Neuquén', -39.0, -68.45, 6],
  ['Cutral Có', 'Neuquén', -38.94, -69.23, 10],
  ['Zapala', 'Neuquén', -38.9, -70.07, 8],
  ['Chos Malal', 'Neuquén', -37.38, -70.27, 8],
  ['Caviahue', 'Neuquén', -37.87, -71.05, 8],
  ['Villa Pehuenia', 'Neuquén', -38.88, -71.16, 8],
  ['Junín de los Andes', 'Neuquén', -39.95, -71.07, 8],
  ['San Martín de los Andes', 'Neuquén', -40.157, -71.352, 10],
  ['Villa La Angostura', 'Neuquén', -40.763, -71.642, 18],
  ['Cipolletti', 'Río Negro', -38.93, -67.99, 8],
  ['Cinco Saltos', 'Río Negro', -38.82, -68.07, 6],
  ['Allen', 'Río Negro', -38.98, -67.83, 7],
  ['General Roca', 'Río Negro', -39.03, -67.58, 10],
  ['Villa Regina', 'Río Negro', -39.1, -67.07, 8],
  ['Choele Choel', 'Río Negro', -39.28, -65.66, 8],
  ['Viedma', 'Río Negro', -40.81, -62.997, 10],
  ['San Antonio Oeste', 'Río Negro', -40.73, -64.95, 8],
  ['Las Grutas', 'Río Negro', -40.81, -65.08, 6],
  ['San Carlos de Bariloche', 'Río Negro', -41.135, -71.31, 28],
  ['Dina Huapi', 'Río Negro', -41.07, -71.16, 5],
  ['El Bolsón', 'Río Negro', -41.96, -71.54, 9],

  // NOA (Salta, Jujuy, Tucumán, Catamarca, Santiago del Estero)
  ['Salta Capital', 'Salta', -24.79, -65.41, 14],
  ['San Lorenzo (Salta)', 'Salta', -24.73, -65.49, 6],
  ['Cafayate', 'Salta', -26.07, -65.976, 8],
  ['Cachi', 'Salta', -25.12, -66.17, 6],
  ['Orán', 'Salta', -23.133, -64.325, 8],
  ['Tartagal', 'Salta', -22.52, -63.8, 8],
  ['San Salvador de Jujuy', 'Jujuy', -24.185, -65.3, 12],
  ['Palpalá', 'Jujuy', -24.26, -65.21, 6],
  ['Purmamarca', 'Jujuy', -23.74, -65.5, 6],
  ['Tilcara', 'Jujuy', -23.577, -65.393, 6],
  ['Maimará', 'Jujuy', -23.62, -65.41, 4],
  ['Humahuaca', 'Jujuy', -23.205, -65.348, 8],
  ['La Quiaca', 'Jujuy', -22.105, -65.6, 8],
  ['Libertador General San Martín', 'Jujuy', -23.81, -64.79, 8],
  ['San Pedro de Jujuy', 'Jujuy', -24.23, -64.87, 8],
  ['San Miguel de Tucumán', 'Tucumán', -26.83, -65.205, 10],
  ['Yerba Buena', 'Tucumán', -26.815, -65.31, 6],
  ['Tafí Viejo', 'Tucumán', -26.73, -65.26, 6],
  ['Banda del Río Salí', 'Tucumán', -26.84, -65.16, 6],
  ['Concepción', 'Tucumán', -27.34, -65.59, 8],
  ['Tafí del Valle', 'Tucumán', -26.85, -65.71, 8],
  ['San Fernando del Valle de Catamarca', 'Catamarca', -28.47, -65.78, 10],
  ['Santiago del Estero', 'Santiago del Estero', -27.79, -64.255, 8],
  ['La Banda', 'Santiago del Estero', -27.73, -64.24, 6],
  ['Termas de Río Hondo', 'Santiago del Estero', -27.495, -64.86, 8],

  // NEA y Litoral (Corrientes, Chaco, Formosa, Misiones, Entre Ríos)
  ['Corrientes Capital', 'Corrientes', -27.467, -58.835, 10],
  ['Goya', 'Corrientes', -29.14, -59.26, 8],
  ['Esquina', 'Corrientes', -30.0, -59.53, 8],
  ['Paso de los Libres', 'Corrientes', -29.71, -57.09, 8],
  ['Mercedes (Corrientes)', 'Corrientes', -29.18, -58.08, 8],
  ['Resistencia', 'Chaco', -27.45, -58.98, 9],
  ['Presidente Roque Sáenz Peña', 'Chaco', -26.785, -60.44, 8],
  ['Formosa Capital', 'Formosa', -26.185, -58.175, 10],
  ['Clorinda', 'Formosa', -25.29, -57.72, 8],
  ['Posadas', 'Misiones', -27.37, -55.895, 12],
  ['Oberá', 'Misiones', -27.485, -55.115, 9],
  ['Puerto Iguazú', 'Misiones', -25.6, -54.575, 10],
  ['Eldorado', 'Misiones', -26.4, -54.63, 8],
  ['Leandro N. Alem', 'Misiones', -27.6, -55.32, 7],
  ['San Ignacio', 'Misiones', -27.26, -55.53, 6],
  ['Apóstoles', 'Misiones', -27.91, -55.76, 7],
  ['Paraná', 'Entre Ríos', -31.73, -60.53, 12],
  ['Diamante', 'Entre Ríos', -32.07, -60.64, 7],
  ['Victoria', 'Entre Ríos', -32.62, -60.15, 8],
  ['Gualeguay', 'Entre Ríos', -33.14, -59.31, 8],
  ['Gualeguaychú', 'Entre Ríos', -33.01, -58.51, 10],
  ['Concepción del Uruguay', 'Entre Ríos', -32.485, -58.23, 9],
  ['Colón', 'Entre Ríos', -32.22, -58.14, 8],
  ['Concordia', 'Entre Ríos', -31.39, -58.02, 10],
  ['Chajarí', 'Entre Ríos', -30.75, -57.99, 8],

  // Cuyo Norte y La Pampa
  ['San Juan Capital', 'San Juan', -31.537, -68.5, 16],
  ['La Rioja Capital', 'La Rioja', -29.41, -66.855, 10],
  ['Chilecito', 'La Rioja', -29.16, -67.5, 8],
  ['San Luis Capital', 'San Luis', -33.305, -66.335, 10],
  ['Villa Mercedes', 'San Luis', -33.675, -65.46, 10],
  ['Merlo (San Luis)', 'San Luis', -32.345, -65.01, 8],
  ['Santa Rosa (La Pampa)', 'La Pampa', -36.62, -64.29, 10],
  ['General Pico', 'La Pampa', -35.66, -63.757, 10],
  ['Eduardo Castex', 'La Pampa', -35.916, -64.294, 8],

  // Patagonia Sur (Chubut, Santa Cruz, Tierra del Fuego)
  ['Comodoro Rivadavia', 'Chubut', -45.865, -67.5, 14],
  ['Trelew', 'Chubut', -43.25, -65.31, 10],
  ['Rawson', 'Chubut', -43.3, -65.1, 7],
  ['Gaiman', 'Chubut', -43.29, -65.49, 6],
  ['Puerto Madryn', 'Chubut', -42.77, -65.04, 10],
  ['Esquel', 'Chubut', -42.916, -71.321, 10],
  ['Lago Puelo', 'Chubut', -42.07, -71.6, 7],
  ['El Hoyo', 'Chubut', -42.07, -71.52, 5],
  ['Sarmiento', 'Chubut', -45.59, -69.07, 8],
  ['Río Gallegos', 'Santa Cruz', -51.62, -69.22, 10],
  ['El Calafate', 'Santa Cruz', -50.338, -72.27, 10],
  ['El Chaltén', 'Santa Cruz', -49.33, -72.89, 8],
  ['Caleta Olivia', 'Santa Cruz', -46.44, -67.52, 10],
  ['Puerto Deseado', 'Santa Cruz', -47.75, -65.9, 8],
  ['Río Turbio', 'Santa Cruz', -51.54, -72.3, 8],
  ['Perito Moreno', 'Santa Cruz', -46.59, -70.93, 8],
  ['Ushuaia', 'Tierra del Fuego', -54.807, -68.307, 10],
  ['Río Grande', 'Tierra del Fuego', -53.79, -67.7, 10],
  ['Tolhuin', 'Tierra del Fuego', -54.51, -67.19, 6]
];

export function distKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const dLat = (lat1 - lat2) * 111.2;
  const dLon = (lon1 - lon2) * 111.2 * Math.cos((lat1 * Math.PI) / 180);
  return Math.sqrt(dLat * dLat + dLon * dLon);
}

const REGEX_GBA_LIMITE = /(vicente lopez|olivos|florida|munro|martinez|san isidro|avellaneda|lanus|valentin alsina|caseros|ciudadela|ramos mejia|lomas del mirador|saenz pena|santos lugares|villa lynch|san martin)/;

export function esPuntoEnCABA(lat: number, lon: number, textoContexto = ''): boolean {
  const dentroRect = lat >= -34.706 && lat <= -34.526 && lon >= -58.532 && lon <= -58.335;
  if (!dentroRect) return false;
  const txtNorm = textoContexto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return !REGEX_GBA_LIMITE.test(txtNorm);
}

export function resolverCiudadGeo(
  lat: number,
  lon: number,
  maxFallbackKm = 60,
  textoContexto = ''
): CiudadResuelta | null {
  if (typeof lat !== 'number' || typeof lon !== 'number' || Number.isNaN(lat) || Number.isNaN(lon)) {
    return null;
  }

  if (esPuntoEnCABA(lat, lon, textoContexto)) {
    return { nombre: 'CABA', provincia: 'CABA', exacta: true };
  }

  let mejor: CiudadGeo | null = null;
  let mejorRatio = Infinity;
  let cerca: CiudadGeo | null = null;
  let cercaKm = Infinity;

  for (const g of CIUDADES_GEO) {
    const dk = distKm(lat, lon, g[2], g[3]);
    if (dk <= g[4] && dk / g[4] < mejorRatio) {
      mejorRatio = dk / g[4];
      mejor = g;
    }
    if (dk < cercaKm) {
      cercaKm = dk;
      cerca = g;
    }
  }

  if (mejor) return { nombre: mejor[0], provincia: mejor[1], exacta: true };
  if (cerca && cercaKm <= maxFallbackKm) return { nombre: cerca[0], provincia: cerca[1], exacta: false };
  return null;
}
