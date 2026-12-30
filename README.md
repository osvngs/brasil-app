<p align="center"><img src="icono-brasil.png" width="110" alt="Icono de Mi viaje a Brasil"></p>

# Mi viaje a Brasil

**Una app web para viajar a Florianópolis sin complicarse con el idioma, el dinero ni las playas.**

👉 **[Abrir la app](https://osvngs.github.io/brasil-app/)**

## Qué es

Mi viaje a Brasil es un asistente de bolsillo para viajeros que hablan español, pensado sobre todo para chilenos. Reúne en un solo lugar lo que normalmente se busca en varias aplicaciones: cómo están las playas, cuánto cuesta algo en pesos chilenos, cuánto queda del presupuesto y cómo decirlo en portugués.

Se usa desde el navegador del teléfono, es gratis y no pide crear una cuenta. También se puede instalar en la pantalla de inicio, y una parte importante funciona sin internet.

El destino actual es **Florianópolis, Santa Catarina**.

## Qué puedes hacer

| Sección | Para qué sirve |
| --- | --- |
| **Inicio** | Ver de un vistazo el clima, el saldo disponible, un conversor rápido y una playa destacada según el viento y la lluvia. |
| **Playas** | Consultar 42 playas en lista o en mapa, con calidad del agua, olas, temperatura, viento, índice UV, cámaras y cómo llegar. Se pueden buscar, filtrar y guardar como favoritas. |
| **Dinero** | Convertir entre reales (BRL) y pesos chilenos (CLP), y comparar la tasa de mercado con la tasa de Prex que ingreses. |
| **Gastos** | Registrar compras en reales o pesos, llevar el presupuesto, anotar cambios de dinero y ver en qué categorías se gasta. |
| **Guía** | Leer consejos de transporte, pagos, comida, salud y seguridad, revisar la lista de preparativos y encontrar los teléfonos de emergencia. |
| **Frases** | Buscar entre 298 frases en 25 categorías, con pronunciación escrita para hispanohablantes, audio y 58 respuestas sugeridas. |
| **Traducir** | Traducir entre español y portugués. Lo traducido queda guardado en «Mis frases». |

La app tiene tema claro, oscuro o según el sistema.

## Instalarla en el teléfono

1. Abre <https://osvngs.github.io/brasil-app/> con internet.
2. En **iPhone** (Safari), toca Compartir y luego «Agregar a inicio». En **Android** (Chrome), abre el menú y elige «Instalar app» o «Agregar a pantalla principal».
3. Espera a que el texto al final de la pantalla confirme lo que puedes usar sin internet.

## Qué funciona sin internet

| Sin conexión | Necesita conexión |
| --- | --- |
| Frases y guía | Traducir textos nuevos |
| Registrar y revisar gastos | Clima, olas y calidad del agua actualizados |
| Convertir con la última tasa guardada o con la de Prex | Actualizar la tasa de mercado |
| Favoritas y lista de preparativos | Fotos, cámaras y fondo del mapa |

El audio de las frases usa las voces del teléfono, así que puede variar según el dispositivo.

## Tus datos

- El presupuesto, los gastos, las frases y las favoritas se guardan **solo en el navegador de tu dispositivo**. No hay cuentas ni servidor propio.
- Si borras los datos del navegador o cambias de teléfono, esa información se pierde. Todavía no existe una opción de respaldo.
- Los textos nuevos que traduces se envían a MyMemory. No escribas datos personales ahí.

## Límites que conviene conocer

- **La app no indica si es seguro bañarse.** «Agua apta» se refiere solo a la calidad del agua medida por el IMA. En la playa, manda la bandera del guardavidas.
- Las olas, el viento y las temperaturas son estimaciones de un modelo, menos precisas cerca de la costa.
- 12 playas tienen cámara propia. Las demás muestran la cámara disponible más cercana, con un aviso de que no es la exacta. Algunas cámaras pueden estar fuera de línea.
- Las conversiones no incluyen comisiones de tarjetas o bancos.
- Los precios, tarifas y consejos de la guía son referencias de diciembre de 2026.

## De dónde vienen los datos

| Dato | Fuente |
| --- | --- |
| Clima y mar | [Open-Meteo](https://open-meteo.com/) |
| Calidad del agua | [IMA Santa Catarina](https://balneabilidade.ima.sc.gov.br/) |
| Tipo de cambio | [ExchangeRate-API](https://www.exchangerate-api.com) |
| Traducción | [MyMemory](https://mymemory.translated.net) |
| Cámaras | [MaaxCam](https://maaxcam.com.br/cameras) y [De Olho no Mar](https://www.deolhonomar.com.br) |
| Mapa | [OpenStreetMap](https://www.openstreetmap.org/copyright), con [Leaflet](https://leafletjs.com) |
| Fotos de playas | Guia Floripa y otros sitios, con el crédito en cada foto |

## Para desarrollar

La app está hecha con HTML, CSS y JavaScript, sin framework, dependencias que instalar ni paso de compilación. Para verla en tu computador necesitas Git y Python 3:

```bash
git clone https://github.com/osvngs/brasil-app.git
cd brasil-app
python3 -m http.server 8000
```

Luego abre <http://localhost:8000>. Hace falta un servidor local porque el modo sin conexión no funciona al abrir `index.html` como archivo.

### Archivos principales

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura de todas las secciones |
| `app.js` | Navegación, dinero, gastos, lista de frases y tema |
| `preview.js` | Pantalla de inicio e iconos |
| `playas.js`, `mapa.js` | Playas, cámaras, condiciones y mapa |
| `frases.js`, `respuestas.js`, `pronunciar.js` | Frases, respuestas y pronunciación |
| `translator.js`, `idioma.js` | Traductor y navegación de frases |
| `guia.js`, `guide-ui.js` | Contenido y pantalla de la guía |
| `style.css`, `preview.css` | Estilos |
| `sw.js`, `manifest.json` | Uso sin conexión e instalación |
| `data/balneabilidade.json` | Última calidad del agua descargada del IMA |

### Antes de publicar un cambio

- Todo lo que llega a `main` se publica en GitHub Pages.
- Si cambias un archivo de la interfaz, sube el número de `version` en `sw.js`. Sin eso, quienes ya usan la app seguirán viendo la versión anterior.
- Las fechas del viaje (18 al 28 de enero de 2027) están escritas en el código, en `index.html`, `app.js` y `preview.js`.
- GitHub Actions actualiza la calidad del agua dos veces al día con `scripts/balneabilidade.py`. No edites a mano `data/balneabilidade.json`.
