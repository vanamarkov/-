const books = [
  { title: "Алые паруса", author: "Александр Грин", genre: "classic", year: 1923, desc: "Романтическая повесть-феерия о непоколебимой вере в чудо и исполнении мечты." },
  { title: "Анна Каренина", author: "Лев Толстой", genre: "classic", year: 1877, desc: "Глубокий роман о любви, семье и нравах общества XIX века." },
  { title: "Белый Бим Чёрное ухо", author: "Гавриил Троепольский", genre: "children", year: 1971, desc: "Трогательная история о преданности собаки и человеческой доброте." },
  { title: "Братья Карамазовы", author: "Фёдор Достоевский", genre: "classic", year: 1880, desc: "Философский роман о вере, совести и сложных семейных отношениях." },
  { title: "Властелин колец", author: "Дж. Р. Р. Толкин", genre: "scifi", year: 1954, desc: "Эпическое фэнтези о путешествии к Роковой горе ради спасения Средиземья." },
  { title: "Война и мир", author: "Лев Толстой", genre: "classic", year: 1869, desc: "Масштабная эпопея о судьбах людей на фоне событий 1812 года." },
  { title: "Волшебник Изумрудного города", author: "Александр Волков", genre: "children", year: 1939, desc: "Увлекательные приключения девочки Элли и её верных друзей в волшебной стране." },
  { title: "Гарри Поттер и философский камень", author: "Джоан Роулинг", genre: "children", year: 1997, desc: "Первая книга о юном волшебнике, школе Хогвартс и настоящей дружбе." },
  { title: "Герой нашего времени", author: "Михаил Лермонтов", genre: "classic", year: 1840, desc: "Первый в русской прозе психологический роман о судьбе Григория Печорина." },
  { title: "Граф Монте-Кристо", author: "Александр Дюма", genre: "detective", year: 1844, desc: "Захватывающий приключенческий роман о несправедливом заточении и возмездии." },
  { title: "Грокаем алгоритмы", author: "Адитья Бхаргава", genre: "science", year: 2016, desc: "Понятное иллюстрированное руководство по программированию и логике." },
  { title: "Два капитана", author: "Вениамин Каверин", genre: "detective", year: 1944, desc: "Приключенческий роман о поиске пропавшей полярной экспедиции и верности цели." },
  { title: "Денискины рассказы", author: "Виктор Драгунский", genre: "children", year: 1959, desc: "Весёлые и добрые истории из жизни школьника Дениса Кораблёва." },
  { title: "Десять негритят", author: "Агата Кристи", genre: "detective", year: 1939, desc: "Классический герметичный детектив о загадочных событиях на уединённом острове." },
  { title: "Доктор Живаго", author: "Борис Пастернак", genre: "classic", year: 1957, desc: "История жизни врача и поэта на переломе исторических эпох." },
  { title: "Дюна", author: "Фрэнк Герберт", genre: "scifi", year: 1965, desc: "Культовая научная фантастика о пустынной планете Арракис и борьбе за будущее." },
  { title: "Евгений Онегин", author: "Александр Пушкин", genre: "classic", year: 1833, desc: "Роман в стихах, ставший энциклопедией русской жизни и культуры." },
  { title: "Затерянный мир", author: "Артур Конан Дойл", genre: "scifi", year: 1912, desc: "Экспедиция учёных в Южную Америку находит плато с доисторическими животными." },
  { title: "Идиот", author: "Фёдор Достоевский", genre: "classic", year: 1869, desc: "История князя Мышкина — искреннего и светлого человека в жестоком мире." },
  { title: "Капитанская дочка", author: "Александр Пушкин", genre: "classic", year: 1836, desc: "Историческая повесть о чести, долге и любви во времена Пугачёвского бунта." },
  { title: "Космос", author: "Карл Саган", genre: "science", year: 1980, desc: "Увлекательное путешествие по Вселенной, истории науки и астрономии." },
  { title: "Краткая история времени", author: "Стивен Хокинг", genre: "science", year: 1988, desc: "Доступный рассказ о чёрных дырах, Большом взрыве и устройстве Вселенной." },
  { title: "Маленький принц", author: "Антуан де Сент-Экзюпери", genre: "children", year: 1943, desc: "Мудрая сказка-притча о дружбе, ответственности и умении видеть сердцем." },
  { title: "Марсианин", author: "Энди Вейер", genre: "scifi", year: 2011, desc: "История астронавта, который благодаря науке и юмору выживает один на Марсе." },
  { title: "Мастер и Маргарита", author: "Михаил Булгаков", genre: "classic", year: 1967, desc: "Мистический роман о добре, зле, творчестве и вечной любви." },
  { title: "Мёртвые души", author: "Николай Гоголь", genre: "classic", year: 1842, desc: "Сатирическая поэма в прозе о похождениях Чичикова и характерах помещиков." },
  { title: "Незнайка на Луне", author: "Николай Носов", genre: "children", year: 1965, desc: "Фантастические приключения коротышек, построивших настоящую космическую ракету." },
  { title: "Остров сокровищ", author: "Роберт Льюис Стивенсон", genre: "detective", year: 1883, desc: "Легендарная пиратская история о поиске клада капитана Флинта." },
  { title: "Отцы и дети", author: "Иван Тургенев", genre: "classic", year: 1862, desc: "Роман о вечном споре поколений и взглядах на жизнь." },
  { title: "Пикник на обочине", author: "Аркадий и Борис Стругацкие", genre: "scifi", year: 1972, desc: "История сталкеров, исследующих таинственную Зону после визита пришельцев." },
  { title: "Понедельник начинается в субботу", author: "Аркадий и Борис Стругацкие", genre: "scifi", year: 1965, desc: "Юмористическая фантастика о буднях научно-исследовательского института чародейства." },
  { title: "Преступление и наказание", author: "Фёдор Достоевский", genre: "classic", year: 1866, desc: "Психологический роман о моральном выборе, вине и искуплении." },
  { title: "Приключения Шерлока Холмса", author: "Артур Конан Дойл", genre: "detective", year: 1892, desc: "Знаменитые расследования гениального лондонского сыщика и доктора Ватсона." },
  { title: "Приключения Электроника", author: "Евгений Велтистов", genre: "children", year: 1964, desc: "Фантастическая повесть о мальчике-роботе, мечтающем стать человеком." },
  { title: "Путь Абая", author: "Мухтар Ауэзов", genre: "classic", year: 1942, desc: "Роман-эпопея о жизни великого поэта и просветителя Абая Кунанбаева." },
  { title: "Sapiens: Краткая история человечества", author: "Юваль Ной Харари", genre: "science", year: 2011, desc: "Взгляд на эволюцию человека, развитие культуры, науки и общества." },
  { title: "Собачье сердце", author: "Михаил Булгаков", genre: "scifi", year: 1925, desc: "Остроумная фантастическая повесть о смелом медицинском эксперименте профессора Преображенского." },
  { title: "Солярис", author: "Станислав Лем", genre: "scifi", year: 1961, desc: "Философская научная фантастика о контакте человечества с мыслящим океаном." },
  { title: "Старик и море", author: "Эрнест Хемингуэй", genre: "classic", year: 1952, desc: "Повесть-притча о мужестве, стойкости и борьбе человека со стихией." },
  { title: "Тихий Дон", author: "Михаил Шолохов", genre: "classic", year: 1940, desc: "Эпическое произведение о жизни донского казачества в переломные годы истории." },
  { title: "Три мушкетёра", author: "Александр Дюма", genre: "detective", year: 1844, desc: "Знаменитый роман о дружбе, чести и приключениях д’Артаньяна во Франции." },
  { title: "Человек-амфибия", author: "Александр Беляев", genre: "scifi", year: 1928, desc: "Фантастический роман о юноше Ихтиандре, способном жить под водой." }
];

