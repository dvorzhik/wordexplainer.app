/**
 * Word Explainer Welcome Page — 14-language i18n dictionary and locale resolver.
 * Supports automatic browser language detection, ?lang= query override,
 * localStorage persistence, and RTL direction switching for Hebrew.
 */
(function initWordExplainerI18n(globalScope) {
  'use strict';

  const STORAGE_KEY = 'we_welcome_lang';

  const LANGUAGES = Object.freeze([
    { code: 'en', label: 'English', dir: 'ltr' },
    { code: 'ru', label: 'Русский', dir: 'ltr' },
    { code: 'uk', label: 'Українська', dir: 'ltr' },
    { code: 'he', label: 'עברית', dir: 'rtl' },
    { code: 'de', label: 'Deutsch', dir: 'ltr' },
    { code: 'es', label: 'Español', dir: 'ltr' },
    { code: 'fr', label: 'Français', dir: 'ltr' },
    { code: 'it', label: 'Italiano', dir: 'ltr' },
    { code: 'pt', label: 'Português', dir: 'ltr' },
    { code: 'pl', label: 'Polski', dir: 'ltr' },
    { code: 'tr', label: 'Türkçe', dir: 'ltr' },
    { code: 'zh', label: '中文', dir: 'ltr' },
    { code: 'ja', label: '日本語', dir: 'ltr' },
    { code: 'ko', label: '한국어', dir: 'ltr' },
  ]);

  const ALIASES = Object.freeze({
    iw: 'he',
    ua: 'uk',
    cn: 'zh',
  });

  const TRANSLATIONS = Object.freeze({
    en: {
      dir: 'ltr',
      metaDesc:
        'Get started with Word Explainer for Chrome — pin the icon to your toolbar and highlight any word or phrase for an instant, context-aware explanation.',
      titlePin: 'Pin Word Explainer to Your Toolbar',
      titleUsage: 'How to Use Word Explainer',
      langLabel: 'Page language',
      navGroupAria: 'Onboarding step',
      tabPin: '1. Pin icon',
      tabUsage: '2. How to use',
      pinEyebrow: 'One quick step',
      pinTitle: 'Pin Word Explainer to your toolbar',
      pinLead:
        'Keep instant word lookup and language settings one click away on every tab. This page updates automatically as soon as you pin it.',
      pinStep1: 'Click the **Extensions** icon {extIcon} in the top-right corner of Chrome.',
      pinStep2: 'Click the **Pin** icon {pinIcon} next to **Word Explainer**.',
      pinHint: 'Already pinned?',
      pinHintCta: 'See how to use it',
      pinVisualAria:
        "Illustration of Chrome's top-right toolbar showing the Extensions puzzle icon and the Pin button next to Word Explainer",
      mockExtHeader: 'Extensions',
      mockExtSub: 'Full access',
      mockExtOther: 'Another Extension',
      usageEyebrowReady: "You're all set",
      usageEyebrowPinned: 'Pinned to toolbar',
      usageTitle: 'Highlight any word to get an instant explanation',
      usageLead:
        'Select a word, term, phrase, or acronym on any webpage, then click {explain} to read a short, context-aware definition without leaving the page.',
      tryLabel: 'Try it right here',
      tryWords: ['idempotency', 'heuristic', 'amortized'],
      trySample:
        'Highlight a term below: Modern payment APIs rely on {w1} keys and {w2} checks to keep {w3} latency predictable.',
      usageHint: 'Need the toolbar shortcut?',
      usageHintCta: 'Show pin guide',
      usageVisualAria:
        'Illustration showing a highlighted word on a webpage, the floating Explain button, and the Word Explainer definition card',
      mockArticleKicker: 'On any webpage',
      mockTerm: 'idempotency',
      mockArticleText:
        "In distributed systems, {selected} ensures that retrying a network request won't charge a customer twice.",
      mockPillArrow: 'Click the floating button',
      mockDefLabel: 'Definition',
      mockDefText:
        'A property of an operation where running it multiple times produces the same result as running it once.',
      mockCtxLabel: 'In this context',
      mockCtxText:
        'Protects payment retries from creating duplicate charges when a request is sent more than once.',
      tipsHeading: 'Good to know',
      scrollCue: '3 quick tips',
      tip1Title: 'Context-aware answers',
      tip1Body:
        'Word Explainer reads the surrounding sentence so acronyms, jargon, and idioms match what you are actually reading.',
      tip2Title: 'Matches your language',
      tip2Body:
        "Explanations automatically match the page's language, or you can lock a preferred language anytime from the popup.",
      tip3Title: 'Quick lookup from the toolbar',
      tip3Body:
        'Click the pinned Word Explainer icon to type any word manually or pause on-page selection with a single toggle.',
      footerBrand: 'Word Explainer for Chrome',
      footerTip: 'Tip: Press Esc or click outside a card to dismiss it instantly.',
      announcePinned:
        'Word Explainer is now pinned to your toolbar. Highlight any word on a webpage to get an instant explanation.',
    },

    ru: {
      dir: 'ltr',
      metaDesc:
        'Начните работу с Word Explainer для Chrome — закрепите значок на панели инструментов и выделяйте любые слова или фразы для мгновенного объяснения по контексту.',
      titlePin: 'Закрепите Word Explainer на панели инструментов',
      titleUsage: 'Как пользоваться Word Explainer',
      langLabel: 'Язык страницы',
      navGroupAria: 'Шаг знакомства',
      tabPin: '1. Закрепить',
      tabUsage: '2. Как использовать',
      pinEyebrow: 'Один быстрый шаг',
      pinTitle: 'Закрепите Word Explainer на панели инструментов',
      pinLead:
        'Мгновенный поиск значений и выбор языка будут в одном клике на любой вкладке. Страница обновится автоматически, как только вы закрепите значок.',
      pinStep1: 'Нажмите значок **Расширения** {extIcon} в правом верхнем углу Chrome.',
      pinStep2: 'Нажмите значок **Закрепить** {pinIcon} напротив **Word Explainer**.',
      pinHint: 'Уже закрепили?',
      pinHintCta: 'Посмотреть, как пользоваться',
      pinVisualAria:
        'Иллюстрация верхней правой панели Chrome со значком пазла «Расширения» и кнопкой закрепления рядом с Word Explainer',
      mockExtHeader: 'Расширения',
      mockExtSub: 'Полный доступ',
      mockExtOther: 'Другое расширение',
      usageEyebrowReady: 'Всё готово',
      usageEyebrowPinned: 'Закреплено на панели',
      usageTitle: 'Выделите любое слово — получите мгновенное объяснение',
      usageLead:
        'Выделите слово, термин, фразу или аббревиатуру на любой веб-странице и нажмите {explain}, чтобы прочитать краткое объяснение по контексту прямо на странице.',
      tryLabel: 'Попробуйте прямо здесь',
      tryWords: ['идемпотентности', 'эвристические', 'амортизированную'],
      trySample:
        'Выделите термин ниже: современные платёжные API используют ключи {w1} и {w2} проверки, чтобы сохранять {w3} задержку предсказуемой.',
      usageHint: 'Нужен быстрый доступ с панели?',
      usageHintCta: 'Показать инструкцию',
      usageVisualAria:
        'Иллюстрация с выделенным словом на странице, всплывающей кнопкой Explain и карточкой объяснения Word Explainer',
      mockArticleKicker: 'На любой веб-странице',
      mockTerm: 'идемпотентность',
      mockArticleText:
        'В распределённых системах {selected} гарантирует, что повторный сетевой запрос не спишет оплату с клиента дважды.',
      mockPillArrow: 'Нажмите всплывающую кнопку',
      mockDefLabel: 'Определение',
      mockDefText:
        'Свойство операции, при котором её многократное выполнение даёт тот же результат, что и однократное.',
      mockCtxLabel: 'В этом контексте',
      mockCtxText:
        'Защищает повторные попытки оплаты от двойного списания, если запрос отправлен больше одного раза.',
      tipsHeading: 'Полезно знать',
      scrollCue: '3 коротких совета',
      tip1Title: 'Объяснения с учётом контекста',
      tip1Body:
        'Word Explainer учитывает окружающее предложение, поэтому аббревиатуры, термины и идиомы объясняются именно в нужном смысле.',
      tip2Title: 'Подстраивается под ваш язык',
      tip2Body:
        'Объяснения автоматически подбираются под язык страницы, а в окне расширения можно в любой момент зафиксировать нужный язык.',
      tip3Title: 'Быстрый поиск с панели',
      tip3Body:
        'Нажмите на закреплённый значок Word Explainer, чтобы ввести слово вручную или одним переключателем поставить выделение на паузу.',
      footerBrand: 'Word Explainer для Chrome',
      footerTip: 'Совет: нажмите Esc или кликните вне карточки, чтобы мгновенно её закрыть.',
      announcePinned:
        'Word Explainer закреплён на панели инструментов. Выделите любое слово на странице, чтобы мгновенно получить объяснение.',
    },

    uk: {
      dir: 'ltr',
      metaDesc:
        'Почніть роботу з Word Explainer для Chrome — закріпіть значок на панелі інструментів і виділяйте будь-які слова чи фрази для миттєвого пояснення за контекстом.',
      titlePin: 'Закріпіть Word Explainer на панелі інструментів',
      titleUsage: 'Як користуватися Word Explainer',
      langLabel: 'Мова сторінки',
      navGroupAria: 'Крок знайомства',
      tabPin: '1. Закріпити',
      tabUsage: '2. Як користуватися',
      pinEyebrow: 'Один швидкий крок',
      pinTitle: 'Закріпіть Word Explainer на панелі інструментів',
      pinLead:
        'Миттєвий пошук значень і вибір мови будуть за один клік на кожній вкладці. Сторінка оновиться автоматично, щойно ви закріпите значок.',
      pinStep1: 'Натисніть значок **Розширення** {extIcon} у правому верхньому куті Chrome.',
      pinStep2: 'Натисніть значок **Закріпити** {pinIcon} поруч із **Word Explainer**.',
      pinHint: 'Уже закріпили?',
      pinHintCta: 'Подивитися, як користуватися',
      pinVisualAria:
        'Ілюстрація верхньої правої панелі Chrome зі значком пазла «Розширення» та кнопкою закріплення поруч із Word Explainer',
      mockExtHeader: 'Розширення',
      mockExtSub: 'Повний доступ',
      mockExtOther: 'Інше розширення',
      usageEyebrowReady: 'Усе готово',
      usageEyebrowPinned: 'Закріплено на панелі',
      usageTitle: 'Виділіть будь-яке слово — отримайте миттєве пояснення',
      usageLead:
        'Виділіть слово, термін, фразу чи абревіатуру на будь-якій вебсторінці та натисніть {explain}, щоб прочитати коротке пояснення за контекстом прямо на сторінці.',
      tryLabel: 'Спробуйте просто тут',
      tryWords: ['ідемпотентності', 'евристичні', 'амортизовану'],
      trySample:
        'Виділіть термін нижче: сучасні платіжні API покладаються на ключі {w1} та {w2} перевірки, щоб зберігати {w3} затримку передбачуваною.',
      usageHint: 'Потрібен швидкий доступ із панелі?',
      usageHintCta: 'Показати інструкцію',
      usageVisualAria:
        'Ілюстрація з виділеним словом на сторінці, спливаючою кнопкою Explain та карткою пояснення Word Explainer',
      mockArticleKicker: 'На будь-якій вебсторінці',
      mockTerm: 'ідемпотентність',
      mockArticleText:
        'У розподілених системах {selected} гарантує, що повторний мережевий запит не спише оплату з клієнта двічі.',
      mockPillArrow: 'Натисніть спливаючу кнопку',
      mockDefLabel: 'Визначення',
      mockDefText:
        'Властивість операції, за якої її багаторазове виконання дає той самий результат, що й одноразове.',
      mockCtxLabel: 'У цьому контексті',
      mockCtxText:
        'Захищає повторні спроби оплати від подвійного списання, якщо запит надіслано більше одного разу.',
      tipsHeading: 'Корисно знати',
      scrollCue: '3 короткі поради',
      tip1Title: 'Пояснення з урахуванням контексту',
      tip1Body:
        'Word Explainer аналізує сусіднє речення, тому абревіатури, терміни та ідіоми пояснюються саме в потрібному значенні.',
      tip2Title: 'Підлаштовується під вашу мову',
      tip2Body:
        'Пояснення автоматично відповідають мові сторінки, або ви можете будь-коли зафіксувати потрібну мову у вікні розширення.',
      tip3Title: 'Швидкий пошук із панелі',
      tip3Body:
        'Натисніть закріплений значок Word Explainer, щоб ввести слово вручну або одним перемикачем призупинити виділення на сторінках.',
      footerBrand: 'Word Explainer для Chrome',
      footerTip: 'Порада: натисніть Esc або клікніть поза карткою, щоб миттєво її закрити.',
      announcePinned:
        'Word Explainer закріплено на панелі інструментів. Виділіть будь-яке слово на сторінці, щоб миттєво отримати пояснення.',
    },

    he: {
      dir: 'rtl',
      metaDesc:
        'התחילו עם Word Explainer ל-Chrome — הצמידו את הסמל לסרגל הכלים וסמנו כל מילה או ביטוי לקבלת הסבר מיידי לפי ההקשר.',
      titlePin: 'הצמידו את Word Explainer לסרגל הכלים',
      titleUsage: 'איך משתמשים ב-Word Explainer',
      langLabel: 'שפת העמוד',
      navGroupAria: 'שלב הדרכה',
      tabPin: '1. הצמדת סמל',
      tabUsage: '2. איך משתמשים',
      pinEyebrow: 'צעד אחד קצר',
      pinTitle: 'הצמידו את Word Explainer לסרגל הכלים',
      pinLead:
        'חיפוש מילים מיידי והגדרות שפה יהיו במרחק קליק אחד בכל כרטיסייה. העמוד יתעדכן אוטומטית מיד לאחר ההצמדה.',
      pinStep1: 'לחצו על סמל **התוספים** {extIcon} בסרגל הכלים העליון של Chrome.',
      pinStep2: 'לחצו על סמל **ההצמדה** {pinIcon} לצד **Word Explainer**.',
      pinHint: 'כבר הצמדתם?',
      pinHintCta: 'למדריך השימוש',
      pinVisualAria:
        'איור של סרגל הכלים העליון ב-Chrome המציג את סמל התוספים ואת כפתור ההצמדה לצד Word Explainer',
      mockExtHeader: 'תוספים',
      mockExtSub: 'גישה מלאה',
      mockExtOther: 'תוסף אחר',
      usageEyebrowReady: 'הכול מוכן',
      usageEyebrowPinned: 'הוצמד לסרגל הכלים',
      usageTitle: 'סמנו כל מילה לקבלת הסבר מיידי',
      usageLead:
        'בחרו מילה, מונח, ביטוי או ראשי תיבות בכל דף אינטרנט, ואז לחצו על {explain} כדי לקרוא הגדרה קצרה לפי ההקשר מבלי לעזוב את הדף.',
      tryLabel: 'נסו ממש כאן',
      tryWords: ['אידמפוטנטיות', 'היוריסטיות', 'מופחתת'],
      trySample:
        'סמנו מונח למטה: ממשקי תשלום מודרניים נעזרים במפתחות {w1} ובבדיקות {w2} כדי לשמור על השהיה {w3} צפויה.',
      usageHint: 'צריכים קיצור בסרגל הכלים?',
      usageHintCta: 'הצג מדריך הצמדה',
      usageVisualAria:
        'איור המציג מילה מסומנת בדף אינטרנט, את הכפתור הצף Explain ואת כרטיס ההסבר של Word Explainer',
      mockArticleKicker: 'בכל דף אינטרנט',
      mockTerm: 'אידמפוטנטיות',
      mockArticleText:
        'במערכות מבוזרות, {selected} מבטיחה שניסיון חוזר של בקשת רשת לא יחייב את הלקוח פעמיים.',
      mockPillArrow: 'לחצו על הכפתור הצף',
      mockDefLabel: 'הגדרה',
      mockDefText:
        'תכונה של פעולה שבה הרצתה מספר פעמים מפיקה בדיוק את אותה תוצאה כמו הרצה אחת.',
      mockCtxLabel: 'בהקשר הזה',
      mockCtxText:
        'מונעת חיובים כפולים כאשר בקשת תשלום נשלחת שוב עקב ניסיון חוזר.',
      tipsHeading: 'טוב לדעת',
      scrollCue: '3 טיפים קצרים',
      tip1Title: 'תשובות מותאמות להקשר',
      tip1Body:
        'Word Explainer קורא את המשפט שסביב המילה, כך שראשי תיבות, ז׳רגון וניבים מוסברים בדיוק במשמעות של הטקסט.',
      tip2Title: 'מותאם לשפה שלכם',
      tip2Body:
        'ההסברים מותאמים אוטומטית לשפת הדף, או שתוכלו לקבע שפה מועדפת בכל רגע דרך חלון התוסף.',
      tip3Title: 'חיפוש מהיר מסרגל הכלים',
      tip3Body:
        'לחצו על הסמל המוצמד של Word Explainer כדי להקליד מילה ידנית או להשהות סימון בדפים בלחיצה אחת.',
      footerBrand: 'Word Explainer ל-Chrome',
      footerTip: 'טיפ: לחצו על Esc או מחוץ לכרטיסייה כדי לסגור אותה מיד.',
      announcePinned:
        'Word Explainer הוצמד כעת לסרגל הכלים. סמנו כל מילה בדף אינטרנט כדי לקבל הסבר מיידי.',
    },

    de: {
      dir: 'ltr',
      metaDesc:
        'Starten Sie mit Word Explainer für Chrome — heften Sie das Symbol an Ihre Symbolleiste an und markieren Sie beliebige Wörter für sofortige Erklärungen im Kontext.',
      titlePin: 'Word Explainer an die Symbolleiste anheften',
      titleUsage: 'So nutzen Sie Word Explainer',
      langLabel: 'Seitensprache',
      navGroupAria: 'Einführungsschritt',
      tabPin: '1. Anheften',
      tabUsage: '2. Anwendung',
      pinEyebrow: 'Ein kurzer Schritt',
      pinTitle: 'Word Explainer an Ihre Symbolleiste anheften',
      pinLead:
        'Sofortiges Nachschlagen und Spracheinstellungen sind in jedem Tab nur einen Klick entfernt. Diese Seite aktualisiert sich automatisch, sobald Sie das Symbol anheften.',
      pinStep1: 'Klicken Sie oben rechts in Chrome auf das **Erweiterungen**-Symbol {extIcon}.',
      pinStep2: 'Klicken Sie auf das **Anheften**-Symbol {pinIcon} neben **Word Explainer**.',
      pinHint: 'Bereits angeheftet?',
      pinHintCta: 'So funktioniert es',
      pinVisualAria:
        'Darstellung der Chrome-Symbolleiste oben rechts mit dem Puzzle-Symbol für Erweiterungen und dem Anheften-Button neben Word Explainer',
      mockExtHeader: 'Erweiterungen',
      mockExtSub: 'Voller Zugriff',
      mockExtOther: 'Andere Erweiterung',
      usageEyebrowReady: 'Alles bereit',
      usageEyebrowPinned: 'An Symbolleiste angeheftet',
      usageTitle: 'Beliebiges Wort markieren für eine sofortige Erklärung',
      usageLead:
        'Markieren Sie ein Wort, einen Fachbegriff, eine Phrase oder eine Abkürzung auf einer beliebigen Webseite und klicken Sie auf {explain}, um eine kurze Erklärung im Kontext zu lesen.',
      tryLabel: 'Direkt hier ausprobieren',
      tryWords: ['Idempotenz', 'heuristische', 'amortisierte'],
      trySample:
        'Markieren Sie einen Begriff: Moderne Zahlungs-APIs nutzen {w1}-Schlüssel und {w2} Prüfungen, um die {w3} Latenz berechenbar zu halten.',
      usageHint: 'Brauchen Sie das Symbol in der Leiste?',
      usageHintCta: 'Anheft-Anleitung zeigen',
      usageVisualAria:
        'Darstellung eines markierten Wortes auf einer Webseite, der schwebenden Schaltfläche Explain und der Erklärungskarte von Word Explainer',
      mockArticleKicker: 'Auf jeder Webseite',
      mockTerm: 'Idempotenz',
      mockArticleText:
        'In verteilten Systemen sorgt {selected} dafür, dass ein wiederholter Netzwerk-Request einen Kunden nicht doppelt belastet.',
      mockPillArrow: 'Schwebenden Button anklicken',
      mockDefLabel: 'Definition',
      mockDefText:
        'Eigenschaft einer Operation, bei der mehrfaches Ausführen dasselbe Ergebnis liefert wie einmaliges Ausführen.',
      mockCtxLabel: 'In diesem Kontext',
      mockCtxText:
        'Verhindert doppelte Abbuchungen, wenn eine Zahlungsanfrage mehrfach gesendet wird.',
      tipsHeading: 'Gut zu wissen',
      scrollCue: '3 kurze Tipps',
      tip1Title: 'Antworten im Kontext',
      tip1Body:
        'Word Explainer liest den umgebenden Satz mit, sodass Abkürzungen, Fachjargon und Redewendungen genau zum Text passen.',
      tip2Title: 'Passt sich Ihrer Sprache an',
      tip2Body:
        'Erklärungen erscheinen automatisch in der Sprache der Seite — oder Sie legen jederzeit im Popup eine feste Sprache fest.',
      tip3Title: 'Schnellsuche über die Symbolleiste',
      tip3Body:
        'Klicken Sie auf das angeheftete Word Explainer-Symbol, um Wörter manuell einzugeben oder die Textauswahl mit einem Klick zu pausieren.',
      footerBrand: 'Word Explainer für Chrome',
      footerTip: 'Tipp: Drücken Sie Esc oder klicken Sie neben die Karte, um sie sofort zu schließen.',
      announcePinned:
        'Word Explainer ist jetzt an Ihre Symbolleiste angeheftet. Markieren Sie ein beliebiges Wort auf einer Webseite für eine sofortige Erklärung.',
    },

    es: {
      dir: 'ltr',
      metaDesc:
        'Empieza a usar Word Explainer para Chrome: fija el icono en tu barra de herramientas y resalta cualquier palabra o frase para obtener una explicación contextual al instante.',
      titlePin: 'Fija Word Explainer en tu barra de herramientas',
      titleUsage: 'Cómo usar Word Explainer',
      langLabel: 'Idioma de la página',
      navGroupAria: 'Paso de inicio',
      tabPin: '1. Fijar icono',
      tabUsage: '2. Cómo usarlo',
      pinEyebrow: 'Un paso rápido',
      pinTitle: 'Fija Word Explainer en tu barra de herramientas',
      pinLead:
        'Ten la consulta rápida de palabras y el ajuste de idioma a un clic en cualquier pestaña. Esta página se actualiza automáticamente en cuanto lo fijes.',
      pinStep1: 'Haz clic en el icono de **Extensiones** {extIcon} en la esquina superior derecha de Chrome.',
      pinStep2: 'Haz clic en el icono de **Fijar** {pinIcon} junto a **Word Explainer**.',
      pinHint: '¿Ya lo fijaste?',
      pinHintCta: 'Ver cómo usarlo',
      pinVisualAria:
        'Ilustración de la barra superior derecha de Chrome mostrando el icono de Extensiones y el botón de fijar junto a Word Explainer',
      mockExtHeader: 'Extensiones',
      mockExtSub: 'Acceso completo',
      mockExtOther: 'Otra extensión',
      usageEyebrowReady: 'Todo listo',
      usageEyebrowPinned: 'Fijado en la barra',
      usageTitle: 'Resalta cualquier palabra para ver su explicación al instante',
      usageLead:
        'Selecciona una palabra, término, frase o sigla en cualquier página web y haz clic en {explain} para leer una definición breve adaptada al contexto sin salir de la página.',
      tryLabel: 'Pruébalo aquí mismo',
      tryWords: ['idempotencia', 'heurísticas', 'amortizada'],
      trySample:
        'Resalta un término abajo: Las API de pago modernas usan claves de {w1} y comprobaciones {w2} para mantener predecible la latencia {w3}.',
      usageHint: '¿Necesitas el acceso directo en la barra?',
      usageHintCta: 'Ver guía para fijar',
      usageVisualAria:
        'Ilustración que muestra una palabra resaltada en una web, el botón flotante Explain y la tarjeta de definición de Word Explainer',
      mockArticleKicker: 'En cualquier página web',
      mockTerm: 'idempotencia',
      mockArticleText:
        'En sistemas distribuidos, la {selected} garantiza que reintentar una petición de red no cobre dos veces al cliente.',
      mockPillArrow: 'Haz clic en el botón flotante',
      mockDefLabel: 'Definición',
      mockDefText:
        'Propiedad de una operación por la que ejecutarla varias veces produce el mismo resultado que ejecutarla una sola vez.',
      mockCtxLabel: 'En este contexto',
      mockCtxText:
        'Evita cargos duplicados cuando una solicitud de pago se reintenta más de una vez.',
      tipsHeading: 'Conviene saber',
      scrollCue: '3 consejos rápidos',
      tip1Title: 'Respuestas con contexto',
      tip1Body:
        'Word Explainer lee la oración que rodea al texto para que las siglas, la jerga y los modismos coincidan con lo que estás leyendo.',
      tip2Title: 'Se adapta a tu idioma',
      tip2Body:
        'Las explicaciones siguen automáticamente el idioma de la página, o puedes fijar tu idioma preferido en cualquier momento desde el menú.',
      tip3Title: 'Consulta rápida desde la barra',
      tip3Body:
        'Haz clic en el icono fijado de Word Explainer para escribir cualquier palabra manualmente o pausar la selección con un solo interruptor.',
      footerBrand: 'Word Explainer para Chrome',
      footerTip: 'Consejo: pulsa Esc o haz clic fuera de la tarjeta para cerrarla al instante.',
      announcePinned:
        'Word Explainer ya está fijado en tu barra de herramientas. Resalta cualquier palabra en una página web para obtener una explicación al instante.',
    },

    fr: {
      dir: 'ltr',
      metaDesc:
        'Démarrez avec Word Explainer pour Chrome : épinglez l’icône dans votre barre d’outils et sélectionnez un mot ou une expression pour obtenir une explication instantanée en contexte.',
      titlePin: 'Épinglez Word Explainer dans votre barre d’outils',
      titleUsage: 'Comment utiliser Word Explainer',
      langLabel: 'Langue de la page',
      navGroupAria: 'Étape de prise en main',
      tabPin: '1. Épingler',
      tabUsage: '2. Mode d’emploi',
      pinEyebrow: 'Une étape rapide',
      pinTitle: 'Épinglez Word Explainer dans votre barre d’outils',
      pinLead:
        'Gardez la recherche instantanée et le choix de langue à portée de clic sur chaque onglet. Cette page se met à jour automatiquement dès que vous l’épinglez.',
      pinStep1: 'Cliquez sur l’icône **Extensions** {extIcon} en haut à droite de Chrome.',
      pinStep2: 'Cliquez sur l’icône **Épingler** {pinIcon} à côté de **Word Explainer**.',
      pinHint: 'Déjà épinglé ?',
      pinHintCta: 'Voir comment l’utiliser',
      pinVisualAria:
        'Illustration de la barre supérieure droite de Chrome montrant l’icône Extensions et le bouton Épingler à côté de Word Explainer',
      mockExtHeader: 'Extensions',
      mockExtSub: 'Accès complet',
      mockExtOther: 'Autre extension',
      usageEyebrowReady: 'Tout est prêt',
      usageEyebrowPinned: 'Épinglé dans la barre',
      usageTitle: 'Surlignez un mot pour obtenir une explication instantanée',
      usageLead:
        'Sélectionnez un mot, un terme, une expression ou un sigle sur n’importe quelle page web, puis cliquez sur {explain} pour lire une définition claire et contextualisée sans quitter la page.',
      tryLabel: 'Essayez juste ici',
      tryWords: ['idempotence', 'heuristiques', 'amortie'],
      trySample:
        'Sélectionnez un terme ci-dessous : Les API de paiement modernes s’appuient sur des clés d’{w1} et des contrôles {w2} pour garder une latence {w3} prévisible.',
      usageHint: 'Besoin du raccourci dans la barre ?',
      usageHintCta: 'Afficher le guide',
      usageVisualAria:
        'Illustration montrant un mot surligné sur une page web, le bouton flottant Explain et la carte de définition Word Explainer',
      mockArticleKicker: 'Sur n’importe quelle page web',
      mockTerm: 'idempotence',
      mockArticleText:
        'Dans les systèmes distribués, l’{selected} garantit qu’une nouvelle tentative de requête réseau ne facturera pas un client deux fois.',
      mockPillArrow: 'Cliquez sur le bouton flottant',
      mockDefLabel: 'Définition',
      mockDefText:
        'Propriété d’une opération selon laquelle son exécution répétée produit exactement le même résultat qu’une exécution unique.',
      mockCtxLabel: 'Dans ce contexte',
      mockCtxText:
        'Protège les paiements contre les doubles débits lorsqu’une requête est renvoyée plusieurs fois.',
      tipsHeading: 'Bon à savoir',
      scrollCue: '3 astuces rapides',
      tip1Title: 'Des réponses selon le contexte',
      tip1Body:
        'Word Explainer lit la phrase environnante afin que les sigles, le jargon et les expressions correspondent exactement à votre lecture.',
      tip2Title: 'Adapté à votre langue',
      tip2Body:
        'Les explications s’adaptent automatiquement à la langue de la page, ou vous pouvez choisir une langue fixe à tout moment dans la fenêtre.',
      tip3Title: 'Recherche rapide depuis la barre',
      tip3Body:
        'Cliquez sur l’icône épinglée de Word Explainer pour saisir un mot manuellement ou mettre la sélection en pause en un clic.',
      footerBrand: 'Word Explainer pour Chrome',
      footerTip: 'Astuce : appuyez sur Échap ou cliquez hors de la carte pour la fermer aussitôt.',
      announcePinned:
        'Word Explainer est maintenant épinglé dans votre barre d’outils. Sélectionnez un mot sur une page web pour obtenir une explication instantanée.',
    },

    it: {
      dir: 'ltr',
      metaDesc:
        'Inizia con Word Explainer per Chrome: fissa l’icona nella barra degli strumenti ed evidenzia qualsiasi parola o frase per una spiegazione immediata nel contesto.',
      titlePin: 'Fissa Word Explainer nella barra degli strumenti',
      titleUsage: 'Come usare Word Explainer',
      langLabel: 'Lingua della pagina',
      navGroupAria: 'Passaggio iniziale',
      tabPin: '1. Fissa icona',
      tabUsage: '2. Come si usa',
      pinEyebrow: 'Un rapido passaggio',
      pinTitle: 'Fissa Word Explainer nella barra degli strumenti',
      pinLead:
        'Tieni la ricerca immediata e le impostazioni della lingua a portata di clic in ogni scheda. Questa pagina si aggiorna automaticamente appena lo fissi.',
      pinStep1: 'Fai clic sull’icona **Estensioni** {extIcon} in alto a destra in Chrome.',
      pinStep2: 'Fai clic sull’icona **Fissa** {pinIcon} accanto a **Word Explainer**.',
      pinHint: 'Già fissato?',
      pinHintCta: 'Scopri come usarlo',
      pinVisualAria:
        'Illustrazione della barra in alto a destra di Chrome con l’icona Estensioni e il pulsante Fissa accanto a Word Explainer',
      mockExtHeader: 'Estensioni',
      mockExtSub: 'Accesso completo',
      mockExtOther: 'Altra estensione',
      usageEyebrowReady: 'Tutto pronto',
      usageEyebrowPinned: 'Fissato nella barra',
      usageTitle: 'Evidenzia una parola per ottenere una spiegazione immediata',
      usageLead:
        'Seleziona una parola, un termine, una frase o una sigla su qualsiasi pagina web, poi fai clic su {explain} per leggere una definizione chiara e contestuale senza cambiare scheda.',
      tryLabel: 'Provalo subito qui',
      tryWords: ['idempotenza', 'euristici', 'ammortizzata'],
      trySample:
        'Evidenzia un termine qui sotto: Le moderne API di pagamento usano chiavi di {w1} e controlli {w2} per mantenere prevedibile la latenza {w3}.',
      usageHint: 'Vuoi la scorciatoia nella barra?',
      usageHintCta: 'Mostra guida',
      usageVisualAria:
        'Illustrazione con una parola evidenziata su una pagina web, il pulsante mobile Explain e la scheda di definizione di Word Explainer',
      mockArticleKicker: 'Su qualsiasi pagina web',
      mockTerm: 'idempotenza',
      mockArticleText:
        'Nei sistemi distribuiti, l’{selected} garantisce che ripetere una richiesta di rete non addebiti due volte il cliente.',
      mockPillArrow: 'Fai clic sul pulsante mobile',
      mockDefLabel: 'Definizione',
      mockDefText:
        'Proprietà di un’operazione per cui eseguirla più volte produce lo stesso risultato di una singola esecuzione.',
      mockCtxLabel: 'In questo contesto',
      mockCtxText:
        'Impedisce addebiti duplicati quando una richiesta di pagamento viene inviata più di una volta.',
      tipsHeading: 'Buono a sapersi',
      scrollCue: '3 consigli rapidi',
      tip1Title: 'Risposte basate sul contesto',
      tip1Body:
        'Word Explainer legge la frase circostante così acronimi, termini tecnici e modi di dire corrispondono a ciò che stai leggendo.',
      tip2Title: 'Si adatta alla tua lingua',
      tip2Body:
        'Le spiegazioni seguono automaticamente la lingua della pagina, oppure puoi fissare la tua lingua preferita in qualsiasi momento dal popup.',
      tip3Title: 'Ricerca rapida dalla barra',
      tip3Body:
        'Fai clic sull’icona fissata di Word Explainer per digitare una parola manualmente o mettere in pausa la selezione con un solo interruttore.',
      footerBrand: 'Word Explainer per Chrome',
      footerTip: 'Suggerimento: premi Esc o fai clic fuori dalla scheda per chiuderla subito.',
      announcePinned:
        'Word Explainer è ora fissato nella barra degli strumenti. Evidenzia qualsiasi parola su una pagina web per ottenere una spiegazione immediata.',
    },

    pt: {
      dir: 'ltr',
      metaDesc:
        'Comece a usar o Word Explainer para Chrome — fixe o ícone na barra de ferramentas e destaque qualquer palavra ou frase para uma explicação instantânea no contexto.',
      titlePin: 'Fixe o Word Explainer na sua barra de ferramentas',
      titleUsage: 'Como usar o Word Explainer',
      langLabel: 'Idioma da página',
      navGroupAria: 'Etapa inicial',
      tabPin: '1. Fixar ícone',
      tabUsage: '2. Como usar',
      pinEyebrow: 'Um passo rápido',
      pinTitle: 'Fixe o Word Explainer na sua barra de ferramentas',
      pinLead:
        'Deixe a consulta rápida de palavras e o idioma a um clique em qualquer aba. Esta página atualiza automaticamente assim que você fixar o ícone.',
      pinStep1: 'Clique no ícone **Extensões** {extIcon} no canto superior direito do Chrome.',
      pinStep2: 'Clique no ícone **Fixar** {pinIcon} ao lado de **Word Explainer**.',
      pinHint: 'Já fixou?',
      pinHintCta: 'Ver como usar',
      pinVisualAria:
        'Ilustração da barra superior direita do Chrome mostrando o ícone de Extensões e o botão Fixar ao lado de Word Explainer',
      mockExtHeader: 'Extensões',
      mockExtSub: 'Acesso total',
      mockExtOther: 'Outra extensão',
      usageEyebrowReady: 'Tudo pronto',
      usageEyebrowPinned: 'Fixado na barra',
      usageTitle: 'Destaque qualquer palavra para ver a explicação na hora',
      usageLead:
        'Selecione uma palavra, termo, frase ou sigla em qualquer página da web e clique em {explain} para ler uma definição curta no contexto, sem sair da página.',
      tryLabel: 'Experimente aqui mesmo',
      tryWords: ['idempotência', 'heurísticas', 'amortizada'],
      trySample:
        'Destaque um termo abaixo: APIs de pagamento modernas usam chaves de {w1} e verificações {w2} para manter a latência {w3} previsível.',
      usageHint: 'Quer o atalho na barra?',
      usageHintCta: 'Ver guia para fixar',
      usageVisualAria:
        'Ilustração mostrando uma palavra destacada na página, o botão flutuante Explain e o cartão de definição do Word Explainer',
      mockArticleKicker: 'Em qualquer página da web',
      mockTerm: 'idempotência',
      mockArticleText:
        'Em sistemas distribuídos, a {selected} garante que repetir uma requisição de rede não cobre o cliente duas vezes.',
      mockPillArrow: 'Clique no botão flutuante',
      mockDefLabel: 'Definição',
      mockDefText:
        'Propriedade de uma operação em que executá-la várias vezes produz o mesmo resultado de executá-la apenas uma vez.',
      mockCtxLabel: 'Neste contexto',
      mockCtxText:
        'Evita cobranças duplicadas quando uma requisição de pagamento é enviada mais de uma vez.',
      tipsHeading: 'Bom saber',
      scrollCue: '3 dicas rápidas',
      tip1Title: 'Respostas com contexto',
      tip1Body:
        'O Word Explainer lê a frase ao redor para que siglas, jargões e expressões correspondam exatamente ao que você está lendo.',
      tip2Title: 'No seu idioma',
      tip2Body:
        'As explicações acompanham automaticamente o idioma da página, ou você pode escolher um idioma fixo a qualquer momento no popup.',
      tip3Title: 'Consulta rápida pela barra',
      tip3Body:
        'Clique no ícone fixado do Word Explainer para digitar qualquer palavra manualmente ou pausar a seleção na página com um clique.',
      footerBrand: 'Word Explainer para Chrome',
      footerTip: 'Dica: pressione Esc ou clique fora do cartão para fechá-lo na hora.',
      announcePinned:
        'O Word Explainer agora está fixado na barra de ferramentas. Destaque qualquer palavra em uma página da web para obter uma explicação instantânea.',
    },

    pl: {
      dir: 'ltr',
      metaDesc:
        'Rozpocznij pracę z Word Explainer dla Chrome — przypnij ikonę do paska narzędzi i zaznacz dowolne słowo lub frazę, aby natychmiast poznać jego znaczenie w kontekście.',
      titlePin: 'Przypnij Word Explainer do paska narzędzi',
      titleUsage: 'Jak używać Word Explainer',
      langLabel: 'Język strony',
      navGroupAria: 'Krok wprowadzenia',
      tabPin: '1. Przypnij ikonę',
      tabUsage: '2. Jak używać',
      pinEyebrow: 'Jeden szybki krok',
      pinTitle: 'Przypnij Word Explainer do paska narzędzi',
      pinLead:
        'Miej szybkie sprawdzanie słów i ustawienia języka pod ręką na każdej karcie. Ta strona zaktualizuje się automatycznie, gdy tylko przypniesz ikonę.',
      pinStep1: 'Kliknij ikonę **Rozszerzenia** {extIcon} w prawym górnym rogu Chrome.',
      pinStep2: 'Kliknij ikonę **Przypnij** {pinIcon} obok **Word Explainer**.',
      pinHint: 'Już przypięte?',
      pinHintCta: 'Zobacz, jak używać',
      pinVisualAria:
        'Ilustracja prawego górnego paska Chrome z ikoną puzzla Rozszerzenia i przyciskiem przypięcia obok Word Explainer',
      mockExtHeader: 'Rozszerzenia',
      mockExtSub: 'Pełny dostęp',
      mockExtOther: 'Inne rozszerzenie',
      usageEyebrowReady: 'Wszystko gotowe',
      usageEyebrowPinned: 'Przypięto do paska',
      usageTitle: 'Zaznacz dowolne słowo, aby natychmiast poznać wyjaśnienie',
      usageLead:
        'Zaznacz słowo, termin, frazę lub skrót na dowolnej stronie i kliknij {explain}, aby przeczytać krótką definicję dopasowaną do kontekstu bez opuszczania strony.',
      tryLabel: 'Wypróbuj tutaj',
      tryWords: ['idempotencji', 'heurystyczne', 'zamortyzowane'],
      trySample:
        'Zaznacz termin poniżej: Nowoczesne API płatnicze wykorzystują klucze {w1} oraz {w2} kontrole, aby utrzymać przewidywalne {w3} opóźnienie.',
      usageHint: 'Potrzebujesz skrótu na pasku?',
      usageHintCta: 'Pokaż instrukcję',
      usageVisualAria:
        'Ilustracja zaznaczonego słowa na stronie, pływającego przycisku Explain oraz karty definicji Word Explainer',
      mockArticleKicker: 'Na dowolnej stronie',
      mockTerm: 'idempotencja',
      mockArticleText:
        'W systemach rozproszonych {selected} gwarantuje, że ponowienie żądania sieciowego nie obciąży klienta dwukrotnie.',
      mockPillArrow: 'Kliknij pływający przycisk',
      mockDefLabel: 'Definicja',
      mockDefText:
        'Cecha operacji sprawiająca, że jej wielokrotne wykonanie daje taki sam wynik jak jednokrotne.',
      mockCtxLabel: 'W tym kontekście',
      mockCtxText:
        'Chroni ponawiane płatności przed podwójnym obciążeniem, gdy żądanie zostanie wysłane więcej niż raz.',
      tipsHeading: 'Warto wiedzieć',
      scrollCue: '3 szybkie wskazówki',
      tip1Title: 'Odpowiedzi dopasowane do kontekstu',
      tip1Body:
        'Word Explainer analizuje otaczające zdanie, dzięki czemu skróty, żargon i idiomy odpowiadają dokładnie temu, co czytasz.',
      tip2Title: 'Dopasowuje się do Twojego języka',
      tip2Body:
        'Wyjaśnienia automatycznie dopasowują się do języka strony, ale w oknie rozszerzenia możesz w każdej chwili wybrać stały język.',
      tip3Title: 'Szybkie wyszukiwanie z paska',
      tip3Body:
        'Kliknij przypiętą ikonę Word Explainer, aby wpisać słowo ręcznie lub jednym przełącznikiem wstrzymać zaznaczanie na stronach.',
      footerBrand: 'Word Explainer dla Chrome',
      footerTip: 'Wskazówka: naciśnij Esc lub kliknij poza kartą, aby natychmiast ją zamknąć.',
      announcePinned:
        'Word Explainer jest już przypięty do paska narzędzi. Zaznacz dowolne słowo na stronie, aby natychmiast uzyskać wyjaśnienie.',
    },

    tr: {
      dir: 'ltr',
      metaDesc:
        'Chrome için Word Explainer ile başlayın — simgeyi araç çubuğunuza sabitleyin ve bağlama uygun anında açıklama için herhangi bir kelime veya ifadeyi seçin.',
      titlePin: "Word Explainer'ı Araç Çubuğuna Sabitleyin",
      titleUsage: 'Word Explainer Nasıl Kullanılır',
      langLabel: 'Sayfa dili',
      navGroupAria: 'Başlangıç adımı',
      tabPin: '1. Simgeyi sabitle',
      tabUsage: '2. Nasıl kullanılır',
      pinEyebrow: 'Kısa bir adım',
      pinTitle: "Word Explainer'ı araç çubuğunuza sabitleyin",
      pinLead:
        'Anında kelime arama ve dil ayarları her sekmede tek tık uzağınızda olsun. Simgeyi sabitlediğiniz anda bu sayfa otomatik olarak güncellenir.',
      pinStep1: "Chrome'un sağ üst köşesindeki **Uzantılar** {extIcon} simgesine tıklayın.",
      pinStep2: '**Word Explainer** yanındaki **Sabitle** {pinIcon} simgesine tıklayın.',
      pinHint: 'Zaten sabitlediniz mi?',
      pinHintCta: 'Nasıl kullanıldığını görün',
      pinVisualAria:
        "Chrome'un sağ üst araç çubuğunda Uzantılar simgesini ve Word Explainer yanındaki Sabitle düğmesini gösteren görsel",
      mockExtHeader: 'Uzantılar',
      mockExtSub: 'Tam erişim',
      mockExtOther: 'Başka Bir Uzantı',
      usageEyebrowReady: 'Hazırsınız',
      usageEyebrowPinned: 'Araç çubuğuna sabitlendi',
      usageTitle: 'Anında açıklama almak için herhangi bir kelimeyi seçin',
      usageLead:
        'Herhangi bir web sayfasında bir kelime, terim, ifade veya kısaltma seçin, ardından sayfadan ayrılmadan bağlama uygun kısa tanımı okumak için {explain} düğmesine tıklayın.',
      tryLabel: 'Hemen burada deneyin',
      tryWords: ['idempotency', 'sezgisel', 'amortize'],
      trySample:
        'Aşağıdan bir terim seçin: Modern ödeme API’leri, {w3} gecikmeyi öngörülebilir tutmak için {w1} anahtarlarına ve {w2} kontrollere güvenir.',
      usageHint: 'Araç çubuğu kısayolu mu gerekiyor?',
      usageHintCta: 'Sabitleme rehberini göster',
      usageVisualAria:
        'Bir web sayfasında seçili kelimeyi, yüzen Explain düğmesini ve Word Explainer açıklama kartını gösteren görsel',
      mockArticleKicker: 'Herhangi bir web sayfasında',
      mockTerm: 'idempotency',
      mockArticleText:
        'Dağıtık sistemlerde {selected}, bir ağ isteği yeniden denendiğinde müşteriden iki kez ücret alınmamasını sağlar.',
      mockPillArrow: 'Yüzen düğmeye tıklayın',
      mockDefLabel: 'Tanım',
      mockDefText:
        'Bir işlemin birden fazla kez çalıştırıldığında tek sefer çalıştırılmış gibi aynı sonucu üretme özelliği.',
      mockCtxLabel: 'Bu bağlamda',
      mockCtxText:
        'Ödeme isteği birden fazla kez gönderildiğinde mükerrer tahsilat oluşmasını önler.',
      tipsHeading: 'Bilmekte fayda var',
      scrollCue: '3 hızlı ipucu',
      tip1Title: 'Bağlama duyarlı yanıtlar',
      tip1Body:
        'Word Explainer çevredeki cümleyi okur; böylece kısaltmalar, teknik terimler ve deyimler tam okuduğunuz anlama göre açıklanır.',
      tip2Title: 'Dilinize uyum sağlar',
      tip2Body:
        'Açıklamalar sayfanın diline otomatik uyar ya da açılır pencereden dilediğiniz zaman sabit bir dil seçebilirsiniz.',
      tip3Title: 'Araç çubuğundan hızlı arama',
      tip3Body:
        'Herhangi bir kelimeyi elle yazmak veya sayfa içi seçimi tek anahtarla duraklatmak için sabitlenen Word Explainer simgesine tıklayın.',
      footerBrand: 'Chrome için Word Explainer',
      footerTip: 'İpucu: Kartı anında kapatmak için Esc tuşuna basın veya kartın dışına tıklayın.',
      announcePinned:
        'Word Explainer artık araç çubuğunuza sabitlendi. Anında açıklama almak için bir web sayfasında herhangi bir kelimeyi seçin.',
    },

    zh: {
      dir: 'ltr',
      metaDesc:
        '开始使用 Chrome 版 Word Explainer — 将图标固定到工具栏，划选任意词语或短语即可结合上下文即时获取清晰解释。',
      titlePin: '将 Word Explainer 固定到工具栏',
      titleUsage: '如何使用 Word Explainer',
      langLabel: '页面语言',
      navGroupAria: '引导步骤',
      tabPin: '1. 固定图标',
      tabUsage: '2. 使用方法',
      pinEyebrow: '只需一步',
      pinTitle: '将 Word Explainer 固定到工具栏',
      pinLead:
        '在任意标签页都能一键查词和切换语言。固定图标后，此页面会自动切换至下一步。',
      pinStep1: '点击 Chrome 右上角的**扩展程序**图标 {extIcon}。',
      pinStep2: '点击 **Word Explainer** 右侧的**固定**图标 {pinIcon}。',
      pinHint: '已经固定好了？',
      pinHintCta: '查看使用方法',
      pinVisualAria:
        'Chrome 右上角工具栏示意图，展示扩展程序拼图图标以及 Word Explainer 旁的固定按钮',
      mockExtHeader: '扩展程序',
      mockExtSub: '完整访问权限',
      mockExtOther: '其他扩展程序',
      usageEyebrowReady: '准备就绪',
      usageEyebrowPinned: '已固定到工具栏',
      usageTitle: '划选任意词语，即刻获取语境解释',
      usageLead:
        '在任意网页上选中单词、专业术语、短语或缩写，然后点击 {explain}，无需离开当前页面即可阅读贴合上下文的简明释义。',
      tryLabel: '立即在这里试试',
      tryWords: ['幂等性', '启发式', '摊还'],
      trySample:
        '划选下方任意术语：现代支付 API 依赖{w1}键与{w2}检查，以保持{w3}延迟的可预测性。',
      usageHint: '需要工具栏快捷图标？',
      usageHintCta: '查看固定指南',
      usageVisualAria:
        '示意图展示网页上划选的词语、悬浮 Explain 按钮以及 Word Explainer 释义卡片',
      mockArticleKicker: '在任意网页上',
      mockTerm: '幂等性',
      mockArticleText:
        '在分布式系统中，{selected}可确保重试网络请求时不会对客户重复扣款。',
      mockPillArrow: '点击悬浮按钮',
      mockDefLabel: '释义',
      mockDefText: '指某项操作执行多次与仅执行一次所产生的结果完全一致的特性。',
      mockCtxLabel: '在此语境中',
      mockCtxText: '防止支付请求被多次发送时产生重复扣费。',
      tipsHeading: '实用小贴士',
      scrollCue: '3 条小技巧',
      tip1Title: '结合上下文精准解释',
      tip1Body:
        'Word Explainer 会结合所在句子理解语境，让缩写、行话和习语都切合你正在阅读的内容。',
      tip2Title: '自动匹配你的语言',
      tip2Body:
        '释义会自动匹配页面语言，你也可以随时在弹窗中固定偏好的解释语言。',
      tip3Title: '从工具栏快速查询',
      tip3Body:
        '点击固定的 Word Explainer 图标，即可手动输入查词，或一键暂停网页划词功能。',
      footerBrand: 'Chrome 版 Word Explainer',
      footerTip: '提示：按 Esc 键或点击卡片外任意区域即可立即关闭。',
      announcePinned:
        'Word Explainer 已固定到工具栏。在任意网页划选词语即可获取即时解释。',
    },

    ja: {
      dir: 'ltr',
      metaDesc:
        'Chrome版 Word Explainer を始めましょう。ツールバーにアイコンを固定して、ページ上の単語やフレーズを選択するだけで文脈に合った解説を瞬時に表示できます。',
      titlePin: 'Word Explainer をツールバーに固定',
      titleUsage: 'Word Explainer の使い方',
      langLabel: 'ページの言語',
      navGroupAria: '初期設定ステップ',
      tabPin: '1. アイコンを固定',
      tabUsage: '2. 使い方',
      pinEyebrow: 'かんたん1ステップ',
      pinTitle: 'Word Explainer をツールバーに固定しましょう',
      pinLead:
        'どのタブからでもワンクリックで単語検索や言語設定を開けます。固定すると、このページは自動で次の画面に切り替わります。',
      pinStep1: 'Chrome 右上の**拡張機能**アイコン {extIcon} をクリックします。',
      pinStep2: '**Word Explainer** の横にある**固定**アイコン {pinIcon} をクリックします。',
      pinHint: 'すでに固定済みですか？',
      pinHintCta: '使い方を見る',
      pinVisualAria:
        'Chrome 右上のツールバーにある拡張機能アイコンと Word Explainer 横の固定ボタンを示すイラスト',
      mockExtHeader: '拡張機能',
      mockExtSub: 'フルアクセス',
      mockExtOther: 'その他の拡張機能',
      usageEyebrowReady: '準備完了',
      usageEyebrowPinned: 'ツールバーに固定しました',
      usageTitle: '単語を選択するだけで、その場でわかりやすく解説',
      usageLead:
        'Webページ上の単語・専門用語・フレーズ・略語を選択して {explain} をクリックすると、ページを離れずに文脈に合った簡潔な解説を読めます。',
      tryLabel: 'ここで試してみましょう',
      tryWords: ['べき等性', 'ヒューリスティック', '償却'],
      trySample:
        '下の用語を選択してみてください：最新の決済APIでは、{w1}キーと{w2}チェックを用いて{w3}レイテンシを予測可能に保っています。',
      usageHint: 'ツールバーに固定したいですか？',
      usageHintCta: '固定手順を表示',
      usageVisualAria:
        'Webページ上で選択された単語、フローティングの Explain ボタン、Word Explainer の解説カードを示すイラスト',
      mockArticleKicker: 'どのWebページでも',
      mockTerm: 'べき等性',
      mockArticleText:
        '分散システムでは、{selected}によってネットワークリクエストを再試行しても二重課金を防げます。',
      mockPillArrow: '浮かぶボタンをクリック',
      mockDefLabel: '意味',
      mockDefText:
        '同じ操作を何度実行しても、1回実行したときと同じ結果になる性質のこと。',
      mockCtxLabel: 'この文脈では',
      mockCtxText:
        '決済リクエストが複数回送信されても、重複請求が発生しないように保護します。',
      tipsHeading: '知っておくと便利',
      scrollCue: '3つのポイント',
      tip1Title: '文脈に合わせた解説',
      tip1Body:
        '前後の文脈を読み取るため、略語・専門用語・慣用表現も今読んでいる内容に合った意味で解説されます。',
      tip2Title: '言語に自動で対応',
      tip2Body:
        '解説はページの言語に自動で合わせられます。ポップアップから希望の言語を固定することも可能です。',
      tip3Title: 'ツールバーからすぐ検索',
      tip3Body:
        '固定した Word Explainer アイコンをクリックすれば、手動入力での検索やページ選択の一時停止をすぐに行えます。',
      footerBrand: 'Word Explainer for Chrome',
      footerTip: 'ヒント：Esc キーを押すかカードの外側をクリックすると、すぐに閉じられます。',
      announcePinned:
        'Word Explainer がツールバーに固定されました。Webページ上の単語を選択すると、すぐに解説が表示されます。',
    },

    ko: {
      dir: 'ltr',
      metaDesc:
        'Chrome용 Word Explainer를 시작해 보세요. 툴바에 아이콘을 고정하고 웹페이지의 단어나 표현을 드래그하면 문맥에 맞는 풀이를 즉시 볼 수 있습니다.',
      titlePin: '툴바에 Word Explainer 고정하기',
      titleUsage: 'Word Explainer 사용 방법',
      langLabel: '페이지 언어',
      navGroupAria: '시작 단계',
      tabPin: '1. 아이콘 고정',
      tabUsage: '2. 사용 방법',
      pinEyebrow: '간단한 첫 단계',
      pinTitle: 'Word Explainer를 툴바에 고정하세요',
      pinLead:
        '어느 탭에서나 클릭 한 번으로 빠른 단어 검색과 언어 설정을 열 수 있습니다. 아이콘을 고정하면 이 페이지가 자동으로 전환됩니다.',
      pinStep1: 'Chrome 오른쪽 상단의 **확장 프로그램** 아이콘 {extIcon}을 클릭하세요.',
      pinStep2: '**Word Explainer** 옆의 **고정** 아이콘 {pinIcon}을 클릭하세요.',
      pinHint: '이미 고정하셨나요?',
      pinHintCta: '사용 방법 보기',
      pinVisualAria:
        'Chrome 오른쪽 상단 툴바의 확장 프로그램 아이콘과 Word Explainer 옆의 고정 버튼을 보여 주는 그림',
      mockExtHeader: '확장 프로그램',
      mockExtSub: '전체 액세스',
      mockExtOther: '다른 확장 프로그램',
      usageEyebrowReady: '준비 완료',
      usageEyebrowPinned: '툴바에 고정됨',
      usageTitle: '단어를 드래그하면 바로 풀이를 확인할 수 있어요',
      usageLead:
        '웹페이지에서 단어, 전문 용어, 구문 또는 약어를 선택한 뒤 {explain} 버튼을 클릭하면 페이지를 벗어나지 않고 문맥에 맞는 간단한 풀이를 바로 볼 수 있습니다.',
      tryLabel: '여기서 바로 체험해 보세요',
      tryWords: ['멱등성', '휴리스틱', '분할 상환'],
      trySample:
        '아래 용어를 드래그해 보세요: 최신 결제 API는 {w1} 키와 {w2} 검사를 활용해 {w3} 지연 시간을 예측 가능하게 유지합니다.',
      usageHint: '툴바 바로가기가 필요하신가요?',
      usageHintCta: '고정 가이드 보기',
      usageVisualAria:
        '웹페이지에서 선택된 단어, 플로팅 Explain 버튼, Word Explainer 풀이 카드를 보여 주는 그림',
      mockArticleKicker: '어떤 웹페이지에서나',
      mockTerm: '멱등성',
      mockArticleText:
        '분산 시스템에서 {selected}은 네트워크 요청을 재시도해도 고객에게 중복 결제되지 않도록 보장합니다.',
      mockPillArrow: '떠오르는 버튼 클릭',
      mockDefLabel: '정의',
      mockDefText:
        '같은 연산을 여러 번 실행해도 한 번 실행한 것과 동일한 결과를 내는 성질입니다.',
      mockCtxLabel: '이 문맥에서는',
      mockCtxText:
        '결제 요청이 여러 번 전송되더라도 중복 청구가 발생하지 않도록 보호합니다.',
      tipsHeading: '알아두면 좋은 팁',
      scrollCue: '3가지 핵심 팁',
      tip1Title: '문맥에 맞는 정확한 풀이',
      tip1Body:
        'Word Explainer가 주변 문장을 함께 읽어 약어, 전문 용어, 관용구도 지금 읽는 내용에 맞게 설명합니다.',
      tip2Title: '언어에 맞춰 자동 지원',
      tip2Body:
        '풀이는 페이지 언어에 자동으로 맞춰지며, 팝업에서 원하는 언어를 언제든 고정할 수도 있습니다.',
      tip3Title: '툴바에서 빠른 검색',
      tip3Body:
        '고정된 Word Explainer 아이콘을 클릭해 단어를 직접 입력하거나 스위치 하나로 페이지 선택 기능을 잠시 끌 수 있습니다.',
      footerBrand: 'Chrome용 Word Explainer',
      footerTip: '팁: Esc 키를 누르거나 카드 바깥을 클릭하면 즉시 닫힙니다.',
      announcePinned:
        'Word Explainer가 툴바에 고정되었습니다. 웹페이지에서 단어를 선택하면 바로 풀이를 확인할 수 있습니다.',
    },
  });

  const SUPPORTED_SET = new Set(LANGUAGES.map((item) => item.code));

  function normalizeLangCode(raw) {
    if (typeof raw !== 'string') {
      return null;
    }
    const cleaned = raw.trim().toLowerCase();
    if (!cleaned) {
      return null;
    }
    const primary = cleaned.split(/[-_]/)[0];
    const mapped = ALIASES[primary] || primary;
    return SUPPORTED_SET.has(mapped) ? mapped : null;
  }

  function readStoredLang() {
    try {
      return normalizeLangCode(globalScope.localStorage.getItem(STORAGE_KEY));
    } catch {
      return null;
    }
  }

  function writeStoredLang(lang) {
    try {
      globalScope.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }

  function detectBrowserLang() {
    const nav = globalScope.navigator;
    if (!nav) {
      return 'en';
    }
    const candidates = Array.isArray(nav.languages) && nav.languages.length > 0
      ? nav.languages
      : [nav.language || nav.userLanguage || ''];

    for (const candidate of candidates) {
      const normalized = normalizeLangCode(candidate);
      if (normalized) {
        return normalized;
      }
    }
    return 'en';
  }

  function resolveInitialLang(searchString) {
    const params = new URLSearchParams(searchString || globalScope.location.search);
    const queryLang = normalizeLangCode(params.get('lang'));
    if (queryLang) {
      return { lang: queryLang, source: 'query' };
    }

    const storedLang = readStoredLang();
    if (storedLang) {
      return { lang: storedLang, source: 'storage' };
    }

    return { lang: detectBrowserLang(), source: 'browser' };
  }

  function getDictionary(lang) {
    const code = normalizeLangCode(lang) || 'en';
    return TRANSLATIONS[code] || TRANSLATIONS.en;
  }

  globalScope.WordExplainerI18n = Object.freeze({
    LANGUAGES,
    STORAGE_KEY,
    normalizeLangCode,
    readStoredLang,
    writeStoredLang,
    detectBrowserLang,
    resolveInitialLang,
    getDictionary,
  });
})(window);
