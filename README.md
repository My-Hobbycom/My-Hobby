# My Hobby v1.4 — сайт для GitHub Pages

**Обновление видео:** загрузите содержимое архива в существующий репозиторий, сохранив структуру папок. В Grammar и Vocabulary в конце Overview и по пункту Video lessons доступны локальный ролик и ссылка на YouTube. Сведения о версии v1.4 — в последнем разделе. Ниже также сохранены исторические примечания предыдущих версий.

Один index.html; все 20 полученных внешних ссылок подключены. Открываются в новой вкладке. Уровень C: после внешней игры выполните дополнительную проверяемую миссию на сайте. Grammar Wheel: раскрутите колесо Flippity и вручную выберите выпавшую тему на сайте; выполните шесть тем и итоговый отчёт. Внешние результаты автоматически не передаются на сайт.

## Запуск
Распакуйте архив, откройте index.html. Для публикации загрузите все файлы и папки из архива в корень публичного GitHub-репозитория, Settings → Pages → Deploy from a branch → main → / (root) → Save.

Разделы: #vocabulary, #grammar, #catalog. Ссылки и имена авторов — data/games.js; уроки — data/lessons.js; дополнительные миссии — data/missions.js. Каталоги для преподавателя также в двух Markdown-файлах.

## Перед публичной сдачей
- Заполните имена авторов в external.authors, добавьте ссылки на видеоуроки (если авторы предоставят).
- Рефлексия локальная, доступно копирование для отправки преподавателю. Для централизованного сбора вставьте ссылки Google Forms в external.reflection.
- Hobby Helper — локальный справочник по правилам, не настоящий ИИ. Для реального чат-бота вставьте ссылку в external.bot.
- Проверьте 20 внешних ресурсов в приватном окне, включая правильные/неправильные ответы, код 108 и все переходы. Некоторые Genially содержали стандартные заголовки; редактируются у автора. Уровни C относятся к совокупности внешней игры и дополнительной миссии; утверждение преподавателем не гарантируется.
- Изображения из учебника; перед публичным размещением проверьте права (IMAGE-SOURCES.md). 
- Видео и письменная работа не входят в поставку.

## Проверка
Chromium: код загружен в изолированную страницу; проверены 20 уникальных URL в каталоге, баланс уровней, 6 миссий (верные и неверные ответы), подсчёт пустых тестов, наличие 24 элементов изображений и отсутствие горизонтального переполнения на 390/1280 px. Полный внешний игровой процесс и запуск file:// / GitHub Pages не проверены; прямое открытие file:// заблокировано средой.

## v1.1
Authors: Vocabulary — Сайлау Марал; Grammar — Бекболат Азина (assigned in the supplied order). Feedback: Vocabulary — mar1wxx@mail.ru; Grammar — alina.bekbolat.07@gmail.com. Each section opens a draft in the configured email client; no automatic delivery or backend. Course tabs use hash navigation and retain current session state.

## v1.3 — My Hobby AI Tutor
Public AI chat at #ai, backed by the deployed Cloudflare Worker https://my-hobby-ai.neolow3.workers.dev/. No client API key or password. Four modes, language selector, copy, browser speech synthesis, transient conversation history, error/limit handling. Worker must retain AI and RATE_LIMITER bindings. User confirmed a real translation response from the Worker. Browser integration requires an online deployment test. Before use by children, confirm provider/model terms, privacy and school approval; do not submit personal data. AI moderation is imperfect, and translations require review. Free quota is shared across the account. No chat history is persisted by this site; provider handling is separate.

## v1.4 — Video lessons
- Grammar: uploaded 42-second light-clothing clip and YouTube link b9PBWSEE6jk.
- Vocabulary: uploaded 41-second black-clothing clip and YouTube link 982nMTITwg8.
- The two video cards appear at the bottom of each course Overview. The last sidebar item, Video lessons, jumps directly to them; Study resources also links there. Direct routes: #grammar/videos and #vocabulary/videos.
- Silent looping previews run only when visible and pause when leaving the view, hiding the tab, opening the player or choosing Pause preview. Reduced-motion and data-saving preferences disable automatic previews. Press Watch lesson to open a player with sound, native playback controls, and a full-screen button. YouTube opens in a separate tab; videos are not downloaded from YouTube.
- Local MP4s retain H.264/AAC and original audio, with web-optimized file layout. Edit data/videos.js to change paths or video links. Original videos and poster files are in assets/videos/.
- To update an existing repository, copy the included index.html, assets/app.js, assets/style.css, assets/videos.js, data/videos.js and all four assets/videos/ files into their corresponding paths, or upload the entire archive contents. Do not delete the existing GitHub repository. The previous lessons, games, contacts and AI configuration are unchanged.
- Confirm publication rights for the supplied videos and public links before uploading.

**Проверка v1.4:** синтаксис JS, структура HTML, пути файлов, распределение двух видео и двух URL, 20 уникальных игровых ссылок и 9 уроков проверены локально; управление предпросмотром проверено в имитации событий видимости. Оба MP4 декодируются без ошибок. Полноценный браузерный тест и проверка внешних YouTube-ссылок не выполнены в этой среде. После загрузки откройте обе страницы и проверьте звук, полноэкранный режим и YouTube.
