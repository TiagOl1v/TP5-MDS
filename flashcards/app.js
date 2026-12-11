"use strict";

const elements = {
  status: document.querySelector("#app-status"),
  error: document.querySelector("#error-message"),
  studyView: document.querySelector("#study-view"),
  cardScene: document.querySelector("#card-scene"),
  cardToggle: document.querySelector("#card-toggle"),
  frontFace: document.querySelector("#front-face"),
  backFace: document.querySelector("#back-face"),
  frontIndex: document.querySelector("#front-index"),
  backIndex: document.querySelector("#back-index"),
  cardFront: document.querySelector("#card-front"),
  cardBack: document.querySelector("#card-back"),
  classificationActions: document.querySelector("#classification-actions"),
  knowButton: document.querySelector("#know-button"),
  reviewButton: document.querySelector("#review-button"),
  shuffleButton: document.querySelector("#shuffle-button"),
  progressLabel: document.querySelector("#progress-label"),
  progressPercent: document.querySelector("#progress-percent"),
  progressBar: document.querySelector("#progress-bar"),
  progressFill: document.querySelector("#progress-fill"),
  summaryView: document.querySelector("#summary-view"),
  summaryTitle: document.querySelector("#summary-title"),
  knowCount: document.querySelector("#know-count"),
  reviewCount: document.querySelector("#review-count"),
  summaryTotal: document.querySelector("#summary-total"),
  restartButton: document.querySelector("#restart-button"),
};

const state = {
  cardsById: new Map(),
  originalCardOrder: [],
  studyOrder: [],
  currentCardId: null,
  visibleSide: "front",
  classificationByCardId: new Map(),
};

class DeckDataError extends Error {}

function validateDeck(value) {
  if (!Array.isArray(value)) {
    throw new DeckDataError("O baralho tem de ser uma lista de cartas.");
  }

  if (value.length < 8) {
    throw new DeckDataError("O baralho precisa de ter pelo menos 8 cartas.");
  }

  const ids = new Set();
  return value.map((card, index) => {
    if (card === null || typeof card !== "object" || Array.isArray(card)) {
      throw new DeckDataError(`A carta ${index + 1} tem um formato inválido.`);
    }

    const id = typeof card.id === "string" ? card.id.trim() : "";
    const front = typeof card.front === "string" ? card.front.trim() : "";
    const back = typeof card.back === "string" ? card.back.trim() : "";

    if (!id) {
      throw new DeckDataError(`A carta ${index + 1} não tem um identificador válido.`);
    }
    if (ids.has(id)) {
      throw new DeckDataError(`O identificador "${id}" está repetido no baralho.`);
    }
    if (!front || !back) {
      throw new DeckDataError(`A carta ${index + 1} precisa de ter frente e verso preenchidos.`);
    }
    if (front === back) {
      throw new DeckDataError(`A frente e o verso da carta ${index + 1} têm de ser diferentes.`);
    }

    ids.add(id);
    return Object.freeze({ id, front, back });
  });
}

async function loadDeck() {
  const response = await fetch("cards.json");
  if (!response.ok) {
    throw new DeckDataError("Não foi possível encontrar o ficheiro cards.json.");
  }

  return validateDeck(await response.json());
}

function initializeSession(cards) {
  state.cardsById = new Map(cards.map((card) => [card.id, card]));
  state.originalCardOrder = cards.map((card) => card.id);
  state.studyOrder = [...state.originalCardOrder];
  state.currentCardId = state.studyOrder[0] ?? null;
  state.visibleSide = "front";
  state.classificationByCardId = new Map(
    state.originalCardOrder.map((id) => [id, "unanswered"]),
  );
  elements.error.hidden = true;
  renderStudySession();
  elements.status.textContent = `Baralho pronto. ${cards.length} cartas disponíveis.`;
}

function getClassifiedCount() {
  let count = 0;
  for (const classification of state.classificationByCardId.values()) {
    if (classification !== "unanswered") {
      count += 1;
    }
  }
  return count;
}

function getClassificationCounts() {
  const counts = { know: 0, review: 0 };
  for (const classification of state.classificationByCardId.values()) {
    if (classification === "know") {
      counts.know += 1;
    } else if (classification === "review") {
      counts.review += 1;
    }
  }
  return counts;
}

function renderProgress() {
  const total = state.originalCardOrder.length;
  const classified = getClassifiedCount();
  const percentage = total === 0 ? 0 : Math.round((classified / total) * 100);

  elements.progressLabel.textContent = `${classified} de ${total} concluídas`;
  elements.progressPercent.textContent = `${percentage}%`;
  elements.progressBar.setAttribute("aria-valuemax", String(total));
  elements.progressBar.setAttribute("aria-valuenow", String(classified));
  elements.progressBar.setAttribute(
    "aria-valuetext",
    `${classified} de ${total} cartas concluídas`,
  );
  elements.progressFill.style.width = `${percentage}%`;
}

