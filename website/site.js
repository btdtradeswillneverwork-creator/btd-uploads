document.documentElement.classList.add('js');

const bar = document.querySelector('.bar'), menu = document.querySelector('.menu');
const setMenu = open => { bar.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setMenu(!bar.classList.contains('open')));
document.getElementById('nav').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && bar.classList.contains('open')) { setMenu(false); menu.focus(); } });

const setups = [
  ['Opening range', 'Price breaks out of the range it made in the first minutes of the session.'],
  ['IFVG', 'A fair value gap that failed and flipped to the other side.'],
  ['Fair value gap', 'Price comes back to fill a gap it left behind on a fast move.'],
  ['ICT sweep', 'A liquidity grab past a high or low, then a shift in structure.'],
  ['Order block', 'The last candle before a strong move, watched for a reaction when price returns.'],
  ['VWAP', 'Pullbacks to the average price of the day, weighted by volume.'],
  ['EMA trend', 'Moving averages lined up in one direction. The free BTD script draws this one.'],
  ['Key levels', "Yesterday's high and low, and how price reacts when it gets there."],
  ['RSI divergence', 'Price makes a new high or low, but momentum disagrees.'],
  ['Squeeze', 'A quiet, tight range that finally breaks.'],
  ['Gap fill', 'The market opens away from the last close, then trades back to it.'],
  ['Mean reversion', 'A stretched move that snaps back toward its average.']
];
const chips = document.querySelector('.chips'), say = document.querySelector('.say');
const buttons = setups.map(([name, about]) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = name;
  b.addEventListener('click', () => {
    buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
    say.querySelector('h3').textContent = name; say.querySelector('p').textContent = about;
  });
  chips.append(b);
  return b;
});
buttons[0].click();

const giveaway = document.getElementById('giveaway');
if (Date.now() > Date.parse(giveaway.dataset.until)) document.querySelectorAll('#giveaway, #nav a[href="#giveaway"]').forEach(x => x.remove());
