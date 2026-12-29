const ASSETS: Record<string, string> = {
// === 3D-SHADED PAWNS ===
wP: `<svg viewBox="0 0 60 60">
 <defs>
   <radialGradient id="wSphere" cx="35%" cy="30%" r="65%">
     <stop offset="0%" stop-color="#ffffff"/>
     <stop offset="60%" stop-color="#e2e2e2"/>
     <stop offset="100%" stop-color="#9e9e9e"/>
   </radialGradient>
   <linearGradient id="wBody" x1="0%" y1="0%" x2="100%" y2="0%">
     <stop offset="0%" stop-color="#bdbdbd"/>
     <stop offset="35%" stop-color="#ffffff"/>
     <stop offset="100%" stop-color="#8c8c8c"/>
   </linearGradient>
 </defs>
 <!-- 3D Base -->
 <ellipse cx="30" cy="50" rx="18" ry="5" fill="#7a7a7a" stroke="#222" stroke-width="1.2"/>
 <path d="M13 48 C13 41, 47 41, 47 48 Z" fill="url(#wBody)" stroke="#222" stroke-width="1.2"/>
 <!-- 3D Tapered Stem -->
 <path d="M21 43 Q24 30 25 24 L35 24 Q36 30 39 43 Z" fill="url(#wBody)" stroke="#222" stroke-width="1.2"/>
 <!-- 3D Collar Ring -->
 <ellipse cx="30" cy="24" rx="9" ry="2.8" fill="url(#wBody)" stroke="#222" stroke-width="1.2"/>
 <!-- 3D Sphere Head -->
 <circle cx="30" cy="15" r="8.5" fill="url(#wSphere)" stroke="#222" stroke-width="1.2"/>
</svg>`,
bP: `<svg viewBox="0 0 60 60">
 <defs>
   <radialGradient id="bSphere" cx="35%" cy="30%" r="65%">
     <stop offset="0%" stop-color="#7a7a7a"/>
     <stop offset="50%" stop-color="#333333"/>
     <stop offset="100%" stop-color="#0d0d0d"/>
   </radialGradient>
   <linearGradient id="bBody" x1="0%" y1="0%" x2="100%" y2="0%">
     <stop offset="0%" stop-color="#1a1a1a"/>
     <stop offset="35%" stop-color="#5c5c5c"/>
     <stop offset="100%" stop-color="#0a0a0a"/>
   </linearGradient>
 </defs>
 <!-- 3D Base -->
 <ellipse cx="30" cy="50" rx="18" ry="5" fill="#080808" stroke="#000" stroke-width="1.2"/>
 <path d="M13 48 C13 41, 47 41, 47 48 Z" fill="url(#bBody)" stroke="#000" stroke-width="1.2"/>
 <!-- 3D Tapered Stem -->
 <path d="M21 43 Q24 30 25 24 L35 24 Q36 30 39 43 Z" fill="url(#bBody)" stroke="#000" stroke-width="1.2"/>
 <!-- 3D Collar Ring -->
 <ellipse cx="30" cy="24" rx="9" ry="2.8" fill="url(#bBody)" stroke="#000" stroke-width="1.2"/>
 <!-- 3D Sphere Head -->
 <circle cx="30" cy="15" r="8.5" fill="url(#bSphere)" stroke="#000" stroke-width="1.2"/>
</svg>`,
// === INDIVIDUAL PIECE ASSETS ===
wR: `<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke-linejoin="miter"/></g></svg>`,
wN: `<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="14.5" cy="15.5" r="1" fill="#000"/></g></svg>`,
wB: `<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none"/></g></svg>`,
wQ: `<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/></g></svg>`,
wK: `<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" fill="none"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/></g></svg>`,
bR: `<svg viewBox="0 0 45 45"><g fill="#1a1a1a" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z"/><path d="M14 29.5v-13h17v13H14z"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z"/><path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" fill="none" stroke="#fff" stroke-width="1"/></g></svg>`,
bN: `<svg viewBox="0 0 45 45"><g fill="#1a1a1a" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="14.5" cy="15.5" r="1" fill="#fff" stroke="#fff"/></g></svg>`,
bB: `<svg viewBox="0 0 45 45"><g fill="#1a1a1a" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none" stroke="#fff"/></g></svg>`,
bQ: `<svg viewBox="0 0 45 45"><g fill="#1a1a1a" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke="#fff"/></g></svg>`,
bK: `<svg viewBox="0 0 45 45"><g fill="#1a1a1a" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" fill="none"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none" stroke="#fff"/></g></svg>`
};




