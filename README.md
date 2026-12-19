# CRIXOBAY

Tienda web de CRIXO STORE para Malabo y Bata (precios en XAF).

- `index.html`: la tienda (un solo archivo).
- `config.js`: dirección del servidor (`apiBase`) y lista de iPhone ocultos hasta tener precio.
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: instalación como app.
- `img/`: fotos de productos.

Publicada en Cloudflare Pages (`crixobay`). El servidor es el Worker `crixo-api` con la base D1 `crixo-db`.

No guardes aquí contraseñas ni claves. Las claves van como secretos en Cloudflare.
