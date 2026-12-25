// El transporte público de cada región: su línea y por dónde para. Lo dibuja v3d/transporte.js; las estaciones que pone quien juega son la obra `estacion` de toque/reglas.js y se suman a la línea.
// INV: las paradas son esquinas de baldosa ([i, j] = esquina superior izquierda de la baldosa i, j), por donde van las calles.
// sistema: 'metro' (viaducto) o 'bus' (carril en la calle). cable: cabinas aéreas de una esquina a otra (admite medios: el centro de una baldosa es i + 0,5).
export const LINEAS = {
  caribe: { sistema: 'bus', nombre: 'Buses articulados del Caribe', color: '#e08a2c', paradas: [[18, 6], [20, 5], [24, 4]] },
  antioquia: { sistema: 'metro', nombre: 'Metro y cable aéreo', color: '#4f9a3c', paradas: [[21, 15], [19, 18], [19, 20]], cable: [[18, 19], [15.6, 19.2]] },
  andina: { sistema: 'bus', nombre: 'Buses rojos articulados', color: '#c8322f', paradas: [[22, 21], [24, 24], [23, 27]] },
  santanderes: { sistema: 'bus', nombre: 'Buses verdes', color: '#5aa646', paradas: [[26, 16], [27, 14], [29, 15]], cable: [[25.2, 16.96], [22.2, 16.96]] },
  pacifico: { sistema: 'bus', nombre: 'Buses azules', color: '#2f6fd0', paradas: [[16, 27], [14, 28], [15, 30]] },
  llanos: { sistema: 'bus', nombre: 'Buses y lanchas del Llano', color: '#f2b01e', paradas: [[30, 28], [31, 26], [33, 25]] },
};
