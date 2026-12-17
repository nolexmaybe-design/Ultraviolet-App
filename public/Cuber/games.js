const proto = ['h','t','t','p','s',':','/','/'].join('');
const mk = (h, p) => proto + h + (p || '');
const iconUrl = (domain) => mk('https://google.com', '/s2/favicons?sz=128&domain=' + domain);

const gamesList = [
  ['Slow Roads', 'slowroads.io', '/'],
  ['2048', 'gabrielecirulli.github.io', '/2048/'],
  ['Hextris', 'hextris.github.io', '/hextris/'],
  ['Sandspiel', 'sandspiel.club', '/'],
  ['PolyTrack', 'kodub.com', '/apps/polytrack'],
  ['Eaglercraft 1.8', 'eaglercraft.com', '/mc/1.8.8/'],
  ['Pac-Man', 'macek.github.io', '/google_pacman/'],
  ['Cookie Clicker', 'orteil.dashnet.org', '/cookieclicker/'],
  ['Territorial.io', 'territorial.io', '/'],
  ['Diep.io', 'diep.io', '/'],
  ['Krunker', 'krunker.io', '/'],
  ['Paper.io 2', 'paper-io.com', '/'],
  ['Slither.io', 'slither.io', '/'],
  ['Flappy Bird', 'flappybird.io', '/'],
  ['Little Alchemy 2', 'littlealchemy2.com', '/'],
  ['csTimer', 'cstimer.net', '/'],
  ['Agar.io', 'agar.io', '/'],
  ['Hole.io', 'hole-io.com', '/'],
  ['Skribbl.io', 'skribbl.io', '/'],
  ['Gartic Phone', 'garticphone.com', '/'],
  ['Shell Shockers', 'shellshock.io', '/'],
  ['Smash Karts', 'smashkarts.io', '/'],
  ['1v1.LOL', '1v1.lol', '/'],
  ['ZombsRoyale.io', 'zombsroyale.io', '/'],
  ['Surviv.io (Suroi)', 'suroi.io', '/'],
  ['Ev.io', 'ev.io', '/'],
  ['Venge.io', 'venge.io', '/'],
  ['Voxiom.io', 'voxiom.io', '/'],
  ['Bloxd.io', 'bloxd.io', '/'],
  ['Moomoo.io', 'moomoo.io', '/'],
  ['Starve.io', 'starve.io', '/'],
  ['Taming.io', 'taming.io', '/'],
  ['Lordz.io', 'lordz.io', '/'],
  ['Splix.io', 'splix.io', '/'],
  ['Powerline.io', 'powerline.io', '/'],
  ['Wormate.io', 'wormate.io', '/'],
  ['Worms.zone', 'worms.zone', '/'],
  ['Wings.io', 'wings.io', '/'],
  ['Brutal.io', 'brutal.io', '/'],
  ['Deeeep.io', 'deeeep.io', '/'],
  ['Mope.io', 'mope.io', '/'],
  ['Arras.io', 'arras.io', '/'],
  ['Scenexe.io', 'scenexe.io', '/'],
  ['Bonk.io', 'bonk.io', '/'],
  ['HaxBall', 'https://haxball.com', '/play'],
  ['Curve Fever Pro', 'curvefever.pro', '/'],
  ['BuildRoyale.io', 'buildroyale.io', '/'],
  ['Kour.io', 'kour.io', '/'],
  ['Deadshot.io', 'deadshot.io', '/'],
  ['Cryzen.io', 'cryzen.io', '/'],
  ['Narrow.one', 'narrow.one', '/'],
  ['Vectaria.io', 'vectaria.io', '/'],
  ['Minefun.io', 'minefun.io', '/'],
  ['Betrayal.io', 'betrayal.io', '/'],
  ['Among Us (Net)', 'netgames.io', '/'],
  ['Codenames', 'codenames.game', '/'],
  ['Chess.com', 'https://chess.com', '/play/computer'],
  ['Lichess', 'lichess.org', '/'],
  ['Sudoku.com', 'sudoku.com', '/'],
  ['Wordle', 'https://nytimes.com', '/games/wordle/index.html'],
  ['Tetris (Jstris)', 'https://jezevec10.com', '/'],
  ['Tetr.io', 'tetr.io', '/'],
  ['Geometry Dash (Scratch)', 'turbowarp.org', '/105500895/embed'],
  ['Subway Surfers (Poki)', 'poki.com', '/en/g/subway-surfers'],
  ['Temple Run 2', 'poki.com', '/en/g/temple-run-2'],
  ['Retro Bowl', 'poki.com', '/en/g/retro-bowl'],
  ['Moto X3M', 'poki.com', '/en/g/moto-x3m'],
  ['Stickman Hook', 'poki.com', '/en/g/stickman-hook'],
  ['Drift Hunters', 'webglmath.github.io', '/drift-hunters/'],
  ['Slope', 'kdata1.com', '/2020/05/slope/'],
  ['Run 3', 'player03.com', '/run/3/beta/'],
  ['Tiny Fishing', 'webglmath.github.io', '/tiny-fishing/'],
  ['BitLife', 'webglmath.github.io', '/bitlife/'],
  ['Doodle Jump', 'webglmath.github.io', '/doodle-jump/'],
  ['Crossy Road', 'webglmath.github.io', '/crossy-road/'],
  ['Jetpack Joyride', 'webglmath.github.io', '/jetpack-joyride/'],
  ['Fruit Ninja', 'webglmath.github.io', '/fruit-ninja/'],
  ['Cut the Rope', 'webglmath.github.io', '/cut-the-rope/'],
  ['Angry Birds', 'webglmath.github.io', '/angry-birds/'],
  ['Worldle', 'worldle.teuteuf.fr', '/'],
  ['GeoGuessr (OpenGuessr)', 'openguessr.com', '/'],
  ['Quick, Draw!', 'https://withgoogle.com', '/'],
  ['A Dark Room', 'https://doublespeakgames.com', '/']
];

function renderGamesGrid(list) {
  const grid = document.getElementById('games-grid');
  grid.innerHTML = '';
  list.forEach(([name, host, path]) => {
    const url = mk(host, path);
    const card = document.createElement('div');
    card.className = 'card game-card';
    card.onclick = () => openNewTab(name, 'web', url);

    const img = document.createElement('img');
    img.src = iconUrl(host);
    img.alt = name;
    img.loading = 'lazy';
    img.onerror = function() {
      this.style.display = 'none';
    };

    const title = document.createElement('span');
    title.textContent = name;

    card.appendChild(img);
    card.appendChild(title);
    grid.appendChild(card);
  });
}

function filterGames() {
  const q = document.getElementById('game-filter').value.toLowerCase().trim();
  const filtered = gamesList.filter(([name]) => name.toLowerCase().includes(q));
  renderGamesGrid(filtered);
}

renderGamesGrid(gamesList);
