const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

test('conexión, dirección, mensajes inválidos y cierre', () => {
  const elements = {};
  const socket = {};
  vm.runInNewContext(fs.readFileSync('script.js', 'utf8'), {
    WebSocket: class { constructor() { return socket; } },
    document: { getElementById(id) { return elements[id] = {}; } }
  });
  const price = elements['bitcoin-price'];
  const status = elements['connection-status'];
  socket.onopen();
  assert.equal(status.textContent, 'Conectado');
  const emit = c => socket.onmessage({ data: JSON.stringify({ e: '24hrTicker', c }) });
  emit('45');
  assert.match(price.textContent, /45,00 USDT/);
  emit('46');
  assert.equal(price.className, 'price up');
  emit('42.1234');
  assert.equal(price.className, 'price down');
  const last = price.textContent;
  emit('bad');
  socket.onmessage({data: '{'});
  assert.equal(price.textContent, last);
  socket.onerror();
  assert.equal(status.textContent, 'Error');
  socket.onclose();
  assert.equal(status.textContent, 'Desconectado');
  assert.doesNotMatch(price.textContent, /USDT/);
});
