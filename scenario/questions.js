// ===== ВОПРОСЫ (34 хода) =====
const questions = [
    // ХОД 1
  {
    internal: "Говори. Ты был в том доме — или только видел его с улицы?",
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
    internal: "На стене было слово. Ты видел его своими глазами?",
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
      if (state.lie >= 2) return "Ты уже несколько раз отрицал. " + "Зачем ты оказался у дома в ту ночь?";
      if (state.silence >= 2) return "Ты уходишь от ответа. " + "Зачем ты оказался у дома в ту ночь?";
      return "Зачем ты оказался у дома в ту ночь?";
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
    internal: "Ты узнал человека, лежавшего на полу?",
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
    internal: "Ты вошёл туда один?",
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
    internal: "Когда ты ушёл от дома?",
    options: [
      {
        label: "Сразу, как увидел тело",
        spoken: "Сразу. Я не хотел оставаться там ни минуты.",
        inner: "Но уходить пришлось не так быстро.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Не помню, когда ушёл",
        spoken: "Не помню. Время будто остановилось.",
        inner: "Ты помнишь шаги по мокрой мостовой.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я ещё задержался",
        spoken: "Я задержался. Нужно было понять, что случилось.",
        inner: "Ты ждал, что кто-нибудь войдёт.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 7
  {
    internal: "В доме нашли два флакона. Ты раньше видел такие?",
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
      if (state.lie >= 2) return "Ты уже несколько раз отрицал. " + "Откуда у тебя этот шрам?";
      if (state.silence >= 2) return "Ты уходишь от ответа. " + "Откуда у тебя этот шрам?";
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
    internal: "Кто знал, что ты окажешься у этого дома?",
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
    internal: "Если бы ты снова оказался у порога, вошёл бы?",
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
    internal: "Перед тем как войти, ты слышал что-нибудь?",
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
    internal: "Ты знаешь, что означает RACHE?",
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
    internal: "Что ты делал, когда увидел тело?",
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
    internal: "Где ты был в тот вечер, прежде чем оказаться у дома?",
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
    internal: "Кто может подтвердить твой рассказ?",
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
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Когда ты впервые услышал имя Дреббера?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Когда ты впервые услышал имя Дреббера?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Когда ты впервые услышал имя Дреббера?";
      return "Когда ты впервые услышал имя Дреббера?";
    },
    options: [
      {
        label: "Впервые слышу",
        spoken: "Впервые слышу это имя.",
        inner: "Оно звучит знакомо. Но откуда?",
        effects: { truth: 1, player: { criminal: 1 } }
      },
      {
        label: "Слышал раньше",
        spoken: "Слышал. Но не знал, что он здесь.",
        inner: "Ты знал больше, чем говоришь.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Имя было на письме",
        spoken: "Я видел это имя на письме.",
        inner: "Письмо не давало покоя.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
  
  // ХОД 17 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Ты знал Дреббера до той ночи?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Ты знал Дреббера до той ночи?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Ты знал Дреббера до той ночи?";
      return "Ты знал Дреббера до той ночи?";
    },
    options: [
      {
        label: "Нет, никогда",
        spoken: "Нет. Я его не знал.",
        inner: "Лицо всё же показалось знакомым.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Встречались однажды",
        spoken: "Встречались. Давно.",
        inner: "Он мог не помнить тебя.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я знал его имя",
        spoken: "Имя я знал. Не более.",
        inner: "Имя было частью старой истории.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { avenger: 1 } }
      }
    ]
  },
  
  // ХОД 18 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "avenger") return "Не заставляй меня повторять. " + "В доме мог быть кто-то ещё?";
      if (role === "puppeteer") return "Ответь внимательно. " + "В доме мог быть кто-то ещё?";
      if (role === "entity") return "Ты уже знаешь, о чём я спрошу. " + "В доме мог быть кто-то ещё?";
      return "В доме мог быть кто-то ещё?";
    },
    options: [
      {
        label: "Я был один",
        spoken: "Я никого не видел.",
        inner: "Но дверь могла открыться раньше.",
        effects: { truth: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      },
      {
        label: "Кто-то вышел передо мной",
        spoken: "Кто-то вышел. Я видел только спину.",
        inner: "Шаги растворились на улице.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "В доме могли быть другие",
        spoken: "Могли. Я не проверял все комнаты.",
        inner: "Ты слышал больше одного голоса?",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      }
    ]
  },
  
  // ХОД 19 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Ты помнишь запах в комнате?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Ты помнишь запах в комнате?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Ты помнишь запах в комнате?";
      return "Ты помнишь запах в комнате?";
    },
    options: [
      {
        label: "Пыль и сырость",
        spoken: "Пыль. Сырость. Больше ничего.",
        inner: "И ещё что-то сладкое.",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Металл и что-то сладкое",
        spoken: "Металл. И что-то сладкое.",
        inner: "Запах остался в памяти.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Не помню",
        spoken: "Не помню. Там было слишком темно.",
        inner: "Запах вернулся позже.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 20 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "avenger") return "Не заставляй меня повторять. " + "Как ты понял, что человек на полу мёртв?";
      if (role === "puppeteer") return "Ответь внимательно. " + "Как ты понял, что человек на полу мёртв?";
      if (role === "entity") return "Ты уже знаешь, о чём я спрошу. " + "Как ты понял, что человек на полу мёртв?";
      return "Как ты понял, что человек на полу мёртв?";
    },
    options: [
      {
        label: "Он не двигался",
        spoken: "Он лежал неподвижно. Я не подошёл.",
        inner: "Ты не проверил дыхание.",
        effects: { truth: 1, player: { criminal: 1 } }
      },
      {
        label: "Я коснулся его руки",
        spoken: "Я коснулся руки. Она была холодной.",
        inner: "Ты отдёрнул пальцы.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Мне сказали",
        spoken: "Мне сказали, что он мёртв.",
        inner: "Кто именно?",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
    // ХОД 21 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Ты видел, как он вошёл в дом?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Ты видел, как он вошёл в дом?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Ты видел, как он вошёл в дом?";
      return "Ты видел, как он вошёл в дом?";
    },
    options: [
      {
        label: "Нет",
        spoken: "Нет. Я пришёл позже.",
        inner: "Ты видел следы, не человека.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { puppeteer: 1 } }
      },
      {
        label: "Видел издалека",
        spoken: "Видел силуэт у двери.",
        inner: "Ты не разглядел лица.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Он уже был внутри",
        spoken: "Когда я пришёл, он уже был там.",
        inner: "Дверь не была заперта.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },

  // ХОД 22 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Что он сказал перед смертью?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Что он сказал перед смертью?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Что он сказал перед смертью?";
      return "Что он сказал перед смертью?";
    },
    options: [
      {
        label: "Я ничего не слышал",
        spoken: "Ничего. Ни слова.",
        inner: "Тишина была слишком полной.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Он просил воды",
        spoken: "Он просил воды.",
        inner: "Ты запомнил голос.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я слышал только шаги",
        spoken: "Только шаги. Потом всё стихло.",
        inner: "Шаги были чужими.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },

  // ХОД 23 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Ты знаешь, почему он оказался здесь?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Ты знаешь, почему он оказался здесь?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Ты знаешь, почему он оказался здесь?";
      return "Ты знаешь, почему он оказался здесь?";
    },
    options: [
      {
        label: "Он ждал кого-то",
        spoken: "Он кого-то ждал.",
        inner: "Но не тебя ли?",
        effects: { truth: 1, player: { accomplice: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Его заманили",
        spoken: "Его заманили туда.",
        inner: "Ты не знаешь, кто назначил встречу.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я не знаю",
        spoken: "Я не знаю. Дом был пуст.",
        inner: "Пустота не объясняет встречи.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },

  // ХОД 24 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "avenger") return "Не заставляй меня повторять. " + "Кто оставил надпись на стене?";
      if (role === "puppeteer") return "Ответь внимательно. " + "Кто оставил надпись на стене?";
      if (role === "entity") return "Ты уже знаешь, о чём я спрошу. " + "Кто оставил надпись на стене?";
      return "Кто оставил надпись на стене?";
    },
    options: [
      {
        label: "Я не видел",
        spoken: "Я не видел, кто писал.",
        inner: "Ты смотрел на стену слишком долго.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Это сделал человек до меня",
        spoken: "Надпись была уже там.",
        inner: "Кровь ещё не высохла.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я знаю, но не скажу",
        spoken: "Я знаю. Но не назову его.",
        inner: "Имя тяжело произнести.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { avenger: 1 } }
      }
    ]
  },

  // ХОД 25 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Почему ты не позвал на помощь?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Почему ты не позвал на помощь?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Почему ты не позвал на помощь?";
      return "Почему ты не позвал на помощь?";
    },
    options: [
      {
        label: "Я испугался",
        spoken: "Испугался. И ушёл.",
        inner: "Страх был сильнее любопытства.",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Не хотел вмешиваться",
        spoken: "Я не хотел вмешиваться.",
        inner: "Но ты уже был частью этого.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я собирался позвать",
        spoken: "Собирался. Но не успел.",
        inner: "Кто-то опередил тебя.",
        effects: { silence: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      }
    ]
  },

  // ХОД 26 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Что связывает флаконы с тем, что произошло?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Что связывает флаконы с тем, что произошло?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Что связывает флаконы с тем, что произошло?";
      return "Что связывает флаконы с тем, что произошло?";
    },
    options: [
      {
        label: "Я не знаю",
        spoken: "Не знаю, как они связаны.",
        inner: "Стекло было холодным.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Один был пуст",
        spoken: "Один флакон был пуст. Другой — нет.",
        inner: "Ты помнишь, какой именно.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Они были приготовлены заранее",
        spoken: "Их приготовили заранее.",
        inner: "Для кого?",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },

  // ХОД 27 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "avenger") return "Не заставляй меня повторять. " + "Откуда ты знаешь, что один флакон опасен?";
      if (role === "puppeteer") return "Ответь внимательно. " + "Откуда ты знаешь, что один флакон опасен?";
      if (role === "entity") return "Ты уже знаешь, о чём я спрошу. " + "Откуда ты знаешь, что один флакон опасен?";
      return "Откуда ты знаешь, что один флакон опасен?";
    },
    options: [
      {
        label: "По надписи",
        spoken: "Я догадался по надписи.",
        inner: "Но надпись не объясняет яд.",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "По словам другого человека",
        spoken: "Мне сказал человек, который был там.",
        inner: "Ты не назвал его.",
        effects: { lie: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я не уверен",
        spoken: "Я не уверен. Это только догадка.",
        inner: "Догадки иногда опаснее фактов.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },

  // ХОД 28 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Кто мог ждать Дреббера в пустом доме?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Кто мог ждать Дреббера в пустом доме?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Кто мог ждать Дреббера в пустом доме?";
      return "Кто мог ждать Дреббера в пустом доме?";
    },
    options: [
      {
        label: "Человек из прошлого",
        spoken: "Человек, который давно его знал.",
        inner: "Ты помнишь его лицо?",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Тот, кто назначил встречу",
        spoken: "Тот, кто позвал его сюда.",
        inner: "Встреча не была случайной.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Никто",
        spoken: "Никто. Он пришёл сам.",
        inner: "Тогда зачем пустой дом?",
        effects: { silence: 1, player: { falseLead: 1 } }
      }
    ]
  },

  // ХОД 29 — зависит от роли игрока
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Почему ты не назвал это имя раньше?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Почему ты не назвал это имя раньше?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Почему ты не назвал это имя раньше?";
      return "Почему ты не назвал это имя раньше?";
    },
    options: [
      {
        label: "Я боялся",
        spoken: "Я боялся назвать его.",
        inner: "Страх не исчез.",
        effects: { truth: 1, player: { accomplice: 1 } }
      },
      {
        label: "Я не был уверен",
        spoken: "Я не был уверен, что это он.",
        inner: "Теперь сомнений меньше.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Ты не спрашивал",
        spoken: "Ты не спрашивал.",
        inner: "Удобное оправдание.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },

  // ХОД 30 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "avenger") return "Не заставляй меня повторять. " + "Ты хочешь, чтобы я поверил твоим показаниям?";
      if (role === "puppeteer") return "Ответь внимательно. " + "Ты хочешь, чтобы я поверил твоим показаниям?";
      if (role === "entity") return "Ты уже знаешь, о чём я спрошу. " + "Ты хочешь, чтобы я поверил твоим показаниям?";
      return "Ты хочешь, чтобы я поверил твоим показаниям?";
    },
    options: [
      {
        label: "Да",
        spoken: "Да. Иначе зачем говорить?",
        inner: "Ты всё ещё ждёшь доверия.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Нет",
        spoken: "Нет. Верь или не верь.",
        inner: "Но тебе важно, что я решу.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Я хочу, чтобы ты проверил",
        spoken: "Проверь всё сам.",
        inner: "Проверка может открыть лишнее.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },

  // ХОД 31 — зависит от роли допрашивающего
  {
    internal: () => {
      const role = getDominantRole(state.interrogator);
      if (role === "avenger") return "Не заставляй меня повторять. " + "Что в твоём рассказе я ещё не проверил?";
      if (role === "puppeteer") return "Ответь внимательно. " + "Что в твоём рассказе я ещё не проверил?";
      if (role === "entity") return "Ты уже знаешь, о чём я спрошу. " + "Что в твоём рассказе я ещё не проверил?";
      return "Что в твоём рассказе я ещё не проверил?";
    },
    options: [
      {
        label: "Мой маршрут",
        spoken: "Мой путь к дому.",
        inner: "Ты не рассказал о последней улице.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Флаконы",
        spoken: "Откуда взялись флаконы.",
        inner: "Один из них был не на своём месте.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Мои слова о времени",
        spoken: "Время. Я мог ошибиться.",
        inner: "Ты ошибся не случайно?",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },

  // ХОД 32 — перекрёстный (зависит от обеих ролей)
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Какую деталь ты скрываешь от меня?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Какую деталь ты скрываешь от меня?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Какую деталь ты скрываешь от меня?";
      return "Какую деталь ты скрываешь от меня?";
    },
    options: [
      {
        label: "Имя",
        spoken: "Имя. Я не сказал его.",
        inner: "Оно всё ещё стоит между нами.",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Я видел больше",
        spoken: "Я видел больше, чем сказал.",
        inner: "Но не всё понял.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Ничего",
        spoken: "Ничего. Я рассказал всё.",
        inner: "Слишком уверенно.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },

  // ХОД 33 — перекрёстный
  {
    internal: () => {
      const role = getDominantRole(state.player);
      if (role === "criminal") return "Ты говоришь так, будто знаешь больше, чем сказал. " + "Если я назову имя, ты узнаешь его?";
      if (role === "accomplice") return "Ты осторожен с деталями. " + "Если я назову имя, ты узнаешь его?";
      if (role === "witness") return "Ты описываешь то, что видел. " + "Если я назову имя, ты узнаешь его?";
      return "Если я назову имя, ты узнаешь его?";
    },
    options: [
      {
        label: "Назови",
        spoken: "Назови. Я отвечу.",
        inner: "Ты готов услышать его?",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Не сейчас",
        spoken: "Не сейчас. Я не уверен.",
        inner: "Ты боишься, что узнаешь.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Я уже знаю",
        spoken: "Я знаю, какое имя ты хочешь назвать.",
        inner: "Но не произнесу его первым.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { avenger: 1 } }
      }
    ]
  },

  // ХОД 34 — финальный
  {
    internal: "Ты всё сказал. Есть ли у тебя последнее слово?",
    options: [
      {
        label: "Я рассказал всё",
        spoken: "Я рассказал всё, что мог.",
        inner: "Осталось только ждать решения.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Я скрыл часть правды",
        spoken: "Я скрыл часть правды. Но не из страха.",
        inner: "Ты не уверен, что это оправдание.",
        effects: { truth: 1, player: { accomplice: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "У меня нет слов",
        spoken: "У меня больше нет слов.",
        inner: "Молчание не отменяет случившегося.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  }
];

