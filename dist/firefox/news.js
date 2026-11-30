// What's new, for the versions worth telling people about after an update: a few short lines each, newest
// first. After an update that passes one of these, PSA's panel shows a "New" tag for two weeks, or until it is
// clicked; it opens welcome.html?new=<version>, which lists that version's lines. Used by background.js and
// the welcome page.
const NEWS = {
  '1.13.1': [
    ['Finer steps', '[ and ], the pill\'s − and +, and scrolling on it now change the speed by 0.05×.'],
    ['Speed flash', 'Press [ or ] with the panel closed and the new speed shows big over the player.'],
    ['Scroll on the pill', 'Scroll over the pill to make it faster or slower.'],
    ['Time saved', 'The settings page now shows how much time playing faster has saved you.'],
    ['A smoother look', 'The speed rolls to its new value, and the panel and pill are frosted glass.'],
  ],
};

// The newest version with news that an update from `previous` to `current` passes, or '' for none.
function newsSince(previous, current) {
  const parts = (v) => String(v || '0').split('.').map((n) => parseInt(n, 10) || 0);
  const compare = (a, b) => {
    const x = parts(a);
    const y = parts(b);
    for (let i = 0; i < Math.max(x.length, y.length); i += 1) {
      if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0);
    }
    return 0;
  };
  return Object.keys(NEWS)
    .filter((v) => compare(v, previous) > 0 && compare(v, current) <= 0)
    .sort(compare)
    .pop() || '';
}
