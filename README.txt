САЙТ AlexGameDev — многостраничная версия

Запуск: откройте index.html двойным кликом (или задеплойте папку на Vercel).

Страницы (каждая вкладка — отдельный файл):
  index.html              — Главная
  projects.html           — Проекты (все игры)
    progger-simulator.html  — Progger Simulator (уже в RuStore; переключатель Godot / HTML-бета)
    last-bus-run.html       — Last Bus Run (уже в RuStore)
    new-home.html           — Welcome to the New Home (стадия отладки)
    dead-lanes.html         — Dead Lanes (скоро в RuStore)
  about.html              — О студии
  contacts.html           — Контакты
  privacy.html            — Политика конфиденциальности (эту ссылку давайте RuStore / VK Рекламе)

В меню «Проекты» — выпадающий список из четырёх игр (на телефоне — подпункты в меню).
На страницах игр под заголовком — вкладки для быстрого перехода между играми.

Стили и скрипт встроены прямо в каждую страницу (отдельной папки assets нет).
  images/ — скриншоты (progger-*.jpg — Beta 1.3, progger-os.jpg — все 31 система)

Статусы и прогресс меняются прямо в HTML страницы игры:
  «Скоро в RuStore» — class="status st-soon" / class="tag tag-soon"
  «Стадия отладки»  — class="status st-debug" / class="tag tag-debug"
  Прогресс-бар: data-progress="90" (и число рядом в <b>…%</b>)

Ссылка на политику после деплоя: https://ваш-сайт.vercel.app/privacy.html
Старые ссылки вида index.html#big-godot теперь ведут на главную; новая ссылка на версию игры:
  progger-simulator.html#godot  и  progger-simulator.html#html

ВАЖНО: все картинки лежат В КОРНЕ сайта, рядом с index.html (не в папке images/).
  Новый скрин просто загружайте в корень и пишите в HTML src="имя-файла.jpg".

Ссылки на RuStore (кнопки «Скачать в RuStore»):
  Last Bus Run      — https://www.rustore.ru/catalog/app/com.alexgame.lastbusrun
  Progger Simulator — https://www.rustore.ru/catalog/app/com.alexgamedev.programmersim
  Статус «Уже в RuStore» — class="status st-out" / class="tag tag-out"

Dead Lanes — скриншоты:
  Положите файлы в корень сайта с именами dead-lanes-1.jpg … dead-lanes-8.jpg
  (1-й — большой: «Две полосы», 2 — «Оборона», 3 — «Бонусы», 4 — «Босс»,
   5 — «Магазин», 6 — «Карта уровней», 7 — «Лаборатория», 8 — «Главное меню»).
  Каких файлов нет — те плитки сами скрываются. Подписи меняются в dead-lanes.html.
  Иконка в меню: images/dead-lanes-icon.jpg; обложка карточки — dead-lanes-1.jpg
  Когда игра выйдет: скопируйте кнопку <a class="btn-rs" ...> со страницы Last Bus Run и вставьте свою ссылку.

Видео на сайте больше нет (убрано, чтобы страницы грузились быстрее). Файлы .mp4 можно удалить из репозитория.