interface MouseState {
x: number;
y: number;
isPressed: boolean;
}
const mouse: MouseState = {
x: 0,
y: 0,
isPressed: false,
};


// Update coordinates whenever the mouse moves
window.addEventListener("mousemove", (event: MouseEvent) => {
mouse.x = event.clientX;
mouse.y = event.clientY;
});
// Track when the left mouse button (button 0) is pressed or released
window.addEventListener("mousedown", (event: MouseEvent) => {
if (event.button === 0) mouse.isPressed = true;
});
window.addEventListener("mouseup", (event: MouseEvent) => {
if (event.button === 0) mouse.isPressed = false;
});








let LAYOUT: string[][] = [
  ['bR1', 'bN1', 'bB1', 'bQ',  'bK',  'bB2', 'bN2', 'bR2'],
  ['bP1', 'bP2', 'bP3', 'bP4', 'bP5', 'bP6', 'bP7', 'bP8'],
  ['',    '',    '',    '',    '',    '',    '',    ''   ],
  ['',    '',    '',    '',    '',    '',    '',    ''   ],
  ['',    '',    '',    '',    '',    '',    '',    ''   ],
  ['',    '',    '',    '',    '',    '',    '',    ''   ],
  ['wP1', 'wP2', 'wP3', 'wP4', 'wP5', 'wP6', 'wP7', 'wP8'],
  ['wR1', 'wN1', 'wB1', 'wQ',  'wK',  'wB2', 'wN2', 'wR2'],
    ];

let compBoard: string[][] = [
  ['bR1', 'bN1', 'bB1', 'bQ',  'bK',  'bB2', 'bN2', 'bR2'],
  ['bP1', 'bP2', 'bP3', 'bP4', 'bP5', 'bP6', 'bP7', 'bP8'],
  ['',    '',    '',    '',    '',    '',    '',    ''   ],
  ['',    '',    '',    '',    '',    '',    '',    ''   ],
  ['',    '',    '',    '',    '',    '',    '',    ''   ],
  ['',    '',    '',    '',    '',    '',    '',    ''   ],
  ['wP1', 'wP2', 'wP3', 'wP4', 'wP5', 'wP6', 'wP7', 'wP8'],
  ['wR1', 'wN1', 'wB1', 'wQ',  'wK',  'wB2', 'wN2', 'wR2']
];

let board = document.getElementById('board') as HTMLDivElement;
let lastTime: number = 0;
let mouseWasDown = false;
type point = {x: number, y: number}
let mFrom = {x: 0, y: 0}
let mTo = {x: 0, y: 0}
let mouseSquare = {x: 0, y: 0}
let corner = {x: 0, y: 0}
type point2 = {x1: number, y1: number, x2: number, y2: number}
let enPessant: point2[] = []
let selected = false;
let whiteMove = true;
let moveableSquares: boolean[][] = Array.from({ length: 8 }, () => Array(8).fill(false));
let enPSquares: number[][] = Array.from({ length: 8 }, () => Array(8).fill(0));
let pieceHasMoved = {wK: false, bK: false, wRA: false, wRH: false, bRA: false, bRH: false};
let pieces = {wP1: {x: 0, y: 6}, wP2: {x: 1, y: 6}, wP3: {x: 2, y: 6}, wP4: {x: 3, y: 6}, wP5: {x: 4, y: 6}, wP6: {x: 5, y: 6}, wP7: {x: 6, y: 6}, wP8: {x: 7, y: 6},
  wR1: {x: 0, y: 7}, wN1: {x: 1, y: 7}, wB1: {x: 2, y: 7}, wQ: {x: 3, y: 7}, wK: {x: 4, y: 7}, wB2: {x: 5, y: 7}, wN2: {x: 6, y: 7}, wR2: {x: 7, y: 7},
  bP1: {x: 0, y: 1}, bP2: {x: 1, y: 1}, bP3: {x: 2, y: 1}, bP4: {x: 3, y: 1}, bP5: {x: 4, y: 1}, bP6: {x: 5, y: 1}, bP7: {x: 6, y: 1}, bP8: {x: 7, y: 1},
  bR1: {x: 0, y: 0}, bN1: {x: 1, y: 0}, bB1: {x: 2, y: 0}, bQ: {x: 3, y: 0}, bK: {x: 4, y: 0}, bB2: {x: 5, y: 0}, bN2: {x: 6, y: 0}, bR2: {x: 7, y: 0}}

