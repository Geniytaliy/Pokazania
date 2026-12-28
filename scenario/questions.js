// ===== ВОПРОСЫ (34 хода) =====
const questions = [
    // ХОД 1
  {
    internal: "Говори. Ты был в том доме — или только видел его с улицы?",
    memory: "assets/memory-01.jpg",
    options: [
      {
        label: "Стоял у входа",
        spoken: "Я стоял у входа. Внутри было темно.",
        inner: "Ты не уверен, что дверь была закрыта.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Был внутри",
        spoken: "Я вошёл. Но не сразу.",
        inner: "Пол под ногами был мокрым.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Узнал дом позже",
        spoken: "Я узнал дом только потом.",
        inner: "Теперь улица не выходит из головы.",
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
        label: "Да, буквы были красными",
        spoken: "Да. Буквы были красными.",
        inner: "Ты помнишь не только цвет.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Видел стену издалека",
        spoken: "Я видел стену, но не разбирал букв.",
        inner: "Расстояние не мешало видеть кровь.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Мне рассказали",
        spoken: "Мне рассказали о надписи.",
        inner: "Ты слышал это слово раньше.",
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
        spoken: "Я искал человека.",
        inner: "Имя ещё не готово сорваться с языка.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Проходил мимо",
        spoken: "Я шёл по улице и остановился.",
        inner: "Почему именно у этого дома?",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Меня направили",
        spoken: "Мне сказали прийти сюда.",
        inner: "Ты не назвал того, кто это сказал.",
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
        label: "Лицо знакомо",
        spoken: "Лицо показалось знакомым.",
        inner: "Но откуда?",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Не разглядел",
        spoken: "Я не подошёл достаточно близко.",
        inner: "Ты помнишь положение его рук.",
        effects: { lie: 1, player: { witness: 1 } }
      },
      {
        label: "Мне назвали имя",
        spoken: "Имя мне назвали уже после.",
        inner: "Ты повторяешь его про себя.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 5
  {
    internal: "Ты вошёл туда один?",
    options: [
      {
        label: "Один",
        spoken: "Я вошёл один.",
        inner: "Но кто-то мог быть там раньше.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Кто-то был впереди",
        spoken: "Я видел, как кто-то вошёл раньше.",
        inner: "Лица ты не разглядел.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Не могу сказать",
        spoken: "Я не видел, кто был рядом.",
        inner: "В темноте шаги легко спутать.",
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
        label: "Один держал",
        spoken: "Один из них я держал в руках.",
        inner: "Стекло было холодным.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { entity: 1 } }
      },
      {
        label: "Видел издалека",
        spoken: "Я видел их на столе.",
        inner: "Ты не заметил содержимого.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Мне о них сказали",
        spoken: "Мне рассказали о флаконах.",
        inner: "Ты хочешь знать, кто их принёс.",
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
        label: "Старая рана",
        spoken: "Это старая рана.",
        inner: "Ты не помнишь, когда она появилась.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Не хочу говорить",
        spoken: "Не хочу об этом говорить.",
        inner: "Шрам не объясняет эту ночь.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Не знаю",
        spoken: "Не помню, откуда он.",
        inner: "Это не улика.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
  
  // ХОД 9
  {
    internal: "Кто знал, что ты окажешься у этого дома?",
    options: [
      {
        label: "Никто",
        spoken: "Никому не говорил.",
        inner: "Но кто-то мог догадаться.",
        effects: { truth: 1, player: { accomplice: 1 } }
      },
      {
        label: "Меня ждали",
        spoken: "Кто-то ждал, что я приду.",
        inner: "Ты не знаешь, кто именно.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Не уверен",
        spoken: "Я не знаю, кто мог знать.",
        inner: "Ты вспоминаешь разговор перед выходом.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },
  
  // ХОД 10
  {
    internal: "Если бы ты снова оказался у порога, вошёл бы?",
    options: [
      {
        label: "Да",
        spoken: "Да. Я бы вошёл, чтобы узнать, что случилось.",
        inner: "Но знание не всегда приносит облегчение.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Нет",
        spoken: "Нет. Я бы остался на улице.",
        inner: "Ты всё равно услышал бы шум.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Не знаю",
        spoken: "Не знаю. Теперь всё иначе.",
        inner: "Воспоминание меняет выбор.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
    // ХОД 11
  {
    internal: "Перед тем как войти, ты слышал что-нибудь?",
    options: [
      {
        label: "Шаги",
        spoken: "Я слышал шаги.",
        inner: "Они удалялись или приближались?",
        effects: { truth: 1, player: { witness: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Голос",
        spoken: "Мне послышался голос.",
        inner: "Ты не разобрал слов.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Тишина",
        spoken: "Там было тихо.",
        inner: "Тишина могла быть обманчивой.",
        effects: { silence: 1, player: { accomplice: 1 }, interrogator: { puppeteer: 1 } }
      }
    ]
  },
  
  // ХОД 12
  {
    internal: "Ты знаешь, что означает RACHE?",
    options: [
      {
        label: "Не знаю",
        spoken: "Нет. Я не знаю этого слова.",
        inner: "Оно звучит чуждо.",
        effects: { truth: 1, player: { witness: 1 } }
      },
      {
        label: "Похоже на имя",
        spoken: "Я подумал, что это имя.",
        inner: "Но буквы складываются иначе.",
        effects: { lie: 1, player: { falseLead: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Слышал раньше",
        spoken: "Я слышал его раньше.",
        inner: "Ты не помнишь, где.",
        effects: { silence: 1, player: { accomplice: 1 } }
      }
    ]
  },
  
  // ХОД 13
  {
    internal: "Что ты делал, когда увидел тело?",
    options: [
      {
        label: "Остановился",
        spoken: "Я остановился у порога.",
        inner: "Ноги не слушались.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { investigator: 1 } }
      },
      {
        label: "Подошёл ближе",
        spoken: "Я подошёл ближе.",
        inner: "Ты не хотел смотреть.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Позвал",
        spoken: "Я позвал, но никто не ответил.",
        inner: "Голос прозвучал чужим.",
        effects: { silence: 1, player: { witness: 1 }, interrogator: { entity: 1 } }
      }
    ]
  },
  
  // ХОД 14
  {
    internal: "Где ты был в тот вечер, прежде чем оказаться у дома?",
    options: [
      {
        label: "Ждал",
        spoken: "Я ждал недалеко от дома.",
        inner: "Ты смотрел на окна.",
        effects: { truth: 1, player: { accomplice: 1 } }
      },
      {
        label: "Был в другом месте",
        spoken: "Я был в другом конце города.",
        inner: "Маршрут можно проверить.",
        effects: { lie: 1, player: { falseLead: 1 }, interrogator: { puppeteer: 1 } }
      },
      {
        label: "Шёл по улице",
        spoken: "Я шёл по улице.",
        inner: "Ты не запомнил время.",
        effects: { silence: 1, player: { witness: 1 } }
      }
    ]
  },
  
  // ХОД 15
  {
    internal: "Кто может подтвердить твой рассказ?",
    options: [
      {
        label: "Никто",
        spoken: "Никто не может подтвердить.",
        inner: "Ты был один.",
        effects: { truth: 1, player: { criminal: 1 }, interrogator: { avenger: 1 } }
      },
      {
        label: "Меня видели",
        spoken: "Меня видели. Но я не знаю, запомнили ли.",
        inner: "Лица прохожих расплываются.",
        effects: { lie: 1, player: { falseLead: 1 } }
      },
      {
        label: "Можно проверить",
        spoken: "Проверьте мой маршрут.",
        inner: "Ты надеешься, что следы сохранились.",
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
,

  // ХОД 35
  {
    "internal": "Откуда тебе известно имя человека, которого ждал Дреббер?",
    "options": [
      {
        "label": "Из письма",
        "spoken": "Имя было в письме. Оно оказалось важнее адреса.",
        "inner": "Ты не сказал, кто написал письмо.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Из прошлого",
        "spoken": "Это имя я знал задолго до той ночи.",
        "inner": "Прошлое не осталось в прошлом.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      },
      {
        "label": "Мне его назвали",
        "spoken": "Мне назвали имя уже после того, как всё случилось.",
        "inner": "Ты пытаешься вспомнить голос.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      }
    ]
  },

  // ХОД 36
  {
    "internal": "Что связывало Дреббера с человеком, который его искал?",
    "options": [
      {
        "label": "Старый долг",
        "spoken": "У него был долг. Но не денежный.",
        "inner": "Некоторые долги нельзя выплатить.",
        "effects": {
          "player": {
            "criminal": 1
          }
        }
      },
      {
        "label": "Общее прошлое",
        "spoken": "Они знали друг друга давно.",
        "inner": "Годы не стёрли эту связь.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Я не знаю",
        "spoken": "Я не знаю, что между ними было.",
        "inner": "Но ты знаешь, что это не случайная встреча.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      }
    ]
  },

  // ХОД 37
  {
    "internal": "Почему человек мог ждать этой встречи столько лет?",
    "options": [
      {
        "label": "Он потерял кого-то",
        "spoken": "Он потерял человека, которого любил.",
        "inner": "Ты не произносишь имя.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Он хотел возмездия",
        "spoken": "Он хотел, чтобы Дреббер вспомнил.",
        "inner": "Воспоминание тоже может быть наказанием.",
        "effects": {
          "player": {
            "criminal": 1
          }
        }
      },
      {
        "label": "Он искал объяснения",
        "spoken": "Может быть, он хотел услышать ответ.",
        "inner": "Не всякий ответ можно простить.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      }
    ]
  },

  // ХОД 38
  {
    "internal": "Ты слышал имя Люси Ферье?",
    "options": [
      {
        "label": "Да",
        "spoken": "Да. Люси Ферье.",
        "inner": "Имя осталось в памяти.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Только теперь",
        "spoken": "Только теперь. Я не знал её.",
        "inner": "Но история вокруг неё уже складывается.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      },
      {
        "label": "Это она связала их",
        "spoken": "Это имя связывает их сильнее, чем Дреббер думал.",
        "inner": "Ты не знаешь всего.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      }
    ]
  },

  // ХОД 39
  {
    "internal": "Что стало с ней?",
    "options": [
      {
        "label": "Она умерла",
        "spoken": "Она умерла. И кто-то так и не смог с этим смириться.",
        "inner": "Ты представляешь, сколько лет он носил эту память.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Её лишили выбора",
        "spoken": "Её судьбу решили другие.",
        "inner": "Это не отменяет того, что произошло позже.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      },
      {
        "label": "Я знаю не всё",
        "spoken": "Я знаю лишь часть истории.",
        "inner": "Не стоит заполнять пробелы выдумкой.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      }
    ]
  },

  // ХОД 40
  {
    "internal": "Ты видел кольцо?",
    "options": [
      {
        "label": "Да",
        "spoken": "Да. Маленькое кольцо.",
        "inner": "Чья-то память помещается в ладони.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Мне о нём рассказали",
        "spoken": "Мне рассказали, что его берегли много лет.",
        "inner": "Ты не видел его сам.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      },
      {
        "label": "Оно принадлежало Люси",
        "spoken": "Оно принадлежало Люси.",
        "inner": "Ты не спрашиваешь, почему его хранили.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      }
    ]
  },

  // ХОД 41
  {
    "internal": "Почему преступник не нанёс удар, а предложил Дребберу выбор?",
    "options": [
      {
        "label": "Он хотел справедливости",
        "spoken": "Он хотел, чтобы Дреббер сам выбрал.",
        "inner": "Но справедливость и месть — не одно и то же.",
        "effects": {
          "player": {
            "criminal": 1
          }
        }
      },
      {
        "label": "Он хотел повторить прошлое",
        "spoken": "Он хотел, чтобы Дреббер почувствовал страх.",
        "inner": "Страх не возвращает погибших.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      },
      {
        "label": "Я могу только предполагать",
        "spoken": "Я не знаю. Но два флакона были не случайны.",
        "inner": "Ты отличаешь улику от догадки.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      }
    ]
  },

  // ХОД 42
  {
    "internal": "Что, по-твоему, означало RACHE?",
    "options": [
      {
        "label": "Месть",
        "spoken": "Месть. Немецкое слово.",
        "inner": "Теперь буквы читаются иначе.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Ложный след",
        "spoken": "Возможно, это был след, который должны были понять неверно.",
        "inner": "Ты не знаешь намерения наверняка.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      },
      {
        "label": "Послание",
        "spoken": "Послание тому, кто умеет читать.",
        "inner": "Ты думаешь о человеке, оставившем его.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      }
    ]
  },

  // ХОД 43
  {
    "internal": "Откуда взялась кровь на стене, если на теле Дреббера не было раны?",
    "options": [
      {
        "label": "У другого человека шла кровь носом",
        "spoken": "У человека, который был рядом, пошла кровь носом.",
        "inner": "Ты не видел этого сам.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Он поранился",
        "spoken": "Он мог пораниться. Я не знаю чем.",
        "inner": "Предположение не равно факту.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      },
      {
        "label": "Это была его кровь",
        "spoken": "Это была кровь того, кто писал.",
        "inner": "Ты знаешь, что он не остался невредим.",
        "effects": {
          "player": {
            "criminal": 1
          }
        }
      }
    ]
  },

  // ХОД 44
  {
    "internal": "Кто мог привезти Дреббера к дому?",
    "options": [
      {
        "label": "Извозчик",
        "spoken": "Извозчик. Дреббер сел в экипаж.",
        "inner": "Ты вспоминаешь колёса на мокрой улице.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Человек, которого он знал",
        "spoken": "Кто-то, кому он доверял достаточно, чтобы поехать.",
        "inner": "Но доверие могло быть ошибкой.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      },
      {
        "label": "Не знаю",
        "spoken": "Не знаю. Я не видел, как он приехал.",
        "inner": "Ты не станешь утверждать лишнего.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      }
    ]
  },

  // ХОД 45
  {
    internal: () => { const p = getDominantRole(state.player); if (state.lie >= 3) return "Ты уже несколько раз отрицал знакомство. Почему имя Джефферсона Хоупа кажется тебе знакомым?"; if (p === "witness" || state.silence >= 3) return "Ты уклонялся от прямых ответов. Имя Джефферсона Хоупа ничего тебе не говорит?"; return "Ты знаешь имя Джефферсона Хоупа?"; },
    "options": [
      {
        "label": "Да",
        "spoken": "Да. Джефферсон Хоуп.",
        "inner": "Имя наконец прозвучало.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Я слышал его",
        "spoken": "Слышал. Но не знал, что он связан с этим делом.",
        "inner": "Теперь многое становится понятнее.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      },
      {
        "label": "Я знаю, зачем он приехал",
        "spoken": "Я знаю, зачем он приехал в Лондон.",
        "inner": "Ты не уверен, что понимаешь его до конца.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      }
    ]
  },

  // ХОД 46
  {
    "internal": "Что произошло с Джозефом Стенгерсоном?",
    "options": [
      {
        "label": "Его нашли в гостинице",
        "spoken": "Его нашли мёртвым в комнате гостиницы.",
        "inner": "Ты представляешь закрытую дверь и пустую лестницу.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Хоуп настиг и его",
        "spoken": "Хоуп настиг и Стенгерсона.",
        "inner": "Прошлое не отпустило никого.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      },
      {
        "label": "Я знаю только слухи",
        "spoken": "Я слышал, что он погиб в гостинице.",
        "inner": "Ты не был там.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      }
    ]
  },

  // ХОД 47
  {
    "internal": "Как закончилась погоня за Хоупом?",
    "options": [
      {
        "label": "Его нашли",
        "spoken": "Его нашли. Он работал извозчиком.",
        "inner": "Лондон оказался не таким большим, как казалось.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Он сам рассказал",
        "spoken": "Он рассказал, почему приехал и что сделал.",
        "inner": "В его рассказе не было раскаяния за саму месть.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      },
      {
        "label": "Он умер до суда",
        "spoken": "Он умер, не дождавшись суда.",
        "inner": "Последнее слово осталось за его рассказом.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      }
    ]
  },

  // ХОД 48
  {
    "internal": "Кто ты для этой истории?",
    "options": [
      {
        "label": "Свидетель",
        "spoken": "Я видел часть событий. Только часть.",
        "inner": "Ты не знаешь, поверят ли тебе.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Человек, который знал",
        "spoken": "Я знал людей, о которых вы спрашиваете.",
        "inner": "Знание не делает тебя виновным.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      },
      {
        "label": "Случайный человек",
        "spoken": "Я оказался рядом. Не больше.",
        "inner": "Но случайность тоже требует проверки.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      }
    ]
  },

  // ХОД 49
  {
    "internal": "А кто, по-твоему, задаёт тебе вопросы?",
    "options": [
      {
        "label": "Тот, кто ищет истину",
        "spoken": "Тот, кто хочет понять, что произошло.",
        "inner": "Ты слышишь в голосе усталость.",
        "effects": {
          "interrogator": {
            "investigator": 1
          }
        }
      },
      {
        "label": "Тот, кто хочет наказать",
        "spoken": "Тот, кому нужен не ответ, а приговор.",
        "inner": "Ты замечаешь, как меняется тишина.",
        "effects": {
          "interrogator": {
            "avenger": 1
          }
        }
      },
      {
        "label": "Тот, кто знает слишком много",
        "spoken": "Тот, кто заранее знает половину ответов.",
        "inner": "Ты не понимаешь, зачем тогда допрос.",
        "effects": {
          "interrogator": {
            "puppeteer": 1
          }
        }
      }
    ]
  },

  // ХОД 50
  {
    "internal": "Последний вопрос. Дреббер и Стенгерсон мертвы. Хоуп искал мести за Люси. Что остаётся после этого?",
    "options": [
      {
        "label": "Правда",
        "spoken": "Остаётся правда. И люди, которым с ней жить.",
        "inner": "Ты ждёшь, что дверь откроется.",
        "effects": {
          "player": {
            "witness": 1
          }
        }
      },
      {
        "label": "Последствия",
        "spoken": "Последствия. Месть не вернула Люси.",
        "inner": "Ты не находишь оправдания всему.",
        "effects": {
          "player": {
            "accomplice": 1
          }
        }
      },
      {
        "label": "Молчание",
        "spoken": "Молчание. Иногда это единственное, что остаётся.",
        "inner": "Но история уже рассказана.",
        "effects": {
          "player": {
            "falseLead": 1
          }
        }
      }
    ]
  }
];

// Расширенные реплики ключевых точек: [ход, [варианты]].
const actOneExpandedResponses = [
  [
    0,
    [
      [
        "Стоял у входа",
        "Я стоял у входа. На улице было сыро, а окна оставались тёмными. Я не знал, есть ли кто-нибудь внутри. Дверь была ближе, чем свет фонаря, и я не решился её открыть.",
        "Ты помнишь не дверь, а расстояние до неё. Словно стоял и считал шаги, которых так и не сделал."
      ],
      [
        "Был внутри",
        "Я вошёл. Но не сразу. Сначала прислушался: дом казался пустым, хотя тишина в нём была неестественной. Потом дверь уступила, и я увидел полосу света дальше по коридору.",
        "Ты умалчиваешь, сколько времени стоял в прихожей. И что именно заставило тебя пройти дальше."
      ],
      [
        "Узнал дом позже",
        "Я узнал дом только потом. Когда мне назвали улицу и описали окна. В тот вечер я не думал, что смогу отличить его от соседних домов.",
        "Ты помнишь форму двери. Но описание двери не доказывает, что ты был там."
      ]
    ]
  ],
  [
    15,
    [
      [
        "Впервые слышу",
        "Впервые слышу это имя. Если я и встречал его раньше, оно ничего мне не говорило. Я бы запомнил человека, которого теперь называют убитым.",
        "Ты пытаешься вспомнить лицо, а не имя. Это не одно и то же."
      ],
      [
        "Слышал раньше",
        "Слышал. Но не знал, что он здесь. Имя произносили так, будто человек давно исчез из чьей-то жизни. Я не спрашивал, где его искать.",
        "Ты помнишь паузу после имени. Тот, кто его произнёс, будто ждал твоей реакции."
      ],
      [
        "Имя было на письме",
        "Я видел это имя на письме. Оно лежало среди других бумаг, без объяснений. Я прочёл только имя; адрес и подпись остались скрыты.",
        "Ты видел больше, чем готов признать. Но память о бумаге не говорит, кому она принадлежала."
      ]
    ]
  ],
  [
    24,
    [
      [
        "Я испугался",
        "Я испугался. Не тела — того, что кто-то мог вернуться и застать меня там. Я слушал улицу, пока не убедился, что за дверью никого нет.",
        "Страх объясняет бегство. Но не объясняет, почему ты не позвал на помощь."
      ],
      [
        "Не хотел вмешиваться",
        "Я не хотел вмешиваться. Кто-то уже решил, что случится в этом доме. Я не знал, кто именно, и не хотел стать следующим человеком в его рассказе.",
        "Ты говоришь о решении другого человека. Откуда уверенность, что смерть не была случайностью?"
      ],
      [
        "Я собирался позвать",
        "Я собирался позвать на помощь. Даже повернулся к двери. Но потом понял, что не знаю, кого звать и что сказать. Я ушёл, прежде чем кто-нибудь услышал меня.",
        "Ты помнишь движение к двери. Но не помнишь, чтобы действительно произнёс хоть слово."
      ]
    ]
  ],
  [
    34,
    [
      [
        "Из письма",
        "Имя было в письме. Оно оказалось важнее адреса. Бумага была сложена так, чтобы никто не увидел остальных строк. Я запомнил только то, что оказалось на виду.",
        "Ты не знаешь, кто написал письмо. И не знаешь, было ли оно предназначено тебе."
      ],
      [
        "Из прошлого",
        "Это имя я знал задолго до той ночи. Оно всплывало всякий раз, когда разговор заходил о людях, которых больше не было рядом. Тогда я не связывал его с домом.",
        "Ты вспоминаешь чужие разговоры. Они могут объяснить имя, но не твоё присутствие на Брикстон-роуд."
      ],
      [
        "Мне его назвали",
        "Мне назвали имя уже после того, как всё случилось. Я спросил, кто лежал на полу. Ответ прозвучал не сразу, будто собеседник решал, можно ли мне его знать.",
        "Ты запомнил не лицо и не имя, а колебание человека, который отвечал."
      ]
    ]
  ],
  [
    42,
    [
      [
        "У другого человека шла кровь носом",
        "У человека, который был рядом, пошла кровь носом. Он говорил сбивчиво и то и дело прижимал руку к лицу. Я не видел, что произошло раньше.",
        "Ты помнишь руку у лица. Это может объяснить кровь, но не доказывает, кто написал слово."
      ],
      [
        "Он поранился",
        "Он мог пораниться. Я не знаю чем. В доме хватало острых краёв и разбитого стекла. Я не видел саму рану, только то, что он старался её скрыть.",
        "Ты отличаешь догадку от воспоминания. Следователь может не захотеть услышать разницу."
      ],
      [
        "Это была его кровь",
        "Это была кровь того, кто писал. Он остановился перед стеной, и рука у него дрожала. Я не видел, как появились буквы, но слышал, что он оставил их намеренно.",
        "Ты опираешься на чужие слова. Человек, рассказавший тебе это, мог сам ошибаться."
      ]
    ]
  ]
];
for (const [index, responses] of actOneExpandedResponses) {
  for (let optionIndex = 0; optionIndex < responses.length; optionIndex++) {
    const [label, spoken, inner] = responses[optionIndex];
    Object.assign(questions[index].options[optionIndex], { label, spoken, inner });
  }
}

// Связи показаний: номера ходов и индексы ответов начинаются с нуля.
const actOneContinuity = [
  {
    "from": 0,
    "to": 12,
    "answers": [
      0,
      2
    ],
    "targets": [
      1
    ],
    "text": "Ты не говорил, что подошёл к телу. Когда успел оказаться достаточно близко, чтобы его осмотреть?"
  },
  {
    "from": 6,
    "to": 25,
    "answers": [
      2
    ],
    "targets": [
      1,
      2
    ],
    "text": "О флаконах тебе рассказали. Кто сообщил, что один был пуст или что их приготовили заранее? Это его слова, не твои наблюдения."
  },
  {
    "from": 15,
    "to": 34,
    "answers": [
      0
    ],
    "targets": [
      1
    ],
    "text": "Ты впервые слышал имя. Теперь говоришь, что знал его задолго до той ночи. Какое показание ты оставляешь в протоколе?"
  },
  {
    "from": 19,
    "to": 42,
    "answers": [
      2
    ],
    "targets": [
      0,
      1
    ],
    "text": "О смерти тебе сообщили. Кто рассказал и о крови? Ты не обязан принимать чужую версию за собственное воспоминание."
  },
  {
    "from": 37,
    "to": 39,
    "answers": [
      1
    ],
    "targets": [
      0,
      2
    ],
    "text": "Раньше имя Люси было для тебя новым. Теперь ты знаешь о её кольце. Кто успел рассказать тебе о нём?"
  },
  {
    "from": 5,
    "to": 24,
    "answers": [
      0
    ],
    "targets": [
      2
    ],
    "text": "Ты ушёл сразу. Откуда уверенность, что собирался позвать на помощь? Кому ты успел сообщить о находке?"
  },
  {
    "from": 13,
    "to": 30,
    "answers": [
      1
    ],
    "targets": [
      0
    ],
    "text": "Ты говорил, что был в другом конце города. Теперь предлагаешь проверить маршрут. С какого места и в какое время он начинается?"
  },
  {
    "from": 16,
    "to": 28,
    "answers": [
      0
    ],
    "targets": [
      0
    ],
    "text": "Ты отрицал знакомство с Дреббером. Почему тогда считаешь, что его искал человек из прошлого? От кого ты это узнал?"
  },
  {
    "from": 1,
    "to": 26,
    "answers": [
      2
    ],
    "targets": [
      0
    ],
    "text": "О надписи тебе рассказали. Теперь ты выводишь из неё смысл. Кто сообщил тебе само слово и почему ты ему поверил?"
  },
  {
    "from": 21,
    "to": 43,
    "answers": [
      1
    ],
    "targets": [
      0
    ],
    "text": "Ты слышал, как он просил воды. Ты уверен, что это был Дреббер, а не другой человек в доме?"
  },
  {
    "from": 23,
    "to": 41,
    "answers": [
      2
    ],
    "targets": [
      1
    ],
    "text": "Ты отказался назвать человека, написавшего слово. Теперь называешь его посланием. Кому оно адресовано, если ты не хочешь назвать автора?"
  },
  {
    "from": 31,
    "to": 33,
    "answers": [
      0
    ],
    "targets": [
      0
    ],
    "text": "Ты признал, что не сказал имя. Теперь объясни, почему оно связывает Дреббера с человеком, который его искал."
  },
  {
    "from": 38,
    "to": 40,
    "answers": [
      1
    ],
    "targets": [
      1
    ],
    "text": "Ты говорил, что судьбу Люси решили другие. Почему считаешь, что преступник хотел повторить прошлое? Кто рассказал тебе о том времени?"
  },
  {
    "from": 44,
    "to": 46,
    "answers": [
      1
    ],
    "targets": [
      1
    ],
    "text": "Ты слышал имя Хоупа, но не знал о его связи с делом. Когда и от кого узнал о его признании?"
  },
  {
    "from": 45,
    "to": 46,
    "answers": [
      2
    ],
    "targets": [
      0
    ],
    "text": "О Стенгерсоне ты знал лишь по слухам. От кого услышал, что его нашли в гостинице?"
  }
];
