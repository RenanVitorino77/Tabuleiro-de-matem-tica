// posições (x, y em %) correspondendo às casas do tabuleiro
// mapeadas manualmente para 33 casas + START
const positions = [
  {x: 26, y: 19},  // START
  {x: 33, y: 16}, // 01
  {x: 39, y: 19}, // 02
  {x: 39, y: 29}, // 03
  {x: 36, y: 39}, // 04
  {x: 31, y: 45}, // 05
  {x: 26, y: 51}, // 06
  {x: 26, y: 60}, // 07
  {x: 30, y: 66}, // 08
  {x: 35, y: 61}, // 09
  {x: 38, y: 52}, // 10
  {x: 44, y: 48}, // 11
  {x: 46, y: 38}, // 12
  {x: 46, y: 28}, // 13
  {x: 46, y: 18}, // 14
  {x: 49, y: 10}, // 15
  {x: 55, y: 13}, // 16
  {x: 58, y: 22}, // 17
  {x: 56, y: 32}, // 18
  {x: 54, y: 42}, // 19
  {x: 52, y: 52}, // 20
  {x: 49, y: 60}, // 21
  {x: 42, y: 66}, // 22
  {x: 44, y: 74}, // 23
  {x: 48, y: 81}, // 24
  {x: 53, y: 88}, // 25
  {x: 61, y: 85}, // 26
  {x: 65, y: 75}, // 27
  {x: 62, y: 63}, // 28
  {x: 58, y: 58}, // 29
  {x: 64, y: 52}, // 30
  {x: 67, y: 43}, // 31
  {x: 68, y: 31}, // 32
  {x: 65, y: 21}, // 33
  {x: 72, y: 18}  // FINISH
];

let state = {
  A: 0,
  B: 0
};

function placePawns() {
  const pawnA = document.getElementById("pawnA");
  const pawnB = document.getElementById("pawnB");

  const posA = positions[state.A];
  const posB = positions[state.B];

  if (posA) {
    pawnA.style.left = posA.x + "%";
    pawnA.style.top = posA.y + "%";
  }
  if (posB) {
    pawnB.style.left = (posB.x + 3) + "%"; // desloca um pouco para não sobrepor
    pawnB.style.top = (posB.y) + "%";
  }
}

function movePlayer(player, delta) {
  state[player] += delta;
  if (state[player] < 0) state[player] = 0;
  if (state[player] >= positions.length) state[player] = positions.length - 1;
  placePawns();
}

// inicializa
placePawns();

function movePlayer(player, delta) {
  state[player] += delta;
  if (state[player] < 0) state[player] = 0;
  if (state[player] >= positions.length) state[player] = positions.length - 1;
  placePawns();

  // Verifica vitória
  if (state[player] === positions.length - 1) {
    showVictory(player);
  }
}

function showVictory(player) {
  const victory = document.getElementById("victory-message");
  const victoryText = document.getElementById("victory-text");
  victoryText.textContent = `🎉 Parabéns, Time ${player}! Vocês venceram! 🏆`;
  victory.style.display = "flex";
}

function restartGame() {
  state = { A: 0, B: 0 };
  placePawns();
  document.getElementById("victory-message").style.display = "none";
}
