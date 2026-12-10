# Encargo: fuentes para alimentar los motores (5-dic-2026)

Edwin: «quiero un diseño mejor alimentado de fuentes: busca las series históricas o documentos con estudios que han documentado las bases para alimentar los motores».

Léelo entero antes de empezar. Contexto del modelo: `docs/DIAGNOSTICO-MOTOR.md`. Las reglas de evidencia de `investigacion/ENCARGO.md` también aplican.

## Para qué

El motor se rehará o se ampliará como un conjunto de módulos que interactúan. Edwin quiere que los actores se disputen y se alíen por el control del territorio: el Estado, la oposición, grupos civiles, medios, iglesias y grupos armados. Cada módulo necesita fuentes que lo alimenten. Una fuente sirve para uno o más **usos**:
- `entrada`: trayectorias que mueven el modelo, como el precio del café o la tasa mundial;
- `calibracion`: valores que el modelo debe reproducir;
- `validacion`: patrones que debe reproducir fuera de muestra;
- `parametro`: elasticidades estimadas en estudios;
- `estructura`: documentos que describen cómo funciona algo, por ejemplo las reglas de la cadena presupuestal.

## Módulos probables (cualquiera que sea la arquitectura final)

| Clave | Qué cubre |
|---|---|
| `economia` | Empresas, sectores, productividad, informalidad, empleo, crecimiento de largo plazo |
| `fiscal` | Impuestos, gasto, deuda, regla fiscal, calificaciones |
| `estado` | La plata por dentro: ejecución presupuestal, contratación, funcionarios, desvío de fondos, control, capacidad territorial |
| `territorio` | Municipios: presencia del Estado, control territorial, conflicto armado |
| `ilegal` | Coca, minería ilegal, contrabando, narcotráfico |
| `tierra` | Propiedad rural, informalidad de la tierra, restitución |
| `politica` | Elecciones, partidos, Congreso, coaliciones, oposición, aprobación, cortes |
| `sociedad` | Sociedad civil, protesta, sindicatos, gremios, movimientos étnicos y campesinos |
| `medios` | Propiedad, audiencias, desiertos informativos, ataques a periodistas, redes |
| `religion` | Afiliación, iglesias en política, partidos religiosos |
| `opinion` | Confianza, normas y cumplimiento, cultura ciudadana, polarización; tendencias: urbanización, educación, secularización, digitalización |
| `externo` | Commodities, tasas, EE.UU., Venezuela, ayuda, migración |
| `alianzas` | Pactos y alianzas documentados entre actores |
| `parametros` | Estudios con elasticidades y parámetros estimados |

## Formato del catálogo (`datos/catalogo/<tu-id>.json`)

Un arreglo JSON de entradas:

```json
{
  "id": "kebab-case-unico",
  "nombre": "...",
  "tipo": "serie|panel|microdatos|eventos|indice|encuesta|documento|estudio|replicacion|api|portal",
  "productor": "...",
  "url": "página principal",
  "url_datos": "enlace directo o API, o null",
  "acceso": "abierto|registro_gratuito|solicitud|pago|no_disponible",
  "licencia": "... o null",
  "formato": "csv|xlsx|dta|json|pdf|api|shp|...",
  "cobertura": {"desde": 1970, "hasta": 2024, "huecos": "... o null"},
  "unidad": "nacional-anual|departamento-anual|municipio-anual|evento-georreferenciado|individuo|hogar|empresa|...",
  "variables": ["..."],
  "modulos": ["territorio"],
  "usos": ["calibracion", "validacion"],
  "parametros": [{"nombre": "...", "valor": "...", "unidad": "...", "contexto": "...", "donde": "tabla o página"}],
  "calidad": "alta|media|baja",
  "notas": "sesgos, cortes de método, cobertura desigual",
  "verificado": {"estado": "accesible|solo_pagina|requiere_registro|no_encontrado|pendiente", "como": "curl, fetch o muestra descargada", "fecha": "2026-12"},
  "cita": "referencia completa"
}
```

## Reglas

- **Real y verificable.** Nunca inventes URL, DOI, nombres de bases ni variables. Prueba cada enlace, con `curl -sIL -o /dev/null -w "%{http_code} %{content_type}" <url>` o con WebFetch. Si no puedes verificarlo, pon `"pendiente"` y di por qué.
- **Prefiere**, en este orden:
  1. microdatos o paneles públicos con paquete de replicación;
  2. series oficiales;
  3. bases académicas;
  4. documentos.
- **Estudios:** extrae los valores de los parámetros con su tabla o página. Busca su paquete de replicación (openICPSR/AEA, Harvard Dataverse, sitio de la revista, página del autor): suelen traer datos históricos municipales listos para usar.
- **1970-1990 es escaso a escala municipal:** búscalo activamente.
- **Muestras solo en tu carpeta de descargas**, nunca en el repo. Máximo unos 50 MB por archivo; si es más grande, registra solo los metadatos.
- **Personas:** en alianzas que implican delitos, solo hechos con fallo judicial o informe oficial, con el estado del proceso.
- Español con tildes. En el JSON, los números van como números.
- Escribe solo los archivos que te asignan. No hagas commit.

## Qué entrega cada agente

- `investigacion/fuentes/<id>-<slug>.md`, una nota con:
  - qué existe;
  - la «columna vertebral» del módulo, es decir, las 3 a 6 fuentes que más alimentan;
  - qué falta;
  - cómo usar cada fuente (entrada, calibración, validación o parámetro).
- `datos/catalogo/<id>.json`, el catálogo con el formato de arriba.
- Al final de la nota, una sección «## Verificación» que llena el verificador.

## Agregado del 5-dic: choques externos e ideas nuevas (requisito de Edwin)

Las ecuaciones de cada motor deben **reaccionar a choques externos**, no solo a precios y tasas. Edwin nombró tres:
- **Avances tecnológicos:** celular, internet, redes sociales, pagos digitales, factura electrónica, semillas y técnicas agrícolas, técnicas petroleras, rendimiento de la coca, drones, automatización e IA, energías renovables.
- **Influencias de terceros:** EE.UU. (ayuda, certificación, extradición, Plan Colombia, preferencias comerciales y TLC), Venezuela (refugio de armados, comercio, migración), garantes y mediadores, FMI, OCDE y la banca multilateral, calificadoras, China, carteles extranjeros, redes religiosas y ONG extranjeras, plataformas y medios globales.
- **Nuevos movimientos sociales que cambian lo que piensa la sociedad local:** estudiantes, feminismos, ambientalismo y consultas populares, movimientos étnicos y de víctimas, auge evangélico y sus contramovimientos, anticorrupción, el estallido de 2019-2021, nuevas identidades políticas.

Agrega también los **choques naturales y sanitarios**: El Niño y La Niña, terremotos, avalanchas, pandemias y epidemias.

Busca, para cada uno:
- series o eventos históricos con los que se pueda mover y validar el modelo;
- estudios que midan su efecto, idealmente en Colombia;
- un modelo de difusión con parámetros cuando aplique: Bass para tecnologías, umbrales de Granovetter o contagio complejo de Centola para ideas y movilización.
