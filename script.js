// ============================================================
//  ПОКАЗАНИЯ — Чужое слово (Исправлено: удален битый код, добавлен эмбиент)
// ============================================================

// ===== ЭЛЕМЕНТЫ DOM =====
const internalEl = document.getElementById("internal");
const spokenEl = document.getElementById("spoken");
const innerEl = document.getElementById("inner-response");
const choicesEl = document.getElementById("choices");
const silhouette = document.getElementById("silhouette");
const head = document.getElementById("head");
const memoryEl = document.getElementById("memory");
const clickIndicator = document.getElementById("click-indicator");
// ===== МЕНЮ =====
const mainMenu = document.getElementById('main-menu');
const endMenu = document.getElementById('end-menu');
const btnStart = document.getElementById('btn-start');
const btnLoad = document.getElementById('btn-load');
const btnRestart = document.getElementById('btn-restart');
const btnSave = document.getElementById('btn-save');
const endTitle = document.getElementById('end-title');
const endText = document.getElementById('end-text');
const endIcon = document.getElementById('end-icon');

// ===== СОСТОЯНИЕ =====
const state = {
  truth: 0,
  lie: 0,
  silence: 0,
  
  player: {
    witness: 0,
    accomplice: 0,
    criminal: 0,
    falseLead: 0
  },
  
  interrogator: {
    investigator: 0,
    avenger: 0,
    puppeteer: 0,
    entity: 0
  }
};

// ===== КОНЦОВКИ =====
const endings = {
  witness: {
    investigator: "Ты видел. И промолчал.\n\nЭтого достаточно, чтобы закрыть чужое дело — и открыть твоё. Молчание останется с тобой. Дольше, чем любой протокол.",
    avenger: "Ты мог вмешаться. Не вмешался.\n\nДля меня этого хватает. Живи. Только не жди, что ночь станет короче.",
    puppeteer: "Свидетель — удобная роль.\n\nПока кто-то другой дергает нитки. Ты видел то, что нужно было увидеть. Теперь можешь идти. Если ещё умеешь.",
    entity: "Ты был рядом и будто не был.\n\nКомната это запомнила лучше тебя. Иногда пустота тоже оставляет след."
  },
  accomplice: {
    investigator: "Ты не наносил удар. Ты сделал его возможным.\n\nДля бумаги разница есть. Для тебя — уже нет.",
    avenger: "Чужие руки. Твоя дверь. Твоё молчание.\n\nЯ не делю вину на сорта. Ты внутри неё.",
    puppeteer: "Ты открыл дорогу. Этого достаточно.\n\nРоль «помощника» снимается легко. То, что после неё остаётся — нет.",
    entity: "Ты стал частью места, сам того не заметив.\n\nСоучастие — это когда уже поздно спрашивать, добровольно ли."
  },
  criminal: {
    investigator: "Ты сделал это. Слова только подтвердили.\n\nДальше будет не разговор. А последствия. Они уже начались.",
    avenger: "Ты закончил своё.\n\nТеперь очередь моего. Не сегодня — так в другую тишину.",
    puppeteer: "Приказ не отмывает пальцы.\n\nТы всё равно держал то, что держал. История запишет руки, не должности.",
    entity: "Ты думал, что выбирал.\n\nВозможно, тебя выбрали раньше. Это не делает ночь чище."
  },
  falseLead: {
    investigator: "Ты не главный в этом деле.\n\nНо ты уже внутри бумаги. Ошибочный адрес тоже занимает место.",
    avenger: "Ты не тот, кого я искал.\n\nЖаль. У мести плохой глаз — она иногда берёт ближайшего.",
    puppeteer: "Ты даже не знал, что ходишь по чужой схеме.\n\nТеперь знаешь. Это единственное, что тебе оставили.",
    entity: "Случайность — редкая вещь в этой комнате.\n\nТы здесь. Значит, комната нашла тебе применение."
  }
};

