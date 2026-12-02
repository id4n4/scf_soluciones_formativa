# Auditoría de accesibilidad: newsletter

## 1. Errores de accesibilidad

1. **Imagen sin texto alternativo**: `<img src="banner.jpg">` no proporciona una alternativa textual a quienes usan lectores de pantalla. Incumple el principio **Perceptible**, WCAG 2.1, criterio **1.1.1 Contenido no textual**.
2. **Campo de email sin etiqueta asociada**: el placeholder no sustituye a un `<label>` y desaparece al escribir, por lo que el propósito del campo puede no estar claro. Incumple **Perceptible**, criterio **1.3.1 Información y relaciones**.
3. **`<span>` usado como botón**: el elemento no tiene semántica de botón ni es operable con teclado de forma estándar. Incumple **Operable**, criterio **2.1.1 Teclado**.
4. **Contraste insuficiente en el texto rosa**: el color `#f5c6c6` sobre fondo blanco no ofrece contraste suficiente para texto normal. Incumple **Perceptible**, criterio **1.4.3 Contraste mínimo**.
5. **Texto de enlace ambiguo**: «Pulsa aquí» no describe el destino del enlace. Incumple **Operable**, criterio **2.4.4 Propósito de los enlaces (en contexto)**.

## 2. HTML corregido

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Newsletter</title>
</head>
<body>
  <img src="banner.jpg" alt="Banner promocional de la tienda">

  <main>
    <h1>Suscríbete a nuestra newsletter</h1>

    <form onsubmit="suscribir(); return false;">
      <label for="email">Correo electrónico</label>
      <input
        type="email"
        id="email"
        name="email"
        autocomplete="email"
        required
      >
      <button type="submit">Suscribirme</button>
    </form>

    <p style="color: #595959">
      Si no recibes el correo, revisa la carpeta de spam.
    </p>

    <a href="privacidad.html">Lee nuestra política de privacidad</a>
  </main>
</body>
</html>
```

El texto alternativo de la imagen debe describir su contenido real; si la imagen es decorativa, se debe usar `alt=""`.

## 3. Mejora de usabilidad

Los atributos `type="email"` y `required` ayudan a detectar direcciones inválidas o vacías antes del envío. `autocomplete="email"` facilita completar el campo. Esta mejora aplica la heurística de Nielsen **Prevención de errores**.

El ejemplo presupone que la función `suscribir()` está implementada para procesar la suscripción.
