# Websockets · BTC/USDT en directo

**HTML · CSS · JavaScript · WebSocket · JSON**

Práctica de integración con una API de datos en tiempo real. Muestra el último precio de BTC expresado en USDT y el estado de la conexión.

## Problema

¿Cómo actualizamos una interfaz cada vez que cambia un dato remoto sin recargar la página ni repetir peticiones HTTP?

## Solución

El navegador abre una conexión segura con el canal público [BTC/USDT de Binance](https://developers.binance.com/docs/binance-spot-api-docs/web-socket-streams). Al recibir un evento `24hrTicker`, lee el campo `c`, comprueba el importe y lo compara con el valor anterior. El indicador de dirección complementa el cambio de color.

## Resultado

La vista distingue la apertura de la conexión, las variaciones del precio y la desconexión. Un mensaje inválido deja intacto el último valor válido. Al cerrarse el canal se retira la cotización para evitar presentarla como actual. Recarga la página para volver a conectar.

## Instalación y pruebas

Desde la raíz del proyecto, con Python 3 instalado, ejecuta:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abre [la aplicación local](http://127.0.0.1:8000/). El canal requiere acceso a Binance por el puerto 9443 y puede no estar disponible en algunas redes o regiones. No se necesitan credenciales ni un proceso de compilación.

Con Node.js 22 o superior, ejecuta `node --test` para probar mensajes y estados de conexión sin depender de la red.

## Enlaces

- [Cliente WebSocket](script.js)
- [Pruebas con eventos simulados](test/stream.test.js)
