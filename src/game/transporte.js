// El transporte público de cada región: su línea y por dónde para. Lo dibuja v3d/transporte.js; las estaciones que pone quien juega son la obra `estacion` de toque/reglas.js y se suman a la línea.
// INV: las paradas son esquinas de baldosa ([i, j] = esquina superior izquierda de la baldosa i, j), por donde van las calles.
// sistema: 'metro' (viaducto) o 'bus' (carril en la calle). cable: cabinas aéreas de una esquina a otra (admite medios: el centro de una baldosa es i + 0,5).
export const LINEAS = {
  caribe: { sistema: 'bus', nombre: 'Buses articulados del Caribe', color: '#e08a2c', paradas: [[15, 4], [19, 4], [23, 3]] },
  antioquia: { sistema: 'metro', nombre: 'Metro y cable aéreo', color: '#4f9a3c', paradas: [[13, 9], [12, 12], [12, 14]], cable: [[11, 14], [8.6, 14.2]] },
  andina: { sistema: 'bus', nombre: 'Buses rojos articulados', color: '#c8322f', paradas: [[19, 13], [21, 16], [22, 20]] },
  santanderes: { sistema: 'bus', nombre: 'Buses verdes', color: '#5aa646', paradas: [[19, 9], [20, 11], [23, 10]], cable: [[18.2, 9.96], [15.2, 9.96]] },
  pacifico: { sistema: 'bus', nombre: 'Buses azules', color: '#2f6fd0', paradas: [[10, 18], [11, 20], [10, 22]] },
  llanos: { sistema: 'bus', nombre: 'Buses y lanchas del Llano', color: '#f2b01e', paradas: [[28, 14], [30, 15], [32, 14]] },
};
