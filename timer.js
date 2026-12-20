// Fonctions indépendantes du navigateur, également utilisées par les tests.
function formatTime(seconds) {
  const safe = Math.max(0, Math.ceil(seconds));
  return String(Math.floor(safe / 60)).padStart(2, '0') + ':' + String(safe % 60).padStart(2, '0');
}

function nextPhase(phase) {
  return phase === 'work' ? 'rest' : 'work';
}

function remainingSeconds(deadline, now) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { formatTime, nextPhase, remainingSeconds };
}

if (typeof document !== 'undefined') {
  const byId = id => document.getElementById(id);
  const settings = byId('settings');
  const work = byId('work');
  const rest = byId('rest');
  const toggle = byId('toggle');
  const status = byId('status');
  let phase = 'work';
  let seconds = 25 * 60;
  let deadline = 0;
  let interval = null;

  function duration() {
    return Number(phase === 'work' ? work.value : rest.value) * 60;
  }

  function render() {
    byId('display').textContent = formatTime(seconds);
    byId('phase').textContent = phase === 'work' ? 'Travail' : 'Pause';
    toggle.textContent = interval !== null ? 'Mettre en pause' : seconds === duration() ? 'Démarrer' : 'Reprendre';
    settings.disabled = interval !== null;
  }

  function stop() {
    if (interval !== null) clearInterval(interval);
    interval = null;
  }

  function tick() {
    seconds = remainingSeconds(deadline, Date.now());
    if (seconds === 0) {
      stop();
      phase = nextPhase(phase);
      seconds = duration();
      status.textContent = phase === 'rest' ? 'Travail terminé. Pause prête.' : 'Pause terminée. Travail prêt.';
    }
    render();
  }

  toggle.addEventListener('click', () => {
    if (interval !== null) {
      seconds = remainingSeconds(deadline, Date.now());
      stop();
      if (seconds === 0) {
        phase = nextPhase(phase);
        seconds = duration();
      }
      status.textContent = 'Minuteur en pause.';
      render();
      return;
    }
    if (!work.reportValidity() || !rest.reportValidity()) return;
    deadline = Date.now() + seconds * 1000;
    interval = setInterval(tick, 200);
    status.textContent = 'Minuteur démarré.';
    render();
  });

  function reset() {
    stop();
    phase = 'work';
    seconds = work.validity.valid ? duration() : 25 * 60;
    status.textContent = 'Minuteur réinitialisé.';
    render();
  }

  byId('reset').addEventListener('click', reset);
  settings.addEventListener('change', reset);
  render();
}