let playerColorW = true;
type pair = {from: point, to: point}
let moves: pair[] = [];
let move: pair;




function drawBoard() {
  board.innerHTML = '';
  board = document.getElementById('board') as HTMLDivElement;


  LAYOUT.forEach((row, r) => {
    row.forEach((piece, c) => {
      const sq = document.createElement('div');
      sq.className = `square ${(r + c) % 2 === 0 ? 'light' : 'dark'}`;
      if (mFrom.x === c && mFrom.y === r && selected) sq.className = 'square yellow';
      if (enPSquares[r][c]) sq.className = 'square red';


      if (piece) sq.innerHTML = ASSETS[piece.slice(0, 2)];
      const dt = document.createElement('div');
      dt.className = 'dot';
      if(selected && moveableSquares[r][c]) sq.appendChild(dt);
      board.appendChild(sq);
     
     
    });
  });
}


function possibleMoves(mFrom: point): {board: boolean[][], list: point[]} {
  const color = LAYOUT[mFrom.y][mFrom.x][0];   // 'w' or 'b'
  moveableSquares = Array.from({length: 8}, () => Array(8).fill(false));
  const moves: point[] = [];
  const piece = LAYOUT[mFrom.y][mFrom.x][1];
  if (piece == 'K') {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx == 0 && dy == 0) continue;          // staying put isn't a move
        const x = mFrom.x + dx;
        const y = mFrom.y + dy;
        if (x < 0 || x > 7 || y < 0 || y > 7) continue;   // off the board
        if (LAYOUT[y][x][0] == color) continue;           // own piece there
        moveableSquares[y][x] = true;
        moves.push({x: x, y: y});
      }
      const backRank = (whiteMove ? 7 : 0)
      if (!pieceHasMoved[whiteMove ? 'wK' : 'bK'] && !pieceHasMoved[whiteMove ? 'wRA' : 'bRA'] &&
          LAYOUT[backRank][3] == '' && LAYOUT[backRank][2] == '' && LAYOUT[backRank][1] == '') {
        moveableSquares[backRank][2] = true;
        moves.push({x: 2, y: backRank});
      }
      if (!pieceHasMoved[whiteMove ? 'wK' : 'bK'] && !pieceHasMoved[whiteMove ? 'wRH' : 'bRH'] &&
          LAYOUT[backRank][5] == '' && LAYOUT[backRank][6] == '') {
        moveableSquares[backRank][6] = true;
        moves.push({x: 6, y: backRank});
      }
    }
  }
  if (piece == 'Q') {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx == 0 && dy == 0) continue;
        let move;
        for (move = {
          x: mFrom.x + dx,
          y: mFrom.y + dy
        }; move.x >= 0 && move.y >= 0 && move.x < 8 && move.y < 8 && LAYOUT[move.y][move.x] == ''; move.x += dx, move.y += dy) {
          moveableSquares[move.y][move.x] = true;
          moves.push({x: move.x, y: move.y});
        }
        if (LAYOUT[move.y] && LAYOUT[move.y][move.x] && LAYOUT[move.y][move.x][0] !== color) {
          moveableSquares[move.y][move.x] = true;
          moves.push({x: move.x, y: move.y});
        }
      }
    }
  }
  if (piece == 'N') {
    const jumps = [
      [1, 2], [2, 1], [-1, 2], [-2, 1],
      [1, -2], [2, -1], [-1, -2], [-2, -1]
    ];
    for (const [dx, dy] of jumps) {
      const x = mFrom.x + dx;
      const y = mFrom.y + dy;
      if (x < 0 || x > 7 || y < 0 || y > 7) continue;   // off the board
      if (LAYOUT[y][x][0] == color) continue;           // own piece there
      moveableSquares[y][x] = true;
      moves.push({x: x, y: y});
    }
  }
  if (piece == 'R') {
    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]]
    for (const [dx, dy] of directions) {
      let move;
      for (move = {
        x: mFrom.x + dx,
        y: mFrom.y + dy
      }; move.x >= 0 && move.y >= 0 && move.x < 8 && move.y < 8 && LAYOUT[move.y][move.x] == ''; move.x += dx, move.y += dy) {
        moveableSquares[move.y][move.x] = true;
        moves.push({x: move.x, y: move.y});
      }
      if (LAYOUT[move.y] && LAYOUT[move.y][move.x] && LAYOUT[move.y][move.x][0] !== color) {
        moveableSquares[move.y][move.x] = true;
        moves.push({x: move.x, y: move.y});
      }
    }
  }
  if (piece == 'B') {
    const directions = [[1, 1], [1, -1], [-1, -1], [-1, 1]]
    for (const [dx, dy] of directions) {
      let move;
      for (move = {
        x: mFrom.x + dx,
        y: mFrom.y + dy
      }; move.x >= 0 && move.y >= 0 && move.x < 8 && move.y < 8 && LAYOUT[move.y][move.x] == ''; move.x += dx, move.y += dy) {
        moveableSquares[move.y][move.x] = true;
        moves.push({x: move.x, y: move.y});
      }
      if (LAYOUT[move.y] && LAYOUT[move.y][move.x] && LAYOUT[move.y][move.x][0] !== color) {
        moveableSquares[move.y][move.x] = true;
        moves.push({x: move.x, y: move.y});
      }
    }
  }
  if (piece == 'P') {
    const dir = (color == 'w' ? -1 : 1)
    if (LAYOUT[mFrom.y + dir][mFrom.x] == '') {
      moveableSquares[mFrom.y + dir][mFrom.x] = true;
      moves.push({x: mFrom.x, y: mFrom.y + dir});
    }
    if (color == 'w' && mFrom.y == 6 && LAYOUT[mFrom.y + dir][mFrom.x] == '' && LAYOUT[mFrom.y + dir + dir][mFrom.x] == '') {
      moveableSquares[mFrom.y + dir + dir][mFrom.x] = true;
      moves.push({x: mFrom.x, y: mFrom.y + dir + dir});
    }
    if (color == 'b' && mFrom.y == 1 && LAYOUT[mFrom.y + dir][mFrom.x] == '' && LAYOUT[mFrom.y + dir + dir][mFrom.x] == '') {
      moveableSquares[mFrom.y + dir + dir][mFrom.x] = true;
      moves.push({x: mFrom.x, y: mFrom.y + dir + dir});
    }
    if (mFrom.x < 7 && ((LAYOUT[mFrom.y + dir][mFrom.x + 1] !== '' || enPSquares[mFrom.y + dir][mFrom.x + 1]) && LAYOUT[mFrom.y + dir][mFrom.x + 1][0] !== color && mFrom.x < 7)) {
      moveableSquares[mFrom.y + dir][mFrom.x + 1] = true;
      moves.push({x: mFrom.x + 1, y: mFrom.y + dir});
    }
    if (mFrom.x > 0 && ((LAYOUT[mFrom.y + dir][mFrom.x - 1] !== '' || enPSquares[mFrom.y + dir][mFrom.x - 1]) && LAYOUT[mFrom.y + dir][mFrom.x - 1][0] !== color && mFrom.x > 0)) {
      moveableSquares[mFrom.y + dir][mFrom.x - 1] = true;
      moves.push({x: mFrom.x - 1, y: mFrom.y + dir});
    }
  }
  return {board: moveableSquares, list: moves};
}


