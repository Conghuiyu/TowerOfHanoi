// Last updated: 2026-05-29
// Tower of Hanoi Game - JavaScript Logic

let gameState = {
    diskCount: 5,
    pegs: [[], [], []],
    moveCount: 0,
    isAutoSolving: false,
    selectedDisk: null,
    selectedPegIndex: null
};

const pegElements = [
    document.getElementById('pegA'),
    document.getElementById('pegB'),
    document.getElementById('pegC')
];
const diskCountInput = document.getElementById('diskCount');
const resetBtn = document.getElementById('resetBtn');
const autoSolveBtn = document.getElementById('autoSolveBtn');
const moveCountSpan = document.getElementById('moveCount');
const warningDiv = document.getElementById('warning');
const victoryDiv = document.getElementById('victory');

const diskColors = ['#FF6B6B', '#FFA07A', '#FFD700', '#98FB98', '#87CEEB', '#9370DB', '#DDA0DD', '#F0E68C'];

function initGame() {
    gameState.diskCount = parseInt(diskCountInput.value);
    gameState.pegs = [[], [], []];
    gameState.moveCount = 0;
    gameState.isAutoSolving = false;
    gameState.selectedDisk = null;
    gameState.selectedPegIndex = null;

    for (let i = gameState.diskCount; i >= 1; i--) {
        gameState.pegs[0].push(i);
    }

    renderPegs();
    moveCountSpan.textContent = gameState.moveCount;
    warningDiv.classList.remove('show');
    victoryDiv.classList.remove('show');
}

function renderPegs() {
    pegElements.forEach(peg => peg.innerHTML = '');
    gameState.pegs.forEach((pegDisks, pegIndex) => {
        pegDisks.forEach(diskSize => {
            const disk = document.createElement('div');
            disk.className = 'disk';
            disk.dataset.size = diskSize;
            disk.dataset.peg = pegIndex;
            disk.style.width = `${diskSize * 20}px`;
            disk.style.backgroundColor = diskColors[diskSize - 1];
            disk.addEventListener('click', () => selectDisk(pegIndex, diskSize));
            pegElements[pegIndex].appendChild(disk);
        });
    });
}

function selectDisk(pegIndex, diskSize) {
    if (gameState.isAutoSolving) return;
    if (gameState.pegs[pegIndex][gameState.pegs[pegIndex].length - 1] !== diskSize) {
        return;
    }
    document.querySelectorAll('.disk.selected').forEach(d => d.classList.remove('selected'));
    gameState.selectedDisk = diskSize;
    gameState.selectedPegIndex = pegIndex;
    const diskElement = document.querySelector(`.disk[data-size="${diskSize}"][data-peg="${pegIndex}"]`);
    diskElement.classList.add('selected');
    pegElements.forEach((peg, index) => {
        peg.onclick = () => moveDisk(pegIndex, index);
    });
}

function moveDisk(fromPeg, toPeg) {
    if (gameState.isAutoSolving) return;
    if (fromPeg === toPeg) return;
    const disk = gameState.selectedDisk;
    const targetPegDisks = gameState.pegs[toPeg];
    if (targetPegDisks.length > 0 && targetPegDisks[targetPegDisks.length - 1] < disk) {
        showWarning("Cannot place larger disk on smaller one!");
        return;
    }
    gameState.pegs[fromPeg].pop();
    gameState.pegs[toPeg].push(disk);
    gameState.moveCount++;
    renderPegs();
    moveCountSpan.textContent = gameState.moveCount;
    gameState.selectedDisk = null;
    gameState.selectedPegIndex = null;
    document.querySelectorAll('.disk.selected').forEach(d => d.classList.remove('selected'));
    checkWin();
}

function showWarning(message) {
    warningDiv.textContent = message;
    warningDiv.classList.add('show');
    setTimeout(() => warningDiv.classList.remove('show'), 1500);
}

function checkWin() {
    if (gameState.pegs[2].length === gameState.diskCount) {
        victoryDiv.textContent = "🎉 Victory! You solved the puzzle!";
        victoryDiv.classList.add('show');
    }
}

async function autoSolve() {
    if (gameState.isAutoSolving) return;
    gameState.isAutoSolving = true;
    autoSolveBtn.disabled = true;
    resetBtn.disabled = true;
    await solveHanoi(gameState.diskCount, 0, 2, 1);
    gameState.isAutoSolving = false;
    autoSolveBtn.disabled = false;
    resetBtn.disabled = false;
}

async function solveHanoi(n, from, to, aux) {
    if (n === 0) return;
    await solveHanoi(n - 1, from, aux, to);
    const disk = gameState.pegs[from][gameState.pegs[from].length - 1];
    gameState.pegs[from].pop();
    gameState.pegs[to].push(disk);
    gameState.moveCount++;
    renderPegs();
    moveCountSpan.textContent = gameState.moveCount;
    await new Promise(resolve => setTimeout(resolve, 500));
    await solveHanoi(n - 1, aux, to, from);
}

resetBtn.addEventListener('click', initGame);
autoSolveBtn.addEventListener('click', autoSolve);
diskCountInput.addEventListener('change', initGame);

initGame();