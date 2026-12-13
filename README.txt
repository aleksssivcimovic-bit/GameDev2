САЙТ AlexGameDev — многостраничная версия

Запуск: откройте index.html двойным кликом (или задеплойте папку на Vercel).

Страницы (каждая вкладка — отдельный файл):
  index.html              — Главная
  projects.html           — Проекты (все игры)
    progger-simulator.html  — Progger Simulator (скоро в RuStore; переключатель Godot / HTML-бета)
    last-bus-run.html       — Last Bus Run (скоро в RuStore)
    new-home.html           — Welcome to the New Home (стадия отладки)
  about.html              — О студии
  contacts.html           — Контакты
  privacy.html            — Политика конфиденциальности (эту ссылку давайте RuStore / VK Рекламе)

В меню «Проекты» — выпадающий список из трёх игр (на телефоне — три подпункта в меню).
На страницах игр под заголовком — вкладки для быстрого перехода между играми.

Общие файлы:
  assets/style.css — стили всех страниц
  assets/site.js   — анимации, меню, галереи, видеоплеер
  images/          — скриншоты (progger-*.jpg — Beta 1.3, progger-os.jpg — все 31 система)

Статусы и прогресс меняются прямо в HTML страницы игры:
  «Скоро в RuStore» — class="status st-soon" / class="tag tag-soon"
  «Стадия отладки»  — class="status st-debug" / class="tag tag-debug"
  Прогресс-бар: data-progress="90" (и число рядом в <b>…%</b>)

Ссылка на политику после деплоя: https://ваш-сайт.vercel.app/privacy.html
Старые ссылки вида index.html#big-godot теперь ведут на главную; новая ссылка на версию игры:
  progger-simulator.html#godot  и  progger-simulator.html#html
