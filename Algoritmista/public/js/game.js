class Game {
  constructor() {
    this.boardSize = 11;
    this.playerX = 0;
    this.playerY = 0;
    this.board = [];
    this.difficulty = sessionStorage.getItem("difficulty") || "lucas";

    if (this.difficulty === "lucas") {
      this.phases = [
        { x: 2, y: 2, id: 1, completed: false },
        { x: 5, y: 2, id: 2, completed: false },
        { x: 8, y: 2, id: 3, completed: false },
        { x: 2, y: 5, id: 4, completed: false },
        { x: 5, y: 5, id: 5, completed: false },
        { x: 8, y: 5, id: 6, completed: false },
        { x: 2, y: 8, id: 7, completed: false },
        { x: 5, y: 8, id: 8, completed: false },
        { x: 8, y: 8, id: 9, completed: false },
      ];
    } else {
      this.phases = [
        { x: 2, y: 5, id: 1, completed: false },
        { x: 5, y: 2, id: 2, completed: false },
        { x: 8, y: 5, id: 3, completed: false },
        { x: 5, y: 8, id: 4, completed: false },
        { x: 5, y: 5, id: 5, completed: false },
      ];
    }

    this.currentPhaseModal = null;

    if (this.difficulty === "manoel") {
      document.querySelector(".board-container").classList.add("hard-mode");
    }

    this.loadGameState();
    this.loadPlayerPosition();

    this.initBoard();
    this.renderBoard();
    this.setupEventListeners();
    this.updateInfo();
  }

  loadGameState() {
    const savedState = sessionStorage.getItem("gameState");
    if (savedState) {
      const state = JSON.parse(savedState);
      state.phases.forEach((savedPhase) => {
        const phase = this.phases.find((p) => p.id === savedPhase.id);
        if (phase) {
          phase.completed = savedPhase.completed;
        }
      });
    }
  }

  saveGameState() {
    const state = {
      phases: this.phases.map((p) => ({
        id: p.id,
        completed: p.completed,
      })),
    };
    sessionStorage.setItem("gameState", JSON.stringify(state));
  }

  loadPlayerPosition() {
    const savedPosition = sessionStorage.getItem("playerPosition");
    if (!savedPosition) {
      return;
    }

    try {
      const position = JSON.parse(savedPosition);
      if (
        typeof position.x === "number" &&
        typeof position.y === "number" &&
        position.x >= 0 &&
        position.x < this.boardSize &&
        position.y >= 0 &&
        position.y < this.boardSize
      ) {
        this.playerX = position.x;
        this.playerY = position.y;
      }
    } catch (error) {
      sessionStorage.removeItem("playerPosition");
    }
  }

  savePlayerPosition() {
    sessionStorage.setItem(
      "playerPosition",
      JSON.stringify({
        x: this.playerX,
        y: this.playerY,
      }),
    );
  }

  initBoard() {
    for (let y = 0; y < this.boardSize; y++) {
      this.board[y] = [];
      for (let x = 0; x < this.boardSize; x++) {
        this.board[y][x] = {
          type: "empty",
          phase: null,
        };
      }
    }

    this.phases.forEach((phase) => {
      this.board[phase.y][phase.x] = {
        type: "phase",
        phase: phase.id,
      };
    });
  }

  renderBoard() {
    const boardElement = document.getElementById("board");
    boardElement.innerHTML = "";

    for (let y = 0; y < this.boardSize; y++) {
      for (let x = 0; x < this.boardSize; x++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.id = `cell-${x}-${y}`;

        if (this.board[y][x].type === "phase") {
          cell.classList.add("phase");
          const phaseNum = this.board[y][x].phase;
          const phaseData = this.phases.find((p) => p.id === phaseNum);

          const marker = document.createElement("div");
          marker.className = "phase-marker";
          marker.textContent = `F${phaseNum}`;

          if (phaseData.completed) {
            marker.style.backgroundColor = "#D1F95C";
            marker.style.color = "#000";
          } else if (this.difficulty === "manoel") {
            marker.style.backgroundColor = "#ED145B";
            marker.style.color = "#fff";
            cell.style.borderColor = "#ED145B";
          }

          cell.appendChild(marker);
        }

        if (x === this.playerX && y === this.playerY) {
          const player = document.createElement("div");
          player.className = "player";
          cell.appendChild(player);
        }

        boardElement.appendChild(cell);
      }
    }
  }

  movePlayer(dx, dy) {
    const newX = this.playerX + dx;
    const newY = this.playerY + dy;

    if (
      newX >= 0 &&
      newX < this.boardSize &&
      newY >= 0 &&
      newY < this.boardSize
    ) {
      this.playerX = newX;
      this.playerY = newY;
      this.savePlayerPosition();
      this.renderBoard();
      this.updateInfo();
    }
  }

  interactPhase() {
    const cellData = this.board[this.playerY][this.playerX];

    if (cellData.type === "phase") {
      const phaseId = cellData.phase;
      this.openPhaseModal(phaseId);
    }
  }

  openPhaseModal(phaseId) {
    const difficultyFolder = this.difficulty === "manoel" ? "hard" : "medium";
    const phaseFiles = {
      1: `pages/${difficultyFolder}/fase1.html`,
      2: `pages/${difficultyFolder}/fase2.html`,
      3: `pages/${difficultyFolder}/fase3.html`,
      4: `pages/${difficultyFolder}/fase4.html`,
      5: `pages/${difficultyFolder}/fase5.html`,
      6: `pages/${difficultyFolder}/fase6.html`,
      7: `pages/${difficultyFolder}/fase7.html`,
      8: `pages/${difficultyFolder}/fase8.html`,
      9: `pages/${difficultyFolder}/fase9.html`,
    };

    const overlay = document.createElement("div");
    overlay.className = "overlay";
    overlay.id = "phase-modal";

    const content = document.createElement("div");
    content.className = "overlay-content";

    const closeBtn = document.createElement("button");
    closeBtn.className = "close-overlay";
    closeBtn.textContent = "✕";
    closeBtn.onclick = () => this.closePhaseModal();

    const iframe = document.createElement("iframe");
    iframe.src = phaseFiles[phaseId];

    content.appendChild(closeBtn);
    content.appendChild(iframe);
    overlay.appendChild(content);
    document.body.appendChild(overlay);

    this.currentPhaseModal = overlay;

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.currentPhaseModal) {
        this.closePhaseModal();
      }
    });

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        this.closePhaseModal();
      }
    });
  }

  closePhaseModal() {
    if (this.currentPhaseModal) {
      this.currentPhaseModal.remove();
      this.currentPhaseModal = null;
    }
  }

  completePhase(phaseId) {
    const phase = this.phases.find((p) => p.id === phaseId);
    if (phase) {
      phase.completed = true;
      this.saveGameState();
      this.renderBoard();
      this.updateInfo();
    }
  }

  updateInfo() {
    document.getElementById("position").textContent =
      `${this.playerX}, ${this.playerY}`;

    const completed = this.phases.filter((p) => p.completed).length;
    document.getElementById("completed").textContent =
      `${completed}/${this.phases.length}`;

    const cellData = this.board[this.playerY][this.playerX];
    if (cellData.type === "phase") {
      const phaseNum = cellData.phase;
      const phaseData = this.phases.find((p) => p.id === phaseNum);
      const status = phaseData.completed ? "✓ Completa" : "Não iniciada";
      document.getElementById("phase-indicator").textContent =
        `Fase ${phaseNum} - ${status} (Pressione ENTER para entrar)`;
    } else {
      document.getElementById("phase-indicator").textContent =
        "Mova-se para uma fase azul";
    }
  }

  showMessage(message) {
    const messageEl = document.createElement("div");
    messageEl.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background-color: #00ff00;
      color: #000;
      padding: 20px 40px;
      border-radius: 10px;
      font-size: 1.2em;
      font-weight: bold;
      z-index: 2000;
      animation: slideDown 0.5s;
    `;
    messageEl.textContent = message;
    document.body.appendChild(messageEl);

    setTimeout(() => messageEl.remove(), 2000);
  }

  setupEventListeners() {
    document.addEventListener("keydown", (e) => {
      if (this.currentPhaseModal) return;

      switch (e.key) {
        case "ArrowUp":
          e.preventDefault();
          this.movePlayer(0, -1);
          break;
        case "ArrowDown":
          e.preventDefault();
          this.movePlayer(0, 1);
          break;
        case "ArrowLeft":
          e.preventDefault();
          this.movePlayer(-1, 0);
          break;
        case "ArrowRight":
          e.preventDefault();
          this.movePlayer(1, 0);
          break;
        case "Enter":
          e.preventDefault();
          this.interactPhase();
          break;
      }
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  window.game = new Game();
});

function completarFase(faseId) {
  window.game.completePhase(faseId);
}
