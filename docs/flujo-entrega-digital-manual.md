# CRIXOBAY — flujo de entrega digital manual

## Decisiones aprobadas
- Canales de entrega: WhatsApp y correo electrónico.
- Compra al proveedor: manual, pedido por pedido.
- Responsable de registrar la entrega: secretario.
- No se integra todavía ningún proveedor externo ni se automatiza la compra.

## Flujo operativo
1. El cliente confirma el carrito y facilita nombre, WhatsApp y correo electrónico.
2. El backend crea el pedido con estado `pendiente_compra` y guarda una copia inmutable de los artículos, cantidades, precios y región/plataforma elegidas.
3. El secretario abre el pedido en su panel y revisa el pago. Solo los pedidos cuyo pago esté validado pueden pasar a compra.
4. El secretario compra el código manualmente al proveedor y registra el código, proveedor, referencia de compra y región/plataforma. El código no debe mostrarse al cliente antes de la entrega.
5. El secretario envía el código por WhatsApp y por correo electrónico usando los datos del pedido.
6. Tras comprobar ambos envíos, el secretario pulsa «Confirmar entrega». El backend registra quién lo hizo y cuándo y cambia el estado a `entregado`.
7. Si falta un canal, el pedido permanece en `entrega_parcial`; si la compra falla, pasa a `incidencia`. Se puede reintentar el envío sin crear otro pedido.

## Estados
- `pendiente_pago`
- `pendiente_compra`
- `en_compra`
- `codigo_registrado`
- `entrega_parcial`
- `entregado`
- `incidencia`
- `cancelado`

## Datos mínimos
Pedido: id, cliente_id (si existe), nombre, teléfono WhatsApp, correo, líneas del pedido, moneda, total, estado, estado_pago, fecha_creación, fecha_actualización.
Entrega digital: pedido_id, producto/SKU, región, plataforma, código cifrado o protegido, proveedor, referencia de compra, enviado_whatsapp, enviado_email, confirmado_por, confirmado_en.
Auditoría: actor, acción, pedido_id, fecha y metadatos no sensibles.

## Permisos y seguridad
- Solo el secretario autorizado y el administrador pueden consultar pedidos digitales; el secretario puede registrar compra, código y confirmar entrega.
- El cliente nunca puede cambiar el estado del pedido ni consultar códigos ajenos.
- No incluir códigos, contraseñas ni claves de proveedor en el frontend, repositorio, logs o URL.
- Guardar los códigos en el backend con acceso restringido; idealmente cifrados en reposo.
- Validar en el servidor el estado del pago y los permisos en cada mutación. No confiar en el estado enviado por el navegador.
- Evitar doble entrega: las operaciones de confirmación deben ser idempotentes y registrar auditoría.
- No marcar entregado hasta que se hayan comprobado los dos canales. Si el correo o WhatsApp falla, conservar el estado parcial y permitir reintento.
- No enviar automáticamente WhatsApp ni correo hasta configurar y probar proveedores de mensajería/correo. En la primera versión el secretario puede enviar manualmente y marcar cada canal.

## API propuesta (pendiente de adaptar al Worker real)
- `GET /admin/digital-orders?status=` — lista filtrada para personal autorizado.
- `GET /admin/digital-orders/:id` — detalle del pedido.
- `POST /admin/digital-orders/:id/purchase` — registrar compra y referencia del proveedor.
- `POST /admin/digital-orders/:id/code` — guardar el código y sus datos de región/plataforma.
- `POST /admin/digital-orders/:id/delivery` — registrar canal enviado: `whatsapp` o `email`.
- `POST /admin/digital-orders/:id/confirm-delivery` — confirmación final del secretario.
- `GET /account/orders/:id` — estado visible para el cliente, sin exponer el código salvo que se decida habilitarlo de forma autenticada.

## Antes de activar en producción
El Worker `crixo-api` y el esquema D1 `crixo-db` deben inspeccionarse y migrarse de forma compatible. El repositorio Pages contiene el frontend, pero no incluye el código del Worker ni su esquema actual; por eso esta especificación no crea todavía endpoints operativos ni altera el checkout en producción. También hay que definir cómo se valida el pago y qué método se usará para el correo y WhatsApp.


## Panel del secretario: implementación manual
- Mostrar una bandeja de pedidos con filtros por estado y búsqueda por número, cliente o producto.
- Abrir el detalle del pedido y consultar contacto WhatsApp, correo, artículos, región/plataforma, total y estado del pago.
- Acciones disponibles: iniciar compra, registrar proveedor y referencia, guardar el código de forma protegida, marcar envío por WhatsApp, marcar envío por correo y confirmar entrega.
- La confirmación final solo se habilita cuando el pago está validado y ambos canales figuran como enviados.
- Guardar en auditoría el usuario secretario, fecha y acciones. No mostrar códigos a otros clientes ni permitir que el cliente cambie estados.

## Pendientes del modo administrador: catálogo
- Añadir campos para crear y editar el precio de cada producto, con moneda y precio visible al cliente.
- Permitir subir una imagen principal y hasta 3 imágenes adicionales por producto.
- Permitir adaptar imágenes antes de guardarlas: recortar, ajustar encuadre y proporción, y previsualizar cómo se verán en las tarjetas y en el detalle del producto.
- Permitir reordenar imágenes, elegir cuál es la principal y eliminar/reemplazar imágenes.
- Guardar imágenes en almacenamiento de objetos (por ejemplo Cloudflare R2) y guardar en D1 solo sus URLs/identificadores y metadatos; validar tipo, tamaño y permisos de administrador.
- Los cambios de precio e imágenes deben persistir en el backend y reflejarse en la tienda sin editar manualmente el HTML.

## Bloqueo técnico actual
El repositorio Pages contiene un archivo _worker.js que solo sirve recursos estáticos y delega el resto a env.ASSETS.fetch(request). La API real está configurada en https://crixo-api.timoteoobiang77.workers.dev, pero su código fuente y el esquema de crixo-db no están en este repositorio. No crear endpoints ni cambiar el checkout a ciegas: primero hay que obtener acceso al código del Worker y revisar las tablas, autenticación y validación de pagos.
