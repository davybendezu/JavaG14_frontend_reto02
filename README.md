# La Cafetería 

Sistema de pedidos de café 

## Archivos

| Archivo        | Descripción                                                            |
|----------------|------------------------------------------------------------------------|
| `index.html`   | Interfaz visual del sistema de pedidos                                 |
| `cafeteria.js` | Lógica de promesas (`recibirPedido`, `prepararCafe`, `procesarPedido`) |
| `style.css`    | Estilos de la interfaz                                                 |

## Cómo ejecutarlo

1. Descarga o clona el repositorio.
2. Abrí el archivo `index.html` directamente en el navegador (doble clic o arrastrar).
3. No requiere instalación ni servidor.

## Cómo usar

- Hacé clic en uno de los productos del menú o escribe uno en el campo de texto.
- Presiona el botón **Pedir** o la tecla `Enter`.
- El pedido tarda ~6 segundos en completarse (3 seg por paso).
- El resultado se muestra en el **Registro de actividad** y en la **consola del navegador** (`F12`).

## Menú disponible

`espresso` · `cappuccino` · `latte` · `americano`

## Posibles resultados

- **Éxito** — el café se entrega correctamente.
- **Producto no encontrado** — el producto no está en el menú.
- **Máquina rota** — fallo aleatorio con 20% de probabilidad al preparar el café.