// ===== ВОПРОСЫ (34 хода) =====
const questions = [
    // ХОД 1
  {
    internal: "Говори. Ты был там этой ночью?",
    memory: "assets/memory-01.jpg",
    options: [
      {
        label: "Я стоял на той улице",
        spoken: "Я… стоял на той улице. Фонарь дёргался. Будто задыхался.",
        inner: "Ты ждал. Пока внутри станет совсем тихо.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "В тот вечер я был далеко",
        spoken: "В тот вечер я был далеко. Мостовая уже чернела. Вода шла по щелям.",
        inner: "Ботинки до сих пор тянут сыростью. Того порога.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Было темно. Я мог пройти мимо",
        spoken: "Было темно. Я мог пройти. И не остановиться.",
        inner: "Ты остановился. Слово до сих пор жжёт изнанку век.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 2
  {
    internal: "На стене осталось слово. Ты стоял достаточно близко?",
    memory: "assets/memory-02.jpg",
    options: [
      {
        label: "Кровь ещё блестела",
        spoken: "Кровь ещё блестела. Буквы ползли вниз… будто сами просили стереть их.",
        inner: "Ты смотрел слишком долго. Глаза уже не отмылись.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Я не подошёл ближе",
        spoken: "Я не подошёл. Только краем… услышал, что внутри уже поздно.",
        inner: "Слово вспыхивает. Каждый раз, когда моргаешь чуть дольше.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "В темноте трудно разобрать",
        spoken: "В такой темноте… трудно различить хоть что-то. Правда.",
        inner: "Ты различил. И желудок сжался. Ещё до смысла.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 3
  {
    internal: () => {
      if (state.lie >= 2) return "Ты уже отрицал. Слишком ровно. Зачем ты туда пришёл?";
      if (state.silence >= 2) return "Ты всё время ускользаешь. Зачем ты туда пришёл?";
      return "Зачем ты туда пришёл?";
    },
    options: [
      {
        label: "Искал человека",
        spoken: "Искал одного человека. Очень… долго.",
        inner: "Имя уже царапало горло. Ты едва не выпустил его.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Просто шёл без цели",
        spoken: "Просто шёл. Без цели. Так я себе повторяю.",
        inner: "Цель была. Ноги знали дорогу лучше тебя.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Сам не знаю, как оказался",
        spoken: "Иногда оказываешься там… где не собирался быть.",
        inner: "Ты собирался. Теперь надеешься, что это ещё можно развинтить.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
  
  // ХОД 4
  {
    internal: "Ты понял, кто это… ещё до того, как подошёл?",
    memory: "assets/memory-03.jpg",
    options: [
      {
        label: "Лицо показалось знакомым",
        spoken: "Лицо… показалось знакомым. Будто из чужого сна.",
        inner: "Не из чужого. Из твоего. И ты это понял сразу.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Впервые видел этого человека",
        spoken: "Впервые видел. Никогда раньше. Я повторяю это слишком ровно.",
        inner: "Голос сел. Даже воздух это заметил.",
        effects: { lie: 1, player: { witness: 1 } }
      },
      {
        label: "При таком свете лица теряют имена",
        spoken: "При таком свете лица теряют имена. Это… всё, что я могу сказать.",
        inner: "Ты узнал. И на мгновение пожалел, что глаза ещё работают.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 5
  {
    internal: "Ты был один. Или тебе только хочется в это верить?",
    options: [
      {
        label: "Если была вина — она моя",
        spoken: "Если там и была вина — она целиком моя.",
        inner: "Признание тяжёлое. И всё ещё с дырами.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Я никого не трогал",
        spoken: "Я никого не трогал. И никому не помогал.",
        inner: "Помогал. Хотя бы тем, что вовремя закрыл рот.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "На этот вопрос трудно дышать",
        spoken: "Один ли… На этот вопрос трудно дышать.",
        inner: "Самый опасный вопрос. Ты это знаешь по дыханию.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },
  
  // ХОД 6
  {
    internal: "Мы снова здесь. Ты правда думал, что этого хватит?",
    options: [
      {
        label: "Я думал, этого хватит",
        spoken: "Я думал… этого хватит. Что можно просто уйти и забыть.",
        inner: "Ты знал, что не хватит. Просто очень хотел ошибиться.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Я ни на что не рассчитывал",
        spoken: "Я ни на что не рассчитывал. Так спокойнее. Просто ждал.",
        inner: "Рассчитывал. Тихо. Как на смерть во сне.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Даже не знаю, чего ждал",
        spoken: "Даже не знаю, чего ждал. Наверное — тишины. Может, ничего.",
        inner: "Истории лица не забывают. Они их носят.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 7
  {
    internal: "Два флакона. Холодное стекло. Узнаёшь по ощущению в пальцах?",
    memory: "assets/memory-04.jpg",
    options: [
      {
        label: "Один из них я уже держал",
        spoken: "Один из них… я уже держал. Помню вес. Холод стекла.",
        inner: "Пальцы до сих пор помнят этот холод.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Обычные склянки",
        spoken: "Обычные склянки. Так я говорю, когда боюсь пальцев. Такие есть у всех.",
        inner: "Не обычные. Ты знаешь вкус. Даже если не пил.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Тогда было не до деталей",
        spoken: "Тогда было не до стекла. И не до этикеток. Были другие заботы.",
        inner: "Именно мелочи тебя сейчас и душат.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
  
  // ХОД 8
  {
    internal: () => {
      if (state.truth >= 4) return "Ты уже многое отдал. Откуда этот шрам?";
      if (state.lie >= 4) return "Ты всё отрицаешь. Тогда откуда шрам?";
      return "Откуда у тебя этот шрам?";
    },
    options: [
      {
        label: "Старая рана. Не относится к делу",
        spoken: "Старая рана. К сегодняшнему вечеру она не относится.",
        inner: "Относится. Как гвоздь к доске.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Какой шрам? Я ничего не вижу",
        spoken: "Какой шрам? Я ничего такого не вижу.",
        inner: "Ты видишь его каждый раз, когда свет падает неправильно.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Слишком давно. Память стёрла",
        spoken: "Слишком давно. Память уже стёрла все детали.",
        inner: "Не стёрла. Просто каждый раз снимает кожу заново.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
  
  // ХОД 9
  {
    internal: "Кто ещё знал дорогу. Кроме тебя.",
    options: [
      {
        label: "Никто. Я молчал",
        spoken: "Никто. Я молчал. Держал это при себе.",
        inner: "Кто-то всё равно услышал. Ты просто не хочешь это признавать.",
        effects: { truth: 1, player: { accomplice: 1 } }
      },
      {
        label: "Я не собирался туда идти",
        spoken: "Я вообще не собирался туда ступать. Так вышло.",
        inner: "Собирался. И это уже было известно.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Может, кто-то догадывался",
        spoken: "Может, кто-то догадывался. Я не уверен.",
        inner: "Не догадывался. Ждал. Знал точно.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },
  
  // ХОД 10
  {
    internal: "Если вернуть тот вечер… ты снова сделаешь этот шаг?",
    options: [
      {
        label: "Да. Другого пути не было",
        spoken: "Да. Другого пути у меня не было. Я проверил все другие.",
        inner: "Честнее уже некуда. Хуже — тоже.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Нет. Я бы просто ушёл",
        spoken: "Нет. Я бы развернулся и ушёл. Не оглядываясь.",
        inner: "Ты не ушёл бы. Но тебе нужно держать эту ложь, как последнюю спичку.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Тогда всё казалось единственной дорогой",
        spoken: "Тогда всё казалось единственной дорогой. Я не видел других.",
        inner: "И сейчас кажется. Поэтому ты до сих пор сидишь здесь, в этой темноте.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
    // ХОД 11
  {
    internal: "Перед дверью был звук. Ты его слышал?",
    options: [
      {
        label: "Тишина была тягучей. Слишком тягучей.",
        spoken: "Тишина была тягучей. Слишком тягучей. Я запомнил её.",
        inner: "Ты запомнил, потому что она была последней.",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Я не прислушивался. Просто шёл.",
        spoken: "Я не прислушивался. Просто шёл и всё.",
        inner: "Ты прислушивался. И сейчас прислушиваешься.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Мне показалось, что кто-то дышит за дверью.",
        spoken: "Мне показалось, что кто-то дышит за дверью. Я даже остановился.",
        inner: "Это было твоё собственное дыхание. Но ты тогда не знал.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },
  
  // ХОД 12
  {
    internal: "Это слово. Ты знаешь, что оно значит… или только чувствуешь?",
    memory: "assets/memory-05.jpg",
    options: [
      {
        label: "Нет. Но теперь это слово не выходит из головы.",
        spoken: "Нет. Но теперь это слово не выходит из головы. Оно преследует меня.",
        inner: "Оно впиталось в изнанку глаз.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Слышал краем уха. Что-то связанное с тем домом.",
        spoken: "Слышал краем уха. Что-то связанное с тем домом. Но не уверен.",
        inner: "Ты знаешь больше. Ты просто хочешь проверить, знаю ли я.",
        effects: { lie: 1, player: { falseLead: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Это имя. Или название. Я уже слышал его раньше.",
        spoken: "Это имя. Или название. Мне кажется, я уже слышал его раньше.",
        inner: "Ты слышал. И не раз. Просто гнал это прочь.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 13
  {
    internal: "Когда ты вышел — руки уже знали, что сделали?",
    options: [
      {
        label: "Да. Я не мог их унять.",
        spoken: "Да. Я не мог их унять. Даже сейчас, когда говорю об этом.",
        inner: "Они дрожат. И сейчас.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Нет. Я был спокоен.",
        spoken: "Нет. Я был спокоен. Абсолютно. Как будто ничего не случилось.",
        inner: "Слишком спокоен. Это всегда подозрительно.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я не заметил. Всё было как в тумане.",
        spoken: "Я не заметил. Всё было как в тумане. Я ничего не чувствовал.",
        inner: "Ты заметил. Но туман — хорошее оправдание.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },
  
  // ХОД 14
  {
    internal: "Час. Всего час. Куда ты дел это время?",
    options: [
      {
        label: "Ждал. Просто ждал. Не знал, чего.",
        spoken: "Ждал. Просто ждал. Не знал, чего именно.",
        inner: "Ты знал. Ты ждал. Пока внутри станет совсем тихо.",
        effects: { truth: 1, player: { accomplice: 1 } }
      },
      {
        label: "Был в баре. Там есть свидетели.",
        spoken: "Был в баре. Там есть свидетели. Меня видели несколько человек.",
        inner: "Видели. Но никто не запомнил твоего лица.",
        effects: { lie: 1, player: { falseLead: 1 }, interrogator: { puppeteer: 1 } }
      },
      {
        label: "Я гулял. Дышал воздухом.",
        spoken: "Я гулял. Дышал воздухом. Пытался понять, что происходит.",
        inner: "Ты уже знал. Просто не хотел признаваться себе.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
  
  // ХОД 15
  {
    internal: "Алиби. Настоящее. Не то, которое удобно повторять.",
    options: [
      {
        label: "Нет. Но я говорю правду.",
        spoken: "Нет. Но я говорю правду. Это единственное, что у меня есть.",
        inner: "Это и есть твоё алиби. И оно горит.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Да. Я уже говорил. Я был в другом месте.",
        spoken: "Да. Я уже говорил. Я был в другом конце города. Меня видели.",
        inner: "Видели. Но не там. Ты сам знаешь.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Алиби — это когда кто-то подтверждает? Я был один.",
        spoken: "Алиби — это когда кто-то подтверждает? Я был один. Никто не видел меня.",
        inner: "Один. И это самое страшное алиби — когда никто не видел.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { investigator: 1 } }
      }
    ]
  },
  
  // ХОД 16 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты убил. Я вижу это в твоих глазах. Но ты не гордишься этим. Ты жалеешь?";
      if (role === "accomplice") return "Ты помогал. Ты держал его, пока он умирал. Ты чувствуешь вину? Ты жалеешь?";
      if (role === "witness") return "Ты видел всё. Ты мог остановить. Но ты отвернулся. Ты жалеешь об этом?";
      return "Ты жалеешь о том, что сделал?";
    },
    options: [
      {
        label: "Каждый день. Каждую ночь.",
        spoken: "Каждый день. Каждую ночь. Это не проходит. Никогда не проходит.",
        inner: "Ты носишь это в себе. Как камень. Он не становится легче.",
        effects: { truth: 1, player: { criminal: 1 } }
      },
      {
        label: "Нет. Я не жалею ни о чём.",
        spoken: "Нет. Я не жалею ни о чём. И никогда не буду.",
        inner: "Ты лжёшь. Даже себе. Особенно себе.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Жалость — это роскошь. Я не могу её позволить.",
        spoken: "Жалость — это роскошь. Я не могу её позволить.",
        inner: "Ты боишься, что если начнёшь жалеть, то сломаешься.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
  
  // ХОД 17 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Если бы можно было повернуть время вспять... Ты бы остановил себя?";
      if (role === "accomplice") return "Если бы ты знал, чем это кончится... Ты бы пошёл туда?";
      if (role === "witness") return "Если бы ты мог крикнуть, остановить их... Ты бы сделал это?";
      return "Если бы ты мог стереть эту ночь?";
    },
    options: [
      {
        label: "Нет. Это часть меня. Я не могу отрезать прошлое.",
        spoken: "Нет. Это часть меня. Я не могу отрезать прошлое.",
        inner: "Ты уже пытался. Не вышло.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Да. С удовольствием. Я бы всё отдал.",
        spoken: "Да. С удовольствием. Я бы всё отдал.",
        inner: "Ты бы отдал. Но никто не берёт.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Хотел бы, но не уверен, что смог бы.",
        spoken: "Я бы хотел, но не уверен, что смог бы.",
        inner: "Ты не хочешь. Ты хочешь подтверждения.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { avenger: 1 } }
      }
    ]
  },
  
  // ХОД 18 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "investigator") return "Ты знал, что там будет кто-то ещё. Факты говорят об этом. Ты знал?";
      if (role === "avenger") return "Ты знал, что он будет там. Ты ждал его. Скажи мне правду.";
      if (role === "puppeteer") return "Ты знал, что там будет кто-то ещё. Ты должен был знать. Это было частью плана.";
      if (role === "entity") return "Ты знал. Ты всегда знал. Просто не хотел это признавать.";
      return "Ты знал, что там будет кто-то ещё?";
    },
    options: [
      {
        label: "Знал. Но не думал, что это будет он.",
        spoken: "Знал. Но не думал, что это будет он.",
        inner: "Ты надеялся, что это будет кто-то другой.",
        effects: { truth: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      },
      {
        label: "Не знал. Вообще.",
        spoken: "Не знал. Я вообще не знал, что там кто-то есть.",
        inner: "Ты лжёшь. Это видно.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Догадывался. Но не был уверен.",
        spoken: "Я догадывался. Но не был уверен.",
        inner: "Ты был уверен. Хотел услышать от меня.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      }
    ]
  },
  
  // ХОД 19 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Запах крови. Он остаётся с тобой. Ты чувствуешь его прямо сейчас?";
      if (role === "accomplice") return "Запах металла. И чего-то сладкого. Ты помнишь его?";
      if (role === "witness") return "Запах пыли. И чего-то старого. Ты чувствуешь его?";
      return "Ты чувствуешь запах? Прямо сейчас.";
    },
    options: [
      {
        label: "Да. Металл. И что-то сладкое.",
        spoken: "Да. Металл. И... что-то сладкое. Как тогда.",
        inner: "Ты снова там. Ты чувствуешь это.",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Нет. Здесь только пыль.",
        spoken: "Нет. Здесь пахнет только пылью. Старой пылью.",
        inner: "Пыль — это тоже память. Ты просто не хочешь её признавать.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Запах преследует меня. Где бы я ни был.",
        spoken: "Запах... он преследует меня. Где бы я ни был. Я не могу от него избавиться.",
        inner: "Он не преследует. Ты носишь его с собой.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
      // ХОД 20 — конкретная улика
  {
    internal: "В кармане у него было кольцо. Ты его видел?",
    options: [
      {
        label: "Видел",
        spoken: "Видел. Лежало… будто ждало, что его заметят.",
        inner: "Пальцы сами сжались. Ты это почувствовал.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я не обыскивал",
        spoken: "Я не обыскивал. Руки… сами знали, куда не лезть.",
        inner: "Не обыскивал. Но знал, что оно там.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Кольцо ещё не доказательство",
        spoken: "Кольцо… ещё не доказательство.",
        inner: "Для тебя — уже история. И ты это слышишь.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      }
    ]
  },

  // ХОД 21 — цена во времени
  {
    internal: "Сколько ты шёл к этой ночи? Не в шагах.",
    options: [
      {
        label: "Годы",
        spoken: "Годы. Я считал их… пока не перестал.",
        inner: "Слишком простое слово для такой длины.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Я никуда не шёл",
        spoken: "Я никуда не шёл. Просто… оказался.",
        inner: "Шёл. Каждый день. Ногами и молчанием.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Не мерял. И не хочу",
        spoken: "Не мерял. И не хочу мерить.",
        inner: "Потому что тогда станет ясно, сколько уже потеряно.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },

  // ХОД 22 — обет
  {
    internal: "Что ты себе обещал, когда ещё мог выбирать?",
    options: [
      {
        label: "Что закончу это",
        spoken: "Что закончу. Что не оставлю… на середине.",
        inner: "И ты закончил. Почти. Почти — самое страшное слово.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я ничего не обещал",
        spoken: "Я ничего себе не обещал.",
        inner: "Обещал. Шёпотом. В самые плохие ночи.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Обещания — для тех, кто ещё выбирает",
        spoken: "Обещания… для тех, кто ещё выбирает.",
        inner: "А ты уже выбрал. Поэтому сидишь здесь.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },

  // ХОД 23 — он знает лишнее
  {
    internal: () => {
      if (state.truth >= 5) return "Ты сказал «искал человека». Повтори. Медленнее.";
      if (state.lie >= 5) return "Ты столько отрицал. А имя всё равно жжёт рот. Повтори, кого искал.";
      return "Ты уже произнёс это. Повтори — кого искал.";
    },
    options: [
      {
        label: "Искал. Да",
        spoken: "Искал. Да.",
        inner: "Слово возвращается тяжелее, чем в первый раз.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Я не это имел в виду",
        spoken: "Я не… это имел в виду.",
        inner: "Имел. И комната это слышала.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Слова легко вынимать из чужого рта",
        spoken: "Слова… легко вынимать из чужого рта.",
        inner: "Но эти уже твои. Их не вернёшь.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },

  // ХОД 24 — сделка
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "puppeteer") return "Скажи проще. Я запишу удобную версию. Возьмёшь?";
      if (role === "avenger") return "Можешь выговорить правду. Или я выговорю её за тебя. Выбирай.";
      if (role === "entity") return "Есть формулировка, после которой комната тебя отпустит. Хочешь её?";
      return "Тебе предлагают простую версию. Возьмёшь её?";
    },
    options: [
      {
        label: "Нет. Хватит чужих версий",
        spoken: "Нет. Хватит… чужих версий.",
        inner: "Редкостная твёрдость. И опасная.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Если отпустит — возьму",
        spoken: "Если она меня отпустит… возьму.",
        inner: "Сделка пахнет железом. Ты это чувствуешь.",
        effects: { lie: 1, player: { falseLead: 1 }, interrogator: { puppeteer: 1 } }
      },
      {
        label: "Простые версии редко добрые",
        spoken: "Простые версии… редко бывают добрыми.",
        inner: "Но иногда они спасают шкуру. Ты это тоже знаешь.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      }
    ]
  },

  // ХОД 25 — прямой удар
  {
    internal: "Тогда без обхода. Ты пришёл заканчивать?",
    options: [
      {
        label: "Я пришёл закончить",
        spoken: "Я пришёл… закончить.",
        inner: "Это почти признание. Почти хватает, чтобы задохнуться.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я пришёл только посмотреть",
        spoken: "Я пришёл только… посмотреть.",
        inner: "Смотрел так, что мир сдвинулся.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Одно и то же — разными словами",
        spoken: "Иногда одно и то же… разными словами.",
        inner: "И оба слова тяжёлые.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },

  // ХОД 26 — цена для другого
  {
    internal: "Если бы на его месте был кто-то другой — ты всё равно вошёл бы?",
    options: [
      {
        label: "Нет. Только он",
        spoken: "Нет. Только он.",
        inner: "Честно. И от этого не легче.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я бы не вошёл вообще",
        spoken: "Я бы не вошёл. Вообще.",
        inner: "Вошёл бы. Но тебе нужна эта дверь назад.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Тогда казалось — выбора нет",
        spoken: "Тогда казалось… выбора нет.",
        inner: "Казалось. Или было. Ты до сих пор не разделил.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      }
    ]
  },

  // ХОД 27 — кто напротив
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "avenger") return "Ты уже понял, кто я. Не имя — вес. Скажи.";
      if (role === "puppeteer") return "Ты всё ещё думаешь, что это допрос. А это подбор формулировки.";
      if (role === "entity") return "Ты слышишь комнату. Она отвечает раньше меня.";
      return "Ты до сих пор не уверен, кто сидит напротив. Это мешает отвечать?";
    },
    options: [
      {
        label: "Ты из тех, кто закрывает дела",
        spoken: "Ты из тех… кто закрывает дела.",
        inner: "Удобная догадка. Не обязательно верная.",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Ты пришёл не за правдой",
        spoken: "Ты пришёл не за правдой. За мной.",
        inner: "И комната не спорит.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я не хочу угадывать",
        spoken: "Я не хочу угадывать.",
        inner: "Не хочешь. Потому что одна из версий хуже остальных.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },

  // ХОД 28 — последнее слово
  {
    internal: "Последнее слово. Если оно у тебя ещё осталось.",
    options: [
      {
        label: "Я сделал это. Жалеть уже поздно",
        spoken: "Я сделал это. Жалеть… уже поздно.",
        inner: "Поздно — не значит, что не жалеешь.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я не хотел. Но это ничего не отменяет",
        spoken: "Я не хотел. Но «не хотел»… ничего не отменяет.",
        inner: "Самая честная трусость за весь разговор.",
        effects: { truth: 1, player: { accomplice: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "…",
        spoken: "…",
        inner: "Молчание тоже остаётся в протоколе. Навсегда.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  }
];

// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
let currentIndex = 0;
let phase = "waiting";
let lastOption = null;
let soundLocked = false;
let isEndingShown = false;
let audioCtx = null;

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playVoicePlaceholder() {
  return new Promise(async (resolve) => {
    const ctx = ensureAudio();
    if (!ctx) {
      setTimeout(resolve, 4500);
      return;
    }
    try {
      if (ctx.state === "suspended") await ctx.resume();
    } catch (e) {}

    const duration = 2.8;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(108, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(72, ctx.currentTime + duration);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration + 0.05);
    setTimeout(resolve, duration * 1000 + 40);
  });
}


function show(el) {
  el.classList.remove("hidden");
  requestAnimationFrame(() => el.classList.add("visible"));
}

function showClickIndicator() {
  if (clickIndicator) {
    clickIndicator.classList.remove("hidden");
    requestAnimationFrame(() => clickIndicator.classList.add("visible"));
  }
}

function hideClickIndicator() {
  if (clickIndicator) {
    clickIndicator.classList.remove("visible");
    clickIndicator.classList.add("hidden");
  }
}

function hideAllTexts() {
  [internalEl, spokenEl, innerEl].forEach(el => {
    el.classList.remove("visible");
    el.classList.add("hidden");
    el.textContent = "";
  });
}

function hideMemory() {
  memoryEl.classList.remove("visible");
  hideClickIndicator();
  setTimeout(() => {
    memoryEl.classList.add("hidden");
    memoryEl.style.backgroundImage = "";
    memoryEl.style.filter = "";
  }, 1100);
}

function showMemory(src) {
  if (!src) return;
  hideAllTexts();
  hideClickIndicator();
  choicesEl.classList.add("hidden");
  // лёгкая вариация одного арта, пока нет пачки файлов
  const variants = {
    "assets/memory-01.jpg": "grayscale(0.2) contrast(1.08) brightness(0.72)",
    "assets/memory-02.jpg": "grayscale(0.45) contrast(1.2) brightness(0.55)",
    "assets/memory-03.jpg": "grayscale(0.15) contrast(1.25) brightness(0.65) blur(0.4px)",
    "assets/memory-04.jpg": "grayscale(0.35) contrast(0.95) brightness(0.5)",
    "assets/memory-05.jpg": "grayscale(0.55) contrast(1.35) brightness(0.6)"
  };
  memoryEl.style.filter = variants[src] || variants["assets/memory-01.jpg"];
  memoryEl.style.backgroundImage = `url("assets/memory-01.jpg")`;
  memoryEl.classList.remove("hidden");
  requestAnimationFrame(() => memoryEl.classList.add("visible"));
  setTimeout(() => showClickIndicator(), 900);
}

function updateSilhouette() {
  silhouette.classList.remove("reveal-1", "reveal-2", "reveal-3", "interrogator-investigator", "interrogator-avenger", "interrogator-puppeteer", "interrogator-entity");
  if (head) {
    head.classList.remove("interrogator-investigator", "interrogator-avenger", "interrogator-puppeteer", "interrogator-entity", "reveal-1", "reveal-2", "reveal-3");
  }

  const pressure = state.lie + state.silence * 0.8 + state.truth * 0.45 + currentIndex * 0.35;
  const role = getDominantRole(state.interrogator) || "investigator";

  silhouette.classList.add(`interrogator-${role}`);
  if (head) head.classList.add(`interrogator-${role}`);

  // стадии проявления — заметнее
  let stage = 0;
  if (pressure > 2.0) stage = 1;
  if (pressure > 5.0) stage = 2;
  if (pressure > 9.0) stage = 3;

  if (stage >= 1) {
    silhouette.classList.add("reveal-1");
    if (head) head.classList.add("reveal-1");
  }
  if (stage >= 2) {
    silhouette.classList.add("reveal-2");
    if (head) head.classList.add("reveal-2");
  }
  if (stage >= 3) {
    silhouette.classList.add("reveal-3");
    if (head) head.classList.add("reveal-3");
  }

  // интенсивность присутствия
  const intensity = Math.min(1, pressure / 12);
  if (head) {
    head.style.opacity = String(0.15 + intensity * 0.85);
  }

  const room = document.getElementById("room-bg");
  if (room) {
    room.classList.remove("stage-1", "stage-2", "stage-3");
    if (stage >= 1) room.classList.add("stage-1");
    if (stage >= 2) room.classList.add("stage-2");
    if (stage >= 3) room.classList.add("stage-3");
  }
}

function getDominantRole(roleObject) {
  let maxRole = null;
  let maxPoints = -1;
  for (const [role, points] of Object.entries(roleObject)) {
    if (points > maxPoints) {
      maxPoints = points;
      maxRole = role;
    }
  }
  return maxRole || "witness";
}

function getEnding() {
  const playerRole = getDominantRole(state.player);
  const interrogatorRole = getDominantRole(state.interrogator);
  const finalInterrogator = interrogatorRole || "investigator";
  
  return endings[playerRole]?.[finalInterrogator] || "Разговор окончен. История — ещё нет.";
}

function renderChoices(options) {
  choicesEl.innerHTML = "";
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = opt.label;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      choose(opt);
    });
    choicesEl.appendChild(btn);
  });
}

function startQuestion() {
  // Скрываем меню при старте игры
  if (currentIndex >= questions.length) {
    showEnding();
    return;
  }

  phase = "waiting";
  soundLocked = false;
  hideAllTexts();
  hideMemory();
  hideClickIndicator();
  choicesEl.classList.add("hidden");
  updateSilhouette();

  const q = questions[currentIndex];
  const internalText = typeof q.internal === "function" ? q.internal() : q.internal;
  internalEl.textContent = internalText;
  show(internalEl);

  setTimeout(() => {
    renderChoices(q.options);
    choicesEl.classList.remove("hidden");
  }, 500);
}

async function choose(option) {
  if (phase !== "waiting" || soundLocked) return;

  lastOption = option;
  
  const effects = option.effects || {};
  
  if (effects.truth) state.truth += effects.truth;
  if (effects.lie) state.lie += effects.lie;
  if (effects.silence) state.silence += effects.silence;
  
  if (effects.player) {
    for (const [role, points] of Object.entries(effects.player)) {
      if (state.player[role] !== undefined) {
        state.player[role] += points;
      }
    }
  }
  
  if (effects.interrogator) {
    for (const [role, points] of Object.entries(effects.interrogator)) {
      if (state.interrogator[role] !== undefined) {
        state.interrogator[role] += points;
      }
    }
  }

  choicesEl.classList.add("hidden");
  spokenEl.textContent = option.spoken;
  show(spokenEl);
  phase = "spoken";

  soundLocked = true;
  hideClickIndicator();
  await playVoicePlaceholder();
  soundLocked = false;
  showClickIndicator();
}

function advance() {
  if (soundLocked) return;

  if (phase === "spoken") {
    innerEl.textContent = lastOption.inner;
    show(innerEl);
    phase = "inner";
    showClickIndicator();
    return;
  }

  if (phase === "inner") {
    const q = questions[currentIndex];
    if (q.memory) {
      showMemory(q.memory);
      phase = "memory";
      showClickIndicator();
      return;
    }
    currentIndex += 1;
    startQuestion();
    return;
  }

  if (phase === "memory") {
    hideMemory();
    currentIndex += 1;
    startQuestion();
  }
}

function showEnding() {
  if (isEndingShown) return;
  isEndingShown = true;
  
  phase = "done";
  soundLocked = false;
  hideAllTexts();
  hideMemory();
  hideClickIndicator();
  choicesEl.classList.add("hidden");
  
  const endingText = getEnding();
  internalEl.textContent = endingText;
  show(internalEl);
  updateSilhouette();
  // Показываем меню конца истории
if (endMenu) {
  endMenu.classList.remove('hidden');
  const playerRole = getDominantRole(state.player);
  endIcon.className = 'end-icon ' + playerRole;
  endTitle.textContent = 'ИСТОРИЯ ЗАВЕРШЕНА';
  endText.textContent = endingText;
}
}

// ===== ОБРАБОТЧИК КЛИКОВ =====
document.body.addEventListener("click", (e) => {
  if (e.target.closest('.choice')) return;
  if (e.target.closest('#main-menu')) return;
  if (e.target.closest('#end-menu')) return;
  if (soundLocked) return;
  if (phase === "spoken" || phase === "inner" || phase === "memory") {
    advance();
  }
});

if (clickIndicator) {
  clickIndicator.addEventListener("click", (e) => {
    e.stopPropagation();
    if (soundLocked) return;
    if (phase === "spoken" || phase === "inner" || phase === "memory") {
      advance();
    }
  });
}

// ===== ЗАЦИКЛЕННЫЙ ЭМБИЕНТ (тёмная тема в духе Carpenter) =====
function startAmbientSound() {
  const ctx = ensureAudio();
  if (!ctx) return;

  // master
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, ctx.currentTime);
  master.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 2.5);
  master.connect(ctx.destination);

  // 1) низкий пульс (главная "тема")
  const bass = ctx.createOscillator();
  const bassGain = ctx.createGain();
  const bassFilter = ctx.createBiquadFilter();
  bass.type = "sine";
  bass.frequency.setValueAtTime(46, ctx.currentTime);
  bassFilter.type = "lowpass";
  bassFilter.frequency.setValueAtTime(120, ctx.currentTime);
  bassGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  bass.connect(bassFilter);
  bassFilter.connect(bassGain);
  bassGain.connect(master);
  bass.start();

  // медленное дыхание громкости баса
  const pulse = () => {
    if (ctx.state !== "running") return;
    const now = ctx.currentTime;
    bassGain.gain.cancelScheduledValues(now);
    bassGain.gain.setValueAtTime(0.08, now);
    bassGain.gain.linearRampToValueAtTime(0.28, now + 1.4);
    bassGain.gain.linearRampToValueAtTime(0.08, now + 2.8);
  };
  pulse();
  setInterval(pulse, 2800);

  // 2) минорный дрон (квинта/малая терция ощущение)
  const drone = ctx.createOscillator();
  const droneGain = ctx.createGain();
  drone.type = "triangle";
  drone.frequency.setValueAtTime(69, ctx.currentTime); // почти квинта от 46
  droneGain.gain.setValueAtTime(0.07, ctx.currentTime);
  drone.connect(droneGain);
  droneGain.connect(master);
  drone.start();

  // редкая смена ступени — вариация темы
  const motif = [46, 49, 46, 41, 46, 55, 46];
  let motifIndex = 0;
  setInterval(() => {
    if (ctx.state !== "running") return;
    motifIndex = (motifIndex + 1) % motif.length;
    const f = motif[motifIndex];
    const now = ctx.currentTime;
    bass.frequency.linearRampToValueAtTime(f, now + 1.2);
    drone.frequency.linearRampToValueAtTime(f * 1.5, now + 1.2);
  }, 5200);

  // 3) высокий тонкий "horror string" очень тихо
  const high = ctx.createOscillator();
  const highGain = ctx.createGain();
  high.type = "sine";
  high.frequency.setValueAtTime(311, ctx.currentTime);
  highGain.gain.setValueAtTime(0.012, ctx.currentTime);
  high.connect(highGain);
  highGain.connect(master);
  high.start();
  setInterval(() => {
    if (ctx.state !== "running") return;
    const now = ctx.currentTime;
    highGain.gain.cancelScheduledValues(now);
    highGain.gain.setValueAtTime(0.004, now);
    highGain.gain.linearRampToValueAtTime(0.02, now + 2);
    highGain.gain.linearRampToValueAtTime(0.004, now + 4.5);
    high.frequency.linearRampToValueAtTime(280 + Math.random() * 60, now + 4);
  }, 9000);

  // 4) едва слышный шум плёнки (не основа)
  const bufferSize = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.25;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = "bandpass";
  noiseFilter.frequency.value = 900;
  noiseFilter.Q.value = 0.7;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.025;
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start();
}

let ambientStarted = false;

async function unlockAndStartAmbient() {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    if (ctx.state === "suspended") await ctx.resume();
  } catch (e) {}
  if (!ambientStarted && ctx.state === "running") {
    startAmbientSound();
    ambientStarted = true;
  }
}

// ===== СТАРТ: только из меню, не автоматически =====
// ===== СОХРАНЕНИЕ =====
function saveGame() {
  const saveData = {
    state: state,
    currentIndex: currentIndex,
    phase: phase,
    isEndingShown: isEndingShown
  };
  try {
    localStorage.setItem('pokazaniya_save', JSON.stringify(saveData));
    showNotification('Сохранено');
  } catch (e) {
    showNotification('Ошибка сохранения');
  }
}

function loadGame() {
  try {
    const raw = localStorage.getItem('pokazaniya_save');
    if (!raw) {
      showNotification('Сохранений нет');
      return false;
    }
    const data = JSON.parse(raw);
    
    // Восстанавливаем состояние
    Object.assign(state, data.state);
    currentIndex = data.currentIndex;
    phase = data.phase || "waiting";
    isEndingShown = data.isEndingShown || false;
    
    // Перезапускаем игру с восстановленного места
    hideAllTexts();
    hideMemory();
    hideClickIndicator();
    choicesEl.classList.add("hidden");
    startQuestion();
    
    showNotification('Загружено');
    return true;
  } catch (e) {
    showNotification('Ошибка загрузки');
    return false;
  }
}

function showNotification(text) {
  const el = document.createElement('div');
  el.className = 'notification';
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1800);
}
// Старт
if (btnStart) {
  btnStart.addEventListener('click', async () => {
    await unlockAndStartAmbient();
    if (mainMenu) mainMenu.classList.add('hidden');
    currentIndex = 0;
    isEndingShown = false;
    // reset light state for fresh run
    state.truth = 0; state.lie = 0; state.silence = 0;
    state.player = { witness: 0, accomplice: 0, criminal: 0, falseLead: 0 };
    state.interrogator = { investigator: 0, avenger: 0, puppeteer: 0, entity: 0 };
    startQuestion();
  });
}

// Загрузка
if (btnLoad) {
  btnLoad.addEventListener('click', async () => {
    await unlockAndStartAmbient();
    const loaded = loadGame();
    if (loaded && mainMenu) mainMenu.classList.add('hidden');
  });
}

// Перезапуск
if (btnRestart) {
  btnRestart.addEventListener('click', () => {
    location.reload();
  });
}

// Сохранение
if (btnSave) {
  btnSave.addEventListener('click', saveGame);
}