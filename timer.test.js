// Exécuter avec : node --test timer.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const { formatTime, nextPhase, remainingSeconds } = require('./timer.js');

test('affiche les minutes et secondes sur deux chiffres', () => {
  assert.equal(formatTime(65), '01:05');
  assert.equal(formatTime(1500), '25:00');
});

test('arrondit les secondes et évite les valeurs négatives', () => {
  assert.equal(formatTime(0.1), '00:01');
  assert.equal(formatTime(-3), '00:00');
});

test('alterne travail et pause', () => {
  assert.equal(nextPhase('work'), 'rest');
  assert.equal(nextPhase('rest'), 'work');
});

test('calcule le temps restant à partir de l’échéance', () => {
  assert.equal(remainingSeconds(5000, 2500), 3);
  assert.equal(remainingSeconds(5000, 5000), 0);
  assert.equal(remainingSeconds(5000, 6000), 0);
});
