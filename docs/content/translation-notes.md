# Translation Policy & Automotive Glossary

## Locale Strategy

- **Primary catalogue:** `messages/ru.json` (Russian, default route `/ru`).
- **Secondary catalogues:** `messages/be.json` (literary Belarusian, `/be`) and `messages/en.json` (English, `/en`).
- **Code & documentation language:** strictly English across source code, comments, commit messages, `README.md`, `AGENTS.md`, and `docs/`.
- **Parity enforcement:** `pnpm check:i18n` verifies identical key trees, array lengths, non-empty strings, matching ICU placeholders, and zero leakage of the partner's phone number (`+375333429593`).

## Brand & City Naming

| Concept        | Russian (`ru`)        | Belarusian (`be`)     | English (`en`)               |
| -------------- | --------------------- | --------------------- | ---------------------------- |
| Brand / Domain | руль.бел (`РУЛЬ.БЕЛ`) | руль.бел (`РУЛЬ.БЕЛ`) | Wheel (`WHEEL` / `руль.бел`) |
| City           | Гродно                | Гродна (у Гродне)     | Hrodna                       |
| Country        | Беларусь              | Беларусь              | Belarus                      |

## Steering Rack Automotive Glossary

| Russian (`ru`)             | Belarusian (`be`)          | English (`en`)                  |
| -------------------------- | -------------------------- | ------------------------------- |
| рулевая рейка              | рулявая рэйка              | steering rack                   |
| гидроусилитель (ГУР)       | гідраўзмацняльнік (ГУР)    | hydraulic power steering        |
| люфт                       | люфт                       | steering free play              |
| пыльники                   | пыльнікі                   | dust boots                      |
| сальники и уплотнения      | сальнікі і ўшчыльненні     | oil seals                       |
| рулевые тяги и наконечники | рулявыя цягі і наканечнікі | inner tie rods & tie rod ends   |
| старая рейка в зачёт       | старая рэйка ў залік       | old rack trade-in               |
| манометр                   | манометр                   | pressure manometer / gauge      |
| диагностический стенд      | дыягнастычны стэнд         | hydraulic diagnostic test bench |

## Honesty Policy

Never fabricate street addresses, working hours, legal details (УНП), client testimonials, or fixed BYN repair prices. Exact repair cost is always quoted after free diagnostics.
