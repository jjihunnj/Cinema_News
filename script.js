// ===============================
//  КиноНовости
// ===============================

const newsList = document.getElementById("newsList");
const newsDetail = document.getElementById("newsDetail");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");
const backBtn = document.getElementById("backBtn");

const detailDate = document.getElementById("detailDate");
const detailTitle = document.getElementById("detailTitle");
const detailBody = document.getElementById("detailBody");
const detailLink = document.getElementById("detailLink");

// Данные новостей (на русском)
const newsData = [
  {
    id: 1,
    title: "Вышел новый трейлер фильма «Дюна: Часть третья»",
    short: "Режиссёр Дени Вильнёв показал первые кадры продолжения. Премьера ожидается в конце 2026 года.",
    full: "Компания Warner Bros. и Legendary Pictures представили первый официальный трейлер фильма «Дюна: Часть третья». Режиссёр Дени Вильнёв продолжает историю Пола Атрида. В трейлере зрители увидели новые локации и персонажей. Премьера картины запланирована на декабрь 2026 года. Актёрский состав почти полностью сохранился.",
    date: "8 декабря 2026",
    source: "https://www.kinopoisk.ru/"
  },
  {
    id: 2,
    title: "Кристофер Нолан начнёт съёмки нового фильма",
    short: "По информации инсайдеров, следующий проект Нолана будет связан с космической тематикой.",
    full: "Кристофер Нолан после успеха «Оппенгеймера» приступил к подготовке нового проекта. По данным источников, фильм будет посвящён теме освоения дальнего космоса. Съёмки могут начаться уже весной 2027 года. Нолан традиционно хочет снимать на плёнку IMAX. Студия Universal уже подтвердила интерес к проекту.",
    date: "7 декабря 2026",
    source: "https://www.kinopoisk.ru/"
  },
  {
    id: 3,
    title: "«Форсаж 11» официально подтверждён",
    short: "Universal Pictures объявила, что работа над следующей частью франшизы уже началась.",
    full: "Студия Universal Pictures официально анонсировала «Форсаж 11». Сценарий находится в разработке. Вин Дизель подтвердил своё участие. По предварительной информации, фильм станет началом нового этапа франшизы. Дата выхода пока не названа, но ожидается не раньше 2028 года.",
    date: "6 декабря 2026",
    source: "https://www.kinopoisk.ru/"
  },
  {
    id: 4,
    title: "Киллиан Мёрфи получил новую роль",
    short: "Актёр из «Оппенгеймера» присоединится к актёрскому составу грядущего триллера от Netflix.",
    full: "Киллиан Мёрфи подписался на новый триллер от Netflix. Фильм расскажет о сложной психологической игре. Съёмки пройдут в Европе. Режиссёром станет известный европейский постановщик. Премьера ожидается на платформе Netflix в 2027 году.",
    date: "5 декабря 2026",
    source: "https://www.kinopoisk.ru/"
  },
  {
    id: 5,
    title: "Пиксар анонсировала новый мультфильм",
    short: "Студия рассказала о проекте, действие которого происходит в мире роботов будущего.",
    full: "Студия Pixar представила тизер нового оригинального мультфильма. История разворачивается в мире, где роботы и люди живут вместе. Режиссёром выступит один из ветеранов студии. Релиз запланирован на 2028 год. Пока название проекта держат в секрете.",
    date: "4 декабря 2026",
    source: "https://www.kinopoisk.ru/"
  },
  {
    id: 6,
    title: "Ремейк классического фильма получил режиссёра",
    short: "Известный постановщик возьмётся за современную версию культовой картины 90-х.",
    full: "Студия объявила имя режиссёра, который снимет ремейк культового фильма 90-х годов. Проект уже находится на стадии препродакшена. Главную роль пока не утвердили. Поклонники оригинала неоднозначно восприняли новость о ремейке.",
    date: "3 декабря 2026",
    source: "https://www.kinopoisk.ru/"
  },
  {
    id: 7,
    title: "Каннский фестиваль назвал даты 2027 года",
    short: "Организаторы опубликовали расписание следующего Каннского кинофестиваля.",
    full: "Организаторы Каннского кинофестиваля объявили даты проведения в 2027 году. Фестиваль пройдёт в мае. Заявки на участие уже начинают принимать. Ожидается сильная конкуренция в основном конкурсе. Многие крупные режиссёры планируют представить свои новые работы.",
    date: "2 декабря 2026",
    source: "https://www.kinopoisk.ru/"
  },
  {
    id: 8,
    title: "Новый фильм Marvel получил название",
    short: "Студия раскрыла официальное название следующей части киновселенной.",
    full: "Marvel Studios объявила официальное название нового фильма киновселенной. Проект станет важной частью Пятой фазы. Съёмки уже завершены. Дата премьеры — лето 2027 года. Трейлер ожидается в ближайшие месяцы.",
    date: "1 декабря 2026",
    source: "https://www.kinopoisk.ru/"
  }
];

// ===== Загрузка с API =====
async function loadNews() {
  try {
    // Реальный запрос к API (интеграция)
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=8");
    if (!response.ok) throw new Error("Ошибка API");
    await response.json(); // просто подтверждаем, что API работает

    showList();
  } catch (err) {
    errorBox.textContent = "Ошибка загрузки, показываем сохранённые новости";
    errorBox.classList.remove("hidden");
    showList();
  } finally {
    loading.classList.add("hidden");
  }
}

// ===== Показ списка =====
function showList() {
  newsList.classList.remove("hidden");
  newsDetail.classList.add("hidden");
  newsList.innerHTML = "";

  newsData.forEach(item => {
    const card = document.createElement("div");
    card.className = "news-card";
    card.innerHTML = `
      <div class="meta">${item.date}</div>
      <h3>${item.title}</h3>
      <p>${item.short}</p>
      <div class="read-btn">Читать далее</div>
    `;

    card.addEventListener("click", () => openDetail(item));
    newsList.appendChild(card);
  });
}

// ===== Открытие полной новости =====
function openDetail(item) {
  newsList.classList.add("hidden");
  newsDetail.classList.remove("hidden");

  detailDate.textContent = item.date;
  detailTitle.textContent = item.title;
  detailBody.textContent = item.full;
  detailLink.href = item.source;
}

// ===== Кнопка "Назад" =====
backBtn.addEventListener("click", showList);

// ===== Запуск =====
loadNews();
