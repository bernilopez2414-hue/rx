# Pixel Market — simulador independiente

Catálogo de demostración en español, inspirado en la estructura de un mercado de videojuegos. No es Roblox. No compra ni entrega Robux reales, no inicia sesión en Roblox ni solicita cookies, contraseñas, pagos o tokens. El saldo, inventario e historial son ficticios y se guardan únicamente en el navegador; no hay base de datos. Las notificaciones son locales y no llegan a usuarios de Roblox. Los artículos son ilustraciones originales de prueba, no productos reales.

## Publicar en Vercel (GitHub)
1. Descomprime el ZIP.
2. Crea un repositorio en https://github.com/new (puede ser privado).
3. Sube los archivos y carpetas de esta carpeta a la raíz del repositorio (`public`, `api`, `package.json`, `vercel.json`, etc.). No subas solo el ZIP.
4. En https://vercel.com/new importa el repositorio. Framework Preset: Other. La configuración incluida usa `public` como Output Directory y una función Node.js en `api/user.js`. No hacen falta variables de entorno ni comando de compilación.
5. Pulsa Deploy. Abre el enlace que Vercel asigne y prueba el mercado y la búsqueda con un nombre público existente de Roblox. Si se usa comercialmente, revisa los términos del plan Vercel.

## Prueba en Windows antes de publicar
Instala Node.js 22 LTS desde https://nodejs.org/. Abre una terminal en esta carpeta y ejecuta `npm run dev`. Abre http://localhost:3000. No se necesitan dependencias npm. Para verificar la lógica ejecuta `npm test`.

## Uso
- Engranaje: editar saldo virtual (hasta 30 dígitos, sin límite práctico para una demostración).
- Simular envío: busca el nombre exacto de un usuario público, indica la cantidad y confirma. La operación únicamente descuenta créditos locales. El usuario de Roblox no recibe nada.
- Mercado: filtra, busca y compra artículos ficticios. Inventario e historial reflejan estas acciones locales.
- Para reiniciar, borra los datos del sitio en tu navegador.

## API pública
La ruta `GET /api/user?username=...` consulta `POST https://users.roblox.com/v1/usernames/users` y, si está disponible, una miniatura pública en `https://thumbnails.roblox.com/v1/users/avatar-headshot`. El servidor no guarda datos de perfiles y no devuelve perfiles falsos cuando la consulta falla. Roblox puede limitar o cambiar sus endpoints. En caso de error se muestra un aviso y no se habilita la simulación de envío. No hay integración de transferencias reales.

Pruebas automatizadas: cálculo exacto, saldo insuficiente, entradas inválidas, usuario inexistente y respuestas de API simuladas. La conectividad real debe comprobarse en el despliegue.
