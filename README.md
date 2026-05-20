# Автосервис — многостраничный сайт

Коммерческий лендинг автосервиса на чистом HTML5, CSS3 (Flexbox + Grid) и vanilla JavaScript.

## Структура

```
salom/
├── index.html          # Главная
├── services.html       # Услуги + фильтр
├── gallery.html        # Галерея + лайтбокс
├── contacts.html       # Контакты + форма
├── admin.html          # Мини-CRM (заявки)
├── css/
├── js/
└── assets/images/
```

## Запуск локально

### Вариант 1 — Live Server (VS Code / Cursor)

Откройте папку `salom` и запустите Live Server на `index.html`.

### Вариант 2 — npx serve

```bash
cd salom
npx serve .
```

Откройте в браузере адрес из терминала (обычно `http://localhost:3000`).

### Вариант 3 — file://

Можно открыть `index.html` двойным кликом. Некоторые функции (iframe карты) могут работать ограниченно; для полной проверки лучше использовать локальный сервер.

## Функции

- Тёмная тема по умолчанию + переключатель (ключ `autoservice-theme` в localStorage)
- Формы записи на главной (модалка) и на странице контактов
- Заявки сохраняются в localStorage (ключ `autoservice_applications`)
- Админка: `admin.html` — пароль по умолчанию: **`admin123`** (демо, без backend)
- Слайдер отзывов, табы FAQ, аккордеон, фильтр услуг, лайтбокс галереи

## Админка

URL: `admin.html` (не ссылкается с публичного меню).

| Параметр | Значение |
|----------|----------|
| Пароль | `admin123` |
| Сессия | `sessionStorage.adminAuth` |

> Админка только для демонстрации. Не используйте в продакшене без серверной авторизации.

## Изображения

Все фото лежат локально в `assets/images/` (hero, services, gallery). Источники: Unsplash / Pexels (royalty-free).

## Технологии

- HTML5, CSS3 (переменные, Flexbox, Grid)
- Vanilla JS, без фреймворков
- localStorage / sessionStorage

## Контакты (заглушки)

- Телефон: +7 (495) 000-00-00
- Email: info@autoservice.ru
- Адрес: г. Москва, ул. Автомобильная, 15
