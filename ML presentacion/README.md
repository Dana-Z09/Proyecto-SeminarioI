# Presentación ML — Proyecto colaborativo

Presentación HTML interactiva (12 diapositivas) basada en **Online Retail II**. 
Los resultados y visualizaciones proceden de los notebooks del proyecto; no se descargan datos al abrirla.

## Cómo verla

1. Descomprimir el ZIP **conservando la estructura de carpetas**.
2. Abrir toda la carpeta en Visual Studio Code (**Archivo → Abrir carpeta**).
3. Iniciar **Live Server** sobre `index.html` (clic derecho → *Open with Live Server*).
4. En el navegador, usar las flechas ←/→ para navegar por las 12 diapositivas; `N` abre o cierra el guion.
5. También se puede abrir cada `Expositora_*.html` para ver solo sus cuatro diapositivas.

> No se debe abrir directamente `assets/plotly.min.js` ni editarlo. Es una biblioteca de terceros.
> Los 4 HTML deben permanecer junto a la carpeta `assets`. **No subir solo un HTML**.

## Qué archivo editar

| Cambio deseado | Archivo |
|---|---|
| Texto, distribución y componentes visibles de diapositivas 1–4 | `Expositora_1_Diapositivas_01-04.html` |
| Texto, distribución y componentes visibles de diapositivas 5–8 | `Expositora_2_Diapositivas_05-08.html` |
| Texto, distribución y componentes visibles de diapositivas 9–12 | `Expositora_3_Diapositivas_09-12.html` |
| Texto hablado que aparece con **Guion (N)** | `assets/notas.js` |
| Valores numéricos o series de los gráficos | `assets/datos.js` |
| Tipo y formato de gráficos, funciones de interacción | `assets/graficas.js` |
| Colores, tamaños y diseño común | `assets/estilos.css` |
| Navegación dentro de cada archivo | `assets/navegacion.js` |
| Controles de la presentación completa | `index.html`, `assets/integracion.js`, `assets/integracion.css` |
| Biblioteca Plotly sin conexión a internet | `assets/plotly.min.js` (NO EDITAR) |

**¡Ojo!** Cambiar el texto visible de una diapositiva no cambia por sí mismo el texto de su guion: este se almacena en `assets/notas.js`.

**Gráficas:** los arreglos y objetos se guardan en `assets/datos.js` dentro de `const D`. Si editas allí un valor que usa `graficas.js`, se verá reflejado al recargar la página. Algunas cifras destacadas también figuran en el HTML visible o están escritas directamente en `graficas.js` (por ejemplo, puntos porcentuales); revisarlas al cambiar resultados.

## Trabajo de tres personas con GitHub

1. Crear un repositorio **privado** y subir estos archivos manteniendo la carpeta `assets`.
2. Dar acceso como colaboradoras a las otras expositoras.
3. Cada una crea una rama desde `main`: `expo-1`, `expo-2` o `expo-3`.
4. Cada expositora modifica principalmente su propio HTML, sin alterar los otros dos.
5. Para cambios en `datos.js`, `notas.js` o estilos comunes, coordinar con las demás y trabajar mediante *pull requests* (o dividir el trabajo por secciones).
6. Revisar e integrar los tres *pull requests* a `main`; luego usar **Git Pull** en cada computadora para obtener la versión completa.

No activar GitHub Pages si la presentación debe mantenerse privada. Se puede ejecutar con Live Server en cada computadora.

## Estructura

```
index.html
Expositora_1_Diapositivas_01-04.html
Expositora_2_Diapositivas_05-08.html
Expositora_3_Diapositivas_09-12.html
assets/
  estilos.css
  integracion.css
  plotly.min.js
  datos.js
  notas.js
  graficas.js
  navegacion.js
  integracion.js
```

Los datos fueron extraídos de las ejecuciones guardadas en los notebooks del proyecto; este HTML es una presentación de resultados, no un entrenamiento en tiempo real.
