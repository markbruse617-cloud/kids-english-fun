// 小小英文樂園 — 課文資料庫 (lessons.js)
// 未來新增第 5 課、第 6 課時，只要在陣列最下方照格式補上一筆即可。

window.LESSONS = [
  {
    id: 'lesson-1',
    date: '2026/11/28',
    title: 'What Would You Like to Be?',
    subtitle: '小小夢想家（韻文）',
    icon: '🌟',
    defaultCard: 'dream',
    stanzas: [
      {
        title: '第 1 段 · 小廚師',
        emoji: '👨‍🍳',
        lines: [
          { en: "I'll be a cook", zh: '我要當一名廚師' },
          { en: 'without a book.', zh: '不需要看食譜書。' },
          { en: "I'll test my stew", zh: '我會品嚐我的燉菜' },
          { en: 'and take a look.', zh: '再仔細看一看。' }
        ],
        rh: ['cook', 'book', 'look']
      },
      {
        title: '第 2 段 · 遊戲設計師',
        emoji: '🎮',
        lines: [
          { en: "I'll write games", zh: '我要設計遊戲' },
          { en: 'with crazy names.', zh: '取一些酷炫瘋狂的名字。' },
          { en: "It's fantasy.", zh: '這真是太夢幻了。' },
          { en: 'Come play with me!', zh: '快來跟我一起玩！' }
        ],
        rh: ['games', 'names', 'fantasy', 'me']
      },
      {
        title: '第 3 段 · 天文學家',
        emoji: '🔭',
        lines: [
          { en: 'I\'ll ask, "Why?"', zh: '我會問：「為什麼？」' },
          { en: 'when I search the sky.', zh: '當我探索天空的時候。' },
          { en: "I'll find things,", zh: '我會發現許多東西，' },
          { en: "like Saturn's rings.", zh: '像是土星的光環。' }
        ],
        rh: ['Why', 'sky', 'things', 'rings']
      },
      {
        title: '第 4 段 · 小獸醫',
        emoji: '🩺',
        lines: [
          { en: "I'll be a vet", zh: '我要當一名獸醫' },
          { en: 'and help your pet.', zh: '幫忙照顧你的寵物。' },
          { en: "I'll help sick cats,", zh: '我會幫助生病的貓咪，' },
          { en: 'and dogs and bats.', zh: '還有狗狗和蝙蝠。' }
        ],
        rh: ['vet', 'pet', 'cats', 'bats']
      },
      {
        title: '第 5 段 · 漫畫家',
        emoji: '🎨',
        lines: [
          { en: "I'll draw a book.", zh: '我要畫一本書。' },
          { en: 'Come take a look!', zh: '快過來看一看！' },
          { en: 'The bad guys fail', zh: '壞蛋們失敗了' },
          { en: 'and go to jail.', zh: '被關進監獄裡。' }
        ],
        rh: ['book', 'look', 'fail', 'jail']
      },
      {
        title: '第 6 段 · 修車師傅',
        emoji: '🔧',
        lines: [
          { en: "I'll run a shop", zh: '我要開一間店' },
          { en: 'for cars that stop.', zh: '專門修理停下來的故障車。' },
          { en: "I'll fix them all", zh: '我會把它們全部修好' },
          { en: 'and have a ball!', zh: '而且玩得超開心！' }
        ],
        rh: ['shop', 'stop', 'all', 'ball']
      },
      {
        title: '第 7 段 · 探索世界',
        emoji: '🌍',
        lines: [
          { en: 'The world is open', zh: '這個世界敞開大門' },
          { en: 'to you and me.', zh: '迎接你和我。' },
          { en: 'What in the world', zh: '在這個世界上' },
          { en: 'would you like to be?', zh: '你想要成為什麼呢？' }
        ],
        rh: ['me', 'be']
      }
    ],
    vocab: [
      { w: 'cook', p: 'n. /kʊk/', zh: '廚師', e: '👨‍🍳', ex: "I'll be a cook without a book.", exZh: '我要當一名不用看食譜的廚師。' },
      { w: 'stew', p: 'n. /stuː/', zh: '燉菜', e: '🍲', ex: "I'll test my stew.", exZh: '我會品嚐我的燉菜。' },
      { w: 'crazy', p: 'adj. /ˈkreɪzi/', zh: '瘋狂的、酷炫的', e: '🤪', ex: "I'll write games with crazy names.", exZh: '我要寫有著瘋狂名字的遊戲。' },
      { w: 'fantasy', p: 'n. /ˈfæntəsi/', zh: '奇幻、幻想', e: '🦄', ex: "It's fantasy. Come play with me!", exZh: '這太奇幻了，快來跟我玩！' },
      { w: 'search', p: 'v. /sɜːrtʃ/', zh: '探索、搜尋', e: '🔍', ex: 'I search the sky at night.', exZh: '我在夜晚探索天空。' },
      { w: 'sky', p: 'n. /skaɪ/', zh: '天空', e: '🌌', ex: 'Look at the stars in the sky.', exZh: '看看天空中的星星。' },
      { w: 'ring', p: 'n. /rɪŋ/', zh: '光環、圓環', e: '🪐', ex: "I'll find things like Saturn's rings.", exZh: '我會發現像土星光環一樣的東西。' },
      { w: 'vet', p: 'n. /vet/', zh: '獸醫', e: '🩺', ex: "I'll be a vet and help your pet.", exZh: '我要當獸醫來幫助你的寵物。' },
      { w: 'pet', p: 'n. /pet/', zh: '寵物', e: '🐶', ex: 'My pet is a cute cat.', exZh: '我的寵物是一隻可愛的貓。' },
      { w: 'sick', p: 'adj. /sɪk/', zh: '生病的', e: '🤒', ex: "I'll help sick cats and dogs.", exZh: '我會幫助生病的貓和狗。' },
      { w: 'bat', p: 'n. /bæt/', zh: '蝙蝠', e: '🦇', ex: 'Bats fly in the dark sky.', exZh: '蝙蝠在黑夜的天空中飛翔。' },
      { w: 'draw', p: 'v. /drɔː/', zh: '畫畫', e: '✏️', ex: "I'll draw a funny book.", exZh: '我要畫一本有趣的書。' },
      { w: 'fail', p: 'v. /feɪl/', zh: '失敗', e: '❌', ex: 'The bad guys fail.', exZh: '壞蛋們失敗了。' },
      { w: 'jail', p: 'n. /dʒeɪl/', zh: '監獄', e: '🚔', ex: 'The bad guys go to jail.', exZh: '壞蛋們被關進監獄。' },
      { w: 'shop', p: 'n. /ʃɑːp/', zh: '商店、修理店', e: '🏪', ex: "I'll run a shop for cars.", exZh: '我要開一間修車店。' },
      { w: 'fix', p: 'v. /fɪks/', zh: '修理', e: '🔧', ex: "I'll fix them all!", exZh: '我會把它們全部修好！' }
    ],
    rhymes: [
      { a: 'cook', b: 'book', snd: '/ʊk/' },
      { a: 'games', b: 'names', snd: '/eɪmz/' },
      { a: 'sky', b: 'why', snd: '/aɪ/' },
      { a: 'things', b: 'rings', snd: '/ɪŋz/' },
      { a: 'vet', b: 'pet', snd: '/et/' },
      { a: 'cats', b: 'bats', snd: '/æts/' },
      { a: 'fail', b: 'jail', snd: '/eɪl/' },
      { a: 'shop', b: 'stop', snd: '/ɑːp/' },
      { a: 'all', b: 'ball', snd: '/ɔːl/' }
    ]
  },
  {
    id: 'lesson-2',
    date: '2026/11/29',
    title: 'Spring and Fall',
    subtitle: '春天與秋天（Written by Gabriel Harper）',
    icon: '🌸',
    defaultCard: 'season',
    focusQuestion: {
      en: 'How are spring and fall the same and different?',
      zh: '春天和秋天有什麼相同和不同的地方呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 葉子的變化',
        emoji: '🍃🍁',
        lines: [
          { en: 'See leaves in spring.', zh: '在春天看見葉子。' },
          { en: 'See leaves in fall.', zh: '在秋天看見葉子。' }
        ],
        rh: ['leaves', 'spring', 'fall']
      },
      {
        title: '第 2 組 · 小鳥的蹤影',
        emoji: '🐦',
        lines: [
          { en: 'See birds in spring.', zh: '在春天看見小鳥。' },
          { en: 'See birds in fall.', zh: '在秋天看見小鳥。' }
        ],
        rh: ['birds', 'spring', 'fall']
      },
      {
        title: '第 3 組 · 玉米的成長',
        emoji: '🌽',
        lines: [
          { en: 'See corn in spring.', zh: '在春天看見玉米。' },
          { en: 'See corn in fall.', zh: '在秋天看見玉米。' }
        ],
        rh: ['corn', 'spring', 'fall']
      },
      {
        title: '第 4 組 · 春秋裡的我',
        emoji: '👧',
        lines: [
          { en: 'See me in spring.', zh: '在春天看見我。' },
          { en: 'See me in fall!', zh: '在秋天看見我！' }
        ],
        rh: ['me', 'spring', 'fall']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'What else can you see in spring and fall? Draw two pictures and finish these sentences: See ___ in spring. See ___ in fall.',
        zh: '你在春天和秋天還能看到什麼？畫兩張圖並完成句子。'
      },
      {
        icon: '🔬',
        label: 'Science · 科學探索',
        en: 'What are the other two seasons of the year? Share what you know about them with a partner.',
        zh: '一年中另外兩個季節是什麼？（Summer 夏天、Winter 冬天）和夥伴分享你的想法。'
      }
    ],
    vocab: [
      { w: 'birds', p: 'n. /bɜːrdz/', zh: '小鳥（複數）', e: '🐦', core: true, ex: 'See birds in spring.', exZh: '在春天看見小鳥。' },
      { w: 'corn', p: 'n. /kɔːrn/', zh: '玉米', e: '🌽', core: true, ex: 'See corn in fall.', exZh: '在秋天看見玉米。' },
      { w: 'fall', p: 'n. /fɔːl/', zh: '秋天', e: '🍂', core: true, ex: 'See leaves in fall.', exZh: '在秋天看見落葉。' },
      { w: 'leaves', p: 'n. /liːvz/', zh: '葉子（複數）', e: '🍃', core: true, ex: 'See green leaves in spring.', exZh: '在春天看見綠葉。' },
      { w: 'see', p: 'v. /siː/', zh: '看見', e: '👀', core: true, ex: 'See me in spring.', exZh: '在春天看見我。' },
      { w: 'spring', p: 'n. /sprɪŋ/', zh: '春天', e: '🌸', core: true, ex: 'Flowers bloom in spring.', exZh: '花朵在春天綻放。' },
      { w: 'me', p: 'pron. /miː/', zh: '我（受格）', e: '🙋', ex: 'See me in fall!', exZh: '在秋天看見我！' },
      { w: 'same', p: 'adj. /seɪm/', zh: '相同的', e: '👯', ex: 'How are spring and fall the same?', exZh: '春天和秋天有什麼相同的地方？' },
      { w: 'different', p: 'adj. /ˈdɪfrənt/', zh: '不同的', e: '🔀', ex: 'Spring and fall are different.', exZh: '春天和秋天是不同的。' },
      { w: 'season', p: 'n. /ˈsiːzn/', zh: '季節', e: '🗓️', ex: 'There are four seasons in a year.', exZh: '一年有四個季節。' },
      { w: 'summer', p: 'n. /ˈsʌmər/', zh: '夏天', e: '☀️', ex: 'Summer is hot and sunny.', exZh: '夏天又熱又晴朗。' },
      { w: 'winter', p: 'n. /ˈwɪntər/', zh: '冬天', e: '⛄', ex: 'Winter is cold.', exZh: '冬天很冷。' }
    ],
    rhymes: [
      { a: 'spring', b: 'sing', snd: '/ɪŋ/' },
      { a: 'fall', b: 'tall', snd: '/ɔːl/' },
      { a: 'see', b: 'me', snd: '/iː/' },
      { a: 'corn', b: 'born', snd: '/ɔːrn/' },
      { a: 'birds', b: 'words', snd: '/ɜːrdz/' },
      { a: 'me', b: 'tree', snd: '/iː/' }
    ]
  },
  {
    id: 'lesson-3',
    date: '2026/11/29',
    title: 'I Am a Community Worker',
    subtitle: '我是社區工作者（Written by Craig Frederick）',
    icon: '👷',
    defaultCard: 'hero',
    focusQuestion: {
      en: 'Who are community workers?',
      zh: '誰是社區工作者呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 醫護人員',
        emoji: '👨‍⚕️👩‍⚕️',
        lines: [
          { en: 'I am a doctor.', zh: '我是一名醫生。' },
          { en: 'I am a nurse.', zh: '我是一名護理師。' }
        ],
        rh: ['doctor', 'nurse']
      },
      {
        title: '第 2 組 · 守護安全',
        emoji: '👨‍🚒👮',
        lines: [
          { en: 'I am a firefighter.', zh: '我是一名消防員。' },
          { en: 'I am a police officer.', zh: '我是一名警察。' }
        ],
        rh: ['firefighter', 'police officer']
      },
      {
        title: '第 3 組 · 飛翔與動物',
        emoji: '👨‍✈️🩺',
        lines: [
          { en: 'I am a pilot.', zh: '我是一名飛行員。' },
          { en: 'I am a vet.', zh: '我是一名獸醫。' }
        ],
        rh: ['pilot', 'vet']
      },
      {
        title: '第 4 組 · 建設與教育',
        emoji: '👷👩‍🏫',
        lines: [
          { en: 'I am a construction worker.', zh: '我是一名建築工人。' },
          { en: 'I am a teacher.', zh: '我是一名老師。' }
        ],
        rh: ['construction worker', 'teacher']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Which community worker would you like to be when you grow up? Why? Draw a picture and write about it.',
        zh: '長大後你想成為哪一種社區工作者？為什麼？畫一張圖並寫下來。'
      },
      {
        icon: '🤝',
        label: 'Social Studies · 社會探索',
        en: 'How do community workers help your community? Share your answer with a partner.',
        zh: '社區工作者如何幫助你的社區？和夥伴分享你的答案。'
      }
    ],
    vocab: [
      { w: 'construction worker', p: 'n. /kənˈstrʌkʃn ˈwɜːrkər/', zh: '建築工人', e: '👷', core: true, ex: 'I am a construction worker.', exZh: '我是一名建築工人。' },
      { w: 'doctor', p: 'n. /ˈdɑːktər/', zh: '醫生', e: '👨‍⚕️', core: true, ex: 'I am a doctor.', exZh: '我是一名醫生。' },
      { w: 'firefighter', p: 'n. /ˈfaɪərfaɪtər/', zh: '消防員', e: '👨‍🚒', core: true, ex: 'I am a firefighter.', exZh: '我是一名消防員。' },
      { w: 'nurse', p: 'n. /nɜːrs/', zh: '護理師', e: '👩‍⚕️', core: true, ex: 'I am a nurse.', exZh: '我是一名護理師。' },
      { w: 'pilot', p: 'n. /ˈpaɪlət/', zh: '飛行員', e: '👨‍✈️', core: true, ex: 'I am a pilot.', exZh: '我是一名飛行員。' },
      { w: 'police officer', p: 'n. /pəˈliːs ˈɔːfɪsər/', zh: '警察', e: '👮', core: true, ex: 'I am a police officer.', exZh: '我是一名警察。' },
      { w: 'vet', p: 'n. /vet/', zh: '獸醫', e: '🩺', ex: 'I am a vet.', exZh: '我是一名獸醫。' },
      { w: 'teacher', p: 'n. /ˈtiːtʃər/', zh: '老師', e: '👩‍🏫', ex: 'I am a teacher.', exZh: '我是一名老師。' },
      { w: 'community', p: 'n. /kəˈmjuːnəti/', zh: '社區', e: '🏘️', ex: 'We help our community.', exZh: '我們幫助我們的社區。' },
      { w: 'worker', p: 'n. /ˈwɜːrkər/', zh: '工作者', e: '🧑‍🔧', ex: 'I am a community worker.', exZh: '我是一名社區工作者。' },
      { w: 'help', p: 'v. /help/', zh: '幫助', e: '🤝', ex: 'Community workers help us.', exZh: '社區工作者幫助我們。' },
      { w: 'grow up', p: 'v. /ɡroʊ ʌp/', zh: '長大', e: '🌱', ex: 'What do you want to be when you grow up?', exZh: '你長大後想成為什麼？' }
    ],
    rhymes: [
      { a: 'vet', b: 'pet', snd: '/et/' },
      { a: 'nurse', b: 'purse', snd: '/ɜːrs/' },
      { a: 'help', b: 'yelp', snd: '/elp/' }
    ],
    matchMode: {
      title: '🦸 社區英雄任務配對樂',
      sub: '先點左邊英文職業、再點右邊工作任務配成一對！點職業就會發音喔！',
      lHdr: '⬅️ 社區工作者',
      rHdr: '➡️ 工作任務'
    },
    matchPairs: [
      { a: 'doctor', b: '🏥 幫病人看病' },
      { a: 'nurse', b: '💉 細心照顧病人' },
      { a: 'firefighter', b: '🚒 撲滅大火救人' },
      { a: 'police officer', b: '🚔 維持治安保護安全' },
      { a: 'pilot', b: '✈️ 駕駛飛機飛上天' },
      { a: 'vet', b: '🐶 治療生病的動物' },
      { a: 'construction worker', b: '🏗️ 建造房屋與道路' },
      { a: 'teacher', b: '🏫 教導學生新知識' }
    ]
  },
  {
    id: 'lesson-4',
    date: '2026/11/29',
    title: 'Animals Can Move',
    subtitle: '動物會怎麼移動（Written by Pam Bull）',
    icon: '🦒',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'How can these animals move?',
      zh: '這些動物會怎麼移動呢？'
    },
    stanzas: [
      {
        title: '第 1 段 · 走路與奔跑',
        emoji: '🐪🐎',
        lines: [
          { en: 'The camel can walk.', zh: '駱駝會走路。' },
          { en: 'The horse can run.', zh: '馬兒會奔跑。' }
        ],
        rh: ['camel', 'walk', 'horse', 'run']
      },
      {
        title: '第 2 段 · 滑行與跳躍',
        emoji: '🐍🐇',
        lines: [
          { en: 'The snake can slither.', zh: '蛇會蜿蜒滑行。' },
          { en: 'The rabbit can hop.', zh: '兔子會跳躍。' }
        ],
        rh: ['snake', 'slither', 'rabbit', 'hop']
      },
      {
        title: '第 3 段 · 游泳與飛翔',
        emoji: '🐻‍❄️🐦',
        lines: [
          { en: 'The polar bear can swim.', zh: '北極熊會游泳。' },
          { en: 'The bird can fly.', zh: '小鳥會飛翔。' }
        ],
        rh: ['polar bear', 'swim', 'bird', 'fly']
      },
      {
        title: '第 4 段 · 爬行與提問',
        emoji: '🐛🦒',
        lines: [
          { en: 'The bug can crawl.', zh: '小蟲會爬行。' },
          { en: 'How can these animals move?', zh: '這些動物會怎麼移動呢？' }
        ],
        rh: ['bug', 'crawl', 'animals', 'move']
      }
    ],
    vocab: [
      { w: 'camel', p: 'n. /ˈkæml/', zh: '駱駝', e: '🐪', core: true, ex: 'The camel can walk.', exZh: '駱駝會走路。' },
      { w: 'walk', p: 'v. /wɔːk/', zh: '走路', e: '🚶', core: true, ex: 'The camel can walk.', exZh: '駱駝會走路。' },
      { w: 'horse', p: 'n. /hɔːrs/', zh: '馬', e: '🐎', core: true, ex: 'The horse can run.', exZh: '馬兒會奔跑。' },
      { w: 'run', p: 'v. /rʌn/', zh: '跑步、奔跑', e: '🏃', core: true, ex: 'The horse can run.', exZh: '馬兒會奔跑。' },
      { w: 'snake', p: 'n. /sneɪk/', zh: '蛇', e: '🐍', core: true, ex: 'The snake can slither.', exZh: '蛇會蜿蜒滑行。' },
      { w: 'slither', p: 'v. /ˈslɪðər/', zh: '蜿蜒滑行', e: '〰️', core: true, ex: 'The snake can slither.', exZh: '蛇會蜿蜒滑行。' },
      { w: 'rabbit', p: 'n. /ˈræbɪt/', zh: '兔子', e: '🐇', core: true, ex: 'The rabbit can hop.', exZh: '兔子會跳躍。' },
      { w: 'hop', p: 'v. /hɑːp/', zh: '跳躍', e: '🦘', core: true, ex: 'The rabbit can hop.', exZh: '兔子會跳躍。' },
      { w: 'polar bear', p: 'n. /ˈpoʊlər ber/', zh: '北極熊', e: '🐻‍❄️', core: true, ex: 'The polar bear can swim.', exZh: '北極熊會游泳。' },
      { w: 'swim', p: 'v. /swɪm/', zh: '游泳', e: '🏊', core: true, ex: 'The polar bear can swim.', exZh: '北極熊會游泳。' },
      { w: 'bird', p: 'n. /bɜːrd/', zh: '小鳥', e: '🐦', core: true, ex: 'The bird can fly.', exZh: '小鳥會飛翔。' },
      { w: 'fly', p: 'v. /flaɪ/', zh: '飛翔', e: '🕊️', core: true, ex: 'The bird can fly.', exZh: '小鳥會飛翔。' },
      { w: 'bug', p: 'n. /bʌɡ/', zh: '小蟲', e: '🐛', core: true, ex: 'The bug can crawl.', exZh: '小蟲會爬行。' },
      { w: 'crawl', p: 'v. /krɔːl/', zh: '爬行', e: '🪲', core: true, ex: 'The bug can crawl.', exZh: '小蟲會爬行。' },
      { w: 'move', p: 'v. /muːv/', zh: '移動', e: '💨', core: true, ex: 'How can these animals move?', exZh: '這些動物會怎麼移動？' },
      { w: 'animals', p: 'n. /ˈænɪmlz/', zh: '動物（複數）', e: '🦒', core: true, ex: 'Animals can move in many ways.', exZh: '動物能用許多方式移動。' }
    ],
    rhymes: [
      { a: 'walk', b: 'talk', snd: '/ɔːk/' },
      { a: 'run', b: 'sun', snd: '/ʌn/' },
      { a: 'snake', b: 'cake', snd: '/eɪk/' },
      { a: 'hop', b: 'stop', snd: '/ɑːp/' },
      { a: 'fly', b: 'sky', snd: '/aɪ/' },
      { a: 'bug', b: 'hug', snd: '/ʌɡ/' }
    ],
    matchMode: {
      title: '🐾 動物動作配對樂',
      sub: '先點左邊動物、再點右邊對應的移動方式配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 動物',
      rHdr: '➡️ 移動方式'
    },
    matchPairs: [
      { a: 'camel', b: '🚶 walk（走路）' },
      { a: 'horse', b: '🏃 run（奔跑）' },
      { a: 'snake', b: '〰️ slither（滑行）' },
      { a: 'rabbit', b: '🦘 hop（跳躍）' },
      { a: 'polar bear', b: '🏊 swim（游泳）' },
      { a: 'bird', b: '🕊️ fly（飛翔）' },
      { a: 'bug', b: '🪲 crawl（爬行）' }
    ]
  },
  {
    id: 'lesson-5',
    date: '2026/11/29',
    title: 'The Kids Built It',
    subtitle: '小小建築師（Written by Racheal Rice）',
    icon: '🏙️',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What did the kids build?',
      zh: '小朋友們建造了什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 道路與交通',
        emoji: '🛣️🚗🚌',
        lines: [
          { en: 'The kids built a road.', zh: '小朋友們建造了一條道路。' },
          { en: 'The kids built a car.', zh: '小朋友們建造了一台汽車。' },
          { en: 'The kids built a bus.', zh: '小朋友們建造了一台公車。' }
        ],
        rh: ['built', 'road', 'car', 'bus']
      },
      {
        title: '第 2 組 · 房子與學校',
        emoji: '🏠🏫',
        lines: [
          { en: 'The kids built a house.', zh: '小朋友們建造了一棟房子。' },
          { en: 'The kids built a school.', zh: '小朋友們建造了一間學校。' }
        ],
        rh: ['built', 'house', 'school']
      },
      {
        title: '第 3 組 · 公園與商店',
        emoji: '🌳🏪',
        lines: [
          { en: 'The kids built a park.', zh: '小朋友們建造了一座公園。' },
          { en: 'The kids built a store.', zh: '小朋友們建造了一間商店。' }
        ],
        rh: ['built', 'park', 'store']
      },
      {
        title: '第 4 組 · 美麗的城市',
        emoji: '🏙️✨',
        lines: [
          { en: 'Look at what the kids built!', zh: '快看看小朋友們建造了什麼！' },
          { en: 'The kids built a city.', zh: '小朋友們建造了一座城市。' }
        ],
        rh: ['built', 'city']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'If the kids wanted to build a farm, what could they include? Draw a picture and write about it.',
        zh: '如果小朋友們想建造一座農場，裡面可以有哪些東西？畫一張圖並寫下來。'
      },
      {
        icon: '🏙️',
        label: 'Social Studies · 社會探索',
        en: 'What other things could you find in a city? Share your ideas with a partner.',
        zh: '你在城市裡還能找到哪些其他東西？和夥伴分享你的想法。'
      }
    ],
    vocab: [
      { w: 'built', p: 'v. /bɪlt/', zh: '建造（build 的過去式）', e: '🔨', core: true, ex: 'The kids built a city.', exZh: '小朋友們建造了一座城市。' },
      { w: 'city', p: 'n. /ˈsɪti/', zh: '城市', e: '🏙️', core: true, ex: 'The kids built a city.', exZh: '小朋友們建造了一座城市。' },
      { w: 'house', p: 'n. /haʊs/', zh: '房子', e: '🏠', core: true, ex: 'The kids built a house.', exZh: '小朋友們建造了一棟房子。' },
      { w: 'park', p: 'n. /pɑːrk/', zh: '公園', e: '🌳', core: true, ex: 'The kids built a park.', exZh: '小朋友們建造了一座公園。' },
      { w: 'road', p: 'n. /roʊd/', zh: '道路、馬路', e: '🛣️', core: true, ex: 'The kids built a road.', exZh: '小朋友們建造了一條道路。' },
      { w: 'store', p: 'n. /stɔːr/', zh: '商店', e: '🏪', core: true, ex: 'The kids built a store.', exZh: '小朋友們建造了一間商店。' },
      { w: 'kids', p: 'n. /kɪdz/', zh: '小朋友們', e: '👧👦', ex: 'Look at what the kids built!', exZh: '快看看小朋友們建造了什麼！' },
      { w: 'car', p: 'n. /kɑːr/', zh: '汽車', e: '🚗', ex: 'The kids built a car.', exZh: '小朋友們建造了一台汽車。' },
      { w: 'bus', p: 'n. /bʌs/', zh: '公車', e: '🚌', ex: 'The kids built a bus.', exZh: '小朋友們建造了一台公車。' },
      { w: 'school', p: 'n. /skuːl/', zh: '學校', e: '🏫', ex: 'The kids built a school.', exZh: '小朋友們建造了一間學校。' },
      { w: 'farm', p: 'n. /fɑːrm/', zh: '農場', e: '🚜', ex: 'The kids wanted to build a farm.', exZh: '小朋友們想建造一座農場。' },
      { w: 'build', p: 'v. /bɪld/', zh: '建造（原形）', e: '🧱', ex: 'What did the kids build?', exZh: '小朋友們建造了什麼？' }
    ],
    rhymes: [
      { a: 'road', b: 'toad', snd: '/oʊd/' },
      { a: 'car', b: 'star', snd: '/ɑːr/' },
      { a: 'house', b: 'mouse', snd: '/aʊs/' },
      { a: 'school', b: 'cool', snd: '/uːl/' },
      { a: 'park', b: 'dark', snd: '/ɑːrk/' },
      { a: 'store', b: 'door', snd: '/ɔːr/' }
    ],
    matchMode: {
      title: '🏙️ 城市建築配對樂',
      sub: '先點左邊英文單字、再點右邊對應的城市設施配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 城市設施'
    },
    matchPairs: [
      { a: 'road', b: '🛣️ 道路、馬路' },
      { a: 'car', b: '🚗 汽車' },
      { a: 'bus', b: '🚌 公車' },
      { a: 'house', b: '🏠 房子' },
      { a: 'school', b: '🏫 學校' },
      { a: 'park', b: '🌳 公園' },
      { a: 'store', b: '🏪 商店' },
      { a: 'city', b: '🏙️ 城市' }
    ]
  },
  {
    id: 'lesson-6',
    date: '2026/11/29',
    title: 'Halloween Costumes',
    subtitle: '萬聖節變裝（Written by Elizabeth Jane Pustilnik）',
    icon: '🎃',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What can people look like on Halloween?',
      zh: '人們在萬聖節可以打扮成什麼樣子呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 花朵與蝙蝠',
        emoji: '🌸🦇',
        lines: [
          { en: 'I look like a flower.', zh: '我看起來像一朵花。' },
          { en: 'I look like a bat.', zh: '我看起來像一隻蝙蝠。' }
        ],
        rh: ['look', 'flower', 'bat']
      },
      {
        title: '第 2 組 · 小丑與超級英雄',
        emoji: '🤡🦸',
        lines: [
          { en: 'I look like a clown.', zh: '我看起來像一個小丑。' },
          { en: 'I look like a superhero.', zh: '我看起來像一位超級英雄。' }
        ],
        rh: ['look', 'clown', 'superhero']
      },
      {
        title: '第 3 組 · 老虎與海盜',
        emoji: '🐯🏴‍☠️',
        lines: [
          { en: 'I look like a tiger.', zh: '我看起來像一隻老虎。' },
          { en: 'I look like a pirate.', zh: '我看起來像一個海盜。' }
        ],
        rh: ['look', 'tiger', 'pirate']
      },
      {
        title: '第 4 組 · 恐龍與猜猜看',
        emoji: '🐉🎃',
        lines: [
          { en: 'I look like a dragon.', zh: '我看起來像一條龍。' },
          { en: 'What is this costume?', zh: '這是什麼變裝服呢？' }
        ],
        rh: ['look', 'dragon', 'costume']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Make a new page for the book. Draw a picture and write this sentence: I look like a ___.',
        zh: '為這本書製作新的一頁。畫一張圖並寫下句子：「我看起來像一個 ___。」'
      },
      {
        icon: '📅',
        label: 'Social Studies · 社會探索',
        en: 'When is Halloween celebrated? Mark the date on a calendar. What day of the week is Halloween this year?',
        zh: '萬聖節是在什麼時候慶祝的？（10月31日）在月曆上標記出來，看看今年萬聖節是星期幾？'
      }
    ],
    vocab: [
      { w: 'clown', p: 'n. /klaʊn/', zh: '小丑', e: '🤡', core: true, ex: 'I look like a clown.', exZh: '我看起來像一個小丑。' },
      { w: 'costume', p: 'n. /ˈkɑːstuːm/', zh: '變裝服、戲服', e: '🎭', core: true, ex: 'What is this costume?', exZh: '這是什麼變裝服呢？' },
      { w: 'dragon', p: 'n. /ˈdræɡən/', zh: '龍', e: '🐉', core: true, ex: 'I look like a dragon.', exZh: '我看起來像一條龍。' },
      { w: 'look', p: 'v. /lʊk/', zh: '看起來、看', e: '👀', core: true, ex: 'I look like a superhero.', exZh: '我看起來像一位超級英雄。' },
      { w: 'pirate', p: 'n. /ˈpaɪrət/', zh: '海盜', e: '🏴‍☠️', core: true, ex: 'I look like a pirate.', exZh: '我看起來像一個海盜。' },
      { w: 'superhero', p: 'n. /ˈsuːpərhɪroʊ/', zh: '超級英雄', e: '🦸', core: true, ex: 'I look like a superhero.', exZh: '我看起來像一位超級英雄。' },
      { w: 'flower', p: 'n. /ˈflaʊər/', zh: '花朵', e: '🌸', ex: 'I look like a flower.', exZh: '我看起來像一朵花。' },
      { w: 'bat', p: 'n. /bæt/', zh: '蝙蝠', e: '🦇', ex: 'I look like a bat.', exZh: '我看起來像一隻蝙蝠。' },
      { w: 'tiger', p: 'n. /ˈtaɪɡər/', zh: '老虎', e: '🐯', ex: 'I look like a tiger.', exZh: '我看起來像一隻老虎。' },
      { w: 'Halloween', p: 'n. /ˌhæloʊˈiːn/', zh: '萬聖節', e: '🎃', ex: 'What can people look like on Halloween?', exZh: '人們在萬聖節可以打扮成什麼樣子？' },
      { w: 'like', p: 'prep. /laɪk/', zh: '像……一樣', e: '✨', ex: 'I look like a tiger.', exZh: '我看起來像一隻老虎。' },
      { w: 'people', p: 'n. /ˈpiːpl/', zh: '人們', e: '👨‍👩‍👧‍👦', ex: 'People wear costumes on Halloween.', exZh: '人們在萬聖節會穿變裝服。' }
    ],
    rhymes: [
      { a: 'look', b: 'book', snd: '/ʊk/' },
      { a: 'bat', b: 'cat', snd: '/æt/' },
      { a: 'clown', b: 'town', snd: '/aʊn/' },
      { a: 'flower', b: 'power', snd: '/aʊər/' },
      { a: 'like', b: 'bike', snd: '/aɪk/' },
      { a: 'dragon', b: 'wagon', snd: '/æɡən/' }
    ],
    matchMode: {
      title: '🎃 萬聖節變裝配對樂',
      sub: '先點左邊英文單字、再點右邊對應的變裝造型配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 變裝造型'
    },
    matchPairs: [
      { a: 'flower', b: '🌸 花朵' },
      { a: 'bat', b: '🦇 蝙蝠' },
      { a: 'clown', b: '🤡 小丑' },
      { a: 'superhero', b: '🦸 超級英雄' },
      { a: 'tiger', b: '🐯 老虎' },
      { a: 'pirate', b: '🏴‍☠️ 海盜' },
      { a: 'dragon', b: '🐉 龍' },
      { a: 'costume', b: '🎭 變裝服' }
    ]
  },
  {
    id: 'lesson-7',
    date: '2026/11/29',
    title: 'My Brain',
    subtitle: '我的大腦',
    icon: '🧠',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What can you use your brain to do?',
      zh: '你可以用你的大腦做什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 思考與觀看',
        emoji: '💭👀',
        lines: [
          { en: 'I use my brain to think.', zh: '我用我的大腦來思考。' },
          { en: 'I use my brain to see.', zh: '我用我的大腦來看東西。' }
        ],
        rh: ['use', 'brain', 'think', 'see']
      },
      {
        title: '第 2 組 · 說話與傾聽',
        emoji: '🗣️👂',
        lines: [
          { en: 'I use my brain to talk.', zh: '我用我的大腦來說話。' },
          { en: 'I use my brain to listen.', zh: '我用我的大腦來傾聽。' }
        ],
        rh: ['use', 'brain', 'talk', 'listen']
      },
      {
        title: '第 3 組 · 移動與睡眠',
        emoji: '🏃😴',
        lines: [
          { en: 'I use my brain to move.', zh: '我用我的大腦來移動身體。' },
          { en: 'I use my brain to sleep.', zh: '我用我的大腦來睡覺。' }
        ],
        rh: ['use', 'brain', 'move', 'sleep']
      },
      {
        title: '第 4 組 · 大笑與一切',
        emoji: '😄✨',
        lines: [
          { en: 'I use my brain to laugh.', zh: '我用我的大腦來大笑。' },
          { en: 'I use my brain for everything!', zh: '我做每一件事都要用到大腦！' }
        ],
        rh: ['use', 'brain', 'laugh', 'everything']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'What do you think is the most important way to use your brain? Draw a picture and write about it.',
        zh: '你覺得使用大腦最重要的方式是什麼？畫一張圖並寫下來。'
      },
      {
        icon: '🔬',
        label: 'Science · 科學探索',
        en: 'Your brain helps your body do everything. Name some other parts of your body. What do they help you do? Share your ideas with the class.',
        zh: '大腦幫助你的身體做每一件事。說出其他身體部位的名稱，它們幫你做什麼呢？和全班分享你的想法。'
      }
    ],
    vocab: [
      { w: 'brain', p: 'n. /breɪn/', zh: '大腦', e: '🧠', core: true, ex: 'I use my brain to think.', exZh: '我用我的大腦來思考。' },
      { w: 'everything', p: 'pron. /ˈevriθɪŋ/', zh: '每一件事、所有東西', e: '🌟', core: true, ex: 'I use my brain for everything!', exZh: '我做每一件事都要用到大腦！' },
      { w: 'listen', p: 'v. /ˈlɪsn/', zh: '聽、傾聽', e: '👂', core: true, ex: 'I use my brain to listen.', exZh: '我用我的大腦來傾聽。' },
      { w: 'talk', p: 'v. /tɔːk/', zh: '說話', e: '🗣️', core: true, ex: 'I use my brain to talk.', exZh: '我用我的大腦來說話。' },
      { w: 'think', p: 'v. /θɪŋk/', zh: '思考、想', e: '💭', core: true, ex: 'I use my brain to think.', exZh: '我用我的大腦來思考。' },
      { w: 'use', p: 'v. /juːz/', zh: '使用', e: '🛠️', core: true, ex: 'What can you use your brain to do?', exZh: '你可以用你的大腦做什麼？' },
      { w: 'see', p: 'v. /siː/', zh: '看見', e: '👀', ex: 'I use my brain to see.', exZh: '我用我的大腦來看東西。' },
      { w: 'move', p: 'v. /muːv/', zh: '移動', e: '🏃', ex: 'I use my brain to move.', exZh: '我用我的大腦來移動身體。' },
      { w: 'sleep', p: 'v. /sliːp/', zh: '睡覺', e: '😴', ex: 'I use my brain to sleep.', exZh: '我用我的大腦來睡覺。' },
      { w: 'laugh', p: 'v. /læf/', zh: '大笑', e: '😄', ex: 'I use my brain to laugh.', exZh: '我用我的大腦來大笑。' },
      { w: 'body', p: 'n. /ˈbɑːdi/', zh: '身體', e: '🧍', ex: 'Your brain helps your body do everything.', exZh: '你的大腦幫助你的身體做每一件事。' },
      { w: 'important', p: 'adj. /ɪmˈpɔːrtnt/', zh: '重要的', e: '❗', ex: 'My brain is very important.', exZh: '我的大腦非常重要。' }
    ],
    rhymes: [
      { a: 'brain', b: 'rain', snd: '/eɪn/' },
      { a: 'think', b: 'pink', snd: '/ɪŋk/' },
      { a: 'see', b: 'bee', snd: '/iː/' },
      { a: 'talk', b: 'walk', snd: '/ɔːk/' },
      { a: 'sleep', b: 'sheep', snd: '/iːp/' },
      { a: 'use', b: 'choose', snd: '/uːz/' }
    ],
    matchMode: {
      title: '🧠 大腦超能力配對樂',
      sub: '先點左邊英文動作、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文動作',
      rHdr: '➡️ 大腦功能'
    },
    matchPairs: [
      { a: 'think', b: '💭 思考' },
      { a: 'see', b: '👀 看東西' },
      { a: 'talk', b: '🗣️ 說話' },
      { a: 'listen', b: '👂 傾聽' },
      { a: 'move', b: '🏃 移動身體' },
      { a: 'sleep', b: '😴 睡覺' },
      { a: 'laugh', b: '😄 大笑' },
      { a: 'everything', b: '🌟 每一件事' }
    ]
  },
  {
    id: 'lesson-8',
    date: '2026/11/29',
    title: 'The Picnic',
    subtitle: '去野餐（Written by Ned Jensen）',
    icon: '🧺',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What do Ted and Peg put in the picnic basket?',
      zh: 'Ted 和 Peg 在野餐籃裡放了什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 準備去野餐',
        emoji: '🧺🌿',
        lines: [
          { en: 'Ted and Peg go on a picnic.', zh: 'Ted 和 Peg 去野餐。' },
          { en: 'Peg gets a picnic basket.', zh: 'Peg 拿了一個野餐籃。' }
        ],
        rh: ['picnic', 'basket']
      },
      {
        title: '第 2 組 · 起司與三明治',
        emoji: '🧀🥪',
        lines: [
          { en: 'Ted puts in cheese.', zh: 'Ted 放進起司。' },
          { en: 'Peg puts in sandwiches.', zh: 'Peg 放進三明治。' }
        ],
        rh: ['puts', 'cheese', 'sandwiches']
      },
      {
        title: '第 3 組 · 洋芋片與飲料',
        emoji: '🥔🥤',
        lines: [
          { en: 'Ted puts in chips.', zh: 'Ted 放進洋芋片。' },
          { en: 'Peg puts in drinks.', zh: 'Peg 放進飲料。' }
        ],
        rh: ['puts', 'chips', 'drinks']
      },
      {
        title: '第 4 組 · 蘋果、餅乾與小驚喜',
        emoji: '🍎🍪🐭',
        lines: [
          { en: 'Ted puts in apples.', zh: 'Ted 放進蘋果。' },
          { en: 'Peg puts in cookies.', zh: 'Peg 放進餅乾。' },
          { en: 'Who put the mouse in the basket?', zh: '是誰把小老鼠放進籃子裡的？' }
        ],
        rh: ['apples', 'cookies', 'mouse', 'basket']
      }
    ],
    vocab: [
      { w: 'picnic', p: 'n. /ˈpɪknɪk/', zh: '野餐', e: '🧺', core: true, ex: 'Ted and Peg go on a picnic.', exZh: 'Ted 和 Peg 去野餐。' },
      { w: 'basket', p: 'n. /ˈbæskɪt/', zh: '籃子', e: '🧺', core: true, ex: 'Peg gets a picnic basket.', exZh: 'Peg 拿了一個野餐籃。' },
      { w: 'cheese', p: 'n. /tʃiːz/', zh: '起司', e: '🧀', core: true, ex: 'Ted puts in cheese.', exZh: 'Ted 放進起司。' },
      { w: 'sandwiches', p: 'n. /ˈsænwɪtʃɪz/', zh: '三明治（複數）', e: '🥪', core: true, ex: 'Peg puts in sandwiches.', exZh: 'Peg 放進三明治。' },
      { w: 'chips', p: 'n. /tʃɪps/', zh: '洋芋片', e: '🥔', core: true, ex: 'Ted puts in chips.', exZh: 'Ted 放進洋芋片。' },
      { w: 'drinks', p: 'n. /drɪŋks/', zh: '飲料（複數）', e: '🥤', core: true, ex: 'Peg puts in drinks.', exZh: 'Peg 放進飲料。' },
      { w: 'apples', p: 'n. /ˈæplz/', zh: '蘋果（複數）', e: '🍎', core: true, ex: 'Ted puts in apples.', exZh: 'Ted 放進蘋果。' },
      { w: 'cookies', p: 'n. /ˈkʊkiz/', zh: '餅乾（複數）', e: '🍪', core: true, ex: 'Peg puts in cookies.', exZh: 'Peg 放進餅乾。' },
      { w: 'mouse', p: 'n. /maʊs/', zh: '老鼠', e: '🐭', core: true, ex: 'Who put the mouse in the basket?', exZh: '是誰把小老鼠放進籃子裡的？' },
      { w: 'put', p: 'v. /pʊt/', zh: '放、放置', e: '📥', ex: 'Ted puts in cheese.', exZh: 'Ted 放進起司。' },
      { w: 'get', p: 'v. /ɡet/', zh: '拿、取得', e: '🤲', ex: 'Peg gets a picnic basket.', exZh: 'Peg 拿了一個野餐籃。' },
      { w: 'who', p: 'pron. /huː/', zh: '誰', e: '❓', ex: 'Who put the mouse in the basket?', exZh: '是誰把小老鼠放進籃子裡的？' }
    ],
    rhymes: [
      { a: 'cheese', b: 'please', snd: '/iːz/' },
      { a: 'chips', b: 'lips', snd: '/ɪps/' },
      { a: 'drinks', b: 'thinks', snd: '/ɪŋks/' },
      { a: 'mouse', b: 'house', snd: '/aʊs/' },
      { a: 'get', b: 'pet', snd: '/et/' },
      { a: 'who', b: 'blue', snd: '/uː/' }
    ],
    matchMode: {
      title: '🧺 野餐籃配對樂',
      sub: '先點左邊英文單字、再點右邊對應的野餐物品配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 野餐物品'
    },
    matchPairs: [
      { a: 'basket', b: '🧺 籃子' },
      { a: 'cheese', b: '🧀 起司' },
      { a: 'sandwiches', b: '🥪 三明治' },
      { a: 'chips', b: '🥔 洋芋片' },
      { a: 'drinks', b: '🥤 飲料' },
      { a: 'apples', b: '🍎 蘋果' },
      { a: 'cookies', b: '🍪 餅乾' },
      { a: 'mouse', b: '🐭 小老鼠' }
    ]
  },
  {
    id: 'lesson-9',
    date: '2026/11/29',
    title: 'Winter Fun',
    subtitle: '冬天的樂趣（Written by Katalina Page）',
    icon: '⛄',
    defaultCard: 'season',
    focusQuestion: {
      en: 'What do people wear and use for winter fun?',
      zh: '人們在冬天玩樂時會穿戴和使用什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 帽子與靴子',
        emoji: '🧶🥾',
        lines: [
          { en: 'These are winter hats.', zh: '這些是冬天的帽子。' },
          { en: 'These are winter boots.', zh: '這些是冬天的靴子。' }
        ],
        rh: ['winter', 'hats', 'boots']
      },
      {
        title: '第 2 組 · 圍巾與手套',
        emoji: '🧣🧤',
        lines: [
          { en: 'These are winter scarves.', zh: '這些是冬天的圍巾。' },
          { en: 'These are winter mittens.', zh: '這些是冬天的連指手套。' }
        ],
        rh: ['winter', 'scarves', 'mittens']
      },
      {
        title: '第 3 組 · 雪褲與外套',
        emoji: '👖🧥',
        lines: [
          { en: 'These are winter pants.', zh: '這些是冬天的長褲。' },
          { en: 'These are winter coats.', zh: '這些是冬天的外套。' }
        ],
        rh: ['winter', 'pants', 'coats']
      },
      {
        title: '第 4 組 · 雪橇與冬日樂趣',
        emoji: '🛷⛄',
        lines: [
          { en: 'These are winter sleds.', zh: '這些是冬天的雪橇。' },
          { en: 'This is winter fun!', zh: '這就是冬天的樂趣！' }
        ],
        rh: ['winter', 'sleds', 'fun']
      }
    ],
    vocab: [
      { w: 'winter', p: 'n. /ˈwɪntər/', zh: '冬天', e: '❄️', core: true, ex: 'This is winter fun!', exZh: '這就是冬天的樂趣！' },
      { w: 'hats', p: 'n. /hæts/', zh: '帽子（複數）', e: '🧶', core: true, ex: 'These are winter hats.', exZh: '這些是冬天的帽子。' },
      { w: 'boots', p: 'n. /buːts/', zh: '靴子（複數）', e: '🥾', core: true, ex: 'These are winter boots.', exZh: '這些是冬天的靴子。' },
      { w: 'scarves', p: 'n. /skɑːrvz/', zh: '圍巾（複數）', e: '🧣', core: true, ex: 'These are winter scarves.', exZh: '這些是冬天的圍巾。' },
      { w: 'mittens', p: 'n. /ˈmɪtnz/', zh: '連指手套（複數）', e: '🧤', core: true, ex: 'These are winter mittens.', exZh: '這些是冬天的連指手套。' },
      { w: 'pants', p: 'n. /pænts/', zh: '長褲', e: '👖', core: true, ex: 'These are winter pants.', exZh: '這些是冬天的長褲。' },
      { w: 'coats', p: 'n. /koʊts/', zh: '外套、大衣（複數）', e: '🧥', core: true, ex: 'These are winter coats.', exZh: '這些是冬天的外套。' },
      { w: 'sleds', p: 'n. /sledz/', zh: '雪橇（複數）', e: '🛷', core: true, ex: 'These are winter sleds.', exZh: '這些是冬天的雪橇。' },
      { w: 'fun', p: 'n. /fʌn/', zh: '樂趣、好玩的事', e: '⛄', core: true, ex: 'This is winter fun!', exZh: '這就是冬天的樂趣！' },
      { w: 'these', p: 'pron. /ðiːz/', zh: '這些', e: '👉', ex: 'These are winter hats.', exZh: '這些是冬天的帽子。' },
      { w: 'this', p: 'pron. /ðɪs/', zh: '這個', e: '👆', ex: 'This is winter fun!', exZh: '這就是冬天的樂趣！' }
    ],
    rhymes: [
      { a: 'hats', b: 'cats', snd: '/æts/' },
      { a: 'boots', b: 'suits', snd: '/uːts/' },
      { a: 'coats', b: 'boats', snd: '/oʊts/' },
      { a: 'sleds', b: 'beds', snd: '/edz/' },
      { a: 'fun', b: 'sun', snd: '/ʌn/' },
      { a: 'pants', b: 'ants', snd: '/ænts/' }
    ],
    matchMode: {
      title: '⛄ 冬天保暖裝備配對樂',
      sub: '先點左邊英文單字、再點右邊對應的冬天用品配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 冬天用品'
    },
    matchPairs: [
      { a: 'hats', b: '🧶 帽子' },
      { a: 'boots', b: '🥾 靴子' },
      { a: 'scarves', b: '🧣 圍巾' },
      { a: 'mittens', b: '🧤 連指手套' },
      { a: 'pants', b: '👖 長褲' },
      { a: 'coats', b: '🧥 外套' },
      { a: 'sleds', b: '🛷 雪橇' },
      { a: 'winter', b: '❄️ 冬天' }
    ]
  },
  {
    id: 'lesson-10',
    date: '2026/11/29',
    title: 'My Pet Dinosaur',
    subtitle: '我的寵物恐龍（Written by Anthony Curran）',
    icon: '🦕',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'What can the pet dinosaur do?',
      zh: '這隻寵物恐龍會做什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 撿球與坐下',
        emoji: '🎾🪑',
        lines: [
          { en: 'My pet dinosaur can fetch.', zh: '我的寵物恐龍會撿東西回來。' },
          { en: 'My pet dinosaur can sit.', zh: '我的寵物恐龍會坐下。' }
        ],
        rh: ['pet', 'dinosaur', 'fetch', 'sit']
      },
      {
        title: '第 2 組 · 握手與乞討',
        emoji: '🤝🦴',
        lines: [
          { en: 'My pet dinosaur can shake hands.', zh: '我的寵物恐龍會握手。' },
          { en: 'My pet dinosaur can beg.', zh: '我的寵物恐龍會乞討（討零食）。' }
        ],
        rh: ['shake hands', 'beg']
      },
      {
        title: '第 3 組 · 趴下與吼叫',
        emoji: '🛌🦖',
        lines: [
          { en: 'My pet dinosaur can lie down.', zh: '我的寵物恐龍會趴下。' },
          { en: 'My pet dinosaur can roar.', zh: '我的寵物恐龍會吼叫。' }
        ],
        rh: ['lie down', 'roar']
      },
      {
        title: '第 4 組 · 舔舔與躲貓貓',
        emoji: '👅🌳',
        lines: [
          { en: 'My pet dinosaur can lick.', zh: '我的寵物恐龍會舔人。' },
          { en: 'My pet dinosaur cannot hide.', zh: '我的寵物恐龍沒辦法躲起來。' }
        ],
        rh: ['lick', 'cannot', 'hide']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'If you could have a pet dinosaur, what trick would you teach it to do? Draw a picture and write about it.',
        zh: '如果你可以養一隻寵物恐龍，你想教牠什麼才藝？畫一張圖並寫下來。'
      },
      {
        icon: '🔬',
        label: 'Science · 科學探索',
        en: 'How is the pet dinosaur the same as a pet dog? How is it different? Share your ideas with a partner.',
        zh: '寵物恐龍和寵物狗有什麼相同的地方？又有什麼不同呢？和夥伴分享你的想法。'
      }
    ],
    vocab: [
      { w: 'beg', p: 'v. /beɡ/', zh: '乞討、懇求', e: '🦴', core: true, ex: 'My pet dinosaur can beg.', exZh: '我的寵物恐龍會討零食。' },
      { w: 'dinosaur', p: 'n. /ˈdaɪnəsɔːr/', zh: '恐龍', e: '🦕', core: true, ex: 'My pet dinosaur can roar.', exZh: '我的寵物恐龍會吼叫。' },
      { w: 'fetch', p: 'v. /fetʃ/', zh: '去拿來、撿回', e: '🎾', core: true, ex: 'My pet dinosaur can fetch.', exZh: '我的寵物恐龍會撿東西回來。' },
      { w: 'pet', p: 'n. /pet/', zh: '寵物', e: '🐾', core: true, ex: 'What can the pet dinosaur do?', exZh: '這隻寵物恐龍會做什麼呢？' },
      { w: 'roar', p: 'v. /rɔːr/', zh: '吼叫、咆哮', e: '🦖', core: true, ex: 'My pet dinosaur can roar.', exZh: '我的寵物恐龍會吼叫。' },
      { w: 'shake hands', p: 'v. /ʃeɪk hændz/', zh: '握手', e: '🤝', core: true, ex: 'My pet dinosaur can shake hands.', exZh: '我的寵物恐龍會握手。' },
      { w: 'sit', p: 'v. /sɪt/', zh: '坐下', e: '🪑', ex: 'My pet dinosaur can sit.', exZh: '我的寵物恐龍會坐下。' },
      { w: 'lie down', p: 'v. /laɪ daʊn/', zh: '躺下、趴下', e: '🛌', ex: 'My pet dinosaur can lie down.', exZh: '我的寵物恐龍會趴下。' },
      { w: 'lick', p: 'v. /lɪk/', zh: '舔', e: '👅', ex: 'My pet dinosaur can lick.', exZh: '我的寵物恐龍會舔人。' },
      { w: 'hide', p: 'v. /haɪd/', zh: '躲藏', e: '🫣', ex: 'My pet dinosaur cannot hide.', exZh: '我的寵物恐龍沒辦法躲起來。' },
      { w: 'cannot', p: 'aux. /ˈkænɑːt/', zh: '不能、沒辦法', e: '🚫', ex: 'My pet dinosaur cannot hide.', exZh: '我的寵物恐龍沒辦法躲起來。' },
      { w: 'trick', p: 'n. /trɪk/', zh: '把戲、才藝', e: '🎪', ex: 'What trick would you teach it to do?', exZh: '你想教牠什麼才藝？' }
    ],
    rhymes: [
      { a: 'pet', b: 'vet', snd: '/et/' },
      { a: 'sit', b: 'hit', snd: '/ɪt/' },
      { a: 'beg', b: 'leg', snd: '/eɡ/' },
      { a: 'roar', b: 'door', snd: '/ɔːr/' },
      { a: 'lick', b: 'kick', snd: '/ɪk/' },
      { a: 'hide', b: 'ride', snd: '/aɪd/' }
    ],
    matchMode: {
      title: '🦕 恐龍才藝配對樂',
      sub: '先點左邊英文動作、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文動作',
      rHdr: '➡️ 恐龍才藝'
    },
    matchPairs: [
      { a: 'fetch', b: '🎾 撿東西回來' },
      { a: 'sit', b: '🪑 坐下' },
      { a: 'shake hands', b: '🤝 握手' },
      { a: 'beg', b: '🦴 乞討（討零食）' },
      { a: 'lie down', b: '🛌 趴下' },
      { a: 'roar', b: '🦖 吼叫' },
      { a: 'lick', b: '👅 舔人' },
      { a: 'hide', b: '🫣 躲藏' }
    ]
  },
  {
    id: 'lesson-11',
    date: '2026/11/29',
    title: 'Wind Blows',
    subtitle: '風兒吹',
    icon: '💨',
    defaultCard: 'season',
    focusQuestion: {
      en: 'How does the wind blow things?',
      zh: '風是怎麼吹動東西的呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 樹木與沙子',
        emoji: '🌳🏖️',
        lines: [
          { en: 'Wind blows on the trees.', zh: '風吹在樹上。' },
          { en: 'Wind blows up the sand.', zh: '風吹起沙子。' }
        ],
        rh: ['Wind', 'blows', 'trees', 'sand']
      },
      {
        title: '第 2 組 · 水面與白雪',
        emoji: '🌊❄️',
        lines: [
          { en: 'Wind blows over the water.', zh: '風吹過水面。' },
          { en: 'Wind blows across the snow.', zh: '風吹過雪地。' }
        ],
        rh: ['over', 'water', 'across', 'snow']
      },
      {
        title: '第 3 組 · 小鳥、頭髮與我',
        emoji: '🐦🌬️',
        lines: [
          { en: 'Wind blows against the birds.', zh: '風迎面吹向小鳥。' },
          { en: 'Wind blows through the hair.', zh: '風吹過頭髮。' },
          { en: 'Wind blows into me!', zh: '風吹進我懷裡（迎面吹向我）！' }
        ],
        rh: ['against', 'birds', 'through', 'hair']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'How does the wind make you feel? Draw a picture and write about it.',
        zh: '風讓你覺得怎麼樣？畫一張圖並寫下來。'
      },
      {
        icon: '🔬',
        label: 'Science · 科學探索',
        en: 'Sort the things the wind blows into groups. Share your groups with a partner.',
        zh: '把風會吹動的東西分類，並和夥伴分享你的分組方式。'
      }
    ],
    vocab: [
      { w: 'across', p: 'prep. /əˈkrɔːs/', zh: '橫過、穿過', e: '➡️', core: true, ex: 'Wind blows across the snow.', exZh: '風吹過雪地。' },
      { w: 'against', p: 'prep. /əˈɡenst/', zh: '迎著、靠著', e: '🛡️', core: true, ex: 'Wind blows against the birds.', exZh: '風迎面吹向小鳥。' },
      { w: 'blows', p: 'v. /bloʊz/', zh: '吹（blow 的第三人稱單數）', e: '🌬️', core: true, ex: 'Wind blows on the trees.', exZh: '風吹在樹上。' },
      { w: 'leaves', p: 'n. /liːvz/', zh: '葉子（複數）', e: '🍃', core: true, ex: 'Wind blows the leaves.', exZh: '風吹動葉子。' },
      { w: 'sand', p: 'n. /sænd/', zh: '沙子', e: '🏖️', core: true, ex: 'Wind blows up the sand.', exZh: '風吹起沙子。' },
      { w: 'wind', p: 'n. /wɪnd/', zh: '風', e: '💨', core: true, ex: 'How does the wind blow things?', exZh: '風是怎麼吹動東西的呢？' },
      { w: 'trees', p: 'n. /triːz/', zh: '樹木（複數）', e: '🌳', ex: 'Wind blows on the trees.', exZh: '風吹在樹上。' },
      { w: 'water', p: 'n. /ˈwɔːtər/', zh: '水', e: '🌊', ex: 'Wind blows over the water.', exZh: '風吹過水面。' },
      { w: 'snow', p: 'n. /snoʊ/', zh: '雪', e: '❄️', ex: 'Wind blows across the snow.', exZh: '風吹過雪地。' },
      { w: 'birds', p: 'n. /bɜːrdz/', zh: '小鳥（複數）', e: '🐦', ex: 'Wind blows against the birds.', exZh: '風迎面吹向小鳥。' },
      { w: 'hair', p: 'n. /her/', zh: '頭髮', e: '💇', ex: 'Wind blows through the hair.', exZh: '風吹過頭髮。' },
      { w: 'through', p: 'prep. /θruː/', zh: '穿過、透過', e: '🚇', ex: 'Wind blows through the hair.', exZh: '風吹過頭髮。' }
    ],
    rhymes: [
      { a: 'sand', b: 'hand', snd: '/ænd/' },
      { a: 'trees', b: 'bees', snd: '/iːz/' },
      { a: 'snow', b: 'go', snd: '/oʊ/' },
      { a: 'hair', b: 'bear', snd: '/er/' },
      { a: 'blows', b: 'nose', snd: '/oʊz/' },
      { a: 'me', b: 'see', snd: '/iː/' }
    ],
    matchMode: {
      title: '💨 風兒吹配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'wind', b: '💨 風' },
      { a: 'trees', b: '🌳 樹木' },
      { a: 'sand', b: '🏖️ 沙子' },
      { a: 'water', b: '🌊 水' },
      { a: 'snow', b: '❄️ 雪' },
      { a: 'birds', b: '🐦 小鳥' },
      { a: 'hair', b: '💇 頭髮' },
      { a: 'leaves', b: '🍃 葉子' }
    ]
  },
  {
    id: 'lesson-12',
    date: '2026/11/29',
    title: 'You and I',
    subtitle: '你和我（Written by Elizabeth Strauss）',
    icon: '🚲',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What fun things can you and I do together?',
      zh: '你和我可以一起做哪些好玩的事呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 盪鞦韆與溜滑梯',
        emoji: '🛝',
        lines: [
          { en: 'You and I swing.', zh: '你和我一起盪鞦韆。' },
          { en: 'You and I slide.', zh: '你和我一起溜滑梯。' }
        ],
        rh: ['swing', 'slide']
      },
      {
        title: '第 2 組 · 騎乘與健行',
        emoji: '🛴🥾',
        lines: [
          { en: 'You and I ride.', zh: '你和我一起騎車（騎乘）。' },
          { en: 'You and I hike.', zh: '你和我一起去健行。' }
        ],
        rh: ['ride', 'hike']
      },
      {
        title: '第 3 組 · 騎腳踏車與跑步',
        emoji: '🚲🏃',
        lines: [
          { en: 'You and I bike.', zh: '你和我一起騎腳踏車。' },
          { en: 'You and I run.', zh: '你和我一起跑步。' }
        ],
        rh: ['bike', 'run']
      },
      {
        title: '第 4 組 · 跳舞與玩得開心',
        emoji: '💃🎉',
        lines: [
          { en: 'You and I dance.', zh: '你和我一起跳舞。' },
          { en: 'You and I have lots of fun.', zh: '你和我玩得非常開心。' }
        ],
        rh: ['dance', 'fun']
      }
    ],
    vocab: [
      { w: 'swing', p: 'v. /swɪŋ/', zh: '盪鞦韆、擺動', e: '🎠', core: true, ex: 'You and I swing.', exZh: '你和我一起盪鞦韆。' },
      { w: 'slide', p: 'v. /slaɪd/', zh: '溜滑梯、滑動', e: '🛝', core: true, ex: 'You and I slide.', exZh: '你和我一起溜滑梯。' },
      { w: 'ride', p: 'v. /raɪd/', zh: '騎乘', e: '🛴', core: true, ex: 'You and I ride.', exZh: '你和我一起騎車。' },
      { w: 'hike', p: 'v. /haɪk/', zh: '健行、爬山', e: '🥾', core: true, ex: 'You and I hike.', exZh: '你和我一起去健行。' },
      { w: 'bike', p: 'v. /baɪk/', zh: '騎腳踏車', e: '🚲', core: true, ex: 'You and I bike.', exZh: '你和我一起騎腳踏車。' },
      { w: 'run', p: 'v. /rʌn/', zh: '跑步', e: '🏃', core: true, ex: 'You and I run.', exZh: '你和我一起跑步。' },
      { w: 'dance', p: 'v. /dæns/', zh: '跳舞', e: '💃', core: true, ex: 'You and I dance.', exZh: '你和我一起跳舞。' },
      { w: 'fun', p: 'n. /fʌn/', zh: '樂趣、好玩', e: '🎉', core: true, ex: 'You and I have lots of fun.', exZh: '你和我玩得非常開心。' },
      { w: 'lots of', p: 'phr. /lɑːts əv/', zh: '許多的', e: '✨', ex: 'You and I have lots of fun.', exZh: '你和我玩得非常開心。' },
      { w: 'you', p: 'pron. /juː/', zh: '你、你們', e: '👉', ex: 'You and I bike.', exZh: '你和我一起騎腳踏車。' }
    ],
    rhymes: [
      { a: 'slide', b: 'ride', snd: '/aɪd/' },
      { a: 'hike', b: 'bike', snd: '/aɪk/' },
      { a: 'run', b: 'fun', snd: '/ʌn/' },
      { a: 'swing', b: 'sing', snd: '/ɪŋ/' },
      { a: 'dance', b: 'chance', snd: '/æns/' },
      { a: 'I', b: 'sky', snd: '/aɪ/' }
    ],
    matchMode: {
      title: '🚲 你和我的玩樂配對樂',
      sub: '先點左邊英文動作、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文動作',
      rHdr: '➡️ 活動名稱'
    },
    matchPairs: [
      { a: 'swing', b: '🎠 盪鞦韆' },
      { a: 'slide', b: '🛝 溜滑梯' },
      { a: 'ride', b: '🛴 騎乘' },
      { a: 'hike', b: '🥾 健行' },
      { a: 'bike', b: '🚲 騎腳踏車' },
      { a: 'run', b: '🏃 跑步' },
      { a: 'dance', b: '💃 跳舞' },
      { a: 'fun', b: '🎉 樂趣、好玩' }
    ]
  },
  {
    id: 'lesson-13',
    date: '2026/11/29',
    title: 'Abby and Zots',
    subtitle: '艾比與外星朋友（Written by Rus Buyok）',
    icon: '👽',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'How are Abby and Zots similar? How are they different?',
      zh: 'Abby 和 Zots 有什麼相似的地方？又有什麼不同呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 好朋友登場',
        emoji: '👧👽',
        lines: [
          { en: 'Abby and Zots are best friends.', zh: 'Abby 和 Zots 是最好的朋友。' },
          { en: 'Zots is from outer space.', zh: 'Zots 來自外太空。' }
        ],
        rh: ['friends', 'space']
      },
      {
        title: '第 2 組 · 眼睛比一比',
        emoji: '👀',
        lines: [
          { en: 'Abby has two eyes.', zh: 'Abby 有兩隻眼睛。' },
          { en: 'Zots can have many eyes.', zh: 'Zots 可以有很多隻眼睛。' }
        ],
        rh: ['two', 'many', 'eyes']
      },
      {
        title: '第 3 組 · 手臂比一比',
        emoji: '💪',
        lines: [
          { en: 'Abby has two arms.', zh: 'Abby 有兩隻手臂。' },
          { en: 'Zots can have many arms.', zh: 'Zots 可以有很多隻手臂。' }
        ],
        rh: ['two', 'many', 'arms']
      },
      {
        title: '第 4 組 · 雙腿比一比',
        emoji: '🦵',
        lines: [
          { en: 'Abby has two legs.', zh: 'Abby 有兩條腿。' },
          { en: 'Zots can have many legs.', zh: 'Zots 可以有很多條腿。' }
        ],
        rh: ['two', 'many', 'legs']
      },
      {
        title: '第 5 組 · 永遠的好朋友',
        emoji: '🤝✨',
        lines: [
          { en: 'Abby and Zots are different.', zh: 'Abby 和 Zots 很不一樣。' },
          { en: 'They are still best friends!', zh: '他們依然是最好的朋友！' }
        ],
        rh: ['different', 'still', 'friends']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Draw a picture of one of your friends and write five words to describe him or her.',
        zh: '畫一張你其中一位朋友的畫，並寫下五個字來形容他或她。'
      },
      {
        icon: '🤝',
        label: 'Social Studies · 社會探索',
        en: 'What are some ways that you can be a good friend? Share your ideas with your class.',
        zh: '有哪些方法可以讓你成為一位好朋友呢？和全班分享你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'arms', p: 'n. /ɑːrmz/', zh: '手臂（複數）', e: '💪', core: true, ex: 'Abby has two arms.', exZh: 'Abby 有兩隻手臂。' },
      { w: 'different', p: 'adj. /ˈdɪfrənt/', zh: '不同的', e: '🔀', core: true, ex: 'Abby and Zots are different.', exZh: 'Abby 和 Zots 很不一樣。' },
      { w: 'eyes', p: 'n. /aɪz/', zh: '眼睛（複數）', e: '👀', core: true, ex: 'Zots can have many eyes.', exZh: 'Zots 可以有很多隻眼睛。' },
      { w: 'friends', p: 'n. /frendz/', zh: '朋友（複數）', e: '🤝', core: true, ex: 'Abby and Zots are best friends.', exZh: 'Abby 和 Zots 是最好的朋友。' },
      { w: 'legs', p: 'n. /leɡz/', zh: '腿（複數）', e: '🦵', core: true, ex: 'Abby has two legs.', exZh: 'Abby 有兩條腿。' },
      { w: 'space', p: 'n. /speɪs/', zh: '太空、空間', e: '🌌', core: true, ex: 'Zots is from outer space.', exZh: 'Zots 來自外太空。' },
      // 課文與 Connections 延伸單字
      { w: 'outer space', p: 'n. /ˌaʊtər ˈspeɪs/', zh: '外太空', e: '🚀', ex: 'Zots is from outer space.', exZh: 'Zots 來自外太空。' },
      { w: 'many', p: 'adj. /ˈmeni/', zh: '許多的', e: '🔢', ex: 'Zots can have many arms.', exZh: 'Zots 可以有很多隻手臂。' },
      { w: 'two', p: 'num. /tuː/', zh: '二、兩個', e: '✌️', ex: 'Abby has two eyes.', exZh: 'Abby 有兩隻眼睛。' },
      { w: 'best', p: 'adj. /best/', zh: '最好的', e: '🏆', ex: 'They are still best friends!', exZh: '他們依然是最好的朋友！' },
      { w: 'still', p: 'adv. /stɪl/', zh: '依然、仍然', e: '💖', ex: 'They are still best friends!', exZh: '他們依然是最好的朋友！' },
      { w: 'similar', p: 'adj. /ˈsɪmələr/', zh: '相似的', e: '👯', ex: 'How are Abby and Zots similar?', exZh: 'Abby 和 Zots 有什麼相似的地方？' },
      { w: 'from', p: 'prep. /frʌm/', zh: '來自、從', e: '📍', ex: 'Zots is from outer space.', exZh: 'Zots 來自外太空。' },
      { w: 'describe', p: 'v. /dɪˈskraɪb/', zh: '形容、描述', e: '📝', ex: 'Write five words to describe your friend.', exZh: '寫下五個字來形容你的朋友。' },
      { w: 'picture', p: 'n. /ˈpɪktʃər/', zh: '圖畫、照片', e: '🖼️', ex: 'Draw a picture of your friend.', exZh: '畫一張你朋友的畫。' },
      { w: 'share', p: 'v. /ʃer/', zh: '分享', e: '🤲', ex: 'Share your ideas with your class.', exZh: '和全班分享你的想法。' },
      { w: 'idea', p: 'n. /aɪˈdiːə/', zh: '想法、點子', e: '💡', ex: 'That is a good idea!', exZh: '那是個好點子！' },
      { w: 'class', p: 'n. /klæs/', zh: '班級、課堂', e: '🏫', ex: 'Share your ideas with your class.', exZh: '和全班分享你的想法。' },
      // 主題擴充（外星人與身體部位）
      { w: 'alien', p: 'n. /ˈeɪliən/', zh: '外星人', e: '👽', ex: 'Zots is a friendly alien.', exZh: 'Zots 是一位友善的外星人。' },
      { w: 'planet', p: 'n. /ˈplænɪt/', zh: '行星、星球', e: '🪐', ex: 'He comes from another planet.', exZh: '他來自另一個星球。' },
      { w: 'head', p: 'n. /hed/', zh: '頭', e: '🗣️', ex: 'Abby has one head.', exZh: 'Abby 有一顆頭。' },
      { w: 'hands', p: 'n. /hændz/', zh: '手（複數）', e: '🙌', ex: 'Clap your hands!', exZh: '拍拍你的手！' },
      { w: 'feet', p: 'n. /fiːt/', zh: '腳（foot 的複數）', e: '🦶', ex: 'Zots has many feet.', exZh: 'Zots 有很多隻腳。' },
      { w: 'mouth', p: 'n. /maʊθ/', zh: '嘴巴', e: '👄', ex: 'Zots has a big mouth.', exZh: 'Zots 有一張大嘴巴。' }
    ],
    rhymes: [
      { a: 'eyes', b: 'skies', snd: '/aɪz/' },
      { a: 'arms', b: 'farms', snd: '/ɑːrmz/' },
      { a: 'legs', b: 'eggs', snd: '/eɡz/' },
      { a: 'space', b: 'face', snd: '/eɪs/' },
      { a: 'best', b: 'rest', snd: '/est/' },
      { a: 'still', b: 'hill', snd: '/ɪl/' }
    ],
    matchMode: {
      title: '👽 外星好朋友配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'eyes', b: '👀 眼睛' },
      { a: 'arms', b: '💪 手臂' },
      { a: 'legs', b: '🦵 雙腿' },
      { a: 'friends', b: '🤝 朋友' },
      { a: 'space', b: '🌌 太空' },
      { a: 'different', b: '🔀 不同的' },
      { a: 'many', b: '🔢 許多的' },
      { a: 'two', b: '✌️ 兩個' }
    ]
  },
  {
    id: 'lesson-14',
    date: '2026/11/29',
    title: 'Animal Costumes',
    subtitle: '動物變裝秀',
    icon: '🐾',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'What are some costumes animals can wear?',
      zh: '動物可以穿戴哪些變裝服呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 大家一起來變裝',
        emoji: '🎭🪽',
        lines: [
          { en: 'People wear costumes.', zh: '人們穿變裝服。' },
          { en: 'Animals can wear costumes too.', zh: '動物也可以穿變裝服喔。' },
          { en: 'A dog can wear wings.', zh: '狗狗可以戴翅膀。' }
        ],
        rh: ['wear', 'costumes', 'wings']
      },
      {
        title: '第 2 組 · 鬃毛與皇冠',
        emoji: '🦁👑',
        lines: [
          { en: 'A dog can wear a mane.', zh: '狗狗可以戴獅子鬃毛。' },
          { en: 'A goat can wear a crown.', zh: '山羊可以戴皇冠。' }
        ],
        rh: ['mane', 'goat', 'crown']
      },
      {
        title: '第 3 組 · 領巾與面具',
        emoji: '🐱🎭',
        lines: [
          { en: 'A cat can wear a bandanna.', zh: '貓咪可以戴方巾（領巾）。' },
          { en: 'A dog can wear a mask.', zh: '狗狗可以戴面具。' }
        ],
        rh: ['cat', 'bandanna', 'mask']
      },
      {
        title: '第 4 組 · 魚鰭與帽子',
        emoji: '🦈🎩',
        lines: [
          { en: 'A dog can wear fins.', zh: '狗狗可以戴魚鰭。' },
          { en: 'A rabbit can wear a hat.', zh: '兔子可以戴帽子。' }
        ],
        rh: ['fins', 'rabbit', 'hat']
      },
      {
        title: '第 5 組 · 豬鼻子與猜猜看',
        emoji: '🐽🐶',
        lines: [
          { en: 'A dog can wear a snout.', zh: '狗狗可以戴（豬的）長鼻子。' },
          { en: 'What is this dog wearing?', zh: '這隻狗狗正穿著什麼呢？' }
        ],
        rh: ['snout', 'wearing']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Imagine you are dressing up an animal in a costume. Draw a picture of the animal in its costume and write about it.',
        zh: '想像你正在幫一隻動物穿上變裝服。畫一張這隻動物穿著變裝服的圖並寫下來。'
      },
      {
        icon: '🤝',
        label: 'Social Studies · 社會探索',
        en: 'When do people like to dress animals in costumes? Share your ideas with a partner.',
        zh: '人們通常在什麼時候喜歡幫動物穿變裝服？和夥伴分享你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'bandanna', p: 'n. /bænˈdænə/', zh: '方巾、領巾', e: '🧣', core: true, ex: 'A cat can wear a bandanna.', exZh: '貓咪可以戴領巾。' },
      { w: 'costumes', p: 'n. /ˈkɑːstuːmz/', zh: '變裝服（複數）', e: '🎭', core: true, ex: 'Animals can wear costumes too.', exZh: '動物也可以穿變裝服喔。' },
      { w: 'fins', p: 'n. /fɪnz/', zh: '魚鰭（複數）', e: '🦈', core: true, ex: 'A dog can wear fins.', exZh: '狗狗可以戴魚鰭。' },
      { w: 'mane', p: 'n. /meɪn/', zh: '鬃毛', e: '🦁', core: true, ex: 'A dog can wear a mane.', exZh: '狗狗可以戴獅子鬃毛。' },
      { w: 'snout', p: 'n. /snaʊt/', zh: '（動物的）長鼻子、口鼻部', e: '🐽', core: true, ex: 'A dog can wear a snout.', exZh: '狗狗可以戴長鼻子。' },
      { w: 'wear', p: 'v. /wer/', zh: '穿、戴', e: '👕', core: true, ex: 'People wear costumes.', exZh: '人們穿變裝服。' },
      // 課文與 Connections 延伸單字
      { w: 'wings', p: 'n. /wɪŋz/', zh: '翅膀（複數）', e: '🪽', ex: 'A dog can wear wings.', exZh: '狗狗可以戴翅膀。' },
      { w: 'crown', p: 'n. /kraʊn/', zh: '皇冠', e: '👑', ex: 'A goat can wear a crown.', exZh: '山羊可以戴皇冠。' },
      { w: 'mask', p: 'n. /mæsk/', zh: '面具、口罩', e: '😷', ex: 'A dog can wear a mask.', exZh: '狗狗可以戴面具。' },
      { w: 'hat', p: 'n. /hæt/', zh: '帽子', e: '🎩', ex: 'A rabbit can wear a hat.', exZh: '兔子可以戴帽子。' },
      { w: 'goat', p: 'n. /ɡoʊt/', zh: '山羊', e: '🐐', ex: 'A goat can wear a crown.', exZh: '山羊可以戴皇冠。' },
      { w: 'rabbit', p: 'n. /ˈræbɪt/', zh: '兔子', e: '🐇', ex: 'A rabbit can wear a hat.', exZh: '兔子可以戴帽子。' },
      { w: 'dog', p: 'n. /dɔːɡ/', zh: '狗', e: '🐶', ex: 'What is this dog wearing?', exZh: '這隻狗狗正穿著什麼呢？' },
      { w: 'cat', p: 'n. /kæt/', zh: '貓', e: '🐱', ex: 'A cat can wear a bandanna.', exZh: '貓咪可以戴領巾。' },
      { w: 'people', p: 'n. /ˈpiːpl/', zh: '人們', e: '👨‍👩‍👧‍👦', ex: 'People wear costumes.', exZh: '人們穿變裝服。' },
      { w: 'imagine', p: 'v. /ɪˈmædʒɪn/', zh: '想像', e: '💭', ex: 'Imagine you are dressing up an animal.', exZh: '想像你正在幫動物打扮。' },
      { w: 'dress up', p: 'v. /dres ʌp/', zh: '裝扮、盛裝打扮', e: '✨', ex: 'People like to dress up their pets.', exZh: '人們喜歡幫他們的寵物裝扮。' },
      { w: 'partner', p: 'n. /ˈpɑːrtnər/', zh: '夥伴', e: '🤝', ex: 'Share your ideas with a partner.', exZh: '和夥伴分享你的想法。' },
      // 主題擴充（變裝與配件）
      { w: 'cape', p: 'n. /keɪp/', zh: '披風、斗篷', e: '🦸', ex: 'The dog wears a red cape.', exZh: '這隻狗穿著紅色披風。' },
      { w: 'glasses', p: 'n. /ˈɡlæsɪz/', zh: '眼鏡', e: '🕶️', ex: 'The cat looks cool in glasses.', exZh: '這隻貓戴眼鏡看起來很酷。' },
      { w: 'bow tie', p: 'n. /ˌboʊ ˈtaɪ/', zh: '領結、蝴蝶結', e: '🎀', ex: 'The rabbit has a cute bow tie.', exZh: '這隻兔子有一個可愛的領結。' },
      { w: 'gloves', p: 'n. /ɡlʌvz/', zh: '手套（複數）', e: '🥊', ex: 'The bird wears boxing gloves.', exZh: '這隻鳥戴著拳擊手套。' },
      { w: 'tail', p: 'n. /teɪl/', zh: '尾巴', e: '🐕', ex: 'The dog wags its tail.', exZh: '狗狗搖著牠的尾巴。' },
      { w: 'party', p: 'n. /ˈpɑːrti/', zh: '派對', e: '🎉', ex: 'Animals go to a costume party.', exZh: '動物們去參加變裝派對。' }
    ],
    rhymes: [
      { a: 'wear', b: 'bear', snd: '/er/' },
      { a: 'mane', b: 'rain', snd: '/eɪn/' },
      { a: 'crown', b: 'clown', snd: '/aʊn/' },
      { a: 'hat', b: 'cat', snd: '/æt/' },
      { a: 'snout', b: 'out', snd: '/aʊt/' },
      { a: 'fins', b: 'wins', snd: '/ɪnz/' }
    ],
    matchMode: {
      title: '🐾 動物變裝配件配對樂',
      sub: '先點左邊英文配件、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 變裝配件',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'wings', b: '🪽 翅膀' },
      { a: 'mane', b: '🦁 鬃毛' },
      { a: 'crown', b: '👑 皇冠' },
      { a: 'bandanna', b: '🧣 領巾' },
      { a: 'mask', b: '🎭 面具' },
      { a: 'fins', b: '🦈 魚鰭' },
      { a: 'hat', b: '🎩 帽子' },
      { a: 'snout', b: '🐽 長鼻子' }
    ]
  },
  {
    id: 'lesson-15',
    date: '2026/11/30',
    title: 'All Kinds of Buttons',
    subtitle: '各式各樣的鈕扣（Written by Edie Evans）',
    icon: '🔘',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'Which words in the book tell how buttons can look?',
      zh: '書中哪些詞用來形容鈕扣看起來的樣子呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 形狀比一比',
        emoji: '⚪🟦',
        lines: [
          { en: 'This button is round.', zh: '這顆鈕扣是圓形的。' },
          { en: 'This button is square.', zh: '這顆鈕扣是正方形的。' }
        ],
        rh: ['button', 'round', 'square']
      },
      {
        title: '第 2 組 · 材質比一比',
        emoji: '🪵🪙',
        lines: [
          { en: 'This button is wooden.', zh: '這顆鈕扣是木頭製的。' },
          { en: 'This button is metal.', zh: '這顆鈕扣是金屬製的。' }
        ],
        rh: ['button', 'wooden', 'metal']
      },
      {
        title: '第 3 組 · 顏色與光澤',
        emoji: '🌑✨',
        lines: [
          { en: 'This button is dark.', zh: '這顆鈕扣是深色的。' },
          { en: 'This button is shiny.', zh: '這顆鈕扣是閃亮亮的。' }
        ],
        rh: ['button', 'dark', 'shiny']
      },
      {
        title: '第 4 組 · 大小比一比',
        emoji: '🔹🔷',
        lines: [
          { en: 'This button is small.', zh: '這顆鈕扣很小。' },
          { en: 'This button is large.', zh: '這顆鈕扣很大。' }
        ],
        rh: ['button', 'small', 'large']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Draw your own button. Write this sentence: This button is ___.',
        zh: '畫一顆屬於你自己的鈕扣，並寫下這個句子：「這顆鈕扣是 ___。」'
      },
      {
        icon: '🔢',
        label: 'Math · 數學分類',
        en: 'How could you sort the buttons from this book into two groups? Share your ideas with a partner.',
        zh: '你要怎麼把這本書裡的鈕扣分成兩組呢？和夥伴分享你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'button', p: 'n. /ˈbʌtn/', zh: '鈕扣、按鈕', e: '🔘', core: true, ex: 'This button is round.', exZh: '這顆鈕扣是圓形的。' },
      { w: 'dark', p: 'adj. /dɑːrk/', zh: '深色的、暗的', e: '🌑', core: true, ex: 'This button is dark.', exZh: '這顆鈕扣是深色的。' },
      { w: 'large', p: 'adj. /lɑːrdʒ/', zh: '大的', e: '🔷', core: true, ex: 'This button is large.', exZh: '這顆鈕扣很大。' },
      { w: 'metal', p: 'n. /ˈmetl/', zh: '金屬（的）', e: '🪙', core: true, ex: 'This button is metal.', exZh: '這顆鈕扣是金屬製的。' },
      { w: 'round', p: 'adj. /raʊnd/', zh: '圓形的', e: '⚪', core: true, ex: 'This button is round.', exZh: '這顆鈕扣是圓形的。' },
      { w: 'shiny', p: 'adj. /ˈʃaɪni/', zh: '閃亮的、有光澤的', e: '✨', core: true, ex: 'This button is shiny.', exZh: '這顆鈕扣是閃亮亮的。' },
      { w: 'small', p: 'adj. /smɔːl/', zh: '小的', e: '🔹', core: true, ex: 'This button is small.', exZh: '這顆鈕扣很小。' },
      { w: 'square', p: 'adj. /skwer/', zh: '正方形的', e: '🟦', core: true, ex: 'This button is square.', exZh: '這顆鈕扣是正方形的。' },
      { w: 'wooden', p: 'adj. /ˈwʊdn/', zh: '木頭製的', e: '🪵', core: true, ex: 'This button is wooden.', exZh: '這顆鈕扣是木頭製的。' },
      // 課文與 Connections 延伸單字
      { w: 'kind', p: 'n. /kaɪnd/', zh: '種類', e: '🌈', ex: 'There are all kinds of buttons.', exZh: '有各式各樣的鈕扣。' },
      { w: 'own', p: 'adj. /oʊn/', zh: '自己的', e: '🙋', ex: 'Draw your own button.', exZh: '畫一顆你自己的鈕扣。' },
      { w: 'sentence', p: 'n. /ˈsentəns/', zh: '句子', e: '✍️', ex: 'Write this sentence.', exZh: '寫下這個句子。' },
      { w: 'sort', p: 'v. /sɔːrt/', zh: '分類、整理', e: '🗂️', ex: 'Sort the buttons into two groups.', exZh: '把鈕扣分成兩組。' },
      { w: 'group', p: 'n. /ɡruːp/', zh: '組、群組', e: '📦', ex: 'Put the round buttons in one group.', exZh: '把圓形鈕扣放在同一組。' },
      { w: 'tell', p: 'v. /tel/', zh: '告訴、說明', e: '💬', ex: 'Words tell how buttons look.', exZh: '這些詞說明了鈕扣的樣子。' },
      { w: 'book', p: 'n. /bʊk/', zh: '書本', e: '📖', ex: 'Look at the buttons in this book.', exZh: '看看這本書裡的鈕扣。' },
      // 主題擴充（形狀、材質與外觀形容詞）
      { w: 'plastic', p: 'n. /ˈplæstɪk/', zh: '塑膠（的）', e: '🧴', ex: 'Many buttons are made of plastic.', exZh: '很多鈕扣是塑膠做的。' },
      { w: 'bright', p: 'adj. /braɪt/', zh: '明亮的、鮮豔的', e: '☀️', ex: 'This yellow button is bright.', exZh: '這顆黃色鈕扣很鮮豔。' },
      { w: 'smooth', p: 'adj. /smuːð/', zh: '光滑的', e: '🫧', ex: 'The metal button feels smooth.', exZh: '金屬鈕扣摸起來很光滑。' },
      { w: 'rough', p: 'adj. /rʌf/', zh: '粗糙的', e: '🪨', ex: 'Some wooden buttons feel rough.', exZh: '有些木頭鈕扣摸起來粗粗的。' },
      { w: 'triangle', p: 'n. /ˈtraɪæŋɡl/', zh: '三角形', e: '🔺', ex: 'Can a button be a triangle?', exZh: '鈕扣可以是三角形的嗎？' },
      { w: 'colorful', p: 'adj. /ˈkʌlərfəl/', zh: '五顏六色的', e: '🎨', ex: 'The buttons are very colorful.', exZh: '這些鈕扣五顏六色。' },
      { w: 'shirt', p: 'n. /ʃɜːrt/', zh: '襯衫、上衣', e: '👔', ex: 'My shirt has five small buttons.', exZh: '我的襯衫有五顆小鈕扣。' },
      { w: 'hole', p: 'n. /hoʊl/', zh: '洞、孔', e: '🕳️', ex: 'This button has four holes.', exZh: '這顆鈕扣有四個洞。' }
    ],
    rhymes: [
      { a: 'round', b: 'sound', snd: '/aʊnd/' },
      { a: 'square', b: 'bear', snd: '/er/' },
      { a: 'dark', b: 'park', snd: '/ɑːrk/' },
      { a: 'small', b: 'ball', snd: '/ɔːl/' },
      { a: 'shiny', b: 'tiny', snd: '/aɪni/' },
      { a: 'large', b: 'charge', snd: '/ɑːrdʒ/' }
    ],
    matchMode: {
      title: '🔘 鈕扣特徵配對樂',
      sub: '先點左邊英文形容詞、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文特徵',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'round', b: '⚪ 圓形的' },
      { a: 'square', b: '🟦 正方形的' },
      { a: 'wooden', b: '🪵 木頭製的' },
      { a: 'metal', b: '🪙 金屬製的' },
      { a: 'dark', b: '🌑 深色的' },
      { a: 'shiny', b: '✨ 閃亮亮的' },
      { a: 'small', b: '🔹 小的' },
      { a: 'large', b: '🔷 大的' }
    ]
  },
  {
    id: 'lesson-16',
    date: '2026/11/30',
    title: 'All Kinds of Faces',
    subtitle: '各式各樣的表情',
    icon: '😊',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What kinds of feelings can a face show?',
      zh: '臉部表情可以展現出哪些不同的感受呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 開心與難過',
        emoji: '😊😢',
        lines: [
          { en: 'This face is happy.', zh: '這張臉很開心。' },
          { en: 'This face is sad.', zh: '這張臉很難過。' }
        ],
        rh: ['face', 'happy', 'sad']
      },
      {
        title: '第 2 組 · 抱歉與興奮',
        emoji: '😔🤩',
        lines: [
          { en: 'This face is sorry.', zh: '這張臉很抱歉。' },
          { en: 'This face is excited.', zh: '這張臉很興奮。' }
        ],
        rh: ['face', 'sorry', 'excited']
      },
      {
        title: '第 3 組 · 害怕與害羞',
        emoji: '😱😳',
        lines: [
          { en: 'This face is scared.', zh: '這張臉很害怕。' },
          { en: 'This face is shy.', zh: '這張臉很害羞。' }
        ],
        rh: ['face', 'scared', 'shy']
      },
      {
        title: '第 4 組 · 生氣與想睡',
        emoji: '😠😴',
        lines: [
          { en: 'This face is mad.', zh: '這張臉很生氣。' },
          { en: 'This face is sleepy.', zh: '這張臉很想睡覺。' }
        ],
        rh: ['face', 'mad', 'sleepy']
      }
    ],
    vocab: [
      // 課文核心單字
      { w: 'face', p: 'n. /feɪs/', zh: '臉、表情', e: '🙂', core: true, ex: 'This face is happy.', exZh: '這張臉很開心。' },
      { w: 'happy', p: 'adj. /ˈhæpi/', zh: '開心的、快樂的', e: '😊', core: true, ex: 'This face is happy.', exZh: '這張臉很開心。' },
      { w: 'sad', p: 'adj. /sæd/', zh: '難過的、傷心的', e: '😢', core: true, ex: 'This face is sad.', exZh: '這張臉很難過。' },
      { w: 'sorry', p: 'adj. /ˈsɑːri/', zh: '抱歉的、對不起', e: '😔', core: true, ex: 'This face is sorry.', exZh: '這張臉很抱歉。' },
      { w: 'excited', p: 'adj. /ɪkˈsaɪtɪd/', zh: '興奮的、激動的', e: '🤩', core: true, ex: 'This face is excited.', exZh: '這張臉很興奮。' },
      { w: 'scared', p: 'adj. /skerd/', zh: '害怕的', e: '😱', core: true, ex: 'This face is scared.', exZh: '這張臉很害怕。' },
      { w: 'shy', p: 'adj. /ʃaɪ/', zh: '害羞的', e: '😳', core: true, ex: 'This face is shy.', exZh: '這張臉很害羞。' },
      { w: 'mad', p: 'adj. /mæd/', zh: '生氣的、發火的', e: '😠', core: true, ex: 'This face is mad.', exZh: '這張臉很生氣。' },
      { w: 'sleepy', p: 'adj. /ˈsliːpi/', zh: '想睡的、愛睏的', e: '😴', core: true, ex: 'This face is sleepy.', exZh: '這張臉很想睡覺。' },
      // 主題擴充（情緒與表情）
      { w: 'angry', p: 'adj. /ˈæŋɡri/', zh: '生氣的、憤怒的', e: '😡', ex: 'He looks very angry.', exZh: '他看起來很生氣。' },
      { w: 'surprised', p: 'adj. /sərˈpraɪzd/', zh: '驚訝的', e: '😮', ex: 'She is surprised by the gift.', exZh: '她對這個禮物感到很驚訝。' },
      { w: 'tired', p: 'adj. /ˈtaɪərd/', zh: '疲累的', e: '🥱', ex: 'I feel tired after running.', exZh: '跑完步我覺得好累。' },
      { w: 'bored', p: 'adj. /bɔːrd/', zh: '無聊的', e: '😒', ex: 'The boy looks bored.', exZh: '這個男孩看起來很無聊。' },
      { w: 'proud', p: 'adj. /praʊd/', zh: '驕傲的、自豪的', e: '😎', ex: 'I am proud of myself.', exZh: '我為自己感到驕傲。' },
      { w: 'silly', p: 'adj. /ˈsɪli/', zh: '傻氣的、搞笑的', e: '😜', ex: 'Make a silly face!', exZh: '做一個鬼臉！' },
      { w: 'worried', p: 'adj. /ˈwɜːrid/', zh: '擔心的', e: '😟', ex: 'Do not be worried.', exZh: '不要擔心。' },
      { w: 'calm', p: 'adj. /kɑːm/', zh: '平靜的、冷靜的', e: '😌', ex: 'Take a deep breath and stay calm.', exZh: '深呼吸，保持冷靜。' },
      { w: 'feeling', p: 'n. /ˈfiːlɪŋ/', zh: '感受、情緒', e: '💛', ex: 'Our faces show our feelings.', exZh: '我們的臉會展現出我們的情緒。' },
      // 臉部動作與特徵
      { w: 'smile', p: 'v. /smaɪl/', zh: '微笑', e: '😄', ex: 'Smile when you are happy!', exZh: '開心的時候就微笑吧！' },
      { w: 'cry', p: 'v. /kraɪ/', zh: '哭泣', e: '😭', ex: 'The baby started to cry.', exZh: '小寶寶開始哭了。' },
      { w: 'yawn', p: 'v. /jɔːn/', zh: '打哈欠', e: '🥱', ex: 'I yawn when I am sleepy.', exZh: '我想睡覺的時候會打哈欠。' },
      { w: 'frown', p: 'v. /fraʊn/', zh: '皺眉頭', e: '🙁', ex: 'He frowns when he is mad.', exZh: '他生氣的時候會皺眉頭。' },
      { w: 'blush', p: 'v. /blʌʃ/', zh: '臉紅', e: '😊', ex: 'She blushes when she is shy.', exZh: '她害羞的時候會臉紅。' },
      { w: 'tear', p: 'n. /tɪr/', zh: '眼淚', e: '💧', ex: 'A tear fell down his cheek.', exZh: '一滴眼淚滑落他的臉頰。' }
    ],
    rhymes: [
      { a: 'sad', b: 'mad', snd: '/æd/' },
      { a: 'face', b: 'space', snd: '/eɪs/' },
      { a: 'shy', b: 'cry', snd: '/aɪ/' },
      { a: 'smile', b: 'while', snd: '/aɪl/' },
      { a: 'frown', b: 'clown', snd: '/aʊn/' },
      { a: 'tear', b: 'near', snd: '/ɪr/' }
    ],
    matchMode: {
      title: '😊 情緒表情配對樂',
      sub: '先點左邊英文單字、再點右邊對應的表情意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文情緒',
      rHdr: '➡️ 表情意思'
    },
    matchPairs: [
      { a: 'happy', b: '😊 開心的' },
      { a: 'sad', b: '😢 難過的' },
      { a: 'sorry', b: '😔 抱歉的' },
      { a: 'excited', b: '🤩 興奮的' },
      { a: 'scared', b: '😱 害怕的' },
      { a: 'shy', b: '😳 害羞的' },
      { a: 'mad', b: '😠 生氣的' },
      { a: 'sleepy', b: '😴 想睡的' }
    ]
  },
  {
    id: 'lesson-17',
    date: '2026/11/30',
    title: 'Athletes',
    subtitle: '運動員們',
    icon: '🏅',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What kinds of sports and actions do athletes do?',
      zh: '運動員們會進行哪些運動與動作呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 跑步與踢球',
        emoji: '🏃⚽',
        lines: [
          { en: 'Some athletes run.', zh: '有些運動員跑步。' },
          { en: 'Some athletes kick.', zh: '有些運動員踢球。' }
        ],
        rh: ['athletes', 'run', 'kick']
      },
      {
        title: '第 2 組 · 游泳與跳水',
        emoji: '🏊🤿',
        lines: [
          { en: 'Some athletes swim.', zh: '有些運動員游泳。' },
          { en: 'Some athletes dive.', zh: '有些運動員跳水。' }
        ],
        rh: ['athletes', 'swim', 'dive']
      },
      {
        title: '第 3 組 · 投擲與騎車',
        emoji: '⚾🚴',
        lines: [
          { en: 'Some athletes throw.', zh: '有些運動員投擲。' },
          { en: 'Some athletes ride.', zh: '有些運動員騎車（騎馬）。' }
        ],
        rh: ['athletes', 'throw', 'ride']
      },
      {
        title: '第 4 組 · 划船與獲勝',
        emoji: '🚣🏆',
        lines: [
          { en: 'Some athletes row.', zh: '有些運動員划船。' },
          { en: 'Some athletes win!', zh: '有些運動員贏得勝利！' }
        ],
        rh: ['athletes', 'row', 'win']
      }
    ],
    vocab: [
      // 課文核心單字
      { w: 'athletes', p: 'n. /ˈæθliːts/', zh: '運動員（複數）', e: '🏅', core: true, ex: 'Some athletes run.', exZh: '有些運動員跑步。' },
      { w: 'run', p: 'v. /rʌn/', zh: '跑步', e: '🏃', core: true, ex: 'Some athletes run.', exZh: '有些運動員跑步。' },
      { w: 'kick', p: 'v. /kɪk/', zh: '踢', e: '⚽', core: true, ex: 'Some athletes kick.', exZh: '有些運動員踢球。' },
      { w: 'swim', p: 'v. /swɪm/', zh: '游泳', e: '🏊', core: true, ex: 'Some athletes swim.', exZh: '有些運動員游泳。' },
      { w: 'dive', p: 'v. /daɪv/', zh: '跳水、潛水', e: '🤿', core: true, ex: 'Some athletes dive.', exZh: '有些運動員跳水。' },
      { w: 'throw', p: 'v. /θroʊ/', zh: '投、擲、丟', e: '⚾', core: true, ex: 'Some athletes throw.', exZh: '有些運動員投擲。' },
      { w: 'ride', p: 'v. /raɪd/', zh: '騎乘', e: '🚴', core: true, ex: 'Some athletes ride.', exZh: '有些運動員騎車。' },
      { w: 'row', p: 'v. /roʊ/', zh: '划船', e: '🚣', core: true, ex: 'Some athletes row.', exZh: '有些運動員划船。' },
      { w: 'win', p: 'v. /wɪn/', zh: '贏、獲勝', e: '🏆', core: true, ex: 'Some athletes win!', exZh: '有些運動員贏得勝利！' },
      // 主題擴充（常見運動動作）
      { w: 'some', p: 'det. /sʌm/', zh: '有些、一些', e: '👥', ex: 'Some athletes swim very fast.', exZh: '有些運動員游得很快。' },
      { w: 'jump', p: 'v. /dʒʌmp/', zh: '跳躍', e: '🦘', ex: 'She can jump very high.', exZh: '她可以跳得很高。' },
      { w: 'catch', p: 'v. /kætʃ/', zh: '接住', e: '🧤', ex: 'Catch the ball!', exZh: '接住這顆球！' },
      { w: 'hit', p: 'v. /hɪt/', zh: '打擊、擊中', e: '🏏', ex: 'He can hit the ball far.', exZh: '他可以把球打得很遠。' },
      { w: 'climb', p: 'v. /klaɪm/', zh: '攀爬', e: '🧗', ex: 'Some athletes climb walls.', exZh: '有些運動員會攀岩。' },
      // 主題擴充（比賽與運動精神）
      { w: 'sport', p: 'n. /spɔːrt/', zh: '運動', e: '🏀', ex: 'What is your favorite sport?', exZh: '你最喜歡的運動是什麼？' },
      { w: 'race', p: 'n. /reɪs/', zh: '賽跑、競速比賽', e: '🏁', ex: 'They run in a big race.', exZh: '他們參加一場大型賽跑。' },
      { w: 'team', p: 'n. /tiːm/', zh: '隊伍、團隊', e: '🤝', ex: 'Our team works together.', exZh: '我們的隊伍齊心協力。' },
      { w: 'coach', p: 'n. /koʊtʃ/', zh: '教練', e: '📣', ex: 'The coach helps us practice.', exZh: '教練幫助我們練習。' },
      { w: 'medal', p: 'n. /ˈmedl/', zh: '獎牌', e: '🥇', ex: 'She won a gold medal.', exZh: '她贏得了一面金牌。' },
      { w: 'trophy', p: 'n. /ˈtroʊfi/', zh: '獎盃', e: '🏆', ex: 'The team holds up the trophy.', exZh: '隊伍高舉獎盃。' },
      { w: 'fast', p: 'adj. /fæst/', zh: '快速的', e: '⚡', ex: 'The runner is very fast.', exZh: '這位跑者跑得非常快。' },
      { w: 'strong', p: 'adj. /strɔːŋ/', zh: '強壯的', e: '💪', ex: 'Athletes are very strong.', exZh: '運動員都非常強壯。' },
      { w: 'practice', p: 'v. /ˈpræktɪs/', zh: '練習', e: '🔁', ex: 'Athletes practice every day.', exZh: '運動員每天都練習。' },
      { w: 'cheer', p: 'v. /tʃɪr/', zh: '歡呼、加油', e: '🎉', ex: 'Fans cheer for the athletes.', exZh: '觀眾為運動員們加油歡呼。' }
    ],
    rhymes: [
      { a: 'throw', b: 'row', snd: '/oʊ/' },
      { a: 'run', b: 'fun', snd: '/ʌn/' },
      { a: 'kick', b: 'quick', snd: '/ɪk/' },
      { a: 'dive', b: 'five', snd: '/aɪv/' },
      { a: 'ride', b: 'slide', snd: '/aɪd/' },
      { a: 'win', b: 'spin', snd: '/ɪn/' }
    ],
    matchMode: {
      title: '🏅 運動員動作配對樂',
      sub: '先點左邊英文動作、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文動作',
      rHdr: '➡️ 運動項目'
    },
    matchPairs: [
      { a: 'run', b: '🏃 跑步' },
      { a: 'kick', b: '⚽ 踢球' },
      { a: 'swim', b: '🏊 游泳' },
      { a: 'dive', b: '🤿 跳水' },
      { a: 'throw', b: '⚾ 投擲' },
      { a: 'ride', b: '🚴 騎車' },
      { a: 'row', b: '🚣 划船' },
      { a: 'win', b: '🏆 獲勝' }
    ]
  },
  {
    id: 'lesson-18',
    date: '2026/11/30',
    title: 'Baby Animals',
    subtitle: '動物寶寶們',
    icon: '🐣',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'What are some names for baby animals?',
      zh: '動物寶寶們有哪些專屬的名稱呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 小貓與小狗',
        emoji: '🐱🐶',
        lines: [
          { en: 'This is a kitten.', zh: '這是一隻小貓。' },
          { en: 'This is a puppy.', zh: '這是一隻小狗。' }
        ],
        rh: ['kitten', 'puppy']
      },
      {
        title: '第 2 組 · 小雞與小熊',
        emoji: '🐣🐻',
        lines: [
          { en: 'This is a chick.', zh: '這是一隻小雞。' },
          { en: 'This is a cub.', zh: '這是一隻小熊（或小獅子）。' }
        ],
        rh: ['chick', 'cub']
      },
      {
        title: '第 3 組 · 小牛與小山羊',
        emoji: '🐮🐐',
        lines: [
          { en: 'This is a calf.', zh: '這是一隻小牛。' },
          { en: 'This is a kid.', zh: '這是一隻小山羊。' }
        ],
        rh: ['calf', 'kid']
      },
      {
        title: '第 4 組 · 小綿羊與小馬',
        emoji: '🐑🐴',
        lines: [
          { en: 'This is a lamb.', zh: '這是一隻小綿羊。' },
          { en: 'This is a foal.', zh: '這是一隻小馬。' }
        ],
        rh: ['lamb', 'foal']
      }
    ],
    vocab: [
      // 課文核心單字
      { w: 'baby', p: 'n. /ˈbeɪbi/', zh: '寶寶、幼獸', e: '👶', core: true, ex: 'Baby animals are very cute.', exZh: '動物寶寶們都非常可愛。' },
      { w: 'kitten', p: 'n. /ˈkɪtn/', zh: '小貓', e: '🐱', core: true, ex: 'This is a kitten.', exZh: '這是一隻小貓。' },
      { w: 'puppy', p: 'n. /ˈpʌpi/', zh: '小狗', e: '🐶', core: true, ex: 'This is a puppy.', exZh: '這是一隻小狗。' },
      { w: 'chick', p: 'n. /tʃɪk/', zh: '小雞、雛鳥', e: '🐣', core: true, ex: 'This is a chick.', exZh: '這是一隻小雞。' },
      { w: 'cub', p: 'n. /kʌb/', zh: '幼獸（小熊、小獅、小虎）', e: '🐻', core: true, ex: 'This is a cub.', exZh: '這是一隻小熊。' },
      { w: 'calf', p: 'n. /kæf/', zh: '小牛', e: '🐮', core: true, ex: 'This is a calf.', exZh: '這是一隻小牛。' },
      { w: 'kid', p: 'n. /kɪd/', zh: '小山羊（也指小孩）', e: '🐐', core: true, ex: 'This is a kid.', exZh: '這是一隻小山羊。' },
      { w: 'lamb', p: 'n. /læm/', zh: '小綿羊', e: '🐑', core: true, ex: 'This is a lamb.', exZh: '這是一隻小綿羊。' },
      { w: 'foal', p: 'n. /foʊl/', zh: '小馬', e: '🐴', core: true, ex: 'This is a foal.', exZh: '這是一隻小馬。' },
      // 對應的動物爸媽（成獸）
      { w: 'cat', p: 'n. /kæt/', zh: '貓', e: '🐈', ex: 'A kitten grows into a cat.', exZh: '小貓長大後變成貓。' },
      { w: 'dog', p: 'n. /dɔːɡ/', zh: '狗', e: '🐕', ex: 'A puppy grows into a dog.', exZh: '小狗長大後變成狗。' },
      { w: 'chicken', p: 'n. /ˈtʃɪkɪn/', zh: '雞', e: '🐔', ex: 'A chick grows into a chicken.', exZh: '小雞長大後變成雞。' },
      { w: 'bear', p: 'n. /ber/', zh: '熊', e: '🐻', ex: 'The bear cub likes honey.', exZh: '這隻小熊喜歡蜂蜜。' },
      { w: 'cow', p: 'n. /kaʊ/', zh: '乳牛、母牛', e: '🐄', ex: 'The calf stays with the mother cow.', exZh: '小牛待在母牛身邊。' },
      { w: 'goat', p: 'n. /ɡoʊt/', zh: '山羊', e: '🐐', ex: 'A baby goat is called a kid.', exZh: '山羊寶寶叫做 kid。' },
      { w: 'sheep', p: 'n. /ʃiːp/', zh: '綿羊', e: '🐑', ex: 'The lamb has soft wool like a sheep.', exZh: '小綿羊像綿羊一樣有柔軟的毛。' },
      { w: 'horse', p: 'n. /hɔːrs/', zh: '馬', e: '🐎', ex: 'A foal can run with the horse.', exZh: '小馬可以跟著馬一起奔跑。' },
      // 主題擴充（更多動物寶寶與形容詞）
      { w: 'duckling', p: 'n. /ˈdʌklɪŋ/', zh: '小鴨', e: '🦆', ex: 'The yellow duckling swims in the pond.', exZh: '黃色的小鴨在池塘裡游泳。' },
      { w: 'piglet', p: 'n. /ˈpɪɡlət/', zh: '小豬', e: '🐷', ex: 'The pink piglet plays in the mud.', exZh: '粉紅色的小豬在泥巴裡玩。' },
      { w: 'bunny', p: 'n. /ˈbʌni/', zh: '小兔子', e: '🐰', ex: 'The little bunny hops on the grass.', exZh: '小兔子在草地上跳來跳去。' },
      { w: 'fawn', p: 'n. /fɔːn/', zh: '小鹿', e: '🦌', ex: 'The fawn has white spots.', exZh: '這隻小鹿身上有白色的斑點。' },
      { w: 'joey', p: 'n. /ˈdʒoʊi/', zh: '小袋鼠', e: '🦘', ex: 'A joey lives in its mother’s pouch.', exZh: '小袋鼠住在媽媽的育兒袋裡。' },
      { w: 'cute', p: 'adj. /kjuːt/', zh: '可愛的', e: '🥰', ex: 'The little puppy is so cute!', exZh: '這隻小狗好可愛！' },
      { w: 'grow', p: 'v. /ɡroʊ/', zh: '長大、成長', e: '🌱', ex: 'Baby animals grow fast.', exZh: '動物寶寶長得很快。' }
    ],
    rhymes: [
      { a: 'kitten', b: 'mitten', snd: '/ɪtn/' },
      { a: 'chick', b: 'quick', snd: '/ɪk/' },
      { a: 'cub', b: 'tub', snd: '/ʌb/' },
      { a: 'kid', b: 'hid', snd: '/ɪd/' },
      { a: 'lamb', b: 'jam', snd: '/æm/' },
      { a: 'foal', b: 'bowl', snd: '/oʊl/' }
    ],
    matchMode: {
      title: '🐣 動物寶寶配對樂',
      sub: '先點左邊英文單字、再點右邊對應的動物寶寶配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文名稱',
      rHdr: '➡️ 動物寶寶'
    },
    matchPairs: [
      { a: 'kitten', b: '🐱 小貓' },
      { a: 'puppy', b: '🐶 小狗' },
      { a: 'chick', b: '🐣 小雞' },
      { a: 'cub', b: '🐻 小熊 / 小獅' },
      { a: 'calf', b: '🐮 小牛' },
      { a: 'kid', b: '🐐 小山羊' },
      { a: 'lamb', b: '🐑 小綿羊' },
      { a: 'foal', b: '🐴 小馬' }
    ]
  },
  {
    id: 'lesson-19',
    date: '2026/11/30',
    title: 'Bedtime Counting',
    subtitle: '睡前數羊',
    icon: '🐑',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'How many sheep can you count before bedtime?',
      zh: '睡前你可以數到幾隻綿羊呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 一隻與兩隻',
        emoji: '1️⃣2️⃣',
        lines: [
          { en: 'I count one sheep.', zh: '我數了一隻綿羊。' },
          { en: 'I count two sheep.', zh: '我數了兩隻綿羊。' }
        ],
        rh: ['count', 'one', 'two', 'sheep']
      },
      {
        title: '第 2 組 · 三隻與四隻',
        emoji: '3️⃣4️⃣',
        lines: [
          { en: 'I count three sheep.', zh: '我數了三隻綿羊。' },
          { en: 'I count four sheep.', zh: '我數了四隻綿羊。' }
        ],
        rh: ['count', 'three', 'four', 'sheep']
      },
      {
        title: '第 3 組 · 五隻與六隻',
        emoji: '5️⃣6️⃣',
        lines: [
          { en: 'I count five sheep.', zh: '我數了五隻綿羊。' },
          { en: 'I count six sheep.', zh: '我數了六隻綿羊。' }
        ],
        rh: ['count', 'five', 'six', 'sheep']
      },
      {
        title: '第 4 組 · 七隻與好多隻',
        emoji: '7️⃣🐑',
        lines: [
          { en: 'I count seven sheep.', zh: '我數了七隻綿羊。' },
          { en: 'I count many sheep!', zh: '我數了好多隻綿羊！' }
        ],
        rh: ['count', 'seven', 'many', 'sheep']
      }
    ],
    vocab: [
      // 課文核心單字
      { w: 'bedtime', p: 'n. /ˈbedtaɪm/', zh: '就寢時間、睡覺時間', e: '🛏️', core: true, ex: 'It is bedtime now.', exZh: '現在是睡覺時間了。' },
      { w: 'count', p: 'v. /kaʊnt/', zh: '數數、計算', e: '🔢', core: true, ex: 'I count one sheep.', exZh: '我數了一隻綿羊。' },
      { w: 'sheep', p: 'n. /ʃiːp/', zh: '綿羊（單複數同形）', e: '🐑', core: true, ex: 'I count many sheep!', exZh: '我數了好多隻綿羊！' },
      { w: 'one', p: 'num. /wʌn/', zh: '一', e: '1️⃣', core: true, ex: 'I count one sheep.', exZh: '我數了一隻綿羊。' },
      { w: 'two', p: 'num. /tuː/', zh: '二', e: '2️⃣', core: true, ex: 'I count two sheep.', exZh: '我數了兩隻綿羊。' },
      { w: 'three', p: 'num. /θriː/', zh: '三', e: '3️⃣', core: true, ex: 'I count three sheep.', exZh: '我數了三隻綿羊。' },
      { w: 'four', p: 'num. /fɔːr/', zh: '四', e: '4️⃣', core: true, ex: 'I count four sheep.', exZh: '我數了四隻綿羊。' },
      { w: 'five', p: 'num. /faɪv/', zh: '五', e: '5️⃣', core: true, ex: 'I count five sheep.', exZh: '我數了五隻綿羊。' },
      { w: 'six', p: 'num. /sɪks/', zh: '六', e: '6️⃣', core: true, ex: 'I count six sheep.', exZh: '我數了六隻綿羊。' },
      { w: 'seven', p: 'num. /ˈsevn/', zh: '七', e: '7️⃣', core: true, ex: 'I count seven sheep.', exZh: '我數了七隻綿羊。' },
      { w: 'many', p: 'adj. /ˈmeni/', zh: '許多的', e: '✨', core: true, ex: 'I count many sheep!', exZh: '我數了好多隻綿羊！' },
      // 主題擴充（數字 8～10）
      { w: 'eight', p: 'num. /eɪt/', zh: '八', e: '8️⃣', ex: 'I count eight stars.', exZh: '我數了八顆星星。' },
      { w: 'nine', p: 'num. /naɪn/', zh: '九', e: '9️⃣', ex: 'It is nine o’clock.', exZh: '現在是九點鐘。' },
      { w: 'ten', p: 'num. /ten/', zh: '十', e: '🔟', ex: 'Count from one to ten.', exZh: '從一數到十。' },
      // 主題擴充（睡前與夜晚）
      { w: 'bed', p: 'n. /bed/', zh: '床', e: '🛏️', ex: 'I lie in my warm bed.', exZh: '我躺在溫暖的床上。' },
      { w: 'pillow', p: 'n. /ˈpɪloʊ/', zh: '枕頭', e: '☁️', ex: 'My pillow is very soft.', exZh: '我的枕頭非常柔軟。' },
      { w: 'blanket', p: 'n. /ˈblæŋkɪt/', zh: '棉被、毛毯', e: '🧣', ex: 'Pull up your blanket.', exZh: '把棉被拉上來蓋好。' },
      { w: 'pajamas', p: 'n. /pəˈdʒɑːməz/', zh: '睡衣', e: '👚', ex: 'Put on your pajamas.', exZh: '穿上你的睡衣。' },
      { w: 'moon', p: 'n. /muːn/', zh: '月亮', e: '🌙', ex: 'The moon shines at night.', exZh: '月亮在夜晚發光。' },
      { w: 'star', p: 'n. /stɑːr/', zh: '星星', e: '⭐', ex: 'Look at the bright star.', exZh: '看那顆明亮的星星。' },
      { w: 'night', p: 'n. /naɪt/', zh: '夜晚', e: '🌃', ex: 'The night is quiet.', exZh: '夜晚很安靜。' },
      { w: 'dream', p: 'n. /driːm/', zh: '夢、作夢', e: '💭', ex: 'Have a sweet dream!', exZh: '祝你有個甜美的夢！' },
      { w: 'sleep', p: 'v. /sliːp/', zh: '睡覺', e: '😴', ex: 'Time to go to sleep.', exZh: '該去睡覺囉。' },
      { w: 'goodnight', p: 'int. /ˌɡʊdˈnaɪt/', zh: '晚安', e: '🌜', ex: 'Goodnight, Mom and Dad!', exZh: '晚安，爸爸媽媽！' }
    ],
    rhymes: [
      { a: 'sheep', b: 'sleep', snd: '/iːp/' },
      { a: 'one', b: 'sun', snd: '/ʌn/' },
      { a: 'two', b: 'blue', snd: '/uː/' },
      { a: 'three', b: 'tree', snd: '/iː/' },
      { a: 'four', b: 'door', snd: '/ɔːr/' },
      { a: 'night', b: 'light', snd: '/aɪt/' }
    ],
    matchMode: {
      title: '🐑 睡前數羊配對樂',
      sub: '先點左邊英文數字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文數字',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'one', b: '1️⃣ 一' },
      { a: 'two', b: '2️⃣ 二' },
      { a: 'three', b: '3️⃣ 三' },
      { a: 'four', b: '4️⃣ 四' },
      { a: 'five', b: '5️⃣ 五' },
      { a: 'six', b: '6️⃣ 六' },
      { a: 'seven', b: '7️⃣ 七' },
      { a: 'many', b: '🐑 許多的' }
    ]
  },
  {
    id: 'lesson-20',
    date: '2026/11/30',
    title: 'Shapes in Nature',
    subtitle: '大自然裡的形狀',
    icon: '🌿',
    defaultCard: 'season',
    focusQuestion: {
      en: 'What shapes can you see in nature?',
      zh: '你在大自然裡可以看到哪些形狀呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 圓形與正方形',
        emoji: '🦉🪙',
        lines: [
          { en: 'I see a circle shape.', zh: '我看見一個圓形。（貓頭鷹的眼睛）' },
          { en: 'I see a square shape.', zh: '我看見一個正方形。（黃鐵礦結晶）' }
        ],
        rh: ['see', 'circle', 'square', 'shape']
      },
      {
        title: '第 2 組 · 三角形與橢圓形',
        emoji: '🏜️🍊',
        lines: [
          { en: 'I see a triangle shape.', zh: '我看見一個三角形。（猶他州拱門國家公園）' },
          { en: 'I see an oval shape.', zh: '我看見一個橢圓形。（金桔）' }
        ],
        rh: ['see', 'triangle', 'oval', 'shape']
      },
      {
        title: '第 3 組 · 星形與螺旋形',
        emoji: '🌺🐌',
        lines: [
          { en: 'I see a star shape.', zh: '我看見一個星形。（蔦蘿／星星花）' },
          { en: 'I see a spiral shape.', zh: '我看見一個螺旋形。（條紋蝸牛）' }
        ],
        rh: ['see', 'star', 'spiral', 'shape']
      },
      {
        title: '第 4 組 · 心形與各種形狀',
        emoji: '🌸🐞',
        lines: [
          { en: 'I see a heart shape.', zh: '我看見一個愛心形狀。（荷包牡丹）' },
          { en: 'I see shapes.', zh: '我看見好多形狀。（紅椿象）' }
        ],
        rh: ['see', 'heart', 'shapes']
      }
    ],
    vocab: [
      // 課文核心單字
      { w: 'shape', p: 'n. /ʃeɪp/', zh: '形狀', e: '🔷', core: true, ex: 'I see shapes.', exZh: '我看見好多形狀。' },
      { w: 'nature', p: 'n. /ˈneɪtʃər/', zh: '大自然', e: '🌿', core: true, ex: 'We can find many shapes in nature.', exZh: '我們可以在大自然裡找到許多形狀。' },
      { w: 'circle', p: 'n. /ˈsɜːrkl/', zh: '圓形', e: '⭕', core: true, ex: 'I see a circle shape.', exZh: '我看見一個圓形。' },
      { w: 'square', p: 'n. /skwer/', zh: '正方形', e: '🟦', core: true, ex: 'I see a square shape.', exZh: '我看見一個正方形。' },
      { w: 'triangle', p: 'n. /ˈtraɪæŋɡl/', zh: '三角形', e: '🔺', core: true, ex: 'I see a triangle shape.', exZh: '我看見一個三角形。' },
      { w: 'oval', p: 'n. /ˈoʊvl/', zh: '橢圓形', e: '🥚', core: true, ex: 'I see an oval shape.', exZh: '我看見一個橢圓形。' },
      { w: 'star', p: 'n. /stɑːr/', zh: '星形、星星', e: '⭐', core: true, ex: 'I see a star shape.', exZh: '我看見一個星形。' },
      { w: 'spiral', p: 'n. /ˈspaɪrəl/', zh: '螺旋形', e: '🌀', core: true, ex: 'I see a spiral shape.', exZh: '我看見一個螺旋形。' },
      { w: 'heart', p: 'n. /hɑːrt/', zh: '心形、愛心', e: '❤️', core: true, ex: 'I see a heart shape.', exZh: '我看見一個愛心形狀。' },
      { w: 'see', p: 'v. /siː/', zh: '看見', e: '👀', core: true, ex: 'I see a circle shape.', exZh: '我看見一個圓形。' },
      // 課本插圖實景專有名詞（完整 8 個）
      { w: 'saw-whet owl', p: 'n. /ˈsɔːwet aʊl/', zh: '鋸磨貓頭鷹', e: '🦉', ex: 'A saw-whet owl has big circle eyes.', exZh: '鋸磨貓頭鷹有著大大的圓眼睛。' },
      { w: 'iron pyrite', p: 'n. /ˌaɪərn ˈpaɪraɪt/', zh: '黃鐵礦（愚人金）', e: '🪙', ex: 'Iron pyrite is also called fool’s gold.', exZh: '黃鐵礦也被稱為「愚人金」。' },
      { w: 'Arches National Park', p: 'n. /ˈɑːrtʃɪz ˈnæʃnəl pɑːrk/', zh: '猶他州拱門國家公園', e: '🏜️', ex: 'Arches National Park is in Utah.', exZh: '拱門國家公園位於猶他州。' },
      { w: 'kumquat', p: 'n. /ˈkʌmkwɑːt/', zh: '金桔、金棗', e: '🍊', ex: 'A kumquat has an oval shape.', exZh: '金桔是橢圓形的。' },
      { w: 'cypress vine', p: 'n. /ˈsaɪprəs vaɪn/', zh: '蔦蘿（星星花 / star glory）', e: '🌺', ex: 'A cypress vine flower looks like a star.', exZh: '蔦蘿的花朵看起來像一顆星星。' },
      { w: 'banded snail', p: 'n. /ˈbændɪd sneɪl/', zh: '條紋蝸牛', e: '🐌', ex: 'The banded snail has a spiral shell.', exZh: '條紋蝸牛有著螺旋形的殼。' },
      { w: 'bleeding heart', p: 'n. /ˌbliːdɪŋ ˈhɑːrt/', zh: '荷包牡丹（滴血之心花）', e: '🌸', ex: 'The bleeding heart flower has a heart shape.', exZh: '荷包牡丹的花朵是愛心形狀的。' },
      { w: 'fire bug', p: 'n. /ˈfaɪər bʌɡ/', zh: '紅椿象（火蟲）', e: '🐞', ex: 'A fire bug has shapes on its back.', exZh: '紅椿象的背上有特別的形狀。' },
      // 主題延伸單字
      { w: 'owl', p: 'n. /aʊl/', zh: '貓頭鷹', e: '🦉', ex: 'The owl wakes up at night.', exZh: '貓頭鷹在夜晚醒來。' },
      { w: 'snail', p: 'n. /sneɪl/', zh: '蝸牛', e: '🐌', ex: 'The snail moves very slowly.', exZh: '蝸牛移動得非常慢。' },
      { w: 'gold', p: 'n. /ɡoʊld/', zh: '黃金、金色的', e: '✨', ex: 'Iron pyrite shines like gold.', exZh: '黃鐵礦像黃金一樣閃閃發亮。' },
      { w: 'vine', p: 'n. /vaɪn/', zh: '藤蔓', e: '🌱', ex: 'The green vine climbs up the wall.', exZh: '綠色的藤蔓爬上牆壁。' },
      { w: 'rectangle', p: 'n. /ˈrektæŋɡl/', zh: '長方形', e: '▬', ex: 'The door is a rectangle.', exZh: '這扇門是長方形的。' },
      { w: 'diamond', p: 'n. /ˈdaɪmənd/', zh: '菱形、鑽石形', e: '💎', ex: 'The kite has a diamond shape.', exZh: '風箏是菱形的。' }
    ],
    rhymes: [
      { a: 'shape', b: 'grape', snd: '/eɪp/' },
      { a: 'square', b: 'bear', snd: '/er/' },
      { a: 'star', b: 'car', snd: '/ɑːr/' },
      { a: 'heart', b: 'part', snd: '/ɑːrt/' },
      { a: 'snail', b: 'tail', snd: '/eɪl/' },
      { a: 'gold', b: 'cold', snd: '/oʊld/' }
    ],
    matchMode: {
      title: '🌿 大自然形狀配對樂',
      sub: '先點左邊大自然景物、再點右邊對應的形狀配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 大自然景物',
      rHdr: '➡️ 對應形狀'
    },
    matchPairs: [
      { a: 'saw-whet owl', b: '⭕ 圓形 (circle)' },
      { a: 'iron pyrite', b: '🟦 正方形 (square)' },
      { a: 'Arches National Park', b: '🔺 三角形 (triangle)' },
      { a: 'kumquat', b: '🥚 橢圓形 (oval)' },
      { a: 'cypress vine', b: '⭐ 星形 (star)' },
      { a: 'banded snail', b: '🌀 螺旋形 (spiral)' },
      { a: 'bleeding heart', b: '❤️ 愛心形 (heart)' },
      { a: 'fire bug', b: '🔷 各種形狀 (shapes)' }
    ]
  },
  {
    id: 'lesson-21',
    date: '2026/12/04',
    title: "Grasshopper's Gross Lunch",
    subtitle: '蚱蜢的噁心午餐（Written by Alyse Sweeney）',
    icon: '🦗',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'What new foods does Grasshopper try in the forest, and what does he like best?',
      zh: '蚱蜢在森林裡嘗試了哪些新食物？最後牠最喜歡吃什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 每天吃草與葉子（P.3-4）',
        emoji: '🌿🌱',
        lines: [
          { en: 'Day after day, the green grasshopper grazed.', zh: '日復一日，這隻綠色的蚱蜢啃食著植物。' },
          { en: 'Most of the time, Grasshopper grazed on green leaves.', zh: '大部分的時候，蚱蜢都在啃綠色的葉子。' },
          { en: 'Sometimes, he grazed on grass.', zh: '有時候，牠會啃草吃。' }
        ],
        rh: ['green', 'grasshopper', 'grazed', 'grass']
      },
      {
        title: '第 2 組 · 前往森林找新食物（P.5-6）',
        emoji: '🌲😁',
        lines: [
          { en: 'But Grasshopper was tired of grazing on green leaves and grass.', zh: '但是蚱蜢吃膩了綠葉和青草。' },
          { en: '"I\'m going to eat new food today," he said. Then, he hopped into the forest.', zh: '「我今天要吃新食物，」牠說。接著，牠跳進了森林裡。' },
          { en: 'Grasshopper grinned when he saw all the new food to eat.', zh: '當蚱蜢看到這麼多新食物可以吃時，牠露齒大笑了起來。' }
        ],
        rh: ['grazing', 'green', 'grass', 'grinned']
      },
      {
        title: '第 3 組 · 嘗試漿果與堅果（P.7-8）',
        emoji: '🫐🌰',
        lines: [
          { en: '"Maybe these green berries will taste great," said Grasshopper. "Gross!" he groaned.', zh: '「也許這些綠色漿果嚐起來會很棒，」蚱蜢說。「好噁心！」牠呻吟道。' },
          { en: 'He hopped to find something else to eat.', zh: '牠跳走去找別的東西吃。' },
          { en: '"Maybe these gray nuts will taste great," said Grasshopper. "Gross!" he groaned, hopping on.', zh: '「也許這些灰色的堅果嚐起來會很棒，」蚱蜢說。「好噁心！」牠呻吟著，繼續往前跳。' }
        ],
        rh: ['green', 'great', 'Gross', 'groaned', 'gray']
      },
      {
        title: '第 4 組 · 嘗試蜂蜜與回家（P.9）',
        emoji: '🍯😠',
        lines: [
          { en: '"Maybe this sweet honey will taste great," said Grasshopper. "Gross!" he groaned.', zh: '「也許這甜甜的蜂蜜嚐起來會很棒，」蚱蜢說。「好噁心！」牠呻吟道。' },
          { en: '"I\'m hopping home to graze on green leaves and grass," said the grumpy grasshopper.', zh: '「我要跳回家吃綠葉和青草了，」這隻壞脾氣的蚱蜢說。' }
        ],
        rh: ['great', 'Gross', 'groaned', 'graze', 'green', 'grass', 'grumpy', 'grasshopper']
      },
      {
        title: '第 5 組 · 朋友的安慰與快樂結局（P.10-12）',
        emoji: '🐜💚',
        lines: [
          { en: 'At home, Grasshopper greeted his friends. He said, "I just ate berries, nuts, and honey."', zh: '回到家，蚱蜢和朋友們打招呼。牠說：「我剛才吃了漿果、堅果和蜂蜜。」' },
          { en: '"Those foods aren\'t great for grasshoppers like me. They\'re gross!" he said.', zh: '「那些食物不適合像我這樣的蚱蜢，它們好噁心！」牠說。' },
          { en: 'His friends said, "Don\'t you know? Green leaves and grass are the greatest foods for grasshoppers."', zh: '牠的朋友們說：「你不知道嗎？綠葉和青草對蚱蜢來說就是最棒的食物。」' },
          { en: '"Be glad you are a grasshopper!" they said.', zh: '「為自己是一隻蚱蜢感到開心吧！」牠們說。' },
          { en: 'Now Grasshopper always grins as he grazes on green leaves and grass.', zh: '現在，蚱蜢在吃綠葉和青草時，總是開心地露齒大笑。' }
        ],
        rh: ['greeted', 'great', 'grasshoppers', 'gross', 'Green', 'grass', 'greatest', 'grins', 'grazes']
      }
    ],
    vocab: [
      // 核心 gr- 發音字群
      { w: 'grasshopper', p: 'n. /ˈɡræshɑːpər/', zh: '蚱蜢、蝗蟲', e: '🦗', core: true, ex: 'The green grasshopper grazed on leaves.', exZh: '這隻綠色的蚱蜢啃食著葉子。' },
      { w: 'gross', p: 'adj. /ɡroʊs/', zh: '噁心的、難吃的', e: '🤢', core: true, ex: '"Gross!" he groaned.', exZh: '「好噁心！」牠呻吟道。' },
      { w: 'graze', p: 'v. /ɡreɪz/', zh: '吃草、啃食植物', e: '🌿', core: true, ex: 'Now Grasshopper always grins as he grazes.', exZh: '現在蚱蜢吃草時總是開心地笑。' },
      { w: 'green', p: 'adj. /ɡriːn/', zh: '綠色的', e: '🟢', core: true, ex: 'Green leaves are great for grasshoppers.', exZh: '綠葉對蚱蜢來說很棒。' },
      { w: 'grass', p: 'n. /ɡræs/', zh: '草、青草', e: '🌱', core: true, ex: 'Grasshopper grazed on grass.', exZh: '蚱蜢在草地上吃草。' },
      { w: 'grin', p: 'v. /ɡrɪn/', zh: '露齒大笑', e: '😁', core: true, ex: 'Now Grasshopper always grins.', exZh: '現在蚱蜢總是露齒大笑。' },
      { w: 'great', p: 'adj. /ɡreɪt/', zh: '很棒的、極好的', e: '👍', core: true, ex: 'Maybe these berries will taste great.', exZh: '也許這些漿果嚐起來會很棒。' },
      { w: 'groan', p: 'v. /ɡroʊn/', zh: '呻吟、嘆氣抱怨', e: '😩', core: true, ex: '"Gross!" he groaned.', exZh: '「好噁心！」牠呻吟道。' },
      { w: 'gray', p: 'adj. /ɡreɪ/', zh: '灰色的', e: '🩶', core: true, ex: 'Maybe these gray nuts will taste great.', exZh: '也許這些灰色堅果嚐起來會很棒。' },
      { w: 'grumpy', p: 'adj. /ˈɡrʌmpi/', zh: '壞脾氣的、暴躁的', e: '😠', core: true, ex: 'Said the grumpy grasshopper.', exZh: '這隻壞脾氣的蚱蜢說。' },
      { w: 'greet', p: 'v. /ɡriːt/', zh: '打招呼、問候', e: '👋', core: true, ex: 'Grasshopper greeted his friends.', exZh: '蚱蜢和牠的朋友們打招呼。' },
      // 課文延伸單字
      { w: 'always', p: 'adv. /ˈɔːlweɪz/', zh: '總是、一直', e: '♾️', ex: 'Now Grasshopper always grins as he grazes.', exZh: '現在蚱蜢吃草時總是開心地笑。' },
      { w: 'lunch', p: 'n. /lʌntʃ/', zh: '午餐', e: '🍱', ex: 'This story is about Grasshopper\'s lunch.', exZh: '這個故事是關於蚱蜢的午餐。' },
      { w: 'leaves', p: 'n. /liːvz/', zh: '葉子（複數）', e: '🍃', ex: 'Most of the time, he grazed on green leaves.', exZh: '大部分的時候，牠都在啃綠色的葉子。' },
      { w: 'tired', p: 'adj. /ˈtaɪərd/', zh: '厭倦的、疲累的', e: '😮‍💨', ex: 'Grasshopper was tired of eating grass.', exZh: '蚱蜢吃膩了青草。' },
      { w: 'hop', p: 'v. /hɑːp/', zh: '單腳跳、跳躍', e: '🦘', ex: 'Then, he hopped into the forest.', exZh: '接著，牠跳進了森林裡。' },
      { w: 'forest', p: 'n. /ˈfɔːrɪst/', zh: '森林', e: '🌲', ex: 'He found new food in the forest.', exZh: '牠在森林裡找到了新食物。' },
      { w: 'berries', p: 'n. /ˈberiz/', zh: '漿果（複數）', e: '🫐', ex: 'I just ate berries, nuts, and honey.', exZh: '我剛才吃了漿果、堅果和蜂蜜。' },
      { w: 'nuts', p: 'n. /nʌts/', zh: '堅果（複數）', e: '🌰', ex: 'He did not like the gray nuts.', exZh: '牠不喜歡那些灰色的堅果。' },
      { w: 'honey', p: 'n. /ˈhʌni/', zh: '蜂蜜', e: '🍯', ex: 'Maybe this sweet honey will taste great.', exZh: '也許這甜甜的蜂蜜嚐起來會很棒。' },
      { w: 'taste', p: 'v. /teɪst/', zh: '嚐起來、品嚐', e: '👅', ex: 'Green leaves taste great to him.', exZh: '綠葉對牠來說嚐起來很棒。' },
      { w: 'sweet', p: 'adj. /swiːt/', zh: '甜的', e: '🍬', ex: 'Honey is very sweet.', exZh: '蜂蜜非常甜。' },
      { w: 'maybe', p: 'adv. /ˈmeɪbi/', zh: '也許、可能', e: '🤔', ex: 'Maybe this food will taste great.', exZh: '也許這個食物嚐起來會很棒。' },
      { w: 'friends', p: 'n. /frendz/', zh: '朋友（複數）', e: '🤝', ex: 'At home, he greeted his friends.', exZh: '回到家，牠和朋友們打招呼。' },
      { w: 'glad', p: 'adj. /ɡlæd/', zh: '開心的、高興的', e: '😊', ex: 'Be glad you are a grasshopper!', exZh: '為自己是一隻蚱蜢感到開心吧！' }
    ],
    rhymes: [
      { a: 'grass', b: 'class', snd: '/æs/' },
      { a: 'grin', b: 'win', snd: '/ɪn/' },
      { a: 'great', b: 'plate', snd: '/eɪt/' },
      { a: 'gray', b: 'day', snd: '/eɪ/' },
      { a: 'sweet', b: 'greet', snd: '/iːt/' },
      { a: 'glad', b: 'sad', snd: '/æd/' }
    ],
    matchMode: {
      title: '🦗 蚱蜢的午餐配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'grasshopper', b: '🦗 蚱蜢' },
      { a: 'gross', b: '🤢 噁心的' },
      { a: 'berries', b: '🫐 漿果' },
      { a: 'nuts', b: '🌰 堅果' },
      { a: 'honey', b: '🍯 蜂蜜' },
      { a: 'grin', b: '😁 露齒大笑' },
      { a: 'grumpy', b: '😠 壞脾氣的' },
      { a: 'forest', b: '🌲 森林' }
    ]
  },
  {
    id: 'lesson-22',
    date: '2026/12/06',
    title: 'After School',
    subtitle: '放學後的快樂時光（Written by Elizabeth Jane Pustilnik）',
    icon: '🎒',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What are some ways to have fun after school?',
      zh: '放學後有哪些好玩的方式可以度過呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 讀書與玩球（P.3-4）',
        emoji: '📝⚽',
        lines: [
          { en: 'I like to study after school.', zh: '我喜歡在放學後讀書。' },
          { en: 'I like to play after school.', zh: '我喜歡在放學後玩耍。' }
        ],
        rh: ['study', 'play', 'after', 'school']
      },
      {
        title: '第 2 組 · 跳舞與演戲（P.5-6）',
        emoji: '🩰🎭',
        lines: [
          { en: 'I like to dance after school.', zh: '我喜歡在放學後跳舞。' },
          { en: 'I like to act after school.', zh: '我喜歡在放學後演戲。' }
        ],
        rh: ['dance', 'act', 'after', 'school']
      },
      {
        title: '第 3 組 · 閱讀與唱歌（P.7-8）',
        emoji: '📚🎤',
        lines: [
          { en: 'I like to read after school.', zh: '我喜歡在放學後閱讀。' },
          { en: 'I like to sing after school.', zh: '我喜歡在放學後唱歌。' }
        ],
        rh: ['read', 'sing', 'after', 'school']
      },
      {
        title: '第 4 組 · 騎腳踏車與同樂（P.9-10）',
        emoji: '🚲🎉',
        lines: [
          { en: 'I like to bike after school.', zh: '我喜歡在放學後騎腳踏車。' },
          { en: 'We like to have fun after school.', zh: '我們喜歡在放學後玩得開心。' }
        ],
        rh: ['bike', 'fun', 'after', 'school']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Make a new page for this book. Draw a picture and write this sentence: I like to ___ after school.',
        zh: '為這本書製作新的一頁。畫一張圖並寫下這個句子：「我喜歡在放學後 ___。」'
      },
      {
        icon: '📊',
        label: 'Math · 數學統計',
        en: 'What do your classmates do after school? Make a bar graph as a class to show this information.',
        zh: '你的同學們放學後都做些什麼呢？全班一起製作一張長條圖來呈現這些資訊。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'act', p: 'v. /ækt/', zh: '演戲、表演', e: '🎭', core: true, ex: 'I like to act after school.', exZh: '我喜歡在放學後演戲。' },
      { w: 'bike', p: 'v. /baɪk/', zh: '騎腳踏車（也作名詞：腳踏車）', e: '🚲', core: true, ex: 'I like to bike after school.', exZh: '我喜歡在放學後騎腳踏車。' },
      { w: 'dance', p: 'v. /dæns/', zh: '跳舞', e: '🩰', core: true, ex: 'I like to dance after school.', exZh: '我喜歡在放學後跳舞。' },
      { w: 'play', p: 'v. /pleɪ/', zh: '玩耍、運動', e: '⚽', core: true, ex: 'I like to play after school.', exZh: '我喜歡在放學後玩耍。' },
      { w: 'sing', p: 'v. /sɪŋ/', zh: '唱歌', e: '🎤', core: true, ex: 'I like to sing after school.', exZh: '我喜歡在放學後唱歌。' },
      { w: 'study', p: 'v. /ˈstʌdi/', zh: '讀書、學習', e: '📝', core: true, ex: 'I like to study after school.', exZh: '我喜歡在放學後讀書。' },
      // 課文與 Connections 延伸單字
      { w: 'after', p: 'prep. /ˈæftər/', zh: '在……之後', e: '⏰', ex: 'We like to have fun after school.', exZh: '我們喜歡在放學後玩得開心。' },
      { w: 'school', p: 'n. /skuːl/', zh: '學校', e: '🏫', ex: 'I walk home after school.', exZh: '我放學後走路回家。' },
      { w: 'read', p: 'v. /riːd/', zh: '閱讀、看書', e: '📚', ex: 'I like to read after school.', exZh: '我喜歡在放學後閱讀。' },
      { w: 'fun', p: 'n. /fʌn/', zh: '樂趣、好玩的事', e: '🎉', ex: 'We like to have fun after school.', exZh: '我們喜歡在放學後玩得開心。' },
      { w: 'like', p: 'v. /laɪk/', zh: '喜歡', e: '❤️', ex: 'I like to sing with my friends.', exZh: '我喜歡和朋友一起唱歌。' },
      { w: 'classmate', p: 'n. /ˈklæsmeɪt/', zh: '同學', e: '🧑‍🤝‍🧑', ex: 'What do your classmates do after school?', exZh: '你的同學們放學後都做些什麼？' },
      { w: 'bar graph', p: 'n. /ˈbɑːr ɡræf/', zh: '長條圖', e: '📊', ex: 'Make a bar graph as a class.', exZh: '全班一起製作一張長條圖。' },
      { w: 'information', p: 'n. /ˌɪnfərˈmeɪʃn/', zh: '資訊、資料', e: 'ℹ️', ex: 'The graph shows this information.', exZh: '這張圖表呈現了這些資訊。' },
      { w: 'page', p: 'n. /peɪdʒ/', zh: '頁、書頁', e: '📄', ex: 'Make a new page for this book.', exZh: '為這本書製作新的一頁。' },
      { w: 'picture', p: 'n. /ˈpɪktʃər/', zh: '圖畫、圖片', e: '🖼️', ex: 'Draw a picture of your favorite activity.', exZh: '畫一張你最喜歡的活動的圖。' },
      // 主題擴充（放學後活動與場景）
      { w: 'soccer', p: 'n. /ˈsɑːkər/', zh: '足球', e: '⚽', ex: 'The boys play soccer on the grass.', exZh: '男孩們在草地上踢足球。' },
      { w: 'library', p: 'n. /ˈlaɪbreri/', zh: '圖書館', e: '📖', ex: 'She likes to read in the library.', exZh: '她喜歡在圖書館看書。' },
      { w: 'stage', p: 'n. /steɪdʒ/', zh: '舞台', e: '🎪', ex: 'He acts in a play on the stage.', exZh: '他在舞台上演出話劇。' },
      { w: 'song', p: 'n. /sɔːŋ/', zh: '歌曲', e: '🎵', ex: 'They sing a happy song together.', exZh: '他們一起唱一首快樂的歌。' },
      { w: 'helmet', p: 'n. /ˈhelmɪt/', zh: '安全帽、頭盔', e: '🪖', ex: 'Wear a helmet when you bike.', exZh: '騎腳踏車時要戴安全帽。' },
      { w: 'homework', p: 'n. /ˈhoʊmwɜːrk/', zh: '家庭作業', e: '✏️', ex: 'I do my homework before dinner.', exZh: '我在晚餐前寫家庭作業。' },
      { w: 'draw', p: 'v. /drɔː/', zh: '畫畫', e: '🖍️', ex: 'I like to draw animals after school.', exZh: '我喜歡在放學後畫動物。' },
      { w: 'club', p: 'n. /klʌb/', zh: '社團、俱樂部', e: '🌟', ex: 'She joins the dance club at school.', exZh: '她參加了學校的舞蹈社。' }
    ],
    rhymes: [
      { a: 'play', b: 'day', snd: '/eɪ/' },
      { a: 'sing', b: 'ring', snd: '/ɪŋ/' },
      { a: 'bike', b: 'like', snd: '/aɪk/' },
      { a: 'read', b: 'seed', snd: '/iːd/' },
      { a: 'fun', b: 'run', snd: '/ʌn/' },
      { a: 'school', b: 'cool', snd: '/uːl/' }
    ],
    matchMode: {
      title: '🎒 放學活動配對樂',
      sub: '先點左邊英文動詞、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 放學活動',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'study', b: '📝 讀書' },
      { a: 'play', b: '⚽ 玩耍' },
      { a: 'dance', b: '🩰 跳舞' },
      { a: 'act', b: '🎭 演戲' },
      { a: 'read', b: '📚 閱讀' },
      { a: 'sing', b: '🎤 唱歌' },
      { a: 'bike', b: '🚲 騎腳踏車' },
      { a: 'have fun', b: '🎉 玩得開心' }
    ]
  }
];
