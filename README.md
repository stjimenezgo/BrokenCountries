# Broken Countries

Un juego tipo SimCity, con su laboratorio, para **intentar salvar la economía de un país latino** (una Colombia estilizada) y descubrir por qué la intuición suele fallar.

- **El juego** (`index.html`): mapa en 3D donde cada edificio es una empresa del modelo. Presupuesto con partidas (policía, bomberos, salud, educación, infraestructura, subsidios), impuestos, leyes, bonos, capas del mapa, periódico, huelgas, incendios, olas de robos, epidemias y camiones de empresas que se mudan al vecino. Un consejo de asesores vigila las señales tempranas (déficit, colchón del mercado de deuda, malestar social, crimen…), avisa cuando se ponen amarillas o rojas y lleva a la gráfica que las muestra.
- **El laboratorio** (`lab.html`): las mismas reglas con gráficas, el paradigma Estructura–Conducta–Desempeño, la curva de Laffer emergente, el Monte Carlo de la "tasa de países quebrados" y el documento matemático.

Debajo corre un **modelo por agentes**:

- Empresas que compiten (Cournot), se informalizan, entran, salen, cabildean por barreras y se mudan al país vecino.
- Seis regiones con infraestructura, capital humano, seguridad, salud, empleo, migración y demanda, más crimen, incendios y epidemias.
- Un gobierno (tú) con 16 palancas de impuestos, gasto, comercio, trabajo y deuda, y una prioridad de inversión por región.
- Cinco países vecinos con frontera por tierra y límites en el mar, y diez acuerdos comerciales que se pueden denunciar o negociar: cada producto paga un arancel distinto en cada destino.
- Huelgas que nacen del malestar (salario real, inflación, recortes, impuestos nuevos) y que se pueden negociar.
- Prestamistas heterogéneos (pensiones, fondos globales, hedge funds y fondos buitre) que deciden a qué spread financiar al país. Cuando los conservadores se llenan, aparecen otros que valoran el riesgo distinto.

La curva de Laffer, la "tasa de países quebrados" y los dilemas entre quebrar, perder elecciones o provocar un estallido social **emergen** de esas reglas: no están programados.

📐 El modelo matemático completo está en [docs/MODELO.md](docs/MODELO.md) y también se ve en el laboratorio, pestaña *Modelo matemático*. La sección 18 compara este modelo con SimCity.

## Correrlo

No necesita instalación ni compilación. Son módulos ES que se sirven como archivos estáticos.

```bash
node tools/serve.js 8080
```

Abre `http://localhost:8080` para el juego y `http://localhost:8080/lab.html` para el laboratorio. Cualquier servidor estático sirve; no funciona abriendo `index.html` como archivo.

Para correr el modelo sin interfaz (calibración y experimentos):

```bash
node tools/headless.js baseline 1   # una partida con el statu quo, semilla 1
node tools/headless.js mc 200       # Monte Carlo de todos los paquetes de política
node tools/headless.js laffer vat   # barrido de Laffer para el IVA
```

## Publicarlo en GitHub Pages

1. Sube el repositorio a GitHub.
2. Ve a *Settings → Pages → Deploy from a branch* y elige `main` con la carpeta `/ (root)`.
3. El archivo `.nojekyll` ya está incluido para que Pages sirva los `.md` y los módulos tal cual.

## Estructura

| Archivo | Qué tiene |
|---|---|
| `src/config.js` | **Todos los supuestos**: regiones, sectores, prestamistas, palancas y parámetros |
| `src/model.js` | Motor trimestral: costos, mercados, cuentas, gobierno, macro, regiones y dinámica de empresas |
| `src/debt.js` | Mercado de deuda, prestamistas, default, buitres, reestructuración y holdouts |
| `src/cournot.js` | Equilibrio de Cournot con costos heterogéneos |
| `src/experiments.js` | Paquetes de política, Monte Carlo y curva de Laffer emergente |
| `index.html`, `src/game/`, `css/game.css`, `css/v3d.css` | El juego: vista 3D (`v3d/`), vista isométrica de respaldo si no hay WebGL 2 o con `?2d` (`iso.js`), mapa de baldosas (`map.js`) y ventanas tipo SimCity (`game.js`) |
| `vendor/three/`, `recursos/` | three.js 0.187 (MIT), la fuente Saira (OFL), los íconos del juego y las fotos del mapa que se ven al abrir en el celular |
| `herramientas/arranque/` | Vuelve a tomar esas fotos (`foto.mjs`) y a escribir la lista de archivos que se piden al abrir (`precarga.mjs`). Se corren cuando cambia el mapa o los módulos; `motores/pruebas/arranque.prueba.js` avisa |
| `herramientas/ps5/` | Bancos de prueba de la vista 3D y cotejo de que la ocupación del mapa no cambió |
| `lab.html`, `src/ui.js`, `css/styles.css` | Interfaz del laboratorio |
| `docs/MODELO.md` | Las ecuaciones, la calibración y los resultados preliminares |
| `tools/` | Servidor local y corredor sin interfaz |

## Advertencia

Es un laboratorio de mecanismos, no un pronóstico. Los parámetros son plausibles, no estimados, y están a la vista para discutirlos. El modelo no conoce ideologías: solo ve palancas.