corner = {x: board.getBoundingClientRect().x, y: board.getBoundingClientRect().y};
drawBoard();

function movePiece(mFrom: point, mTo: point) {
  const piece = LAYOUT[mFrom.y][mFrom.x][1];
  if(LAYOUT[mTo.y][mTo.x] != '') delete pieces[LAYOUT[mTo.y][mTo.x]];
  LAYOUT[mTo.y][mTo.x] = LAYOUT[mFrom.y][mFrom.x];
  LAYOUT[mFrom.y][mFrom.x] = '';
  pieces[LAYOUT[mTo.y][mTo.x]] = mTo;


  if (piece == 'P' && (mTo.y == 0 || mTo.y == 7)) LAYOUT[mTo.y][mTo.x] = (whiteMove ? 'wQ' : 'bQ');
  const enPNumber = enPSquares[mTo.y][mTo.x];
  if (enPessant[enPNumber - 1] && (enPessant[enPNumber - 1].x1 == mTo.x && enPessant[enPNumber - 1].y1 == mTo.y)
      && (piece == 'P' || LAYOUT[enPessant[enPNumber - 1].y2][enPessant[enPNumber - 1].x2][1] != 'P')) {
    LAYOUT[enPessant[enPNumber - 1].y2][enPessant[enPNumber - 1].x2] = '';
  }


  for (const ep of enPessant) enPSquares[ep.y1][ep.x1] = 0;
  enPessant.length = 0;


  if (piece == 'P' && mTo.y - mFrom.y == 2) {
    enPSquares[mTo.y - 1][mTo.x] = enPessant.length + 1;
    enPessant.push({x1: mTo.x, y1: mTo.y - 1, x2: mTo.x, y2: mTo.y});
  }
  if (piece == 'P' && mTo.y - mFrom.y == -2) {
    enPSquares[mTo.y + 1][mTo.x] = enPessant.length + 1;
    enPessant.push({x1: mTo.x, y1: mTo.y + 1, x2: mTo.x, y2: mTo.y});
  }


  if (piece == 'K') {
    pieceHasMoved[whiteMove ? 'wK' : 'bK'] = true;
    const backRank = (whiteMove ? 7 : 0)
    if (mTo.x - mFrom.x == 2) {
      LAYOUT[backRank][7] = '';
      LAYOUT[backRank][5] = (whiteMove ? 'wR' : 'bR');
      enPSquares[backRank][5] = enPessant.length + 1;
      enPessant.push({x1: 5, y1: backRank, x2: 6, y2: backRank});
      enPSquares[backRank][4] = enPessant.length + 1;
      enPessant.push({x1: 4, y1: backRank, x2: 6, y2: backRank});
    }
    if (mTo.x - mFrom.x == -2) {
      LAYOUT[backRank][0] = '';
      LAYOUT[backRank][3] = (whiteMove ? 'wR' : 'bR');
      enPSquares[backRank][3] = enPessant.length + 1;
      enPessant.push({x1: 3, y1: backRank, x2: 2, y2: backRank});
      enPSquares[backRank][4] = enPessant.length + 1;
      enPessant.push({x1: 4, y1: backRank, x2: 2, y2: backRank});
    }
  }

  whiteMove = !whiteMove;
}




