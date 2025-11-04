README — Proyecto de pruebas y validaciones
Generado: 2025-10-12 03:47

Estructura de carpetas (punto a):
/
├── index.html                → versión principal (usa JS minificado)
├── index_hidden.html         → versión con JS ofuscado (punto j)
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   ├── app.js           → código comentado
    │   ├── app.min.js       → versión minificada (punto i)
    │   └── hidden.js        → versión ofuscada (punto j)
    └── img/
        ├── logo.svg
        └── css3-valid.svg   → “badge” visual CSS3 (punto h)

Instrucciones por punto:
a) Organización: ver árbol anterior. HTML/CSS/JS separados; imágenes en /assets/img; JS minificado en /assets/js.
b) Verificación de propiedad: opciones típicas — meta tag en <head>, archivo HTML de verificación en raíz, TXT DNS, GA/GTM. Recomendado: TXT DNS (persistente) o archivo HTML (rápido).
c) Modo Quirks/Standards: al cargar, aparece un alert con el modo (usando document.compatMode). Toma captura.
d) Hora en consola: abre DevTools (F12) → Consola; se imprime la hora HH:MM:SS cada segundo.
e) Hora en la página: el bloque “Hora actual” se actualiza cada segundo; la página se recarga automáticamente cada 10 s.
f) Validar HTML: abre https://validator.w3.org/ y valida index.html; corrige hasta cumplir HTML5 (esta plantilla usa <!DOCTYPE html>).
g) Validar CSS: abre https://jigsaw.w3.org/css-validator/ y valida assets/css/styles.css.
h) Logotipo CSS3: se incluye css3-valid.svg en el pie como indicativo visual.
i) Minificar JS: se suministra app.min.js. La versión principal (index.html) lo referencia y el sitio funciona igual (probar en varios navegadores).
j) Ocultar código JS: en navegadores el JS siempre es visible; se puede dificultar con ofuscación/minificado. Se incluye hidden.js que decodifica y evalúa el payload en base64. Abre index_hidden.html para probar. Nota: esto no es seguridad; solo ofuscación.

Sugerencias de verificación adicional:
- Pruebas manuales: navegación, formularios, accesibilidad básica (teclado, contraste).
- Pruebas automáticas: Lighthouse (rendimiento/SEO/a11y), validadores W3C, linters.