const genreInfo = {
  classic: { label: "Классика", color: "#f59e0b" },
  scifi: { label: "Фантастика", color: "#38bdf8" },
  children: { label: "Детям и подросткам", color: "#34d399" },
  detective: { label: "Детективы и приключения", color: "#f43f5e" },
  science: { label: "Наука и кругозор", color: "#a855f7" }
};

const catalogEl = document.getElementById("catalog");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const filterButtons = document.querySelectorAll(".filter-btn");
const booksCounter = document.getElementById("booksCounter");

let currentGenre = "all";

function renderBooks() {
  const query = searchInput.value.toLowerCase().trim();
  const sortMode = sortSelect.value;

  let filtered = books.filter((book) => {
    const matchesGenre = currentGenre === "all" || book.genre === currentGenre;
    const text = `${book.title} ${book.author} ${book.desc}`.toLowerCase();
    const matchesSearch = text.includes(query);
    return matchesGenre && matchesSearch;
  });

  if (sortMode === "asc") {
    filtered.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  } else if (sortMode === "desc") {
    filtered.sort((a, b) => b.title.localeCompare(a.title, "ru"));
  }

  booksCounter.textContent = `Найдено книг: ${filtered.length}`;

  if (filtered.length === 0) {
    catalogEl.innerHTML = `<div class="empty-message">По вашему запросу книг не найдено. Попробуйте изменить фильтр или поисковый запрос.</div>`;
    return;
  }

  catalogEl.innerHTML = filtered
    .map((book) => {
      const info = genreInfo[book.genre] || { label: "Книга", color: "#38bdf8" };
      return `
        <article class="book-card" style="--accent: ${info.color}">
          <div>
            <div class="book-top">
              <span class="tag">${info.label}</span>
              <span class="year">${book.year} г.</span>
            </div>
            <h3>${book.title}</h3>
            <p class="author">${book.author}</p>
          </div>
          <p class="desc">${book.desc}</p>
        </article>
      `;
    })
    .join("");
}

searchInput.addEventListener("input", renderBooks);
sortSelect.addEventListener("change", renderBooks);

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentGenre = btn.dataset.genre;
    renderBooks();
  });
});

renderBooks();