function update(deltaTime: number): void {
  mouseSquare = {
    x: Math.floor((mouse.x - corner.x) / 65),
    y: Math.floor((mouse.y - corner.y) / 65)
  };



if(playerColorW == whiteMove) {
  if (mouse.isPressed && !mouseWasDown && mouseSquare.x < 8 && mouseSquare.y < 8 && mouseSquare.x >= 0 && mouseSquare.y >= 0) {
    if (!selected) {
      mFrom = mouseSquare;
      if ((LAYOUT[mFrom.y][mFrom.x][0] == 'w' && whiteMove) || (LAYOUT[mFrom.y][mFrom.x][0] == 'b' && !whiteMove)) {
        selected = true;
      }
    } else {
      moveableSquares = possibleMoves(mFrom).board;
      mTo = mouseSquare;
      if (((LAYOUT[mTo.y][mTo.x][0] !== 'w' && whiteMove) || (LAYOUT[mTo.y][mTo.x][0] !== 'b' && !whiteMove)) && moveableSquares[mouseSquare.y][mouseSquare.x]) movePiece(mFrom, mTo);
      selected = false;
    }
  }




  } else {
  moves = [];
  moves.length = 0;
  let piece;
    for(piece in pieces) {
      if(piece[0] == 'w' && !whiteMove) continue;
        for(let possibleMove of possibleMoves(pieces[piece]).list) {
          moves.push({from: pieces[piece], to: possibleMove});
        }
    }
    move = moves[Math.floor(Math.random() * moves.length)];
    console.log(pieces);
    console.log(moves);
    console.log(move);
    console.log(LAYOUT[move.from.y][move.from.x]);

    movePiece(move.from, move.to);
  }



  mouseWasDown = mouse.isPressed;
  drawBoard();
}






function gameLoop(currentTime: number): void {
  // Calculate elapsed time in seconds
  const deltaTime: number = (currentTime - lastTime) / 1000;
  lastTime = currentTime;
  // Run your update logic
  update(deltaTime);
  // Schedule the next frame
  requestAnimationFrame(gameLoop);
}




requestAnimationFrame(gameLoop);



