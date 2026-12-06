# Paso Urbano

Proyecto de Aplicaciones Web I de Ramiro Esteban Cardona. La tienda está dedicada al calzado.

## Sitio publicado

[Paso Urbano en GitHub Pages](https://ramiroc20.github.io/Paso-Urbano/)

## Tecnologías

HTML5, CSS (Flexbox y Grid), Bootstrap 5 y JavaScript.

## Ejecución local

Abrí la carpeta del proyecto en Visual Studio Code y usá **Open with Live Server** sobre `index.html`. Si tenés Python instalado, también podés ejecutar `python -m http.server 8000` desde la raíz y abrir `http://localhost:8000`.

## Estado

La portada y las cinco páginas de categoría comparten la navegación y el pie de página. El catálogo incluye 20 productos ficticios que se cargan desde `data/productos.json` mediante `fetch`. Las fotos son generadas para este proyecto. El carrito calcula subtotales y total en pesos argentinos y se conserva durante la sesión activa. La preferencia de tema se conserva entre visitas en `localStorage`.

## Cuentas de prueba

Desde el menú, entrá a **Iniciar sesión** y elegí **Crear una cuenta**. Usá datos ficticios. Las cuentas de prueba se guardan en el navegador con `localStorage` y la sesión activa usa `sessionStorage`. Probá cerrar sesión desde el menú.
