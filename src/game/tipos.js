// Qué es cada negocio, por sector. Sale del id de la empresa: lo leen las reglas de «en el terreno» (nombre, equipo y oficios) y la vista 3D (la forma del edificio).
// INV: cada tipo tiene su equipo y sus oficios en toque/negocios.js (OFICIOS), su dibujo por dentro en v3d/interior.js (EQUIPO) y su forma por fuera en v3d/edificios.js.
import { hash } from './map.js';

export const TIPOS = {
  servicios: ['Tienda', 'Restaurante', 'Ferretería', 'Panadería', 'Hotel', 'Droguería', 'Taller', 'Almacén', 'Peluquería', 'Papelería'],
  agro: ['Finca', 'Hacienda', 'Granja'], mineria: ['Mina', 'Cantera'], manufactura: ['Fábrica', 'Confecciones', 'Alimentos'], tecnologia: ['Software', 'Datos', 'Laboratorio'],
};
export const tipoDe = (f) => { const t = TIPOS[f.sector]; return t[Math.floor(hash(f.id, 5, 3) * t.length)]; };