function renderStudySession() {
  const total = state.originalCardOrder.length;
  const currentId = state.currentCardId;
  const complete = currentId === null;

  renderProgress();

  if (complete) {
    const counts = getClassificationCounts();
    elements.studyView.hidden = true;
    elements.summaryView.hidden = false;
    elements.shuffleButton.disabled = true;
    elements.knowCount.textContent = String(counts.know);
    elements.reviewCount.textContent = String(counts.review);
    elements.summaryTotal.textContent = `100% concluído · ${total} ${total === 1 ? "carta estudada" : "cartas estudadas"}`;
    elements.summaryTitle.focus();
    return;
  }

  elements.studyView.hidden = false;
  elements.summaryView.hidden = true;
  const card = state.cardsById.get(currentId);
  const position = getClassifiedCount() + 1;
  const cardNumber = `${String(position).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const showingBack = state.visibleSide === "back";

  elements.cardFront.textContent = card.front;
  elements.cardBack.textContent = card.back;
  elements.frontIndex.textContent = cardNumber;
  elements.backIndex.textContent = cardNumber;
  elements.cardScene.classList.toggle("is-flipped", showingBack);
  elements.cardToggle.setAttribute("aria-pressed", String(showingBack));
  elements.cardToggle.setAttribute(
    "aria-label",
    showingBack ? `Mostrar a frente da carta ${position} de ${total}` : `Revelar o verso da carta ${position} de ${total}`,
  );
  elements.frontFace.setAttribute("aria-hidden", String(showingBack));
  elements.backFace.setAttribute("aria-hidden", String(!showingBack));
  elements.knowButton.disabled = !showingBack;
  elements.reviewButton.disabled = !showingBack;
  elements.shuffleButton.disabled = !canShuffleStudyOrder();
}

function toggleCard() {
  if (state.currentCardId === null) {
    return;
  }

  state.visibleSide = state.visibleSide === "front" ? "back" : "front";
  renderStudySession();
  elements.status.textContent = state.visibleSide === "back"
    ? "Resposta revelada. Escolhe Sei ou Rever."
    : "Frente da carta apresentada.";
}

function classifyCurrentCard(classification) {
  const currentId = state.currentCardId;
  if (
    currentId === null
    || state.visibleSide !== "back"
    || state.classificationByCardId.get(currentId) !== "unanswered"
  ) {
    return;
  }

  state.classificationByCardId.set(currentId, classification);
  state.studyOrder = state.studyOrder.filter((id) => id !== currentId);
  state.currentCardId = state.studyOrder[0] ?? null;
  state.visibleSide = "front";
  renderStudySession();

  if (state.currentCardId === null) {
    elements.status.textContent = "Baralho concluído. Todas as cartas foram classificadas.";
    return;
  }

  elements.status.textContent = classification === "know"
    ? "Classificação Sei guardada. Próxima carta."
    : "Classificação Rever guardada. Próxima carta.";
  elements.cardToggle.focus();
}

function restartSession() {
  state.studyOrder = [...state.originalCardOrder];
  state.currentCardId = state.studyOrder[0] ?? null;
  state.visibleSide = "front";
  state.classificationByCardId = new Map(
    state.originalCardOrder.map((id) => [id, "unanswered"]),
  );
  renderStudySession();
  elements.status.textContent = "Sessão reiniciada. Todas as cartas estão por classificar.";
  elements.cardToggle.focus();
}

function shuffleIds(ids) {
  const shuffled = [...ids];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function getShuffleableCount() {
  if (getClassifiedCount() === 0) {
    return state.studyOrder.length;
  }

  return Math.max(state.studyOrder.length - 1, 0);
}

function canShuffleStudyOrder() {
  return state.currentCardId !== null && getShuffleableCount() >= 2;
}

function shuffleStudyOrder() {
  const classifiedCount = getClassifiedCount();

  if (!canShuffleStudyOrder()) {
    elements.status.textContent = "Não há cartas suficientes para alterar a ordem.";
    return;
  }

  if (classifiedCount === 0) {
    state.studyOrder = shuffleIds(state.studyOrder);
    state.currentCardId = state.studyOrder[0];
    state.visibleSide = "front";
    elements.status.textContent = "Baralho baralhado. Começa pela carta apresentada.";
  } else {
    const currentId = state.currentCardId;
    state.studyOrder = [currentId, ...shuffleIds(state.studyOrder.slice(1))];
    elements.status.textContent = "Cartas por estudar baralhadas. A carta atual e as respostas mantêm-se.";
  }

  renderStudySession();
}

async function startApp() {
  try {
    const cards = await loadDeck();
    initializeSession(cards);
  } catch (error) {
    const message = error instanceof DeckDataError
      ? error.message
      : "Não foi possível carregar o baralho. Abre a app através de HTTP e confirma que cards.json contém JSON válido.";
    elements.error.textContent = message;
    elements.error.hidden = false;
    elements.status.textContent = "O baralho não pôde ser carregado.";
    console.error("Falha ao carregar o baralho de flashcards:", error);
  }
}

elements.cardToggle.addEventListener("click", toggleCard);
elements.knowButton.addEventListener("click", () => classifyCurrentCard("know"));
elements.reviewButton.addEventListener("click", () => classifyCurrentCard("review"));
elements.restartButton.addEventListener("click", restartSession);
elements.shuffleButton.addEventListener("click", shuffleStudyOrder);

void startApp();
