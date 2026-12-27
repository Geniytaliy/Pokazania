// ===== ВОПРОСЫ (34 хода) =====
const questions = [
    // ХОД 1
  {
    internal: "Говори. Ты был в том доме?",
    memory: "assets/memory-01.jpg",
    options: [
      {
        label: "Я стоял на той улице",
        spoken: "Я стоял на той улице. Фонарь дёргался, будто задыхался.",
        inner: "Ты ждал, пока внутри станет совсем тихо.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "В тот вечер я был далеко",
        spoken: "В тот вечер я был в другом конце города. Мостовая уже чернела от воды.",
        inner: "Ботинки до сих пор тянут сыростью того порога.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Было темно. Я мог пройти мимо",
        spoken: "Было темно. Я мог пройти и не остановиться.",
        inner: "Ты остановился. Слово на стене до сих пор жжёт изнанку век.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 2
  {
    internal: "На стене было слово. Ты видел его?",
    memory: "assets/memory-02.jpg",
    options: [
      {
        label: "Кровь ещё блестела",
        spoken: "Кровь ещё блестела. Буквы ползли вниз, будто сами хотели исчезнуть.",
        inner: "Ты смотрел слишком долго.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Я не подошёл ближе",
        spoken: "Я не подошёл ближе. Только краем уха слышал, что там что-то случилось.",
        inner: "Слово всё равно вспыхивает каждый раз, когда моргаешь медленнее обычного.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "В темноте трудно разобрать",
        spoken: "В такой темноте трудно различить хоть что-то.",
        inner: "Ты различил. RACHE. И желудок сжался от холода.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 3
  {
    internal: () => {
      if (state.lie >= 2) return "Ты уже несколько раз отрицал. Зачем ты туда пришёл?";
      if (state.silence >= 2) return "Ты всё время уходишь в сторону. Зачем ты туда пришёл?";
      return "Зачем ты туда пришёл?";
    },
    options: [
      {
        label: "Искал человека",
        spoken: "Искал человека. Очень долго.",
        inner: "Имя уже царапало горло. Ты едва не выпустил его.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Просто шёл без цели",
        spoken: "Просто шёл. Без всякой цели.",
        inner: "Цель была. Ноги тащили тебя сами.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Сам не знаю, как оказался",
        spoken: "Иногда оказываешься там, где не собирался быть.",
        inner: "Ты собирался. Просто надеешься, что это можно развинтить обратно.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
  
  // ХОД 4
  {
    internal: "Ты знал, кто лежит на полу?",
    memory: "assets/memory-03.jpg",
    options: [
      {
        label: "Лицо показалось знакомым",
        spoken: "Лицо показалось знакомым. Будто из чужого сна.",
        inner: "Не из чужого. Из твоего.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Впервые видел этого человека",
        spoken: "Впервые видел этого человека. Никогда раньше не встречал.",
        inner: "Голос сел на последнем слове. Даже воздух это заметил.",
        effects: { lie: 1, player: { witness: 1 } }
      },
      {
        label: "При таком свете лица теряют имена",
        spoken: "При таком свете лица теряют имена. Это всё, что я могу сказать.",
        inner: "Ты узнал. И на мгновение пожалел, что глаза ещё работают.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 5
  {
    internal: "Ты один это сделал?",
    options: [
      {
        label: "Если была вина — она моя",
        spoken: "Если там и была вина — она целиком моя.",
        inner: "Признание тяжёлое, как мокрый холст. Но всё ещё дырявое.",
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
        inner: "Потому что он самый опасный. И ты это знаешь.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },
  
  // ХОД 6
  {
    internal: "Мы снова здесь. Ты надеялся, что всё закончится?",
    options: [
      {
        label: "Я думал, этого хватит",
        spoken: "Я думал, этого хватит. Что можно просто уйти и забыть.",
        inner: "Ты знал, что не хватит. Просто очень хотел ошибиться.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Я ни на что не рассчитывал",
        spoken: "Я ни на что не рассчитывал. Просто ждал.",
        inner: "Рассчитывал. Тихо, как на смерть во сне.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Даже не знаю, чего ждал",
        spoken: "Даже не знаю, чего я ждал. Может, ничего.",
        inner: "Ты ждал, что история забудет твоё лицо.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 7
  {
    internal: "В доме нашли два флакона. Узнаёшь?",
    memory: "assets/memory-04.jpg",
    options: [
      {
        label: "Один из них я уже держал",
        spoken: "Один из них я уже держал. Помню вес. Холод стекла.",
        inner: "Пальцы до сих пор помнят этот холод.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Обычные склянки",
        spoken: "Обычные склянки. Ничего примечательного. Такие есть у всех.",
        inner: "Не обычные. Ты знаешь вкус того, что в них было.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Тогда было не до деталей",
        spoken: "Тогда было не до стекла и этикеток. Были другие заботы.",
        inner: "Именно мелочи тебя сейчас и душат.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
  
  // ХОД 8
  {
    internal: () => {
      if (state.truth >= 4) return "Ты уже многое сказал. Откуда у тебя этот шрам?";
      if (state.lie >= 4) return "Ты всё отрицаешь. Откуда у тебя этот шрам?";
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
    internal: "Кто ещё знал, что ты придёшь в тот дом?",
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
    internal: "Если бы можно было вернуть тот вечер — ты поступил бы так же?",
    options: [
      {
        label: "Да. Другого пути не было",
        spoken: "Да. Другого пути у меня не было. Я проверил все другие.",
        inner: "Самая чёрная и самая честная фраза за весь разговор.",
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
    internal: "Ты слышал звук? Перед тем, как войти.",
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
    internal: "Ты знаешь, что такое RACHE?",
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
    internal: "Твои руки дрожали? Когда ты вышел.",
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
    internal: "Что ты делал с 22:00 до 23:00?",
    options: [
      {
        label: "Ждал. Просто ждал. Не знал, чего.",
        spoken: "Ждал. Просто ждал. Не знал, чего именно.",
        inner: "Ты знал. Ты ждал, пока внутри станет совсем тихо.",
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
    internal: "У тебя есть алиби? Настоящее.",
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
  
  // ХОД 20 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "investigator") return "Факты против тебя. Слова — твоё единственное оружие. Ты хочешь, чтобы я поверил?";
      if (role === "avenger") return "Ты просишь веры? После того, как я видел, что ты сделал? Ты серьёзно?";
      if (role === "puppeteer") return "Вера... Как интересно. Ты хочешь, чтобы я поверил? Или ты просто хочешь, чтобы я перестал копать?";
      if (role === "entity") return "Вера — это когда ты веришь в то, чего нет. Ты хочешь, чтобы я поверил в твою невиновность?";
      return "Ты хочешь, чтобы я поверил тебе?";
    },
    options: [
      {
        label: "Это всё, что мне нужно.",
        spoken: "Это всё, что мне нужно. Твоя вера.",
        inner: "Ты просишь веры. Но ты не веришь даже себе.",
        effects: { truth: 1, player: { criminal: 1 } }
      },
      {
        label: "Мне плевать. Я просто отвечаю.",
        spoken: "Мне плевать. Я просто отвечаю на вопросы.",
        inner: "Не плевать. Ты ждёшь, что я скажу. Ты боишься моего ответа.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я не знаю, хочу ли я, чтобы ты верил.",
        spoken: "Я не знаю, хочу ли я, чтобы ты верил.",
        inner: "Ты хочешь. Но боишься, что если я поверю, то всё станет реальным.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
    // ХОД 21 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты убил. Но кто-то тебя послал. Я знаю это. Кто?";
      if (role === "accomplice") return "Ты помогал. Но ты не был главным. Кто тебя позвал? Кто приказал тебе молчать?";
      if (role === "witness") return "Ты видел. Но ты не вмешался. Кто тебя остановил? Или это был твой выбор?";
      return "Кто тебя послал?";
    },
    options: [
      {
        label: "Никто. Я сам пришёл.",
        spoken: "Никто. Я сам пришёл. Это было моё решение.",
        inner: "Ты пришёл. Но кто-то позвал. Ты просто не хочешь это признавать.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { puppeteer: 1 } }
      },
      {
        label: "Меня никто не посылал. Я не знаю, о чём ты.",
        spoken: "Меня никто не посылал. Я не знаю, о чём ты говоришь.",
        inner: "Ты знаешь. Ты пытаешься выиграть время.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Может, я сам себя послал. Не знаю.",
        spoken: "Может, я сам себя послал. Не знаю. Всё как в тумане.",
        inner: "Ты знаешь. Боишься произнести это имя.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },

  // ХОД 22 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты готов взять на себя всю ответственность? За то, что сделал?";
      if (role === "accomplice") return "Ты готов ответить за то, что позволил этому случиться?";
      if (role === "witness") return "Ты готов ответить за своё молчание?";
      return "Ты готов взять ответственность?";
    },
    options: [
      {
        label: "Да. За всё.",
        spoken: "Да. За всё. Без исключений.",
        inner: "Самое честное и страшное признание.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Нет. Мне не за что отвечать.",
        spoken: "Нет. Мне не за что отвечать.",
        inner: "Ты отвечаешь. Каждый раз, когда закрываешь глаза.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я не знаю, что именно я сделал.",
        spoken: "Я не знаю, что именно я сделал. Я не помню.",
        inner: "Ты знаешь. Не хочешь примерять это слово.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },

  // ХОД 23 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты убил. Но я вижу, что ты не просто убийца. Кто ты на самом деле?";
      if (role === "accomplice") return "Ты помогал. Но ты не просто помощник. Ты часть чего-то большего. Кто ты?";
      if (role === "witness") return "Ты видел. Но ты не просто свидетель. Ты — часть истории. Кто ты?";
      return "Скажи мне. Кто ты на самом деле?";
    },
    options: [
      {
        label: "Я тот, кто был там. Я не могу изменить это.",
        spoken: "Я тот, кто был там. Я не могу изменить это.",
        inner: "Ты хочешь, чтобы кто-то сказал, что это нормально.",
        effects: { truth: 1, player: { accomplice: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я просто человек. Ты меня не знаешь.",
        spoken: "Я просто человек. Ты меня не знаешь.",
        inner: "Я знаю. Я знаю, что ты скрываешь.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я не знаю. Пытаюсь понять с самого начала.",
        spoken: "Я не знаю. Пытаюсь понять с самого начала.",
        inner: "Ты знаешь. Боишься услышать это от себя.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },

  // ХОД 24 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "investigator") return "Я задаю тебе последний вопрос. Ты убил? Я хочу услышать это от тебя.";
      if (role === "avenger") return "Ты убил. Я знаю это. Я чувствую это. Просто скажи это вслух.";
      if (role === "puppeteer") return "Ты убил. Или тебе кажется, что убил? Скажи мне. Я хочу знать правду.";
      if (role === "entity") return "Ты убил. Ты чувствуешь это. Это часть тебя. Скажи это.";
      return "Ты убил?";
    },
    options: [
      {
        label: "Да. Я убил. Мне нечего добавить.",
        spoken: "Да. Я убил. Мне нечего добавить.",
        inner: "Это всё, что тебе нужно сказать.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Нет. Я не убивал.",
        spoken: "Нет. Я не убивал.",
        inner: "Ты не убивал. Но ты позволил этому случиться.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я не уверен. Всё было... как в тумане.",
        spoken: "Я не уверен. Всё было... как в тумане.",
        inner: "Ты уверен. Не хочешь говорить вслух.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { avenger: 1 } }
      }
    ]
  },

  // ХОД 25 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты убил. Но я вижу, что ты не гордишься этим. Что ты чувствуешь сейчас?";
      if (role === "accomplice") return "Ты помогал. Ты чувствуешь вину. Или ты чувствуешь облегчение?";
      if (role === "witness") return "Ты видел. Ты молчал. Ты чувствуешь страх. Или ты чувствуешь пустоту?";
      return "Что ты чувствуешь сейчас, говоря со мной?";
    },
    options: [
      {
        label: "Страх. Но я не хочу его показывать.",
        spoken: "Страх. Но я не хочу его показывать.",
        inner: "Ты показываешь. Каждое слово выдаёт тебя.",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Ничего. Я пустой.",
        spoken: "Ничего. Я пустой.",
        inner: "Ты не пустой. Ты полон того, что не можешь отпустить.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Чувствую, что это конец. Я давно его ждал.",
        spoken: "Я чувствую, что это конец. Я давно его ждал.",
        inner: "Ты не ждал. Ты боялся. Но теперь это происходит.",
        effects: { silence: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      }
    ]
  },

  // ХОД 26 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты признался. Но я чувствую, что ты не всё сказал. Что ты скрываешь?";
      if (role === "accomplice") return "Ты помогал. Но кто приказал тебе молчать?";
      if (role === "witness") return "Ты видел. Но ты отвернулся. Почему?";
      return "Ты чувствуешь, что разговор подходит к концу. Что ты хочешь сказать мне перед этим?";
    },
    options: [
      {
        label: "Я не могу рассказать всё. Это сломает меня.",
        spoken: "Я не могу рассказать всё. Это сломает меня.",
        inner: "Ты уже сломан. Ты просто не хочешь это признавать.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Я убил. Но это была самозащита. Он хотел убить меня.",
        spoken: "Я убил. Но это была самозащита. Он хотел убить меня.",
        inner: "Ты врёшь. Ты хотел убить. И ты это сделал.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Я не знаю, почему я там оказался. Может, кто-то ведёт меня.",
        spoken: "Я не знаю, почему я там оказался. Может, кто-то ведёт меня.",
        inner: "Кто-то ведёт. Ты уже догадываешься, кто.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },

  // ХОД 27 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "investigator") return "Я задаю тебе вопросы не просто так. Я вижу тебя. Ты боишься меня?";
      if (role === "avenger") return "Ты должен бояться меня. Я — твоё наказание. Ты боишься меня?";
      if (role === "puppeteer") return "Ты думаешь, что я просто допрашиваю. Но я веду тебя. Ты боишься меня?";
      if (role === "entity") return "Ты чувствуешь это? Холод. Я — то, что придёт за тобой. Ты боишься меня?";
      return "Скажи мне правду. Ты боишься меня?";
    },
    options: [
      {
        label: "Да. Ты знаешь слишком много.",
        spoken: "Да. Ты знаешь слишком много.",
        inner: "Я знаю всё. И ты это чувствуешь.",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Нет. Я боюсь только того, что уже сделал.",
        spoken: "Нет. Я боюсь только того, что уже сделал.",
        inner: "Ты боишься меня. Потому что я — твоё отражение.",
        effects: { lie: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я боюсь не тебя. Я боюсь того, что ты можешь сказать.",
        spoken: "Я боюсь не тебя. Я боюсь того, что ты можешь сказать.",
        inner: "Я скажу. И это освободит тебя. Или уничтожит.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },

  // ХОД 28 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты убил его. Ты чувствовал ненависть? Или ты просто делал свою работу?";
      if (role === "accomplice") return "Ты помогал. Ты чувствовал что-то к нему? Или он был просто частью плана?";
      if (role === "witness") return "Ты видел его. Ты мог бы помочь. Ты чувствовал что-то к нему?";
      return "Что ты чувствуешь к человеку, который лежал на полу?";
    },
    options: [
      {
        label: "Жалость. Он не заслужил этого.",
        spoken: "Жалость. Он не заслужил этого.",
        inner: "Никто не заслуживает. Но ты всё равно позволил этому случиться.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Ненависть. Он заслужил это.",
        spoken: "Ненависть. Он заслужил это.",
        inner: "Ты убил из ненависти. Это делает тебя убийцей.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Ничего. Я не знаю, кто он.",
        spoken: "Ничего. Я не знаю, кто он.",
        inner: "Ты знаешь. Ты просто хочешь забыть.",
        effects: { silence: 1, player: { falseLead: 1 } }
      }
    ]
  },

  // ХОД 29 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты убил. Но что, если я скажу тебе, что ты не виноват? Что ты был просто орудием?";
      if (role === "accomplice") return "Ты помогал. Но что, если я скажу тебе, что ты не мог поступить иначе?";
      if (role === "witness") return "Ты видел. Но что, если я скажу тебе, что ты не мог ничего изменить?";
      return "Если бы я сказал тебе, что всё было не так, как ты думаешь?";
    },
    options: [
      {
        label: "Я бы поверил. Я хочу, чтобы это было неправдой.",
        spoken: "Я бы поверил. Я хочу, чтобы это было неправдой.",
        inner: "Ты хочешь, чтобы я снял с тебя вину. Я не могу.",
        effects: { truth: 1, player: { accomplice: 1 } }
      },
      {
        label: "Я не поверю. Я знаю, что сделал.",
        spoken: "Я не поверю. Я знаю, что сделал.",
        inner: "Ты знаешь. И это делает тебя честным.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Я не знаю, чему верить. Всё смешалось.",
        spoken: "Я не знаю, чему верить. Всё смешалось.",
        inner: "Ты знаешь. Ты просто боишься признать это.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },

  // ХОД 30 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "investigator") return "Я вынес приговор. Он уже написан. Ты готов услышать его?";
      if (role === "avenger") return "Я пришёл за тобой. Твой приговор — моя рука. Ты готов услышать его?";
      if (role === "puppeteer") return "Ты думал, что ты игрок. Но ты пешка. Твой приговор уже решён. Ты готов услышать его?";
      if (role === "entity") return "Ты чувствуешь это? Холод. Он приближается. Это твой приговор. Ты готов?";
      return "Ты готов услышать мой приговор?";
    },
    options: [
      {
        label: "Да. Я готов.",
        spoken: "Да. Я готов.",
        inner: "Ты не готов. Но это не имеет значения.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Нет. Я не хочу это слышать.",
        spoken: "Нет. Я не хочу это слышать.",
        inner: "Ты уже слышишь. Это звучит в твоей голове.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я не знаю, хочу ли я это слышать.",
        spoken: "Я не знаю, хочу ли я это слышать.",
        inner: "Ты хочешь. Потому что это освободит тебя.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },

  // ХОД 31 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "avenger") return "Я пришёл за тобой. Ты знал, что это случится. Ты готов?";
      if (role === "puppeteer") return "Ты думал, что ты главный. Но ты всегда был моей пешкой. Ты готов?";
      if (role === "entity") return "Ты чувствуешь это? Холод. Он приближается. Ты готов?";
      return "Это конец. Ты готов?";
    },
    options: [
      {
        label: "Я готов. Закончи это.",
        spoken: "Я готов. Закончи это.",
        inner: "Это не конец. Это только начало.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я не готов. Дай мне ещё минуту.",
        spoken: "Я не готов. Дай мне ещё минуту.",
        inner: "Минута не изменит ничего. Ты всё равно будешь здесь.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я никогда не буду готов. Но это не имеет значения.",
        spoken: "Я никогда не буду готов. Но это не имеет значения.",
        inner: "Ты прав. Это не имеет значения. Всё уже случилось.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },

  // ХОД 32 — перекрёстный (зависит от обеих ролей)
  {
    internal: () => {
      const playerRole = getDominantRole(state.player);
      const interrogatorRole = getDominantRole(state.interrogator);
      
      if (playerRole === "criminal" && interrogatorRole === "avenger") {
        return "Ты убил. Я пришёл за тобой. Ты знал, что это случится. Что ты чувствуешь сейчас?";
      }
      if (playerRole === "witness" && interrogatorRole === "puppeteer") {
        return "Ты думал, что ты просто свидетель. Но ты был частью игры. Ты это понимаешь?";
      }
      if (playerRole === "accomplice" && interrogatorRole === "entity") {
        return "Ты помогал. Но ты даже не знал, кому помогаешь. Теперь ты знаешь. Что ты чувствуешь?";
      }
      if (playerRole === "falseLead" && interrogatorRole === "investigator") {
        return "Ты не тот, кого я ищу. Но ты здесь. Ты что-то знаешь. Что ты знаешь?";
      }
      return "Ты знаешь, что я сделаю с тобой после того, как ты ответишь?";
    },
    options: [
      {
        label: "Ты отпустишь меня. Я знаю, что ты не монстр.",
        spoken: "Ты отпустишь меня. Я знаю, что ты не монстр.",
        inner: "Я не монстр. Я хуже. Я — правда.",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Ты уничтожишь меня. Я знаю, что это конец.",
        spoken: "Ты уничтожишь меня. Я знаю, что это конец.",
        inner: "Я не уничтожу тебя. Ты уже уничтожен. Я просто помогу тебе это увидеть.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я не знаю. И это самое страшное.",
        spoken: "Я не знаю. И это самое страшное.",
        inner: "Ты знаешь. Ты просто не хочешь в это верить.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },

  // ХОД 33 — перекрёстный
  {
    internal: () => {
      const playerRole = getDominantRole(state.player);
      const interrogatorRole = getDominantRole(state.interrogator);
      
      if (playerRole === "criminal" && interrogatorRole === "entity") {
        return "Ты убил. Но ты был орудием. Ты видишь это? Ты видишь себя?";
      }
      if (playerRole === "witness" && interrogatorRole === "avenger") {
        return "Ты видел. Ты не помог. Ты позволил ему умереть. Ты видишь себя?";
      }
      if (playerRole === "accomplice" && interrogatorRole === "investigator") {
        return "Ты помогал. Ты часть преступления. Ты видишь себя?";
      }
      if (playerRole === "falseLead" && interrogatorRole === "puppeteer") {
        return "Ты думал, что ты случайность. Но ты часть плана. Ты видишь себя?";
      }
      return "Посмотри на меня. Что ты видишь?";
    },
    options: [
      {
        label: "Я вижу тебя. Я вижу твои глаза.",
        spoken: "Я вижу тебя. Я вижу твои глаза.",
        inner: "Ты видишь только то, что хочешь видеть.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Я вижу правду. И она ужасна.",
        spoken: "Я вижу правду. И она ужасна.",
        inner: "Ты видишь её. Это твой приговор.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Я вижу себя. И это самое страшное.",
        spoken: "Я вижу себя. И это самое страшное.",
        inner: "Ты наконец понял. Ты всегда был здесь.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { avenger: 1 } }
      }
    ]
  },

  // ХОД 34 — финальный
  {
    internal: "Ты всё сказал. Есть ли у тебя последнее слово?",
    options: [
      {
        label: "Да. Я убил. И я не жалею.",
        spoken: "Да. Я убил. И я не жалею.",
        inner: "Ты врёшь. Ты жалеешь. Ты просто не хочешь, чтобы я это увидел.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я хочу, чтобы ты знал: я не хотел этого.",
        spoken: "Я хочу, чтобы ты знал: я не хотел этого.",
        inner: "Ты хотел. Ты просто не хотел брать на себя ответственность.",
        effects: { truth: 1, player: { accomplice: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "... (молчание)",
        spoken: "...",
        inner: "Молчание — это тоже ответ. И он говорит громче всего.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  }
];

