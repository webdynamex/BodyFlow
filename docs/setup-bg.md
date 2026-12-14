# Първоначална настройка

Това е началната версия на проекта. Реални резервации още не се приемат.

## 1. Vercel

- Add New → Project → избери `webdynamex/BodyFlow`.
- Framework Preset: **Next.js**.
- Root Directory: остави основната папка.
- Build Command и Output Directory: стандартните стойности на Next.js.
- Deploy. Сайтът ще се показва и без Firebase ключове.

## 2. Firebase

- Създай проект в профил, който ще остане собственост на студиото.
- Добави Web app. Няма нужда от Firebase Hosting, ако сайтът е във Vercel.
- Build → Firestore Database → Create database → Production mode → избери подходящ EU регион.
- Build → Authentication → Sign-in method → Email/Password → Enable.
- В Firestore → Rules публикувай съдържанието на `firestore.rules`.
- Firebase конфигурацията се чете само от `NEXT_PUBLIC_FIREBASE_*` променливите. Добави всички имена от `.env.example` във Vercel с данните от Firebase Web app.
- Във Vercel добави `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` и `FIREBASE_PRIVATE_KEY` от служебния Admin SDK акаунт.
- За администраторски достъп създай профил в Authentication → Users с имейла на студиото и потвърди имейла. Копирай UID на профила.
- В Firestore създай колекция `administrators`, документ с ID, равен на UID, и полета `active` (boolean `true`) и `role` (string `owner`). Няма публична регистрация; само UID-та в тази колекция могат да влязат в `/admin`.
- Google Analytics не се инициализира автоматично; предстои настройка на съгласие.
- Частният Admin SDK ключ се добавя само във Vercel Environment Variables. Не го публикувай в GitHub или в клиентския код.

## 3. Данни от студиото

Нужни са: окончателни услуги и цени по продължителност; кои специалисти изпълняват всяка услуга; кабинети и едновременен капацитет; работно време; почивки между посещения; правила за отказ; автоматично потвърждение или одобрение от студиото.

След като студиото потвърди данните, ще изградим реалната наличност, защитеното записване и административния календар. Настоящият календар служи за основа на интерфейса и не показва реални свободни часове.
