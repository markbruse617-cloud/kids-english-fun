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
  },
  {
    id: 'lesson-23',
    date: '2026/12/06',
    title: 'The Bookstore',
    subtitle: '逛逛書店（Written by Sarah Ghusson）',
    icon: '📚',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What can you see in a bookstore?',
      zh: '你在書店裡可以看到什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 推門走進書店（P.3-4）',
        emoji: '🚪🏠',
        lines: [
          { en: 'The door.', zh: '這扇門。' },
          { en: 'The room.', zh: '這個空間（房間）。' }
        ],
        rh: ['door', 'room']
      },
      {
        title: '第 2 組 · 書本與店員（P.5-6）',
        emoji: '📖🧑‍💼',
        lines: [
          { en: 'The books.', zh: '這些書本。' },
          { en: 'The helpers.', zh: '這些小幫手（店員）。' }
        ],
        rh: ['books', 'helpers']
      },
      {
        title: '第 3 組 · 椅子與故事（P.7-8）',
        emoji: '🛋️🐉',
        lines: [
          { en: 'The chair.', zh: '這張椅子。' },
          { en: 'The story.', zh: '這個故事。' }
        ],
        rh: ['chair', 'story']
      },
      {
        title: '第 4 組 · 點心與書店（P.9-10）',
        emoji: '🧁🏪',
        lines: [
          { en: 'The snacks.', zh: '這些點心。' },
          { en: 'The bookstore.', zh: '這間書店。' }
        ],
        rh: ['snacks', 'bookstore']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'What is something else you can see at a bookstore? Draw a picture and label it.',
        zh: '你在書店裡還可以看到什麼別的東西呢？畫一張圖並標上名稱。'
      },
      {
        icon: '🤝',
        label: 'Social Studies · 社會探索',
        en: 'How is a bookstore different from a library? How is it the same? Discuss your ideas with a partner.',
        zh: '書店和圖書館有什麼不一樣？又有什麼相同的地方？和夥伴討論你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'bookstore', p: 'n. /ˈbʊkstɔːr/', zh: '書店', e: '🏪', core: true, ex: 'What can you see in a bookstore?', exZh: '你在書店裡可以看到什麼呢？' },
      { w: 'chair', p: 'n. /tʃer/', zh: '椅子', e: '🛋️', core: true, ex: 'We sit on the red chair to read.', exZh: '我們坐在紅色的椅子上看書。' },
      { w: 'helpers', p: 'n. /ˈhelpərz/', zh: '幫手、店員（複數）', e: '🧑‍💼', core: true, ex: 'The helpers find a good book for us.', exZh: '店員幫我們找了一本好書。' },
      { w: 'room', p: 'n. /ruːm/', zh: '房間、室內空間', e: '🏠', core: true, ex: 'The room is full of colorful books.', exZh: '這個空間裡擺滿了五顏六色的書。' },
      { w: 'snacks', p: 'n. /snæks/', zh: '點心、零食（複數）', e: '🧁', core: true, ex: 'We buy sweet snacks at the bookstore.', exZh: '我們在書店買了甜甜的點心。' },
      { w: 'story', p: 'n. /ˈstɔːri/', zh: '故事', e: '📖', core: true, ex: 'Grandma reads a fun story to me.', exZh: '奶奶唸了一個有趣的故事給我聽。' },
      // 課文與 Connections 延伸單字
      { w: 'door', p: 'n. /dɔːr/', zh: '門', e: '🚪', ex: 'Open the red door to go inside.', exZh: '打開紅色的門走進去。' },
      { w: 'books', p: 'n. /bʊks/', zh: '書本（複數）', e: '📚', ex: 'There are many books on the shelf.', exZh: '書架上有好多書。' },
      { w: 'library', p: 'n. /ˈlaɪbreri/', zh: '圖書館', e: '🏛️', ex: 'How is a bookstore different from a library?', exZh: '書店和圖書館有什麼不同？' },
      { w: 'label', p: 'v. /ˈleɪbl/', zh: '標示、貼標籤', e: '🏷️', ex: 'Draw a picture and label it.', exZh: '畫一張圖並標上名稱。' },
      { w: 'same', p: 'adj. /seɪm/', zh: '相同的', e: '👯', ex: 'How is it the same?', exZh: '它有什麼相同的地方？' },
      { w: 'discuss', p: 'v. /dɪˈskʌs/', zh: '討論', e: '💬', ex: 'Discuss your ideas with a partner.', exZh: '和夥伴討論你的想法。' },
      // 主題擴充（書店場景與閱讀）
      { w: 'shelf', p: 'n. /ʃelf/', zh: '架子、書架', e: '🗄️', ex: 'Put the book back on the shelf.', exZh: '把書放回書架上。' },
      { w: 'buy', p: 'v. /baɪ/', zh: '買、購買', e: '🛍️', ex: 'You can buy new books at a bookstore.', exZh: '你可以在書店買新書。' },
      { w: 'borrow', p: 'v. /ˈbɑːroʊ/', zh: '借入', e: '🔄', ex: 'You can borrow books from a library.', exZh: '你可以從圖書館借書。' },
      { w: 'bag', p: 'n. /bæɡ/', zh: '袋子、提袋', e: '👜', ex: 'She puts the new book in her bag.', exZh: '她把新書放進袋子裡。' },
      { w: 'cupcake', p: 'n. /ˈkʌpkeɪk/', zh: '杯子蛋糕', e: '🧁', ex: 'The girl holds a pink cupcake.', exZh: '小女孩拿著一個粉紅色的杯子蛋糕。' },
      { w: 'donut', p: 'n. /ˈdoʊnʌt/', zh: '甜甜圈', e: '🍩', ex: 'There are yummy donuts in the case.', exZh: '櫃子裡有美味的甜甜圈。' },
      { w: 'table', p: 'n. /ˈteɪbl/', zh: '桌子', e: '🪵', ex: 'Kids sit around the round table.', exZh: '小朋友們圍坐在圓桌旁。' },
      { w: 'glasses', p: 'n. /ˈɡlæsɪz/', zh: '眼鏡', e: '👓', ex: 'Grandma wears glasses to read.', exZh: '奶奶戴著眼鏡看書。' },
      { w: 'grandma', p: 'n. /ˈɡrænmɑː/', zh: '奶奶、外婆', e: '👵', ex: 'I go to the bookstore with Grandma.', exZh: '我和奶奶一起去書店。' },
      { w: 'coat', p: 'n. /koʊt/', zh: '外套、大衣', e: '🧥', ex: 'She wears a bright yellow coat.', exZh: '她穿著一件亮黃色的外套。' },
      { w: 'quiet', p: 'adj. /ˈkwaɪət/', zh: '安靜的', e: '🤫', ex: 'The bookstore is warm and quiet.', exZh: '書店裡既溫暖又安靜。' },
      { w: 'castle', p: 'n. /ˈkæsl/', zh: '城堡', e: '🏰', ex: 'There is a white castle in the story.', exZh: '故事裡有一座白色的城堡。' }
    ],
    rhymes: [
      { a: 'door', b: 'store', snd: '/ɔːr/' },
      { a: 'room', b: 'broom', snd: '/uːm/' },
      { a: 'book', b: 'look', snd: '/ʊk/' },
      { a: 'chair', b: 'bear', snd: '/er/' },
      { a: 'snack', b: 'back', snd: '/æk/' },
      { a: 'coat', b: 'boat', snd: '/oʊt/' }
    ],
    matchMode: {
      title: '📚 書店探索配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 書店裡的事物',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'door', b: '🚪 門' },
      { a: 'room', b: '🏠 房間／空間' },
      { a: 'books', b: '📚 書本' },
      { a: 'helpers', b: '🧑‍💼 店員／幫手' },
      { a: 'chair', b: '🛋️ 椅子' },
      { a: 'story', b: '📖 故事' },
      { a: 'snacks', b: '🧁 點心' },
      { a: 'bookstore', b: '🏪 書店' }
    ]
  },
  {
    id: 'lesson-24',
    date: '2026/12/06',
    title: 'Christmas Eve',
    subtitle: '平安夜（Written by Anthony Curran）',
    icon: '🎄',
    defaultCard: 'season',
    focusQuestion: {
      en: 'What can be seen on Christmas Eve?',
      zh: '在平安夜可以看到哪些事物呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 燈飾與大餐（P.3-4）',
        emoji: '✨🍽️',
        lines: [
          { en: 'The lights.', zh: '這些彩燈。' },
          { en: 'The meal.', zh: '這頓大餐。' }
        ],
        rh: ['lights', 'meal']
      },
      {
        title: '第 2 組 · 蛋酒與聖誕樹（P.5-6）',
        emoji: '🥛🎄',
        lines: [
          { en: 'The eggnog.', zh: '這杯蛋酒。' },
          { en: 'The tree.', zh: '這棵聖誕樹。' }
        ],
        rh: ['eggnog', 'tree']
      },
      {
        title: '第 3 組 · 賀卡與禮物（P.7-8）',
        emoji: '💌🎁',
        lines: [
          { en: 'The cards.', zh: '這些卡片。' },
          { en: 'The presents.', zh: '這些禮物。' }
        ],
        rh: ['cards', 'presents']
      },
      {
        title: '第 4 組 · 聖誕襪與餅乾（P.9-10）',
        emoji: '🧦🍪',
        lines: [
          { en: 'The stockings.', zh: '這些聖誕襪。' },
          { en: 'The cookies.', zh: '這些餅乾。' }
        ],
        rh: ['stockings', 'cookies']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Draw and label a picture of your favorite holiday.',
        zh: '畫一張你最喜歡的節日的圖並標上名稱。'
      },
      {
        icon: '🤝',
        label: 'Social Studies · 社會探索',
        en: 'As a class, discuss different winter holidays. How are the holidays the same and different? Share your ideas with a friend.',
        zh: '全班一起討論不同的冬季節日。這些節日有什麼相同和不同的地方？和朋友分享你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'cookies', p: 'n. /ˈkʊkiz/', zh: '餅乾（複數）', e: '🍪', core: true, ex: 'We leave milk and cookies for Santa.', exZh: '我們留了牛奶和餅乾給聖誕老人。' },
      { w: 'eggnog', p: 'n. /ˈeɡnɑːɡ/', zh: '蛋酒（聖誕傳統飲品）', e: '🥛', core: true, ex: 'She drinks a glass of sweet eggnog.', exZh: '她喝了一杯甜甜的蛋酒。' },
      { w: 'lights', p: 'n. /laɪts/', zh: '燈光、彩燈（複數）', e: '✨', core: true, ex: 'The house has bright Christmas lights.', exZh: '房子上有閃亮的聖誕彩燈。' },
      { w: 'meal', p: 'n. /miːl/', zh: '一餐、大餐', e: '🍽️', core: true, ex: 'The family eats a big meal together.', exZh: '全家人一起享用豐盛的大餐。' },
      { w: 'presents', p: 'n. /ˈpreznts/', zh: '禮物（複數）', e: '🎁', core: true, ex: 'There are many presents under the tree.', exZh: '聖誕樹下有好多禮物。' },
      { w: 'stockings', p: 'n. /ˈstɑːkɪŋz/', zh: '聖誕襪（複數）', e: '🧦', core: true, ex: 'Four colorful stockings hang on the wall.', exZh: '牆上掛著四隻五顏六色的聖誕襪。' },
      // 課文與 Connections 延伸單字
      { w: 'Christmas Eve', p: 'n. /ˌkrɪsməs ˈiːv/', zh: '平安夜、聖誕夜', e: '🌟', ex: 'What can be seen on Christmas Eve?', exZh: '在平安夜可以看到哪些事物呢？' },
      { w: 'tree', p: 'n. /triː/', zh: '樹、聖誕樹', e: '🎄', ex: 'We put a gold star on top of the tree.', exZh: '我們在聖誕樹頂端放上一顆金色星星。' },
      { w: 'cards', p: 'n. /kɑːrdz/', zh: '卡片、賀卡（複數）', e: '💌', ex: 'We put Christmas cards on the table.', exZh: '我們把聖誕卡片擺在桌上。' },
      { w: 'holiday', p: 'n. /ˈhɑːlədeɪ/', zh: '節日、假日', e: '🎉', ex: 'Draw a picture of your favorite holiday.', exZh: '畫一張你最喜歡的節日的圖。' },
      { w: 'winter', p: 'n. /ˈwɪntər/', zh: '冬天、冬季', e: '❄️', ex: 'Discuss different winter holidays.', exZh: '討論不同的冬季節日。' },
      { w: 'favorite', p: 'adj. /ˈfeɪvərɪt/', zh: '最喜歡的', e: '❤️', ex: 'Christmas is my favorite holiday.', exZh: '聖誕節是我最喜歡的節日。' },
      // 主題擴充（平安夜與聖誕節場景）
      { w: 'Santa', p: 'n. /ˈsæntə/', zh: '聖誕老人', e: '🎅', ex: 'Santa comes on Christmas Eve.', exZh: '聖誕老人在平安夜到來。' },
      { w: 'snow', p: 'n. /snoʊ/', zh: '雪、白雪', e: '🌨️', ex: 'White snow covers the roof.', exZh: '白雪覆蓋了屋頂。' },
      { w: 'snowman', p: 'n. /ˈsnoʊmæn/', zh: '雪人', e: '⛄', ex: 'A snowman stands in front of the house.', exZh: '房子前面站著一個雪人。' },
      { w: 'candy cane', p: 'n. /ˈkændi keɪn/', zh: '拐杖糖', e: '🍬', ex: 'Red and white candy canes hang on the tree.', exZh: '紅白相間的拐杖糖掛在樹上。' },
      { w: 'bell', p: 'n. /bel/', zh: '鈴鐺', e: '🔔', ex: 'Listen to the jingling bell!', exZh: '聽聽叮噹響的鈴鐺聲！' },
      { w: 'ribbon', p: 'n. /ˈrɪbən/', zh: '緞帶', e: '🎀', ex: 'Each present has a pretty ribbon.', exZh: '每個禮物上都有一條漂亮的緞帶。' },
      { w: 'chimney', p: 'n. /ˈtʃɪmni/', zh: '煙囪', e: '🏠', ex: 'Smoke rises from the chimney.', exZh: '煙從煙囪裡飄出來。' },
      { w: 'milk', p: 'n. /mɪlk/', zh: '牛奶', e: '🥛', ex: 'There is a glass of milk next to the cookies.', exZh: '餅乾旁邊有一杯牛奶。' },
      { w: 'candle', p: 'n. /ˈkændl/', zh: '蠟燭', e: '🕯️', ex: 'A warm candle glows on the dinner table.', exZh: '餐桌上點著溫暖發光的蠟燭。' },
      { w: 'family', p: 'n. /ˈfæməli/', zh: '家人、家庭', e: '👨‍👩‍👧‍👦', ex: 'I love spending Christmas Eve with my family.', exZh: '我喜歡和家人一起度過平安夜。' },
      { w: 'gift', p: 'n. /ɡɪft/', zh: '禮物（同 present）', e: '🎁', ex: 'This purple box is a special gift.', exZh: '這個紫色的盒子是一份特別的禮物。' },
      { w: 'merry', p: 'adj. /ˈmeri/', zh: '愉快的、歡樂的', e: '🥳', ex: 'Merry Christmas to everyone!', exZh: '祝大家聖誕快樂！' }
    ],
    rhymes: [
      { a: 'lights', b: 'nights', snd: '/aɪts/' },
      { a: 'meal', b: 'feel', snd: '/iːl/' },
      { a: 'tree', b: 'see', snd: '/iː/' },
      { a: 'cards', b: 'yards', snd: '/ɑːrdz/' },
      { a: 'snow', b: 'glow', snd: '/oʊ/' },
      { a: 'bell', b: 'tell', snd: '/el/' }
    ],
    matchMode: {
      title: '🎄 平安夜事物配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 平安夜事物',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'lights', b: '✨ 彩燈' },
      { a: 'meal', b: '🍽️ 大餐' },
      { a: 'eggnog', b: '🥛 蛋酒' },
      { a: 'tree', b: '🎄 聖誕樹' },
      { a: 'cards', b: '💌 賀卡' },
      { a: 'presents', b: '🎁 禮物' },
      { a: 'stockings', b: '🧦 聖誕襪' },
      { a: 'cookies', b: '🍪 餅乾' }
    ]
  },
  {
    id: 'lesson-25',
    date: '2026/12/06',
    title: 'City Street',
    subtitle: '熱鬧的城市街道',
    icon: '🏙️',
    defaultCard: 'hero',
    focusQuestion: {
      en: 'What do you see in a city?',
      zh: '你在城市裡會看到什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 階梯與人行道（P.3-4）',
        emoji: '🪜🚶',
        lines: [
          { en: 'The steps.', zh: '這些階梯。' },
          { en: 'The sidewalk.', zh: '這條人行道。' }
        ],
        rh: ['steps', 'sidewalk']
      },
      {
        title: '第 2 組 · 美食與大樓（P.5-6）',
        emoji: '🌭🏢',
        lines: [
          { en: 'The food.', zh: '這些食物。' },
          { en: 'The buildings.', zh: '這些建築物（大樓）。' }
        ],
        rh: ['food', 'buildings']
      },
      {
        title: '第 3 組 · 計程車與公車（P.7-8）',
        emoji: '🚕🚌',
        lines: [
          { en: 'The taxi.', zh: '這輛計程車。' },
          { en: 'The bus.', zh: '這輛公車。' }
        ],
        rh: ['taxi', 'bus']
      },
      {
        title: '第 4 組 · 人群與街道（P.9-10）',
        emoji: '👥🛣️',
        lines: [
          { en: 'The people.', zh: '這些人們。' },
          { en: 'The street.', zh: '這條街道。' }
        ],
        rh: ['people', 'street']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Draw a picture of a city you know. Write the name of the city on your picture.',
        zh: '畫一張你認識的城市的圖，並在圖上寫下這個城市的名字。'
      },
      {
        icon: '🤝',
        label: 'Social Studies · 社會探索',
        en: 'What is the difference between a city and a farm? Share your ideas with a partner.',
        zh: '城市和農場之間有什麼不同呢？和夥伴分享你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'buildings', p: 'n. /ˈbɪldɪŋz/', zh: '建築物、大樓（複數）', e: '🏢', core: true, ex: 'There are tall buildings in the city.', exZh: '城市裡有高聳的大樓。' },
      { w: 'bus', p: 'n. /bʌs/', zh: '公車、巴士', e: '🚌', core: true, ex: 'People wait for the bus on the street.', exZh: '人們在街上等公車。' },
      { w: 'city', p: 'n. /ˈsɪti/', zh: '城市', e: '🏙️', core: true, ex: 'What do you see in a city?', exZh: '你在城市裡會看到什麼呢？' },
      { w: 'food', p: 'n. /fuːd/', zh: '食物、美食', e: '🌭', core: true, ex: 'You can buy yummy food on the street.', exZh: '你可以在街上買到美味的食物。' },
      { w: 'people', p: 'n. /ˈpiːpl/', zh: '人們', e: '👥', core: true, ex: 'Many people walk in the city.', exZh: '許多人在城市裡走動。' },
      { w: 'sidewalk', p: 'n. /ˈsaɪdwɔːk/', zh: '人行道', e: '🚶', core: true, ex: 'Walk safely on the sidewalk.', exZh: '安全地走在人行道上。' },
      { w: 'steps', p: 'n. /steps/', zh: '階梯、台階（複數）', e: '🪜', core: true, ex: 'The orange cat runs down the steps.', exZh: '橘貓跑下階梯。' },
      { w: 'street', p: 'n. /striːt/', zh: '街道、馬路', e: '🛣️', core: true, ex: 'The city street is very busy.', exZh: '城市街道非常熱鬧。' },
      { w: 'taxi', p: 'n. /ˈtæksi/', zh: '計程車', e: '🚕', core: true, ex: 'A yellow taxi drives down the street.', exZh: '一輛黃色計程車沿著街道行駛。' },
      // Connections 與插圖延伸單字
      { w: 'farm', p: 'n. /fɑːrm/', zh: '農場', e: '🚜', ex: 'A farm is quieter than a city.', exZh: '農場比城市更安靜。' },
      { w: 'difference', p: 'n. /ˈdɪfrəns/', zh: '差異、不同之處', e: '🔍', ex: 'What is the difference between a city and a farm?', exZh: '城市和農場之間有什麼不同？' },
      { w: 'hot dog', p: 'n. /ˈhɑːt dɔːɡ/', zh: '熱狗', e: '🌭', ex: 'The food cart sells hot dogs.', exZh: '餐車在賣熱狗。' },
      { w: 'pretzel', p: 'n. /ˈpretsl/', zh: '蝴蝶餅、椒鹽捲餅', e: '🥨', ex: 'I like to eat a warm pretzel.', exZh: '我喜歡吃熱呼呼的蝴蝶餅。' },
      { w: 'umbrella', p: 'n. /ʌmˈbrelə/', zh: '雨傘、遮陽傘', e: '⛱️', ex: 'There is a big striped umbrella on the cart.', exZh: '餐車上有一把大條紋遮陽傘。' },
      { w: 'window', p: 'n. /ˈwɪndoʊ/', zh: '窗戶', e: '🪟', ex: 'The green building has many windows.', exZh: '這棟綠色大樓有許多窗戶。' },
      { w: 'drum', p: 'n. /drʌm/', zh: '鼓', e: '🥁', ex: 'A man plays the drum on the street.', exZh: '一位男士在街上打鼓。' },
      // 主題擴充（城市生活與交通）
      { w: 'sign', p: 'n. /saɪn/', zh: '標誌、招牌', e: '🛑', ex: 'Look at the red street sign.', exZh: '看那個紅色的路標。' },
      { w: 'driver', p: 'n. /ˈdraɪvər/', zh: '司機、駕駛', e: '🧑‍✈️', ex: 'The taxi driver waves hello.', exZh: '計程車司機揮手打招呼。' },
      { w: 'busy', p: 'adj. /ˈbɪzi/', zh: '忙碌的、熱鬧的', e: '⚡', ex: 'The city is always busy.', exZh: '城市總是很熱鬧。' },
      { w: 'loud', p: 'adj. /laʊd/', zh: '大聲的、吵雜的', e: '📢', ex: 'City streets can be very loud.', exZh: '城市的街道有時會很吵雜。' },
      { w: 'walk', p: 'v. /wɔːk/', zh: '走路、散步', e: '👟', ex: 'We walk our dog on the sidewalk.', exZh: '我們在人行道上遛狗。' },
      { w: 'shop', p: 'n. /ʃɑːp/', zh: '商店', e: '🏪', ex: 'There is a small shop on the corner.', exZh: '轉角處有一間小商店。' },
      { w: 'traffic', p: 'n. /ˈtræfɪk/', zh: '交通、車流', e: '🚦', ex: 'Watch out for the traffic!', exZh: '小心來往的車輛！' },
      { w: 'crosswalk', p: 'n. /ˈkrɔːswɔːk/', zh: '斑馬線、行人穿越道', e: '🚶‍♂️', ex: 'Use the crosswalk to cross the street.', exZh: '過馬路要走斑馬線。' }
    ],
    rhymes: [
      { a: 'street', b: 'feet', snd: '/iːt/' },
      { a: 'bus', b: 'us', snd: '/ʌs/' },
      { a: 'walk', b: 'talk', snd: '/ɔːk/' },
      { a: 'sign', b: 'line', snd: '/aɪn/' },
      { a: 'shop', b: 'stop', snd: '/ɑːp/' },
      { a: 'drum', b: 'come', snd: '/ʌm/' }
    ],
    matchMode: {
      title: '🏙️ 城市街道配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 城市事物',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'steps', b: '🪜 階梯' },
      { a: 'sidewalk', b: '🚶 人行道' },
      { a: 'food', b: '🌭 食物' },
      { a: 'buildings', b: '🏢 建築物' },
      { a: 'taxi', b: '🚕 計程車' },
      { a: 'bus', b: '🚌 公車' },
      { a: 'people', b: '👥 人們' },
      { a: 'street', b: '🛣️ 街道' }
    ]
  },
  {
    id: 'lesson-26',
    date: '2026/12/06',
    title: 'The City',
    subtitle: '熱鬧的大城市',
    icon: '🌆',
    defaultCard: 'hero',
    focusQuestion: {
      en: 'How would you describe the city in this book?',
      zh: '你會怎麼形容這本書裡的城市呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 街道與汽車（P.3-4）',
        emoji: '🛣️🚗',
        lines: [
          { en: 'The streets.', zh: '這些街道。' },
          { en: 'The cars.', zh: '這些汽車。' }
        ],
        rh: ['streets', 'cars']
      },
      {
        title: '第 2 組 · 公車與商店（P.5-6）',
        emoji: '🚌🏪',
        lines: [
          { en: 'The buses.', zh: '這些公車。' },
          { en: 'The stores.', zh: '這些商店。' }
        ],
        rh: ['buses', 'stores']
      },
      {
        title: '第 3 組 · 公園與高樓（P.7-8）',
        emoji: '🌳🏢',
        lines: [
          { en: 'The park.', zh: '這座公園。' },
          { en: 'The big buildings.', zh: '這些高大的建築物。' }
        ],
        rh: ['park', 'big', 'buildings']
      },
      {
        title: '第 4 組 · 人群與噪音（P.9-10）',
        emoji: '👥📢',
        lines: [
          { en: 'The people.', zh: '這些人們。' },
          { en: 'The noise.', zh: '這些噪音（吵雜聲）。' }
        ],
        rh: ['people', 'noise']
      }
    ],
    vocab: [
      // 課文核心單字
      { w: 'city', p: 'n. /ˈsɪti/', zh: '城市', e: '🌆', core: true, ex: 'How would you describe the city?', exZh: '你會怎麼形容這座城市？' },
      { w: 'streets', p: 'n. /striːts/', zh: '街道（複數）', e: '🛣️', core: true, ex: 'The city has many wide streets.', exZh: '城市裡有許多寬闊的街道。' },
      { w: 'cars', p: 'n. /kɑːrz/', zh: '汽車（複數）', e: '🚗', core: true, ex: 'Many cars drive on the road.', exZh: '許多汽車在馬路上行駛。' },
      { w: 'buses', p: 'n. /ˈbʌsɪz/', zh: '公車（複數）', e: '🚌', core: true, ex: 'Yellow and blue buses stop here.', exZh: '黃色和藍色的公車在這裡停靠。' },
      { w: 'stores', p: 'n. /stɔːrz/', zh: '商店（複數）', e: '🏪', core: true, ex: 'People shop at the stores.', exZh: '人們在商店裡購物。' },
      { w: 'park', p: 'n. /pɑːrk/', zh: '公園', e: '🌳', core: true, ex: 'Kids like to play in the park.', exZh: '小朋友喜歡在公園裡玩耍。' },
      { w: 'big', p: 'adj. /bɪɡ/', zh: '大的、高大的', e: '⬆️', core: true, ex: 'Look up at the big buildings.', exZh: '抬頭看看那些高大的建築物。' },
      { w: 'buildings', p: 'n. /ˈbɪldɪŋz/', zh: '建築物、大樓（複數）', e: '🏢', core: true, ex: 'The big buildings reach the clouds.', exZh: '高大的建築物直達雲端。' },
      { w: 'people', p: 'n. /ˈpiːpl/', zh: '人們', e: '👥', core: true, ex: 'Lots of people walk past the shop.', exZh: '好多人在商店前走過。' },
      { w: 'noise', p: 'n. /nɔɪz/', zh: '噪音、吵雜聲', e: '📢', core: true, ex: 'The city has a lot of loud noise.', exZh: '城市裡有好多吵雜的聲音。' },
      // Focus Question 與插圖延伸單字
      { w: 'describe', p: 'v. /dɪˈskraɪb/', zh: '形容、描述', e: '💬', ex: 'Describe what you see in the picture.', exZh: '描述你在圖片中看到的東西。' },
      { w: 'truck', p: 'n. /trʌk/', zh: '卡車', e: '🚚', ex: 'A big truck drives down the street.', exZh: '一輛大卡車沿著街道行駛。' },
      { w: 'bridge', p: 'n. /brɪdʒ/', zh: '橋樑、高架橋', e: '🌉', ex: 'Cars drive over the high bridge.', exZh: '汽車開過高架橋。' },
      { w: 'sale', p: 'n. /seɪl/', zh: '特賣、促銷', e: '🏷️', ex: 'The store has a big sale today.', exZh: '這間商店今天有大特賣。' },
      { w: 'stroller', p: 'n. /ˈstroʊlər/', zh: '嬰兒推車', e: '👶', ex: 'Mom pushes the baby in a stroller.', exZh: '媽媽推著嬰兒車裡的寶寶。' },
      { w: 'pond', p: 'n. /pɑːnd/', zh: '池塘', e: '🦆', ex: 'Toy boats sail on the park pond.', exZh: '玩具船在公園的池塘上航行。' },
      { w: 'kite', p: 'n. /kaɪt/', zh: '風箏', e: '🪁', ex: 'A boy flies a kite in the park.', exZh: '一個男孩在公園裡放風箏。' },
      { w: 'bench', p: 'n. /bentʃ/', zh: '長椅', e: '🪑', ex: 'We can rest on a park bench.', exZh: '我們可以在公園長椅上休息。' },
      { w: 'phone', p: 'n. /foʊn/', zh: '電話、手機', e: '📱', ex: 'The man talks on his phone.', exZh: '這位男士正在講電話。' },
      { w: 'wheelchair', p: 'n. /ˈwiːltʃer/', zh: '輪椅', e: '🧑‍🦽', ex: 'The sidewalk is wide for a wheelchair.', exZh: '人行道很寬，方便輪椅通行。' },
      { w: 'fire truck', p: 'n. /ˈfaɪər trʌk/', zh: '消防車', e: '🚒', ex: 'The red fire truck makes a loud sound.', exZh: '紅色的消防車發出響亮的聲音。' },
      { w: 'worker', p: 'n. /ˈwɜːrkər/', zh: '工人、工作者', e: '👷', ex: 'The worker fixes the broken street.', exZh: '工人正在修補破損的馬路。' },
      { w: 'traffic light', p: 'n. /ˈtræfɪk laɪt/', zh: '紅綠燈', e: '🚦', ex: 'Stop when the traffic light is red.', exZh: '紅綠燈變紅燈時要停下來。' },
      { w: 'smoke', p: 'n. /smoʊk/', zh: '煙、廢氣', e: '💨', ex: 'Gray smoke comes out of the car.', exZh: '汽車排出灰色的煙。' }
    ],
    rhymes: [
      { a: 'cars', b: 'stars', snd: '/ɑːrz/' },
      { a: 'stores', b: 'doors', snd: '/ɔːrz/' },
      { a: 'park', b: 'dark', snd: '/ɑːrk/' },
      { a: 'big', b: 'dig', snd: '/ɪɡ/' },
      { a: 'noise', b: 'toys', snd: '/ɔɪz/' },
      { a: 'kite', b: 'light', snd: '/aɪt/' }
    ],
    matchMode: {
      title: '🌆 大城市探索配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 城市事物',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'streets', b: '🛣️ 街道' },
      { a: 'cars', b: '🚗 汽車' },
      { a: 'buses', b: '🚌 公車' },
      { a: 'stores', b: '🏪 商店' },
      { a: 'park', b: '🌳 公園' },
      { a: 'big buildings', b: '🏢 高樓大廈' },
      { a: 'people', b: '👥 人們' },
      { a: 'noise', b: '📢 噪音' }
    ]
  },
  {
    id: 'lesson-27',
    date: '2026/12/06',
    title: 'The Classroom',
    subtitle: '我們的教室',
    icon: '🏫',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What things do you use in a classroom?',
      zh: '你在教室裡會用到哪些東西呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 椅子與書桌（P.3-4）',
        emoji: '🪑🪵',
        lines: [
          { en: 'The chair.', zh: '這張椅子。' },
          { en: 'The desk.', zh: '這張書桌。' }
        ],
        rh: ['chair', 'desk']
      },
      {
        title: '第 2 組 · 書本與紙張（P.5-6）',
        emoji: '📖📄',
        lines: [
          { en: 'The book.', zh: '這本書。' },
          { en: 'The paper.', zh: '這張紙。' }
        ],
        rh: ['book', 'paper']
      },
      {
        title: '第 3 組 · 鉛筆與橡皮擦（P.7-8）',
        emoji: '✏️🧽',
        lines: [
          { en: 'The pencil.', zh: '這支鉛筆。' },
          { en: 'The eraser.', zh: '這個橡皮擦。' }
        ],
        rh: ['pencil', 'eraser']
      },
      {
        title: '第 4 組 · 書包與教室（P.9-10）',
        emoji: '🎒🏫',
        lines: [
          { en: 'The backpack.', zh: '這個書包。' },
          { en: 'The classroom.', zh: '這間教室。' }
        ],
        rh: ['backpack', 'classroom']
      }
    ],
    vocab: [
      // 課文核心單字
      { w: 'chair', p: 'n. /tʃer/', zh: '椅子', e: '🪑', core: true, ex: 'Sit on the wooden chair.', exZh: '坐在木頭椅子上。' },
      { w: 'desk', p: 'n. /desk/', zh: '書桌、課桌', e: '🪵', core: true, ex: 'Put your book on the desk.', exZh: '把你的書放在書桌上。' },
      { w: 'book', p: 'n. /bʊk/', zh: '書本', e: '📖', core: true, ex: 'The teacher reads a fun book.', exZh: '老師唸了一本有趣的書。' },
      { w: 'paper', p: 'n. /ˈpeɪpər/', zh: '紙、紙張', e: '📄', core: true, ex: 'Write your name on the paper.', exZh: '在紙上寫下你的名字。' },
      { w: 'pencil', p: 'n. /ˈpensl/', zh: '鉛筆', e: '✏️', core: true, ex: 'I draw with a yellow pencil.', exZh: '我用黃色鉛筆畫畫。' },
      { w: 'eraser', p: 'n. /ɪˈreɪsər/', zh: '橡皮擦', e: '🧽', core: true, ex: 'Use the pink eraser to fix it.', exZh: '用粉紅色橡皮擦把它擦掉修改。' },
      { w: 'backpack', p: 'n. /ˈbækpæk/', zh: '後背包、書包', e: '🎒', core: true, ex: 'My backpack is bright orange.', exZh: '我的書包是亮橘色的。' },
      { w: 'classroom', p: 'n. /ˈklæsruːm/', zh: '教室', e: '🏫', core: true, ex: 'We learn together in the classroom.', exZh: '我們在教室裡一起學習。' },
      // Focus Question 與插圖延伸單字
      { w: 'use', p: 'v. /juːz/', zh: '使用', e: '🛠️', ex: 'What things do you use in a classroom?', exZh: '你在教室裡會用到哪些東西呢？' },
      { w: 'things', p: 'n. /θɪŋz/', zh: '東西、物品（複數）', e: '📦', ex: 'Put your things in your backpack.', exZh: '把你的東西放進書包裡。' },
      { w: 'teacher', p: 'n. /ˈtiːtʃər/', zh: '老師', e: '👩‍🏫', ex: 'The teacher shows us a picture book.', exZh: '老師給我們看一本繪本。' },
      { w: 'student', p: 'n. /ˈstuːdnt/', zh: '學生', e: '🧑‍🎓', ex: 'Every student listens to the story.', exZh: '每位學生都在聽故事。' },
      { w: 'scissors', p: 'n. /ˈsɪzərz/', zh: '剪刀', e: '✂️', ex: 'There are blue scissors on the desk.', exZh: '書桌上有一把藍色的剪刀。' },
      { w: 'crayon', p: 'n. /ˈkreɪɑːn/', zh: '蠟筆', e: '🖍️', ex: 'Color the paper with a crayon.', exZh: '用蠟筆在紙上著色。' },
      { w: 'rug', p: 'n. /rʌɡ/', zh: '地毯', e: '🟦', ex: 'The kids sit on the classroom rug.', exZh: '小朋友們坐在教室的地毯上。' },
      // 主題擴充（教室與文具）
      { w: 'board', p: 'n. /bɔːrd/', zh: '黑板、白板', e: '📋', ex: 'Look at the words on the board.', exZh: '看黑板上的單字。' },
      { w: 'ruler', p: 'n. /ˈruːlər/', zh: '尺', e: '📏', ex: 'Draw a straight line with a ruler.', exZh: '用尺畫一條直線。' },
      { w: 'glue', p: 'n. /ɡluː/', zh: '膠水', e: '🧴', ex: 'Use glue to stick the paper.', exZh: '用膠水把紙黏起來。' },
      { w: 'notebook', p: 'n. /ˈnoʊtbʊk/', zh: '筆記本', e: '📓', ex: 'I write new words in my notebook.', exZh: '我在筆記本裡寫下新單字。' },
      { w: 'pen', p: 'n. /pen/', zh: '原子筆、鋼筆', e: '🖊️', ex: 'The teacher writes with a red pen.', exZh: '老師用紅筆寫字。' },
      { w: 'marker', p: 'n. /ˈmɑːrkər/', zh: '彩色筆、麥克筆', e: '🖍️', ex: 'Pass me the green marker, please.', exZh: '請把綠色彩色筆遞給我。' },
      { w: 'clock', p: 'n. /klɑːk/', zh: '時鐘', e: '🕒', ex: 'The clock hangs on the wall.', exZh: '時鐘掛在牆上。' },
      { w: 'write', p: 'v. /raɪt/', zh: '寫字', e: '✍️', ex: 'I like to write on lined paper.', exZh: '我喜歡在有格線的紙上寫字。' },
      { w: 'learn', p: 'v. /lɜːrn/', zh: '學習', e: '💡', ex: 'We learn something new every day.', exZh: '我們每天都學習新事物。' }
    ],
    rhymes: [
      { a: 'chair', b: 'bear', snd: '/er/' },
      { a: 'book', b: 'look', snd: '/ʊk/' },
      { a: 'room', b: 'broom', snd: '/uːm/' },
      { a: 'pack', b: 'back', snd: '/æk/' },
      { a: 'pen', b: 'ten', snd: '/en/' },
      { a: 'write', b: 'bright', snd: '/aɪt/' }
    ],
    matchMode: {
      title: '🏫 教室物品配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 教室物品',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'chair', b: '🪑 椅子' },
      { a: 'desk', b: '🪵 書桌' },
      { a: 'book', b: '📖 書本' },
      { a: 'paper', b: '📄 紙張' },
      { a: 'pencil', b: '✏️ 鉛筆' },
      { a: 'eraser', b: '🧽 橡皮擦' },
      { a: 'backpack', b: '🎒 書包' },
      { a: 'classroom', b: '🏫 教室' }
    ]
  },
  {
    id: 'lesson-28',
    date: '2026/12/06',
    title: 'Farm Animals',
    subtitle: '農場裡的動物們',
    icon: '🐮',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'What animals live on farms?',
      zh: '有哪些動物住在農場裡呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 狗狗與小豬（P.3-4）',
        emoji: '🐶🐷',
        lines: [
          { en: 'The dog.', zh: '這隻狗。' },
          { en: 'The pig.', zh: '這隻豬。' }
        ],
        rh: ['dog', 'pig']
      },
      {
        title: '第 2 組 · 公雞與山羊（P.5-6）',
        emoji: '🐔🐐',
        lines: [
          { en: 'The chicken.', zh: '這隻雞。' },
          { en: 'The goat.', zh: '這隻山羊。' }
        ],
        rh: ['chicken', 'goat']
      },
      {
        title: '第 3 組 · 乳牛與鴨子（P.7-8）',
        emoji: '🐮🦆',
        lines: [
          { en: 'The cow.', zh: '這頭乳牛。' },
          { en: 'The duck.', zh: '這隻鴨子。' }
        ],
        rh: ['cow', 'duck']
      },
      {
        title: '第 4 組 · 綿羊與動物們（P.9-10）',
        emoji: '🐑🚜',
        lines: [
          { en: 'The sheep.', zh: '這隻綿羊。' },
          { en: 'The animals.', zh: '這些動物們。' }
        ],
        rh: ['sheep', 'animals']
      }
    ],
    vocab: [
      // 課文核心單字
      { w: 'farm', p: 'n. /fɑːrm/', zh: '農場', e: '🚜', core: true, ex: 'What animals live on farms?', exZh: '有哪些動物住在農場裡呢？' },
      { w: 'animals', p: 'n. /ˈænɪmlz/', zh: '動物們（複數）', e: '🐾', core: true, ex: 'Many animals live together on the farm.', exZh: '許多動物一起住在農場裡。' },
      { w: 'dog', p: 'n. /dɔːɡ/', zh: '狗', e: '🐶', core: true, ex: 'The brown dog wags its tail.', exZh: '這隻棕色的狗搖著尾巴。' },
      { w: 'pig', p: 'n. /pɪɡ/', zh: '豬', e: '🐷', core: true, ex: 'The pink pig sits on the grass.', exZh: '這隻粉紅色的豬坐在草地上。' },
      { w: 'chicken', p: 'n. /ˈtʃɪkɪn/', zh: '雞', e: '🐔', core: true, ex: 'The chicken pecks on the ground.', exZh: '這隻雞在地上啄食。' },
      { w: 'goat', p: 'n. /ɡoʊt/', zh: '山羊', e: '🐐', core: true, ex: 'The goat jumps high in the air.', exZh: '這隻山羊跳得高高的。' },
      { w: 'cow', p: 'n. /kaʊ/', zh: '乳牛、母牛', e: '🐮', core: true, ex: 'The black and white cow eats grass.', exZh: '這頭黑白相間的乳牛正在吃草。' },
      { w: 'duck', p: 'n. /dʌk/', zh: '鴨子', e: '🦆', core: true, ex: 'The yellow duck flaps its wings.', exZh: '這隻黃色的鴨子拍打著翅膀。' },
      { w: 'sheep', p: 'n. /ʃiːp/', zh: '綿羊（單複數同形）', e: '🐑', core: true, ex: 'The gray sheep has soft wool.', exZh: '這隻灰色的綿羊有柔軟的毛。' },
      // Focus Question 與插圖延伸單字
      { w: 'live', p: 'v. /lɪv/', zh: '居住、生活', e: '🏡', ex: 'Cows and pigs live on a farm.', exZh: '乳牛和豬住在農場裡。' },
      { w: 'bell', p: 'n. /bel/', zh: '鈴鐺', e: '🔔', ex: 'The cow wears a yellow bell.', exZh: '乳牛脖子上戴著一個黃色鈴鐺。' },
      { w: 'feather', p: 'n. /ˈfeðər/', zh: '羽毛', e: '🪶', ex: 'A yellow feather falls from the duck.', exZh: '一根黃色的羽毛從鴨子身上掉下來。' },
      { w: 'horn', p: 'n. /hɔːrn/', zh: '角（動物的角）', e: '🐐', ex: 'The goat has two horns on its head.', exZh: '山羊頭上有兩隻角。' },
      { w: 'tail', p: 'n. /teɪl/', zh: '尾巴', e: '🐕', ex: 'The pig has a short curly tail.', exZh: '小豬有一條短短捲捲的尾巴。' },
      // 主題擴充（農場環境與產物）
      { w: 'barn', p: 'n. /bɑːrn/', zh: '穀倉、牲口棚', e: '🏚️', ex: 'The animals sleep in the red barn.', exZh: '動物們睡在紅色的穀倉裡。' },
      { w: 'farmer', p: 'n. /ˈfɑːrmər/', zh: '農夫', e: '🧑‍🌾', ex: 'The farmer feeds the farm animals.', exZh: '農夫餵食農場裡的動物。' },
      { w: 'horse', p: 'n. /hɔːrs/', zh: '馬', e: '🐴', ex: 'A big horse runs across the field.', exZh: '一匹大馬跑過田野。' },
      { w: 'rooster', p: 'n. /ˈruːstər/', zh: '公雞', e: '🐓', ex: 'The rooster crows in the morning.', exZh: '公雞在早上啼叫。' },
      { w: 'turkey', p: 'n. /ˈtɜːrki/', zh: '火雞', e: '🦃', ex: 'A turkey also lives on the farm.', exZh: '火雞也住在農場裡。' },
      { w: 'mud', p: 'n. /mʌd/', zh: '泥巴', e: '🟤', ex: 'Pigs like to play in the mud.', exZh: '豬喜歡在泥巴裡玩耍。' },
      { w: 'wool', p: 'n. /wʊl/', zh: '羊毛', e: '🧶', ex: 'We get warm wool from sheep.', exZh: '我們從綿羊身上取得溫暖的羊毛。' },
      { w: 'milk', p: 'n. /mɪlk/', zh: '牛奶', e: '🥛', ex: 'Cows give us fresh milk.', exZh: '乳牛提供給我們新鮮的牛奶。' },
      { w: 'egg', p: 'n. /eɡ/', zh: '蛋、雞蛋', e: '🥚', ex: 'Chickens lay eggs every day.', exZh: '母雞每天都會下蛋。' },
      { w: 'fence', p: 'n. /fens/', zh: '圍欄、柵欄', e: '🪵', ex: 'The wooden fence keeps animals safe.', exZh: '木頭圍欄保護動物們的安全。' }
    ],
    rhymes: [
      { a: 'dog', b: 'frog', snd: '/ɔːɡ/' },
      { a: 'pig', b: 'big', snd: '/ɪɡ/' },
      { a: 'goat', b: 'boat', snd: '/oʊt/' },
      { a: 'cow', b: 'now', snd: '/aʊ/' },
      { a: 'duck', b: 'truck', snd: '/ʌk/' },
      { a: 'sheep', b: 'sleep', snd: '/iːp/' }
    ],
    matchMode: {
      title: '🐮 農場動物配對樂',
      sub: '先點左邊英文單字、再點右邊對應的農場動物配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文名稱',
      rHdr: '➡️ 農場動物'
    },
    matchPairs: [
      { a: 'dog', b: '🐶 狗' },
      { a: 'pig', b: '🐷 豬' },
      { a: 'chicken', b: '🐔 雞' },
      { a: 'goat', b: '🐐 山羊' },
      { a: 'cow', b: '🐮 乳牛' },
      { a: 'duck', b: '🦆 鴨子' },
      { a: 'sheep', b: '🐑 綿羊' },
      { a: 'animals', b: '🐾 動物們' }
    ]
  },
  {
    id: 'lesson-29',
    date: '2026/12/06',
    title: 'The Coast',
    subtitle: '美麗的海岸',
    icon: '🌊',
    defaultCard: 'season',
    focusQuestion: {
      en: 'What can you see at the coast?',
      zh: '你在海岸邊可以看到什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 海洋與海浪（P.3-4）',
        emoji: '🌊🏄',
        lines: [
          { en: 'The ocean.', zh: '這片海洋。' },
          { en: 'The waves.', zh: '這些海浪。' }
        ],
        rh: ['ocean', 'waves']
      },
      {
        title: '第 2 組 · 海灘與岩石（P.5-6）',
        emoji: '🏖️🪨',
        lines: [
          { en: 'The beach.', zh: '這片海灘。' },
          { en: 'The rocks.', zh: '這些岩石。' }
        ],
        rh: ['beach', 'rocks']
      },
      {
        title: '第 3 組 · 懸崖與海鳥（P.7-8）',
        emoji: '⛰️🕊️',
        lines: [
          { en: 'The cliff.', zh: '這座懸崖。' },
          { en: 'The birds.', zh: '這些鳥兒。' }
        ],
        rh: ['cliff', 'birds']
      },
      {
        title: '第 4 組 · 燈塔與海岸（P.9-10）',
        emoji: '🚨🌅',
        lines: [
          { en: 'The lighthouse.', zh: '這座燈塔。' },
          { en: 'The coast.', zh: '這片海岸。' }
        ],
        rh: ['lighthouse', 'coast']
      }
    ],
    vocab: [
      // 課文核心單字
      { w: 'ocean', p: 'n. /ˈoʊʃn/', zh: '海洋、大海', e: '🌊', core: true, ex: 'The blue ocean is very big.', exZh: '藍色的海洋非常遼闊。' },
      { w: 'waves', p: 'n. /weɪvz/', zh: '海浪（複數）', e: '🌊', core: true, ex: 'White waves splash on the sand.', exZh: '白色的海浪拍打在沙灘上。' },
      { w: 'beach', p: 'n. /biːtʃ/', zh: '海灘、沙灘', e: '🏖️', core: true, ex: 'We walk on the sunny beach.', exZh: '我們在陽光普照的海灘上散步。' },
      { w: 'rocks', p: 'n. /rɑːks/', zh: '岩石、石頭（複數）', e: '🪨', core: true, ex: 'There are big and small rocks on the sand.', exZh: '沙灘上有大大小小的石頭。' },
      { w: 'cliff', p: 'n. /klɪf/', zh: '懸崖、峭壁', e: '⛰️', core: true, ex: 'Green grass grows on top of the cliff.', exZh: '懸崖頂端長著綠色的草。' },
      { w: 'birds', p: 'n. /bɜːrdz/', zh: '鳥兒（複數）', e: '🕊️', core: true, ex: 'White birds fly near the cliff.', exZh: '白色的鳥兒在懸崖附近飛翔。' },
      { w: 'lighthouse', p: 'n. /ˈlaɪthaʊs/', zh: '燈塔', e: '🗼', core: true, ex: 'The red and white lighthouse shines brightly.', exZh: '紅白相間的燈塔明亮地閃耀著。' },
      { w: 'coast', p: 'n. /koʊst/', zh: '海岸、海濱', e: '🌅', core: true, ex: 'What can you see at the coast?', exZh: '你在海岸邊可以看到什麼呢？' },
      // 插圖延伸單字
      { w: 'sand', p: 'n. /sænd/', zh: '沙、沙子', e: '⏳', ex: 'The warm sand feels soft.', exZh: '溫暖的沙子摸起來軟軟的。' },
      { w: 'boat', p: 'n. /boʊt/', zh: '小船', e: '🚣', ex: 'A red boat floats on the ocean.', exZh: '一艘紅色小船漂浮在海面上。' },
      { w: 'shell', p: 'n. /ʃel/', zh: '貝殼', e: '🐚', ex: 'I found a pretty shell on the beach.', exZh: '我在海灘上撿到一個漂亮的貝殼。' },
      { w: 'starfish', p: 'n. /ˈstɑːrfɪʃ/', zh: '海星', e: '⭐', ex: 'An orange starfish rests on the sand.', exZh: '一隻橘色的海星停在沙灘上。' },
      { w: 'seagull', p: 'n. /ˈsiːɡʌl/', zh: '海鷗', e: '🐦', ex: 'The seagull flies over the blue water.', exZh: '海鷗飛過藍色的海面。' },
      { w: 'fish', p: 'n. /fɪʃ/', zh: '魚', e: '🐟', ex: 'A little fish jumps out of the waves.', exZh: '一條小魚躍出海浪。' },
      { w: 'sun', p: 'n. /sʌn/', zh: '太陽', e: '☀️', ex: 'The bright sun shines in the sky.', exZh: '明亮的太陽在天空中閃耀。' },
      { w: 'cloud', p: 'n. /klaʊd/', zh: '雲朵', e: '☁️', ex: 'White clouds float above the lighthouse.', exZh: '白色的雲朵飄在燈塔上方。' },
      // 主題擴充（海邊與自然景觀）
      { w: 'water', p: 'n. /ˈwɔːtər/', zh: '水、海水', e: '💧', ex: 'The ocean water is cool and salty.', exZh: '海水涼涼鹹鹹的。' },
      { w: 'sky', p: 'n. /skaɪ/', zh: '天空', e: '🌤️', ex: 'The sky is clear and blue today.', exZh: '今天的天空晴朗蔚藍。' },
      { w: 'hill', p: 'n. /hɪl/', zh: '小山丘', e: '⛰️', ex: 'The lighthouse stands on a green hill.', exZh: '燈塔矗立在綠色的小山丘上。' },
      { w: 'shore', p: 'n. /ʃɔːr/', zh: '岸邊、海濱', e: '🏖️', ex: 'Waves roll onto the sandy shore.', exZh: '海浪滾向沙岸。' },
      { w: 'crab', p: 'n. /kræb/', zh: '螃蟹', e: '🦀', ex: 'A small crab walks sideways on the beach.', exZh: '一隻小螃蟹在海灘上橫著走。' },
      { w: 'island', p: 'n. /ˈaɪlənd/', zh: '島嶼', e: '🏝️', ex: 'We can see a tiny island far away.', exZh: '我們可以看到遠方有一座小島。' },
      { w: 'wind', p: 'n. /wɪnd/', zh: '風、海風', e: '💨', ex: 'The cool wind blows at the coast.', exZh: '涼爽的海風在海岸邊吹拂。' },
      { w: 'splash', p: 'v. /splæʃ/', zh: '濺起水花、拍打', e: '💦', ex: 'The waves splash against the tall cliff.', exZh: '海浪拍打在高聳的懸崖上。' }
    ],
    rhymes: [
      { a: 'coast', b: 'toast', snd: '/oʊst/' },
      { a: 'waves', b: 'caves', snd: '/eɪvz/' },
      { a: 'beach', b: 'peach', snd: '/iːtʃ/' },
      { a: 'rocks', b: 'socks', snd: '/ɑːks/' },
      { a: 'sand', b: 'hand', snd: '/ænd/' },
      { a: 'boat', b: 'coat', snd: '/oʊt/' }
    ],
    matchMode: {
      title: '🌊 海岸景觀配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 海岸景觀',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'ocean', b: '🌊 海洋' },
      { a: 'waves', b: '🌊 海浪' },
      { a: 'beach', b: '🏖️ 海灘' },
      { a: 'rocks', b: '🪨 岩石' },
      { a: 'cliff', b: '⛰️ 懸崖' },
      { a: 'birds', b: '🕊️ 鳥兒' },
      { a: 'lighthouse', b: '🗼 燈塔' },
      { a: 'coast', b: '🌅 海岸' }
    ]
  },
  {
    id: 'lesson-30',
    date: '2026/12/06',
    title: 'Counting Letters',
    subtitle: '數數英文字母',
    icon: '🔤',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What are letters, and how can we count them?',
      zh: '什麼是字母？我們要怎麼數它們呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 一個與兩個字母（P.3-4）',
        emoji: '1️⃣2️⃣',
        lines: [
          { en: 'One letter.', zh: '一個字母。（I）' },
          { en: 'Two letters.', zh: '兩個字母。（am）' }
        ],
        rh: ['One', 'Two', 'letter', 'letters']
      },
      {
        title: '第 2 組 · 三個與四個字母（P.5-6）',
        emoji: '3️⃣4️⃣',
        lines: [
          { en: 'Three letters.', zh: '三個字母。（fun）' },
          { en: 'Four letters.', zh: '四個字母。（kind）' }
        ],
        rh: ['Three', 'Four', 'letters']
      },
      {
        title: '第 3 組 · 五個與六個字母（P.7-8）',
        emoji: '5️⃣6️⃣',
        lines: [
          { en: 'Five letters.', zh: '五個字母。（smart）' },
          { en: 'Six letters.', zh: '六個字母。（polite）' }
        ],
        rh: ['Five', 'Six', 'letters']
      },
      {
        title: '第 4 組 · 七個字母與七個好字（P.9-10）',
        emoji: '7️⃣🌟',
        lines: [
          { en: 'Seven letters.', zh: '七個字母。（helpful）' },
          { en: 'Seven great words!', zh: '七個超棒的單字！（I, am, fun, kind, smart, polite, helpful）' }
        ],
        rh: ['Seven', 'letters', 'great', 'words']
      }
    ],
    vocab: [
      // 課文與圖片核心單字
      { w: 'letter', p: 'n. /ˈletər/', zh: '字母', e: '🔤', core: true, ex: 'What are letters, and how can we count them?', exZh: '什麼是字母？我們要怎麼數它們呢？' },
      { w: 'word', p: 'n. /wɜːrd/', zh: '單字、字詞', e: '📝', core: true, ex: 'Seven great words!', exZh: '七個超棒的單字！' },
      { w: 'count', p: 'v. /kaʊnt/', zh: '數數、計算', e: '🔢', core: true, ex: 'Let us count the letters in this word.', exZh: '讓我們一起數這個單字有幾個字母。' },
      { w: 'great', p: 'adj. /ɡreɪt/', zh: '很棒的、極好的', e: '🌟', core: true, ex: 'You did a great job!', exZh: '你做得太棒了！' },
      { w: 'fun', p: 'adj. /fʌn/', zh: '有趣的、好玩的', e: '🎳', core: true, ex: 'The word fun has three letters.', exZh: 'fun 這個字有三個字母。' },
      { w: 'kind', p: 'adj. /kaɪnd/', zh: '善良的、親切的', e: '🐶', core: true, ex: 'The boy is kind to the puppy.', exZh: '這個男孩對小狗很親切。' },
      { w: 'smart', p: 'adj. /smɑːrt/', zh: '聰明的', e: '💡', core: true, ex: 'She is very smart in class.', exZh: '她在課堂上非常聰明。' },
      { w: 'polite', p: 'adj. /pəˈlaɪt/', zh: '有禮貌的', e: '🍵', core: true, ex: 'It is polite to pour tea for Grandpa.', exZh: '幫爺爺倒茶是很有禮貌的行為。' },
      { w: 'helpful', p: 'adj. /ˈhelpfl/', zh: '樂於助人的、有幫助的', e: '🤝', core: true, ex: 'He is helpful in the kitchen.', exZh: '他在廚房裡很樂於幫忙。' },
      // 課文數字單字
      { w: 'one', p: 'num. /wʌn/', zh: '一', e: '1️⃣', ex: 'The word I has one letter.', exZh: 'I 這個字有一個字母。' },
      { w: 'two', p: 'num. /tuː/', zh: '二', e: '2️⃣', ex: 'The word am has two letters.', exZh: 'am 這個字有兩個字母。' },
      { w: 'three', p: 'num. /θriː/', zh: '三', e: '3️⃣', ex: 'Count three letters: f, u, n.', exZh: '數三個字母：f、u、n。' },
      { w: 'four', p: 'num. /fɔːr/', zh: '四', e: '4️⃣', ex: 'The word kind has four letters.', exZh: 'kind 這個字有四個字母。' },
      { w: 'five', p: 'num. /faɪv/', zh: '五', e: '5️⃣', ex: 'The word smart has five letters.', exZh: 'smart 這個字有五個字母。' },
      { w: 'six', p: 'num. /sɪks/', zh: '六', e: '6️⃣', ex: 'The word polite has six letters.', exZh: 'polite 這個字有六個字母。' },
      { w: 'seven', p: 'num. /ˈsevn/', zh: '七', e: '7️⃣', ex: 'The word helpful has seven letters.', exZh: 'helpful 這個字有七個字母。' },
      // 主題擴充（字母拼讀與好品格）
      { w: 'alphabet', p: 'n. /ˈælfəbet/', zh: '字母表（A到Z）', e: '🔡', ex: 'There are 26 letters in the alphabet.', exZh: '英文字母表有 26 個字母。' },
      { w: 'spell', p: 'v. /spel/', zh: '拼寫、拼字', e: '✍️', ex: 'Can you spell your name?', exZh: '你會拼你的名字嗎？' },
      { w: 'brave', p: 'adj. /breɪv/', zh: '勇敢的', e: '🦁', ex: 'Be brave and try new things.', exZh: '勇敢一點，嘗試新事物。' },
      { w: 'friendly', p: 'adj. /ˈfrendli/', zh: '友善的', e: '😊', ex: 'A friendly smile makes people happy.', exZh: '友善的微笑讓人開心。' },
      { w: 'honest', p: 'adj. /ˈɑːnɪst/', zh: '誠實的', e: '💎', ex: 'Always be honest with your family.', exZh: '對家人要永遠保持誠實。' },
      { w: 'gentle', p: 'adj. /ˈdʒentl/', zh: '溫柔的、輕柔的', e: '🕊️', ex: 'Be gentle when you pet the dog.', exZh: '摸狗狗的時候要溫柔。' },
      { w: 'share', p: 'v. /ʃer/', zh: '分享', e: '🎁', ex: 'Kind friends like to share toys.', exZh: '善良的朋友喜歡分享玩具。' },
      { w: 'proud', p: 'adj. /praʊd/', zh: '驕傲的、自豪的', e: '🏆', ex: 'I am proud of who I am!', exZh: '我為自己感到驕傲！' }
    ],
    rhymes: [
      { a: 'fun', b: 'sun', snd: '/ʌn/' },
      { a: 'kind', b: 'find', snd: '/aɪnd/' },
      { a: 'smart', b: 'start', snd: '/ɑːrt/' },
      { a: 'great', b: 'late', snd: '/eɪt/' },
      { a: 'word', b: 'bird', snd: '/ɜːrd/' },
      { a: 'six', b: 'mix', snd: '/ɪks/' }
    ],
    matchMode: {
      title: '🔤 字母與好品格配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思與字母數配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 中文與字母數'
    },
    matchPairs: [
      { a: 'I', b: '🙋 我（1個字母）' },
      { a: 'am', b: '✨ 是（2個字母）' },
      { a: 'fun', b: '🎳 有趣的（3個字母）' },
      { a: 'kind', b: '🐶 善良的（4個字母）' },
      { a: 'smart', b: '💡 聰明的（5個字母）' },
      { a: 'polite', b: '🍵 有禮貌的（6個字母）' },
      { a: 'helpful', b: '🤝 樂於助人的（7個字母）' },
      { a: 'great', b: '🌟 很棒的' }
    ]
  },
  {
    id: 'lesson-31',
    date: '2026/12/06',
    title: 'At the Lake',
    subtitle: '湖邊的快樂時光',
    icon: '🏞️',
    defaultCard: 'season',
    focusQuestion: {
      en: 'What can you see at the lake?',
      zh: '你在湖邊可以看到什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 泳衣與碼頭（P.3-4）',
        emoji: '🩳🪵',
        lines: [
          { en: 'This swimsuit.', zh: '這件泳衣（泳褲）。' },
          { en: 'This dock.', zh: '這座碼頭（木棧道）。' }
        ],
        rh: ['swimsuit', 'dock']
      },
      {
        title: '第 2 組 · 小船與大樹（P.5-6）',
        emoji: '🚤🌳',
        lines: [
          { en: 'This boat.', zh: '這艘船。' },
          { en: 'This tree.', zh: '這棵樹。' }
        ],
        rh: ['boat', 'tree']
      },
      {
        title: '第 3 組 · 魚兒與岩石（P.7-8）',
        emoji: '🐟🪨',
        lines: [
          { en: 'This fish.', zh: '這條魚。' },
          { en: 'This rock.', zh: '這塊岩石。' }
        ],
        rh: ['fish', 'rock']
      },
      {
        title: '第 4 組 · 青蛙與湖泊（P.9-10）',
        emoji: '🐸🏞️',
        lines: [
          { en: 'This frog.', zh: '這隻青蛙。' },
          { en: 'This lake.', zh: '這座湖泊。' }
        ],
        rh: ['frog', 'lake']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'What else could you see at the lake? Draw a picture and write this sentence: This ___.',
        zh: '你在湖邊還可以看到什麼別的東西呢？畫一張圖並寫下這個句子：「這個 ___。」'
      },
      {
        icon: '🔬',
        label: 'Science · 自然科學',
        en: 'What plants and animals live at the lake? Share your ideas with a partner.',
        zh: '有哪些植物和動物住在湖邊呢？和夥伴分享你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'boat', p: 'n. /boʊt/', zh: '船、小船', e: '🚤', core: true, ex: 'We ride in a fast boat on the lake.', exZh: '我們在湖上搭乘一艘快艇。' },
      { w: 'dock', p: 'n. /dɑːk/', zh: '碼頭、木棧道', e: '🪵', core: true, ex: 'The boy sits on the wooden dock.', exZh: '小男孩坐在木頭碼頭上。' },
      { w: 'fish', p: 'n. /fɪʃ/', zh: '魚（單複數同形）', e: '🐟', core: true, ex: 'A blue fish swims in the clear water.', exZh: '一條藍色的魚在清澈的水裡游泳。' },
      { w: 'lake', p: 'n. /leɪk/', zh: '湖、湖泊', e: '🏞️', core: true, ex: 'What can you see at the lake?', exZh: '你在湖邊可以看到什麼呢？' },
      { w: 'rock', p: 'n. /rɑːk/', zh: '岩石、大石頭', e: '🪨', core: true, ex: 'He sits on top of a big gray rock.', exZh: '他坐在一塊灰色大岩石的頂端。' },
      { w: 'swimsuit', p: 'n. /ˈswɪmsuːt/', zh: '泳衣、泳褲', e: '🩳', core: true, ex: 'He wears a red swimsuit to swim.', exZh: '他穿著紅色泳褲去游泳。' },
      // 課文與 Connections 延伸單字
      { w: 'tree', p: 'n. /triː/', zh: '樹、大樹', e: '🌳', ex: 'A tall tree grows next to the lake.', exZh: '一棵大樹長在湖邊。' },
      { w: 'frog', p: 'n. /frɔːɡ/', zh: '青蛙', e: '🐸', ex: 'A green frog sits near the rock.', exZh: '一隻綠色青蛙坐在岩石旁邊。' },
      { w: 'plant', p: 'n. /plænt/', zh: '植物', e: '🌿', ex: 'What plants live at the lake?', exZh: '有哪些植物生長在湖邊？' },
      { w: 'live', p: 'v. /lɪv/', zh: '居住、生存', e: '🏡', ex: 'Fish and frogs live at the lake.', exZh: '魚和青蛙住在湖邊。' },
      // 插圖與主題擴充（湖邊活動與自然景物）
      { w: 'float', p: 'v. /floʊt/', zh: '漂浮', e: '🛟', ex: 'He can float on his back in the water.', exZh: '他可以在水面上仰漂。' },
      { w: 'swim', p: 'v. /swɪm/', zh: '游泳', e: '🏊', ex: 'It is fun to swim in the lake.', exZh: '在湖裡游泳很好玩。' },
      { w: 'life jacket', p: 'n. /ˈlaɪf dʒækɪt/', zh: '救生衣', e: '🦺', ex: 'Wear a life jacket on the boat.', exZh: '搭船時要穿救生衣。' },
      { w: 'rope', p: 'n. /roʊp/', zh: '繩子', e: '🪢', ex: 'The boy holds onto the tree rope.', exZh: '小男孩抓著樹上的繩子。' },
      { w: 'swing', p: 'v. /swɪŋ/', zh: '擺盪、盪鞦韆', e: '🤸', ex: 'He likes to swing over the water.', exZh: '他喜歡在水面上方盪來盪去。' },
      { w: 'pine', p: 'n. /paɪn/', zh: '松樹', e: '🌲', ex: 'Green pine trees stand around the lake.', exZh: '綠色的松樹環繞著湖泊。' },
      { w: 'water', p: 'n. /ˈwɔːtər/', zh: '水、湖水', e: '💧', ex: 'The lake water is cool and blue.', exZh: '湖水涼爽又湛藍。' },
      { w: 'splash', p: 'v. /splæʃ/', zh: '濺起水花', e: '💦', ex: 'The boat makes a big splash.', exZh: '小船濺起好大的水花。' },
      { w: 'hat', p: 'n. /hæt/', zh: '帽子', e: '👒', ex: 'Dad wears a sun hat on the boat.', exZh: '爸爸在船上戴著遮陽帽。' },
      { w: 'sunglasses', p: 'n. /ˈsʌnɡlæsɪz/', zh: '太陽眼鏡', e: '🕶️', ex: 'Wear sunglasses on a sunny day.', exZh: '大晴天要戴太陽眼鏡。' },
      { w: 'shore', p: 'n. /ʃɔːr/', zh: '岸邊、湖岸', e: '🏖️', ex: 'Mom and Dad relax on the shore.', exZh: '爸爸媽媽在岸邊放鬆休息。' },
      { w: 'duck', p: 'n. /dʌk/', zh: '鴨子', e: '🦆', ex: 'Ducks love to paddle on the lake.', exZh: '鴨子喜歡在湖面上划水。' },
      { w: 'turtle', p: 'n. /ˈtɜːrtl/', zh: '烏龜', e: '🐢', ex: 'A turtle rests on a warm rock.', exZh: '一隻烏龜在溫暖的石頭上休息。' },
      { w: 'summer', p: 'n. /ˈsʌmər/', zh: '夏天', e: '☀️', ex: 'We visit the lake in summer.', exZh: '我們在夏天去湖邊玩。' }
    ],
    rhymes: [
      { a: 'dock', b: 'rock', snd: '/ɑːk/' },
      { a: 'boat', b: 'float', snd: '/oʊt/' },
      { a: 'lake', b: 'cake', snd: '/eɪk/' },
      { a: 'tree', b: 'see', snd: '/iː/' },
      { a: 'fish', b: 'wish', snd: '/ɪʃ/' },
      { a: 'frog', b: 'log', snd: '/ɔːɡ/' }
    ],
    matchMode: {
      title: '🏞️ 湖邊探索配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 湖邊事物',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'swimsuit', b: '🩳 泳衣' },
      { a: 'dock', b: '🪵 碼頭' },
      { a: 'boat', b: '🚤 小船' },
      { a: 'tree', b: '🌳 大樹' },
      { a: 'fish', b: '🐟 魚兒' },
      { a: 'rock', b: '🪨 岩石' },
      { a: 'frog', b: '🐸 青蛙' },
      { a: 'lake', b: '🏞️ 湖泊' }
    ]
  },
  {
    id: 'lesson-32',
    date: '2026/12/06',
    title: 'The Backyard',
    subtitle: '我們的後院',
    icon: '🏡',
    defaultCard: 'season',
    focusQuestion: {
      en: 'What things are in the backyard in this book?',
      zh: '這本書裡的後院有哪些東西呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 圍欄與狗狗（P.3-4）',
        emoji: '🪵🐶',
        lines: [
          { en: 'The fence.', zh: '這道圍欄。' },
          { en: 'The dog.', zh: '這隻狗。' }
        ],
        rh: ['fence', 'dog']
      },
      {
        title: '第 2 組 · 鞦韆與皮球（P.5-6）',
        emoji: '🛋️🔴',
        lines: [
          { en: 'The swing.', zh: '這座鞦韆。' },
          { en: 'The ball.', zh: '這顆球。' }
        ],
        rh: ['swing', 'ball']
      },
      {
        title: '第 3 組 · 花朵與大樹（P.7-8）',
        emoji: '🌷🌳',
        lines: [
          { en: 'The flowers.', zh: '這些花朵。' },
          { en: 'The tree.', zh: '這棵樹。' }
        ],
        rh: ['flowers', 'tree']
      },
      {
        title: '第 4 組 · 水管與後院（P.9-10）',
        emoji: '🚿🏡',
        lines: [
          { en: 'The hose.', zh: '這條水管。' },
          { en: 'The backyard.', zh: '這座後院。' }
        ],
        rh: ['hose', 'backyard']
      }
    ],
    vocab: [
      // 課文核心單字
      { w: 'fence', p: 'n. /fens/', zh: '圍欄、木柵欄', e: '🪵', core: true, ex: 'A brown wooden fence is around the yard.', exZh: '一道棕色的木頭圍欄圍著院子。' },
      { w: 'dog', p: 'n. /dɔːɡ/', zh: '狗', e: '🐶', core: true, ex: 'The spotted dog runs in the backyard.', exZh: '這隻斑點狗在後院裡奔跑。' },
      { w: 'swing', p: 'n. /swɪŋ/', zh: '鞦韆、搖椅', e: '🛋️', core: true, ex: 'We sit and relax on the purple swing.', exZh: '我們坐在紫色的鞦韆椅上放鬆。' },
      { w: 'ball', p: 'n. /bɔːl/', zh: '球', e: '🔴', core: true, ex: 'The red ball sits on the green grass.', exZh: '紅色的球停在綠色的草地上。' },
      { w: 'flowers', p: 'n. /ˈflaʊərz/', zh: '花朵（複數）', e: '🌷', core: true, ex: 'Yellow and pink flowers bloom in the yard.', exZh: '黃色和粉紅色的花在院子裡盛開。' },
      { w: 'tree', p: 'n. /triː/', zh: '樹、大樹', e: '🌳', core: true, ex: 'A big green tree gives us shade.', exZh: '一棵綠色大樹為我們遮蔭。' },
      { w: 'hose', p: 'n. /hoʊz/', zh: '水管、軟管', e: '🚿', core: true, ex: 'Water comes out of the green hose.', exZh: '水從綠色的水管裡流出來。' },
      { w: 'backyard', p: 'n. /ˌbækˈjɑːrd/', zh: '後院', e: '🏡', core: true, ex: 'What things are in the backyard?', exZh: '後院裡有哪些東西呢？' },
      // 插圖延伸單字
      { w: 'grass', p: 'n. /ɡræs/', zh: '草、草地', e: '🌱', ex: 'The backyard has bright green grass.', exZh: '後院有翠綠的草地。' },
      { w: 'bird', p: 'n. /bɜːrd/', zh: '小鳥', e: '🐦', ex: 'A little bird flies near the fence.', exZh: '一隻小鳥在圍欄附近飛翔。' },
      { w: 'cat', p: 'n. /kæt/', zh: '貓', e: '🐱', ex: 'A cat sits on top of the fence.', exZh: '一隻貓坐在圍欄上面。' },
      { w: 'bee', p: 'n. /biː/', zh: '蜜蜂', e: '🐝', ex: 'A busy bee buzzes over the flowers.', exZh: '一隻忙碌的蜜蜂在花朵上方嗡嗡飛。' },
      { w: 'leaf', p: 'n. /liːf/', zh: '葉子', e: '🍃', ex: 'A green leaf falls from the tree.', exZh: '一片綠葉從樹上飄落下來。' },
      { w: 'water', p: 'n. /ˈwɔːtər/', zh: '水', e: '💧', ex: 'We water the flowers with the hose.', exZh: '我們用水管幫花朵澆水。' },
      { w: 'pillow', p: 'n. /ˈpɪloʊ/', zh: '枕頭、抱枕', e: '🟣', ex: 'There are two purple pillows on the swing.', exZh: '鞦韆上有兩個紫色的抱枕。' },
      { w: 'bush', p: 'n. /bʊʃ/', zh: '灌木叢', e: '🌿', ex: 'Red roses grow on the green bush.', exZh: '紅色的玫瑰長在綠色的灌木叢上。' },
      // 主題擴充（後院與戶外活動）
      { w: 'garden', p: 'n. /ˈɡɑːrdn/', zh: '花園、菜園', e: '🌻', ex: 'We plant pretty flowers in the garden.', exZh: '我們在花園裡種漂亮的花。' },
      { w: 'dirt', p: 'n. /dɜːrt/', zh: '泥土、土壤', e: '🟤', ex: 'Flowers grow in the brown dirt.', exZh: '花朵在棕色的泥土裡生長。' },
      { w: 'puddle', p: 'n. /ˈpʌdl/', zh: '水窪、水坑', e: '💦', ex: 'The hose made a small puddle on the grass.', exZh: '水管在草地上積了一小攤水窪。' },
      { w: 'play', p: 'v. /pleɪ/', zh: '玩耍', e: '⚽', ex: 'The dog likes to play with the ball.', exZh: '狗狗喜歡玩這顆球。' },
      { w: 'outside', p: 'adv. /ˌaʊtˈsaɪd/', zh: '在外面、戶外', e: '☀️', ex: 'Let us go outside to the backyard.', exZh: '我們一起去外面的後院吧。' },
      { w: 'sunny', p: 'adj. /ˈsʌni/', zh: '晴朗的、陽光普照的', e: '🌤️', ex: 'It is a warm and sunny day.', exZh: '今天是溫暖又晴朗的一天。' },
      { w: 'gate', p: 'n. /ɡeɪt/', zh: '大門、柵欄門', e: '🚪', ex: 'Close the backyard gate so the dog stays safe.', exZh: '關好後院的門，讓狗狗待在安全的地方。' },
      { w: 'lawn', p: 'n. /lɔːn/', zh: '草坪', e: '🏡', ex: 'Dad mows the green lawn on weekends.', exZh: '爸爸週末會修剪綠色的草坪。' }
    ],
    rhymes: [
      { a: 'dog', b: 'frog', snd: '/ɔːɡ/' },
      { a: 'swing', b: 'ring', snd: '/ɪŋ/' },
      { a: 'ball', b: 'tall', snd: '/ɔːl/' },
      { a: 'tree', b: 'bee', snd: '/iː/' },
      { a: 'hose', b: 'rose', snd: '/oʊz/' },
      { a: 'yard', b: 'hard', snd: '/ɑːrd/' }
    ],
    matchMode: {
      title: '🏡 後院物品配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 後院事物',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'fence', b: '🪵 圍欄' },
      { a: 'dog', b: '🐶 狗狗' },
      { a: 'swing', b: '🛋️ 鞦韆' },
      { a: 'ball', b: '🔴 皮球' },
      { a: 'flowers', b: '🌷 花朵' },
      { a: 'tree', b: '🌳 大樹' },
      { a: 'hose', b: '🚿 水管' },
      { a: 'backyard', b: '🏡 後院' }
    ]
  },
  {
    id: 'lesson-33',
    date: '2026/12/06',
    title: 'The Baseball Game',
    subtitle: '熱血的棒球比賽',
    icon: '⚾',
    defaultCard: 'hero',
    focusQuestion: {
      en: 'What can you see at a baseball game?',
      zh: '你在棒球比賽中可以看到什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 球場與壘包（P.3-4）',
        emoji: '🏟️⬜',
        lines: [
          { en: 'This field.', zh: '這座球場。' },
          { en: 'This base.', zh: '這個壘包。' }
        ],
        rh: ['field', 'base']
      },
      {
        title: '第 2 組 · 球棒與棒球（P.5-6）',
        emoji: '🏏⚾',
        lines: [
          { en: 'This bat.', zh: '這支球棒。' },
          { en: 'This baseball.', zh: '這顆棒球。' }
        ],
        rh: ['bat', 'baseball']
      },
      {
        title: '第 3 組 · 球帽與頭盔（P.7-8）',
        emoji: '🧢🪖',
        lines: [
          { en: 'This hat.', zh: '這頂帽子（棒球帽）。' },
          { en: 'This helmet.', zh: '這頂頭盔（打擊頭盔）。' }
        ],
        rh: ['hat', 'helmet']
      },
      {
        title: '第 4 組 · 球衣與球隊（P.9-10）',
        emoji: '👕🤝',
        lines: [
          { en: 'This uniform.', zh: '這套制服（球衣）。' },
          { en: 'This team.', zh: '這支球隊。' }
        ],
        rh: ['uniform', 'team']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Draw a picture of yourself playing baseball. Label the items in your picture.',
        zh: '畫一張自己正在打棒球的圖，並標示出圖中物品的名稱。'
      },
      {
        icon: '🔬',
        label: 'Science · 自然科學',
        en: 'What do you think is the best time of year to play baseball? Why? Share your ideas with a partner.',
        zh: '你覺得一年當中什麼時候最適合打棒球？為什麼？和夥伴分享你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'base', p: 'n. /beɪs/', zh: '壘、壘包', e: '⬜', core: true, ex: 'Run fast to the first base!', exZh: '快跑向一壘！' },
      { w: 'baseball', p: 'n. /ˈbeɪsbɔːl/', zh: '棒球', e: '⚾', core: true, ex: 'He holds a white baseball in his hand.', exZh: '他手裡拿著一顆白色的棒球。' },
      { w: 'bat', p: 'n. /bæt/', zh: '球棒', e: '🏏', core: true, ex: 'Swing the bat to hit the ball.', exZh: '揮動球棒把球打出去。' },
      { w: 'helmet', p: 'n. /ˈhelmɪt/', zh: '頭盔、安全帽', e: '🪖', core: true, ex: 'The red helmet keeps his head safe.', exZh: '紅色的頭盔保護他的頭。' },
      { w: 'team', p: 'n. /tiːm/', zh: '球隊、隊伍', e: '🤝', core: true, ex: 'Our baseball team plays together.', exZh: '我們的棒球隊一起比賽。' },
      { w: 'uniform', p: 'n. /ˈjuːnɪfɔːrm/', zh: '制服、球衣', e: '👕', core: true, ex: 'He wears a white striped uniform.', exZh: '他穿著一套白色條紋球衣。' },
      // 課文與 Connections 延伸單字
      { w: 'field', p: 'n. /fiːld/', zh: '球場、場地', e: '🏟️', ex: 'The green baseball field is very big.', exZh: '綠色的棒球場非常大。' },
      { w: 'hat', p: 'n. /hæt/', zh: '帽子、棒球帽', e: '🧢', ex: 'She wears a bright blue baseball hat.', exZh: '她戴著一頂亮藍色的棒球帽。' },
      { w: 'game', p: 'n. /ɡeɪm/', zh: '比賽、遊戲', e: '🏆', ex: 'What can you see at a baseball game?', exZh: '你在棒球比賽中可以看到什麼？' },
      { w: 'item', p: 'n. /ˈaɪtəm/', zh: '物品、項目', e: '🏷️', ex: 'Label the items in your picture.', exZh: '標示出你圖畫中的物品。' },
      { w: 'season', p: 'n. /ˈsiːzn/', zh: '季節、球季', e: '🌤️', ex: 'Spring is a great season for baseball.', exZh: '春天是打棒球的好季節。' },
      // 主題擴充（棒球裝備與動作）
      { w: 'glove', p: 'n. /ɡlʌv/', zh: '棒球手套', e: '🧤', ex: 'Catch the baseball with your glove.', exZh: '用你的手套接住棒球。' },
      { w: 'pitcher', p: 'n. /ˈpɪtʃər/', zh: '投手', e: '🤾', ex: 'The pitcher throws the ball fast.', exZh: '投手把球投得很快。' },
      { w: 'batter', p: 'n. /ˈbætər/', zh: '打擊手', e: '🏏', ex: 'The batter waits for a good pitch.', exZh: '打擊手等待一顆好球。' },
      { w: 'catcher', p: 'n. /ˈkætʃər/', zh: '捕手', e: '🥅', ex: 'The catcher squats behind home plate.', exZh: '捕手蹲在本壘板後方。' },
      { w: 'throw', p: 'v. /θroʊ/', zh: '投擲、丟', e: '💨', ex: 'Throw the ball to your teammate.', exZh: '把球傳給你的隊友。' },
      { w: 'catch', p: 'v. /kætʃ/', zh: '接住', e: '🙌', ex: 'Nice catch in the outfield!', exZh: '外野接殺得太漂亮了！' },
      { w: 'hit', p: 'v. /hɪt/', zh: '打擊、擊中', e: '💥', ex: 'She can hit the ball very far.', exZh: '她可以把球打得很遠。' },
      { w: 'run', p: 'v. /rʌn/', zh: '跑壘、跑步', e: '🏃', ex: 'Run around all four bases!', exZh: '繞著四個壘包跑一圈！' },
      { w: 'home run', p: 'n. /ˌhoʊm ˈrʌn/', zh: '全壘打', e: '🎉', ex: 'The crowd cheered for the home run!', exZh: '全場觀眾為這支全壘打歡呼！' },
      { w: 'score', p: 'n. /skɔːr/', zh: '分數、得分', e: '🔢', ex: 'Our team got a high score.', exZh: '我們隊拿到了高分。' },
      { w: 'coach', p: 'n. /koʊtʃ/', zh: '教練', e: '📣', ex: 'The coach teaches us how to bat.', exZh: '教練教我們如何打擊。' },
      { w: 'fan', p: 'n. /fæn/', zh: '球迷、粉絲', e: '👏', ex: 'Every fan claps for the players.', exZh: '每位球迷都為球員鼓掌。' },
      { w: 'spring', p: 'n. /sprɪŋ/', zh: '春天', e: '🌱', ex: 'Baseball games often start in spring.', exZh: '棒球賽季通常在春天開打。' }
    ],
    rhymes: [
      { a: 'bat', b: 'hat', snd: '/æt/' },
      { a: 'base', b: 'race', snd: '/eɪs/' },
      { a: 'team', b: 'dream', snd: '/iːm/' },
      { a: 'game', b: 'name', snd: '/eɪm/' },
      { a: 'ball', b: 'tall', snd: '/ɔːl/' },
      { a: 'hit', b: 'mitt', snd: '/ɪt/' }
    ],
    matchMode: {
      title: '⚾ 棒球比賽配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 棒球裝備與場地',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'field', b: '🏟️ 球場' },
      { a: 'base', b: '⬜ 壘包' },
      { a: 'bat', b: '🏏 球棒' },
      { a: 'baseball', b: '⚾ 棒球' },
      { a: 'hat', b: '🧢 棒球帽' },
      { a: 'helmet', b: '🪖 頭盔' },
      { a: 'uniform', b: '👕 球衣' },
      { a: 'team', b: '🤝 球隊' }
    ]
  },
  {
    id: 'lesson-34',
    date: '2026/12/06',
    title: 'The Birthday Party',
    subtitle: '快樂的生日派對',
    icon: '🎂',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What can you see at a birthday party?',
      zh: '你在生日派對上可以看到什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 賓客與氣球（P.3-4）',
        emoji: '🧑‍🤝‍🧑🎈',
        lines: [
          { en: 'The guests.', zh: '這些賓客（客人）。' },
          { en: 'The balloons.', zh: '這些氣球。' }
        ],
        rh: ['guests', 'balloons']
      },
      {
        title: '第 2 組 · 派對帽與禮物（P.5-6）',
        emoji: '🎉🎁',
        lines: [
          { en: 'The hats.', zh: '這些派對帽。' },
          { en: 'The gifts.', zh: '這些禮物。' }
        ],
        rh: ['hats', 'gifts']
      },
      {
        title: '第 3 組 · 蛋糕與唱歌（P.7-8）',
        emoji: '🎂🎶',
        lines: [
          { en: 'The cake.', zh: '這個蛋糕。' },
          { en: 'The singing.', zh: '大家的歌聲（唱歌）。' }
        ],
        rh: ['cake', 'singing']
      },
      {
        title: '第 4 組 · 蠟燭與生日派對（P.9-10）',
        emoji: '🕯️🥳',
        lines: [
          { en: 'The candles.', zh: '這些蠟燭。' },
          { en: 'The birthday party.', zh: '這場生日派對。' }
        ],
        rh: ['candles', 'birthday', 'party']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'What is your favorite part of a birthday party? Draw a picture and label it.',
        zh: '生日派對中你最喜歡哪個部分？畫一張圖並標上名稱。'
      },
      {
        icon: '🤝',
        label: 'Social Studies · 社會探索',
        en: 'How would you like to celebrate your birthday? Why? Share your answer with a friend.',
        zh: '你會想怎麼慶祝自己的生日？為什麼呢？和朋友分享你的答案。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'birthday', p: 'n. /ˈbɜːrθdeɪ/', zh: '生日', e: '🎂', core: true, ex: 'Happy birthday to you!', exZh: '祝你生日快樂！' },
      { w: 'balloons', p: 'n. /bəˈluːnz/', zh: '氣球（複數）', e: '🎈', core: true, ex: 'Colorful balloons float above the table.', exZh: '五顏六色的氣球飄在桌子上方。' },
      { w: 'candles', p: 'n. /ˈkændlz/', zh: '蠟燭（複數）', e: '🕯️', core: true, ex: 'There are six candles on the cake.', exZh: '蛋糕上有六根蠟燭。' },
      { w: 'gifts', p: 'n. /ɡɪfts/', zh: '禮物（複數）', e: '🎁', core: true, ex: 'She opens her birthday gifts with a big smile.', exZh: '她帶著大大的笑容拆開生日禮物。' },
      { w: 'guests', p: 'n. /ɡests/', zh: '賓客、客人（複數）', e: '🧑‍🤝‍🧑', core: true, ex: 'The guests arrive at the front door.', exZh: '賓客們來到大門前。' },
      { w: 'singing', p: 'n. /ˈsɪŋɪŋ/', zh: '唱歌、歌聲', e: '🎶', core: true, ex: 'Everyone joins in the birthday singing.', exZh: '每個人都一起加入唱生日歌。' },
      // 課文與 Connections 延伸單字
      { w: 'hats', p: 'n. /hæts/', zh: '帽子、派對帽（複數）', e: '🎉', ex: 'All the kids wear striped party hats.', exZh: '所有小朋友都戴著條紋派對帽。' },
      { w: 'cake', p: 'n. /keɪk/', zh: '蛋糕', e: '🍰', ex: 'The birthday cake looks yummy!', exZh: '這個生日蛋糕看起來好美味！' },
      { w: 'party', p: 'n. /ˈpɑːrti/', zh: '派對、聚會', e: '🥳', ex: 'What can you see at a birthday party?', exZh: '你在生日派對上可以看到什麼呢？' },
      { w: 'celebrate', p: 'v. /ˈselɪbreɪt/', zh: '慶祝', e: '🎊', ex: 'How would you like to celebrate your birthday?', exZh: '你會想怎麼慶祝你的生日？' },
      { w: 'favorite', p: 'adj. /ˈfeɪvərɪt/', zh: '最喜歡的', e: '❤️', ex: 'Eating cake is my favorite part.', exZh: '吃蛋糕是我最喜歡的部分。' },
      { w: 'friend', p: 'n. /frend/', zh: '朋友', e: '🤝', ex: 'Share your answer with a friend.', exZh: '和朋友分享你的答案。' },
      // 插圖與主題擴充（生日派對場景）
      { w: 'crown', p: 'n. /kraʊn/', zh: '皇冠', e: '👑', ex: 'The birthday girl wears a yellow crown.', exZh: '壽星女孩戴著一頂黃色皇冠。' },
      { w: 'wish', p: 'n. /wɪʃ/', zh: '願望、許願', e: '🌟', ex: 'Close your eyes and make a wish!', exZh: '閉上眼睛許個願吧！' },
      { w: 'blow', p: 'v. /bloʊ/', zh: '吹、吹熄', e: '💨', ex: 'Blow out all the candles on the cake.', exZh: '把蛋糕上的蠟燭全部吹熄。' },
      { w: 'sprinkles', p: 'n. /ˈsprɪŋklz/', zh: '彩色糖針、糖粒', e: '🧁', ex: 'The white cake has colorful sprinkles on top.', exZh: '白色蛋糕上面撒了彩色的糖粒。' },
      { w: 'ribbon', p: 'n. /ˈrɪbən/', zh: '緞帶', e: '🎀', ex: 'The gift box is tied with a pink ribbon.', exZh: '禮物盒上綁著一條粉紅色緞帶。' },
      { w: 'card', p: 'n. /kɑːrd/', zh: '卡片、生日卡', e: '💌', ex: 'I wrote a birthday card for you.', exZh: '我寫了一張生日卡片給你。' },
      { w: 'music', p: 'n. /ˈmjuːzɪk/', zh: '音樂', e: '🎵', ex: 'Happy music plays at the party.', exZh: '派對上播放著歡樂的音樂。' },
      { w: 'clap', p: 'v. /klæp/', zh: '拍手、鼓掌', e: '👏', ex: 'The friends clap their hands and sing.', exZh: '朋友們一邊拍手一邊唱歌。' },
      { w: 'smile', p: 'v. /smaɪl/', zh: '微笑', e: '😊', ex: 'Everyone has a big smile on their face.', exZh: '每個人臉上都掛著大大的笑容。' },
      { w: 'slice', p: 'n. /slaɪs/', zh: '一片、一塊（蛋糕）', e: '🍰', ex: 'Each guest gets a slice of cake.', exZh: '每位客人都分到一塊蛋糕。' },
      { w: 'sweet', p: 'adj. /swiːt/', zh: '甜的', e: '🍬', ex: 'The frosting on the cake is very sweet.', exZh: '蛋糕上的糖霜非常甜。' },
      { w: 'banner', p: 'n. /ˈbænər/', zh: '布條、三角彩旗', e: '🚩', ex: 'Pink and white banners hang on the wall.', exZh: '牆上掛著粉紅與白色的三角彩旗。' }
    ],
    rhymes: [
      { a: 'hats', b: 'cats', snd: '/æts/' },
      { a: 'cake', b: 'make', snd: '/eɪk/' },
      { a: 'wish', b: 'dish', snd: '/ɪʃ/' },
      { a: 'blow', b: 'glow', snd: '/oʊ/' },
      { a: 'sweet', b: 'treat', snd: '/iːt/' },
      { a: 'crown', b: 'town', snd: '/aʊn/' }
    ],
    matchMode: {
      title: '🎂 生日派對配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 派對事物',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'guests', b: '🧑‍🤝‍🧑 賓客' },
      { a: 'balloons', b: '🎈 氣球' },
      { a: 'hats', b: '🎉 派對帽' },
      { a: 'gifts', b: '🎁 禮物' },
      { a: 'cake', b: '🎂 蛋糕' },
      { a: 'singing', b: '🎶 唱歌' },
      { a: 'candles', b: '🕯️ 蠟燭' },
      { a: 'birthday party', b: '🥳 生日派對' }
    ]
  },
  {
    id: 'lesson-35',
    date: '2026/12/06',
    title: 'Fido Gets Dressed',
    subtitle: '狗狗費多穿衣服',
    icon: '🐶',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'What does Fido wear?',
      zh: '狗狗費多穿戴了哪些衣物呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 冬天保暖穿搭（P.3-5）',
        emoji: '❄️🧥',
        lines: [
          { en: 'My sweater.', zh: '我的毛衣。' },
          { en: 'My boots.', zh: '我的靴子。' },
          { en: 'My hat.', zh: '我的帽子。（保暖毛帽）' }
        ],
        rh: ['sweater', 'boots', 'hat']
      },
      {
        title: '第 2 組 · 雨天出門穿搭（P.6-7）',
        emoji: '🌧️🧣',
        lines: [
          { en: 'My scarf.', zh: '我的圍巾（領巾）。' },
          { en: 'My hat.', zh: '我的帽子。（遮雨帽）' }
        ],
        rh: ['scarf', 'hat']
      },
      {
        title: '第 3 組 · 夏天玩水穿搭（P.8-9）',
        emoji: '☀️🕶️',
        lines: [
          { en: 'My sunglasses.', zh: '我的太陽眼鏡。' },
          { en: 'My hat.', zh: '我的帽子。（遮陽帽）' }
        ],
        rh: ['sunglasses', 'hat']
      },
      {
        title: '第 4 組 · 萬聖節變裝（P.10-12）',
        emoji: '🎃🧙',
        lines: [
          { en: 'My cape.', zh: '我的披風。' },
          { en: 'My mask.', zh: '我的面具。' },
          { en: 'My hat.', zh: '我的帽子。（巫師帽）' }
        ],
        rh: ['cape', 'mask', 'hat']
      }
    ],
    vocab: [
      // 課文與標題核心單字
      { w: 'sweater', p: 'n. /ˈswetər/', zh: '毛衣', e: '🧶', core: true, ex: 'Fido wears a warm blue sweater.', exZh: '費多穿著一件溫暖的藍色毛衣。' },
      { w: 'boots', p: 'n. /buːts/', zh: '靴子（複數）', e: '🥾', core: true, ex: 'Put on your yellow boots in the snow.', exZh: '下雪天穿上你的黃色靴子。' },
      { w: 'hat', p: 'n. /hæt/', zh: '帽子', e: '👒', core: true, ex: 'Fido has a different hat for every season.', exZh: '費多每個季節都有不同的帽子。' },
      { w: 'scarf', p: 'n. /skɑːrf/', zh: '圍巾、領巾', e: '🧣', core: true, ex: 'Tie the red scarf around Fido’s neck.', exZh: '把紅色領巾繫在費多的脖子上。' },
      { w: 'sunglasses', p: 'n. /ˈsʌnɡlæsɪz/', zh: '太陽眼鏡', e: '🕶️', core: true, ex: 'Yellow sunglasses look cool in summer.', exZh: '夏天戴黃色太陽眼鏡看起來很酷。' },
      { w: 'cape', p: 'n. /keɪp/', zh: '披風、斗篷', e: '🦸', core: true, ex: 'He wears a dark blue cape for Halloween.', exZh: '他為了萬聖節穿上一件深藍色披風。' },
      { w: 'mask', p: 'n. /mæsk/', zh: '面具、眼罩', e: '🎭', core: true, ex: 'The black mask covers his eyes.', exZh: '黑色的面具遮住了牠的眼睛。' },
      { w: 'wear', p: 'v. /wer/', zh: '穿、戴', e: '👕', core: true, ex: 'What does Fido wear?', exZh: '費多穿戴了什麼呢？' },
      { w: 'dressed', p: 'adj. /drest/', zh: '穿好衣服的', e: '✨', core: true, ex: 'The kids help Fido get dressed.', exZh: '孩子們幫費多穿好衣服。' },
      // 插圖與季節延伸單字
      { w: 'dog', p: 'n. /dɔːɡ/', zh: '狗', e: '🐶', ex: 'Fido is a cute white dog.', exZh: '費多是一隻可愛的白色小狗。' },
      { w: 'raincoat', p: 'n. /ˈreɪnkoʊt/', zh: '雨衣', e: '🧥', ex: 'She wears a bright yellow raincoat.', exZh: '她穿著一件亮黃色的雨衣。' },
      { w: 'umbrella', p: 'n. /ʌmˈbrelə/', zh: '雨傘', e: '☂️', ex: 'Open the umbrella when it rains.', exZh: '下雨的時候打開雨傘。' },
      { w: 'snow', p: 'n. /snoʊ/', zh: '雪、下雪', e: '❄️', ex: 'White snow falls outside the door.', exZh: '門外飄著白色的雪。' },
      { w: 'pool', p: 'n. /puːl/', zh: '泳池、戲水池', e: '🏊', ex: 'The boy plays in the blue pool.', exZh: '小男孩在藍色的戲水池裡玩。' },
      { w: 'pumpkin', p: 'n. /ˈpʌmpkɪn/', zh: '南瓜', e: '🎃', ex: 'She holds an orange pumpkin bucket.', exZh: '她提著一個橘色的南瓜桶。' },
      { w: 'costume', p: 'n. /ˈkɑːstuːm/', zh: '裝扮、變裝服裝', e: '🧙', ex: 'Fido wears a fun Halloween costume.', exZh: '費多穿著有趣的萬聖節變裝服。' },
      { w: 'wizard', p: 'n. /ˈwɪzərd/', zh: '巫師、魔法師', e: '🪄', ex: 'The starry hat looks like a wizard hat.', exZh: '這頂星星帽看起來像巫師帽。' },
      // 主題擴充（衣物與天氣）
      { w: 'winter', p: 'n. /ˈwɪntər/', zh: '冬天', e: '⛄', ex: 'We wear warm clothes in winter.', exZh: '我們在冬天穿保暖的衣服。' },
      { w: 'summer', p: 'n. /ˈsʌmər/', zh: '夏天', e: '☀️', ex: 'Summer is hot and sunny.', exZh: '夏天又熱又晴朗。' },
      { w: 'rain', p: 'n. /reɪn/', zh: '雨、下雨', e: '🌧️', ex: 'A red hat keeps the rain away.', exZh: '紅帽子可以幫忙擋雨。' },
      { w: 'jacket', p: 'n. /ˈdʒækɪt/', zh: '夾克、外套', e: '🧥', ex: 'Zip up your jacket before going out.', exZh: '出門前把外套拉鍊拉起來。' },
      { w: 'gloves', p: 'n. /ɡlʌvz/', zh: '手套（複數）', e: '🧤', ex: 'Gloves keep your hands warm.', exZh: '手套讓你的雙手保持溫暖。' },
      { w: 'shoes', p: 'n. /ʃuːz/', zh: '鞋子（複數）', e: '👟', ex: 'Put on your shoes by the door.', exZh: '在門邊穿上你的鞋子。' },
      { w: 'clothes', p: 'n. /kloʊðz/', zh: '衣服、服裝', e: '👗', ex: 'We choose clothes for the weather.', exZh: '我們依照天氣挑選衣服。' }
    ],
    rhymes: [
      { a: 'hat', b: 'cat', snd: '/æt/' },
      { a: 'boots', b: 'suits', snd: '/uːts/' },
      { a: 'cape', b: 'shape', snd: '/eɪp/' },
      { a: 'mask', b: 'ask', snd: '/æsk/' },
      { a: 'wear', b: 'bear', snd: '/er/' },
      { a: 'rain', b: 'train', snd: '/eɪn/' }
    ],
    matchMode: {
      title: '🐶 費多穿搭配對樂',
      sub: '先點左邊英文衣物、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 衣物配件',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'sweater', b: '🧶 毛衣' },
      { a: 'boots', b: '🥾 靴子' },
      { a: 'hat', b: '👒 帽子' },
      { a: 'scarf', b: '🧣 圍巾／領巾' },
      { a: 'sunglasses', b: '🕶️ 太陽眼鏡' },
      { a: 'cape', b: '🦸 披風' },
      { a: 'mask', b: '🎭 面具' },
      { a: 'raincoat', b: '🧥 雨衣' }
    ]
  },
    {
    id: 'lesson-36',
    date: '2026/12/11',
    title: 'Food Trucks',
    subtitle: '街頭美食餐車',
    icon: '🚚',
    defaultCard: 'hero',
    focusQuestion: {
      en: 'Why are food trucks popular?',
      zh: '為什麼美食餐車這麼受歡迎呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 行動廚房（P.3-4）',
        emoji: '🚚🍳',
        lines: [
          { en: 'Food trucks are trucks where people make and sell food.', zh: '美食餐車就是人們在車上製作並販售食物的卡車。' },
          { en: 'Each food truck has a kitchen inside.', zh: '每一輛美食餐車裡面都有一個廚房。' }
        ],
        rh: ['trucks', 'sell', 'kitchen', 'inside']
      },
      {
        title: '第 2 組 · 炸魚薯條、烤肉、炸雞與披薩（P.5-6）',
        emoji: '🍗🍕',
        lines: [
          { en: 'This food truck sells fish and chips. This food truck sells barbecue.', zh: '這輛餐車賣炸魚薯條。這輛餐車賣美式烤肉。' },
          { en: 'This food truck sells chicken. This food truck sells pizza.', zh: '這輛餐車賣炸雞。這輛餐車賣披薩。' }
        ],
        rh: ['fish', 'chips', 'barbecue', 'chicken', 'pizza']
      },
      {
        title: '第 3 組 · 異國料理與美式經典（P.7-8）',
        emoji: '🍛🌭',
        lines: [
          { en: 'This food truck sells Indian food. This food truck sells Japanese food.', zh: '這輛餐車賣印度料理。這輛餐車賣日本料理。' },
          { en: 'This food truck sells hot dogs. This food truck sells grilled cheese sandwiches.', zh: '這輛餐車賣熱狗。這輛餐車賣烤起司三明治。' }
        ],
        rh: ['Indian', 'Japanese', 'hot dogs', 'cheese']
      },
      {
        title: '第 4 組 · 海鮮、塔可、豬肋排與漢堡（P.9-10）',
        emoji: '🌮🍔',
        lines: [
          { en: 'This food truck sells seafood. This food truck sells tacos.', zh: '這輛餐車賣海鮮。這輛餐車賣墨西哥塔可餅。' },
          { en: 'This food truck sells ribs. This food truck sells hamburgers.', zh: '這輛餐車賣烤豬肋排。這輛餐車賣漢堡。' }
        ],
        rh: ['seafood', 'tacos', 'ribs', 'hamburgers']
      },
      {
        title: '第 5 組 · 追隨人潮的美味（P.11-12）',
        emoji: '👥😋',
        lines: [
          { en: 'Food trucks go wherever there are crowds of people.', zh: '哪裡有人潮，美食餐車就會開去哪裡。' },
          { en: 'The food can taste really good!', zh: '這些食物嚐起來真的非常美味！' }
        ],
        rh: ['wherever', 'crowds', 'taste', 'good']
      }
    ],
    connections: [
      {
        icon: '✍️',
        label: 'Writing · 寫作比較',
        en: 'How are food trucks the same and different from restaurants? Write your ideas on a Venn diagram.',
        zh: '美食餐車和一般餐廳有什麼相同與不同的地方？把你的想法寫在文氏圖（Venn diagram）上。'
      },
      {
        icon: '🎨',
        label: 'Art · 美術設計',
        en: 'Pretend you own a food truck. Make a poster showing your truck and a menu of the food you serve.',
        zh: '假裝你擁有一輛美食餐車。製作一張海報，畫出你的餐車以及你提供的美食菜單。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'barbecue', p: 'n. /ˈbɑːrbɪkjuː/', zh: '烤肉、美式燒烤', e: '🍖', core: true, ex: 'This food truck sells barbecue.', exZh: '這輛美食餐車賣美式烤肉。' },
      { w: 'crowds', p: 'n. /kraʊdz/', zh: '人群、人潮（複數）', e: '👥', core: true, ex: 'Food trucks go wherever there are crowds of people.', exZh: '哪裡有人潮，美食餐車就去哪裡。' },
      { w: 'kitchen', p: 'n. /ˈkɪtʃɪn/', zh: '廚房', e: '🍳', core: true, ex: 'Each food truck has a kitchen inside.', exZh: '每輛美食餐車裡面都有一個廚房。' },
      { w: 'seafood', p: 'n. /ˈsiːfuːd/', zh: '海鮮', e: '🦞', core: true, ex: 'This food truck sells seafood.', exZh: '這輛美食餐車賣海鮮。' },
      { w: 'tacos', p: 'n. /ˈtɑːkoʊz/', zh: '墨西哥塔可餅（複數）', e: '🌮', core: true, ex: 'This food truck sells tacos.', exZh: '這輛美食餐車賣墨西哥塔可餅。' },
      { w: 'taste', p: 'v. /teɪst/', zh: '嚐起來、品嚐', e: '😋', core: true, ex: 'The food can taste really good!', exZh: '這些食物嚐起來真的非常美味！' },
      // 課文美食與重點單字
      { w: 'food truck', p: 'n. /ˈfuːd trʌk/', zh: '美食餐車', e: '🚚', ex: 'Food trucks are trucks where people make and sell food.', exZh: '美食餐車是人們製作並販售食物的卡車。' },
      { w: 'sell', p: 'v. /sel/', zh: '賣、販售', e: '💰', ex: 'They make and sell fresh food every day.', exZh: '他們每天製作並販售新鮮食物。' },
      { w: 'fish and chips', p: 'n. /ˌfɪʃ ən ˈtʃɪps/', zh: '炸魚薯條', e: '🍟', ex: 'This food truck sells fish and chips.', exZh: '這輛美食餐車賣炸魚薯條。' },
      { w: 'chicken', p: 'n. /ˈtʃɪkɪn/', zh: '雞肉、炸雞', e: '🍗', ex: 'This food truck sells crispy chicken.', exZh: '這輛美食餐車賣酥脆的炸雞。' },
      { w: 'pizza', p: 'n. /ˈpiːtsə/', zh: '披薩', e: '🍕', ex: 'This food truck sells hot pizza.', exZh: '這輛美食餐車賣熱騰騰的披薩。' },
      { w: 'Indian', p: 'adj. /ˈɪndiən/', zh: '印度的', e: '🍛', ex: 'This food truck sells Indian food.', exZh: '這輛美食餐車賣印度料理。' },
      { w: 'Japanese', p: 'adj. /ˌdʒæpəˈniːz/', zh: '日本的', e: '🍣', ex: 'This food truck sells Japanese food.', exZh: '這輛美食餐車賣日本料理。' },
      { w: 'hot dog', p: 'n. /ˈhɑːt dɔːɡ/', zh: '熱狗', e: '🌭', ex: 'This food truck sells hot dogs.', exZh: '這輛美食餐車賣熱狗。' },
      { w: 'grilled cheese', p: 'n. /ˌɡrɪld ˈtʃiːz/', zh: '烤起司（三明治）', e: '🥪', ex: 'This food truck sells grilled cheese sandwiches.', exZh: '這輛美食餐車賣烤起司三明治。' },
      { w: 'ribs', p: 'n. /rɪbz/', zh: '豬肋排（複數）', e: '🍖', ex: 'This food truck sells ribs.', exZh: '這輛美食餐車賣烤豬肋排。' },
      { w: 'hamburger', p: 'n. /ˈhæmbɜːrɡər/', zh: '漢堡', e: '🍔', ex: 'This food truck sells hamburgers.', exZh: '這輛美食餐車賣漢堡。' },
      { w: 'popular', p: 'adj. /ˈpɑːpjələr/', zh: '受歡迎的、熱門的', e: '⭐', ex: 'Why are food trucks popular?', exZh: '為什麼美食餐車這麼受歡迎？' },
      { w: 'inside', p: 'adv. /ˌɪnˈsaɪd/', zh: '在裡面', e: '🚪', ex: 'Cooks work inside the food truck.', exZh: '廚師在美食餐車裡面工作。' },
      { w: 'wherever', p: 'conj. /werˈevər/', zh: '無論在哪裡', e: '📍', ex: 'Food trucks can drive wherever people gather.', exZh: '人們聚集在哪裡，餐車就能開去哪裡。' },
      // Connections 延伸單字
      { w: 'restaurant', p: 'n. /ˈrestrɑːnt/', zh: '餐廳', e: '🍽️', ex: 'A food truck is like a restaurant on wheels.', exZh: '美食餐車就像一間裝了輪子的餐廳。' },
      { w: 'menu', p: 'n. /ˈmenjuː/', zh: '菜單', e: '📋', ex: 'Make a menu of the food you serve.', exZh: '製作一份你提供的美食菜單。' },
      { w: 'poster', p: 'n. /ˈpoʊstər/', zh: '海報', e: '🖼️', ex: 'Make a poster showing your food truck.', exZh: '製作一張展示你餐車的海報。' },
      { w: 'serve', p: 'v. /sɜːrv/', zh: '供應、端上（食物）', e: '🧑‍🍳', ex: 'What kind of food would your truck serve?', exZh: '你的餐車會供應哪種食物呢？' }
    ],
    rhymes: [
      { a: 'truck', b: 'duck', snd: '/ʌk/' },
      { a: 'sell', b: 'bell', snd: '/el/' },
      { a: 'food', b: 'mood', snd: '/uːd/' },
      { a: 'taste', b: 'paste', snd: '/eɪst/' },
      { a: 'chips', b: 'lips', snd: '/ɪps/' },
      { a: 'crowd', b: 'loud', snd: '/aʊd/' }
    ],
    matchMode: {
      title: '🚚 美食餐車配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 餐車與美食',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'barbecue', b: '🍖 美式烤肉' },
      { a: 'kitchen', b: '🍳 廚房' },
      { a: 'seafood', b: '🦞 海鮮' },
      { a: 'tacos', b: '🌮 墨西哥塔可餅' },
      { a: 'crowds', b: '👥 人潮／人群' },
      { a: 'fish and chips', b: '🍟 炸魚薯條' },
      { a: 'ribs', b: '🍖 烤豬肋排' },
      { a: 'taste', b: '😋 嚐起來' }
    ]
  },
    {
    id: 'lesson-37',
    date: '2026/12/11',
    title: 'Go Animals Go',
    subtitle: '動物們出發囉',
    icon: '🚗',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'How do the animals go in this book?',
      zh: '這本書裡的動物們都是怎麼出發移動的呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 乳牛開車與小豬騎車（P.3-4）',
        emoji: '🐮🐷',
        lines: [
          { en: 'The cow is in a car.', zh: '乳牛在汽車裡。' },
          { en: 'The pig is on a bike.', zh: '小豬在腳踏車上。' }
        ],
        rh: ['cow', 'car', 'pig', 'bike']
      },
      {
        title: '第 2 組 · 山羊開船與狗狗搭火車（P.5-6）',
        emoji: '🐐🐶',
        lines: [
          { en: 'The goat is in a boat.', zh: '山羊在船裡。' },
          { en: 'The dog is on a train.', zh: '狗狗在火車上。' }
        ],
        rh: ['goat', 'boat', 'dog', 'train']
      },
      {
        title: '第 3 組 · 小鳥溜冰與鴨子開飛機（P.7-8）',
        emoji: '🐦🦆',
        lines: [
          { en: 'The bird is on skates.', zh: '小鳥穿著溜冰鞋。' },
          { en: 'The duck is in a plane.', zh: '鴨子在飛機裡。' }
        ],
        rh: ['bird', 'skates', 'duck', 'plane']
      },
      {
        title: '第 4 組 · 小貓騎馬與大家出發（P.9-10）',
        emoji: '🐱🐴',
        lines: [
          { en: 'The cat is on a horse.', zh: '小貓在馬背上。' },
          { en: 'Go animals go.', zh: '動物們出發吧！' }
        ],
        rh: ['cat', 'horse', 'animals', 'go']
      }
    ],
    vocab: [
      // 課文核心單字（動物與交通工具）
      { w: 'cow', p: 'n. /kaʊ/', zh: '乳牛、母牛', e: '🐮', core: true, ex: 'The cow is in a car.', exZh: '乳牛在汽車裡。' },
      { w: 'car', p: 'n. /kɑːr/', zh: '汽車', e: '🚗', core: true, ex: 'The cow drives a yellow car.', exZh: '乳牛開著一輛黃色汽車。' },
      { w: 'pig', p: 'n. /pɪɡ/', zh: '豬', e: '🐷', core: true, ex: 'The pig is on a bike.', exZh: '小豬在腳踏車上。' },
      { w: 'bike', p: 'n. /baɪk/', zh: '腳踏車', e: '🚲', core: true, ex: 'The pink pig rides an orange bike.', exZh: '粉紅小豬騎著橘色腳踏車。' },
      { w: 'goat', p: 'n. /ɡoʊt/', zh: '山羊', e: '🐐', core: true, ex: 'The goat is in a boat.', exZh: '山羊在船裡。' },
      { w: 'boat', p: 'n. /boʊt/', zh: '船、快艇', e: '🚤', core: true, ex: 'The red boat splashes on the water.', exZh: '紅色小船在水面上濺起水花。' },
      { w: 'dog', p: 'n. /dɔːɡ/', zh: '狗', e: '🐶', core: true, ex: 'The dog is on a train.', exZh: '狗狗在火車上。' },
      { w: 'train', p: 'n. /treɪn/', zh: '火車', e: '🚂', core: true, ex: 'The red train runs on the tracks.', exZh: '紅色火車在鐵軌上行駛。' },
      { w: 'bird', p: 'n. /bɜːrd/', zh: '鳥、小鳥', e: '🐦', core: true, ex: 'The bird is on skates.', exZh: '小鳥穿著溜冰鞋。' },
      { w: 'skates', p: 'n. /skeɪts/', zh: '溜冰鞋（複數）', e: '🛼', core: true, ex: 'The blue bird wears red skates.', exZh: '藍色小鳥穿著紅色溜冰鞋。' },
      { w: 'duck', p: 'n. /dʌk/', zh: '鴨子', e: '🦆', core: true, ex: 'The duck is in a plane.', exZh: '鴨子在飛機裡。' },
      { w: 'plane', p: 'n. /pleɪn/', zh: '飛機', e: '✈️', core: true, ex: 'The orange plane flies in the sky.', exZh: '橘色飛機在天空中飛翔。' },
      { w: 'cat', p: 'n. /kæt/', zh: '貓', e: '🐱', core: true, ex: 'The cat is on a horse.', exZh: '小貓在馬背上。' },
      { w: 'horse', p: 'n. /hɔːrs/', zh: '馬', e: '🐴', core: true, ex: 'The brown horse runs very fast.', exZh: '棕色的馬跑得非常快。' },
      { w: 'animals', p: 'n. /ˈænɪmlz/', zh: '動物們（複數）', e: '🐾', core: true, ex: 'Go animals go!', exZh: '動物們出發吧！' },
      { w: 'go', p: 'v. /ɡoʊ/', zh: '去、前進、出發', e: '🏁', core: true, ex: 'Ready, set, go!', exZh: '預備，起跑！' },
      // 介系詞與主題擴充單字
      { w: 'in', p: 'prep. /ɪn/', zh: '在……裡面', e: '📥', ex: 'The cow is in a car.', exZh: '乳牛在汽車裡面。' },
      { w: 'on', p: 'prep. /ɑːn/', zh: '在……上面', e: '⬆️', ex: 'The pig is on a bike.', exZh: '小豬在腳踏車上面。' },
      { w: 'drive', p: 'v. /draɪv/', zh: '駕駛、開車', e: '🚘', ex: 'The cow likes to drive fast.', exZh: '乳牛喜歡開快車。' },
      { w: 'ride', p: 'v. /raɪd/', zh: '騎、搭乘', e: '🏇', ex: 'The cat can ride a horse.', exZh: '小貓會騎馬。' },
      { w: 'fly', p: 'v. /flaɪ/', zh: '飛、駕駛飛機', e: '☁️', ex: 'The duck flies high in the plane.', exZh: '鴨子開著飛機飛得高高的。' },
      { w: 'fast', p: 'adv. /fæst/', zh: '快速地', e: '💨', ex: 'All the animals go very fast!', exZh: '所有的動物都前進得好快！' },
      { w: 'tracks', p: 'n. /træks/', zh: '鐵軌、軌道（複數）', e: '🛤️', ex: 'The train moves along the tracks.', exZh: '火車沿著鐵軌前進。' },
      { w: 'wheel', p: 'n. /wiːl/', zh: '輪子、方向盤', e: '🛞', ex: 'Cars, bikes, and skates all have wheels.', exZh: '汽車、腳踏車和溜冰鞋都有輪子。' }
    ],
    rhymes: [
      { a: 'goat', b: 'boat', snd: '/oʊt/' },
      { a: 'train', b: 'plane', snd: '/eɪn/' },
      { a: 'car', b: 'star', snd: '/ɑːr/' },
      { a: 'pig', b: 'big', snd: '/ɪɡ/' },
      { a: 'bike', b: 'like', snd: '/aɪk/' },
      { a: 'cat', b: 'hat', snd: '/æt/' }
    ],
    matchMode: {
      title: '🚗 動物交通工具配對樂',
      sub: '先點左邊的小動物、再點右邊牠搭乘的交通工具配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 小動物',
      rHdr: '➡️ 交通工具／坐騎'
    },
    matchPairs: [
      { a: 'cow', b: '🚗 汽車 (car)' },
      { a: 'pig', b: '🚲 腳踏車 (bike)' },
      { a: 'goat', b: '🚤 小船 (boat)' },
      { a: 'dog', b: '🚂 火車 (train)' },
      { a: 'bird', b: '🛼 溜冰鞋 (skates)' },
      { a: 'duck', b: '✈️ 飛機 (plane)' },
      { a: 'cat', b: '🐴 馬 (horse)' },
      { a: 'animals', b: '🐾 動物們' }
    ]
  },
    {
    id: 'lesson-38',
    date: '2026/12/11',
    title: 'I Can Be',
    subtitle: '我可以像各種動物一樣',
    icon: '🦁',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'What animals does the girl compare herself to, and how is she like them?',
      zh: '小女孩把自己比喻成哪些動物？她和牠們有什麼相似之處呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 像獅子一樣大聲（P.3-4）',
        emoji: '💭🦁',
        lines: [
          { en: 'I can be like many things.', zh: '我可以像許多不同的事物一樣。' },
          { en: 'I can be as loud as a lion.', zh: '我可以像獅子一樣大聲。' }
        ],
        rh: ['like', 'many', 'loud', 'lion']
      },
      {
        title: '第 2 組 · 像蛇一樣安靜、像孔雀一樣驕傲（P.5-6）',
        emoji: '🐍🦚',
        lines: [
          { en: 'I can be as silent as a snake.', zh: '我可以像蛇一樣安靜無聲。' },
          { en: 'I can be as proud as a peacock.', zh: '我可以像孔雀一樣驕傲。' }
        ],
        rh: ['silent', 'snake', 'proud', 'peacock']
      },
      {
        title: '第 3 組 · 像老鼠一樣溫順、像獵豹一樣快（P.7-8）',
        emoji: '🐭🐆',
        lines: [
          { en: 'I can be as meek as a mouse.', zh: '我可以像小老鼠一樣溫順安靜。' },
          { en: 'I can be as fast as a cheetah.', zh: '我可以像獵豹一樣快。' }
        ],
        rh: ['meek', 'mouse', 'fast', 'cheetah']
      },
      {
        title: '第 4 組 · 像蛞蝓一樣慢，也能做自己（P.9-10）',
        emoji: '🐌🌟',
        lines: [
          { en: 'I can be as slow as a slug.', zh: '我可以像蛞蝓一樣慢。' },
          { en: 'I can also be just me!', zh: '我也可以就只做我自己！' }
        ],
        rh: ['slow', 'slug', 'also', 'me']
      }
    ],
    vocab: [
      // 課文核心單字（6 組動物與形容詞）
      { w: 'loud', p: 'adj. /laʊd/', zh: '大聲的、響亮的', e: '📢', core: true, ex: 'I can be as loud as a lion.', exZh: '我可以像獅子一樣大聲。' },
      { w: 'lion', p: 'n. /ˈlaɪən/', zh: '獅子', e: '🦁', core: true, ex: 'The lion lets out a big roar.', exZh: '獅子發出一聲大吼。' },
      { w: 'silent', p: 'adj. /ˈsaɪlənt/', zh: '安靜無聲的、寂靜的', e: '🤫', core: true, ex: 'I can be as silent as a snake.', exZh: '我可以像蛇一樣安靜無聲。' },
      { w: 'snake', p: 'n. /sneɪk/', zh: '蛇', e: '🐍', core: true, ex: 'A snake moves without making a sound.', exZh: '蛇移動時不會發出聲音。' },
      { w: 'proud', p: 'adj. /praʊd/', zh: '驕傲的、自豪的', e: '🏆', core: true, ex: 'I can be as proud as a peacock.', exZh: '我可以像孔雀一樣驕傲。' },
      { w: 'peacock', p: 'n. /ˈpiːkɑːk/', zh: '孔雀', e: '🦚', core: true, ex: 'The peacock shows off its pretty feathers.', exZh: '孔雀展示牠漂亮的羽毛。' },
      { w: 'meek', p: 'adj. /miːk/', zh: '溫順的、文靜的', e: '🌸', core: true, ex: 'I can be as meek as a mouse.', exZh: '我可以像小老鼠一樣溫順。' },
      { w: 'mouse', p: 'n. /maʊs/', zh: '老鼠、小老鼠', e: '🐭', core: true, ex: 'The little mouse sits quietly in the corner.', exZh: '小老鼠安靜地坐在角落。' },
      { w: 'fast', p: 'adj. /fæst/', zh: '快速的', e: '⚡', core: true, ex: 'I can be as fast as a cheetah.', exZh: '我可以像獵豹一樣快。' },
      { w: 'cheetah', p: 'n. /ˈtʃiːtə/', zh: '獵豹', e: '🐆', core: true, ex: 'A cheetah is the fastest animal on land.', exZh: '獵豹是陸地上跑最快的動物。' },
      { w: 'slow', p: 'adj. /sloʊ/', zh: '緩慢的', e: '🐢', core: true, ex: 'I can be as slow as a slug.', exZh: '我可以像蛞蝓一樣慢。' },
      { w: 'slug', p: 'n. /slʌɡ/', zh: '蛞蝓（無殼蝸牛）', e: '🐌', core: true, ex: 'A slug crawls slowly across the grass.', exZh: '蛞蝓在草地上慢慢爬行。' },
      // 課文與插圖延伸單字
      { w: 'roar', p: 'v. /rɔːr/', zh: '吼叫、咆哮', e: '🗣️', ex: 'Roar like a big lion!', exZh: '像一頭大獅子一樣吼叫！' },
      { w: 'excellent', p: 'adj. /ˈeksələnt/', zh: '極好的、優秀的', e: '⭐', ex: 'She got an "Excellent!" on her paper.', exZh: '她的作業拿到了「優秀！」。' },
      { w: 'puzzle', p: 'n. /ˈpʌzl/', zh: '拼圖', e: '🧩', ex: 'She sits on the floor to do a puzzle.', exZh: '她坐在地板上玩拼圖。' },
      { w: 'many', p: 'adj. /ˈmeni/', zh: '許多的', e: '✨', ex: 'I can be like many things.', exZh: '我可以像許多不同的事物一樣。' },
      { w: 'also', p: 'adv. /ˈɔːlsoʊ/', zh: '也、同樣地', e: '➕', ex: 'I can also be just me!', exZh: '我也可以就只做我自己！' },
      { w: 'just', p: 'adv. /dʒʌst/', zh: '就只、正是', e: '🌟', ex: 'It is great to be just me.', exZh: '做自己真是一件很棒的事。' },
      // 主題擴充（性格特質與動物特徵）
      { w: 'quiet', p: 'adj. /ˈkwaɪət/', zh: '安靜的', e: '🤫', ex: 'Please be quiet in the bedroom.', exZh: '在臥室裡請保持安靜。' },
      { w: 'brave', p: 'adj. /breɪv/', zh: '勇敢的', e: '🦸', ex: 'You can be as brave as a lion.', exZh: '你可以像獅子一樣勇敢。' },
      { w: 'gentle', p: 'adj. /ˈdʒentl/', zh: '溫柔的、輕柔的', e: '🕊️', ex: 'She is gentle with small animals.', exZh: '她對小動物很溫柔。' },
      { w: 'spots', p: 'n. /spɑːts/', zh: '斑點（複數）', e: '⚫', ex: 'A cheetah has black spots on its fur.', exZh: '獵豹的毛皮上有黑色斑點。' },
      { w: 'feather', p: 'n. /ˈfeðər/', zh: '羽毛', e: '🪶', ex: 'The peacock has bright green feathers.', exZh: '孔雀有著亮綠色的羽毛。' },
      { w: 'myself', p: 'pron. /maɪˈself/', zh: '我自己', e: '🙋', ex: 'I am happy being myself.', exZh: '我喜歡做我自己。' }
    ],
    rhymes: [
      { a: 'loud', b: 'proud', snd: '/aʊd/' },
      { a: 'snake', b: 'cake', snd: '/eɪk/' },
      { a: 'meek', b: 'week', snd: '/iːk/' },
      { a: 'mouse', b: 'house', snd: '/aʊs/' },
      { a: 'fast', b: 'last', snd: '/æst/' },
      { a: 'slug', b: 'bug', snd: '/ʌɡ/' }
    ],
    matchMode: {
      title: '🦁 動物特質配對樂',
      sub: '先點左邊的形容詞、再點右邊對應的動物配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 形容詞／特質',
      rHdr: '➡️ 對應動物與中文'
    },
    matchPairs: [
      { a: 'loud', b: '🦁 像獅子一樣大聲 (lion)' },
      { a: 'silent', b: '🐍 像蛇一樣安靜 (snake)' },
      { a: 'proud', b: '🦚 像孔雀一樣驕傲 (peacock)' },
      { a: 'meek', b: '🐭 像老鼠一樣溫順 (mouse)' },
      { a: 'fast', b: '🐆 像獵豹一樣快 (cheetah)' },
      { a: 'slow', b: '🐌 像蛞蝓一樣慢 (slug)' },
      { a: 'roar', b: '🗣️ 獅子吼叫' },
      { a: 'just me', b: '🌟 就做我自己' }
    ]
  },
    {
    id: 'lesson-39',
    date: '2026/12/18',
    title: 'Dogs at Work',
    subtitle: '工作犬大集合',
    icon: '🐕‍🦺',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'How can dogs help people?',
      zh: '狗狗可以如何幫助人們呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 介紹：不只是寵物（P.4）',
        emoji: '🐾💼',
        lines: [
          { en: 'Dogs are not just pets. Some of them have jobs!', zh: '狗狗不只是寵物，牠們當中有些是有工作的！' },
          { en: 'Dogs learn fast. They hear and smell really well. Dogs can do jobs that people can\'t.', zh: '狗狗學得很快，牠們的聽覺和嗅覺都非常敏銳，能做人類做不到的工作。' }
        ],
        rh: ['pets', 'jobs', 'fast', 'smell']
      },
      {
        title: '第 2 組 · 治療犬與服務犬（P.5-7）',
        emoji: '🩺🐕‍🦺',
        lines: [
          { en: 'Some dogs help people feel calm. These dogs are therapy dogs. Therapy dogs can comfort people who are sick.', zh: '有些狗狗能幫助人們感到平靜，這些是治療犬，牠們能安撫生病的人。' },
          { en: 'Other dogs help people with disabilities. These dogs are service dogs. Some help people who can\'t see or hear well. Others pick up items and pull wheelchairs.', zh: '其他狗狗會幫助身心障礙者，這些是服務犬。有些幫助視力或聽力不好的人，有些會撿起物品和拉輪椅。' },
          { en: 'Dogs have a great sense of smell. Some can smell when their owner is about to be sick. They warn them to take medicine.', zh: '狗狗有極佳的嗅覺。有些狗狗能聞出主人快要發病了，並提醒他們吃藥。' }
        ],
        rh: ['calm', 'comfort', 'disabilities', 'medicine']
      },
      {
        title: '第 3 組 · 搜救犬（P.8-10）',
        emoji: '🏔️🌊',
        lines: [
          { en: 'Some dogs look for lost people. They are search-and-rescue dogs. Some smell the ground to find people.', zh: '有些狗狗負責尋找失蹤的人，牠們是搜救犬。有些會聞地面來找人。' },
          { en: 'Others smell the air. These dogs find lost hikers. They also find people under buildings that fall down.', zh: '有些則會聞空氣中的氣味，牠們能找到迷路的登山客，也能在倒塌的建築物下找到受困者。' },
          { en: 'Some search-and-rescue dogs work in the water. They pull people to safety. These dogs need to swim well. Big, strong dogs make good water rescue dogs.', zh: '有些搜救犬在水中工作，把人拉到安全的地方。牠們必須很會游泳，高大強壯的狗很適合當水上救生犬。' }
        ],
        rh: ['rescue', 'ground', 'hikers', 'safety']
      },
      {
        title: '第 4 組 · 有趣的工作與偵測犬（P.11-14）',
        emoji: '✈️🚔',
        lines: [
          { en: 'Some dogs do funny jobs. One dog worked at an airport. He chased birds away from planes.', zh: '有些狗狗做著有趣的工作。有一隻狗在機場工作，牠負責把鳥趕離飛機。' },
          { en: 'Some dogs use their nose to find hidden things. They are detection dogs. Police use these dogs to find criminals.', zh: '有些狗狗用鼻子尋找隱藏的東西，牠們是偵測犬。警察會用這些狗來尋找罪犯。' },
          { en: 'These dogs smell buildings after a fire. They can smell chemicals. They can tell if someone started a fire on purpose.', zh: '這些狗會在火災後嗅聞建築物，牠們能聞出化學物質，判斷是否有人蓄意縱火。' },
          { en: 'Some insects eat wood. They ruin buildings by eating them. Detection dogs can find them before they eat too much.', zh: '有些昆蟲會吃木頭，把建築物啃壞。偵測犬能在牠們吃掉太多之前找到牠們。' }
        ],
        rh: ['airport', 'detection', 'criminals', 'chemicals']
      },
      {
        title: '第 5 組 · 結語：最棒的工作者（P.15）',
        emoji: '🏆🐶',
        lines: [
          { en: 'Dogs do jobs to help us in many ways. They are smart and friendly.', zh: '狗狗透過許多方式工作來幫助我們，牠們既聰明又友善。' },
          { en: 'They have strong senses. They are some of the best workers around.', zh: '牠們擁有敏銳的感官，是身邊最優秀的工作者之一。' }
        ],
        rh: ['smart', 'friendly', 'senses', 'workers']
      }
    ],
    connections: [
      {
        icon: '✍️',
        label: 'Writing · 寫作練習',
        en: 'Write a story about a dog that helps someone in your community. Share your story with your class.',
        zh: '寫一個關於狗狗幫助社區裡某個人的故事，並和全班同學分享你的故事。'
      },
      {
        icon: '🔬',
        label: 'Science · 科學比較',
        en: 'Compare two dogs from the book. Organize your ideas using a Venn diagram.',
        zh: '比較書中的兩種工作犬，並使用文氏圖（Venn diagram）整理你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know & Glossary)
      { w: 'chemicals', p: 'n. /ˈkemɪklz/', zh: '化學物質（複數）', e: '🧪', core: true, ex: 'Detection dogs can smell chemicals after a fire.', exZh: '偵測犬在火災後能聞出化學物質。' },
      { w: 'comfort', p: 'v. /ˈkʌmfərt/', zh: '安慰、安撫（使平靜）', e: '💛', core: true, ex: 'Therapy dogs can comfort people who are sick.', exZh: '治療犬能安撫生病的人。' },
      { w: 'criminals', p: 'n. /ˈkrɪmɪnlz/', zh: '罪犯、違法者（複數）', e: '🚔', core: true, ex: 'Police use detection dogs to find criminals.', exZh: '警察利用偵測犬來尋找罪犯。' },
      { w: 'detection', p: 'n. /dɪˈtekʃn/', zh: '偵測、察覺', e: '🔍', core: true, ex: 'Detection dogs use their nose to find hidden things.', exZh: '偵測犬用鼻子尋找隱藏的物品。' },
      { w: 'disabilities', p: 'n. /ˌdɪsəˈbɪlətiz/', zh: '身心障礙（複數）', e: '🧑‍🦽', core: true, ex: 'Service dogs help people with disabilities.', exZh: '服務犬幫助有身心障礙的人。' },
      { w: 'medicine', p: 'n. /ˈmedɪsn/', zh: '藥物、醫藥', e: '💊', core: true, ex: 'They warn their owner to take medicine.', exZh: '牠們提醒主人要吃藥。' },
      // 課文各類工作犬
      { w: 'therapy dog', p: 'n. /ˈθerəpi dɔːɡ/', zh: '治療犬', e: '🩺', ex: 'Therapy dogs help people feel calm.', exZh: '治療犬幫助人們感到平靜。' },
      { w: 'service dog', p: 'n. /ˈsɜːrvɪs dɔːɡ/', zh: '服務犬', e: '🐕‍🦺', ex: 'A service dog can pick up items.', exZh: '服務犬可以幫忙撿起物品。' },
      { w: 'guide dog', p: 'n. /ˈɡaɪd dɔːɡ/', zh: '導盲犬', e: '🦮', ex: 'A guide dog helps people who cannot see well.', exZh: '導盲犬幫助視力不好的人。' },
      { w: 'search-and-rescue', p: 'adj. /ˌsɜːrtʃ ən ˈreskjuː/', zh: '搜尋與救援的', e: '🚨', ex: 'Search-and-rescue dogs look for lost people.', exZh: '搜救犬負責尋找失蹤的人。' },
      { w: 'police dog', p: 'n. /pəˈliːs dɔːɡ/', zh: '警犬', e: '👮', ex: 'The police dog works closely with officers.', exZh: '警犬與員警密切合作。' },
      { w: 'sled dog', p: 'n. /sled dɔːɡ/', zh: '雪橇犬', e: '❄️', ex: 'Sled dogs pull sleds across the snow.', exZh: '雪橇犬在雪地上拉雪橇。' },
      { w: 'herding dog', p: 'n. /ˈhɜːrdɪŋ dɔːɡ/', zh: '牧羊犬', e: '🐑', ex: 'Herding dogs keep the sheep together.', exZh: '牧羊犬會把羊群聚集在一起。' },
      { w: 'hunting dog', p: 'n. /ˈhʌntɪŋ dɔːɡ/', zh: '獵犬', e: '🌾', ex: 'A hunting dog runs fast across the field.', exZh: '獵犬在田野上飛快地奔跑。' },
      // 課文重點動詞與形容詞
      { w: 'calm', p: 'adj. /kɑːm/', zh: '平靜的、冷靜的', e: '😌', ex: 'Petting a dog helps people feel calm.', exZh: '撫摸狗狗有助於讓人感到平靜。' },
      { w: 'sick', p: 'adj. /sɪk/', zh: '生病的、不舒服的', e: '🤒', ex: 'Some dogs can smell when their owner is about to be sick.', exZh: '有些狗狗能聞出主人快要發病了。' },
      { w: 'warn', p: 'v. /wɔːrn/', zh: '警告、提醒', e: '⚠️', ex: 'Some dogs warn people before they get sick.', exZh: '有些狗狗會在人們發病前發出提醒。' },
      { w: 'smell', p: 'v. /smel/', zh: '聞、嗅（也作名詞：嗅覺）', e: '👃', ex: 'Dogs hear and smell really well.', exZh: '狗狗的聽覺和嗅覺都非常敏銳。' },
      { w: 'hear', p: 'v. /hɪr/', zh: '聽見、聽覺', e: '👂', ex: 'Some dogs help people who cannot hear well.', exZh: '有些狗狗幫助聽力不好的人。' },
      { w: 'pull', p: 'v. /pʊl/', zh: '拉、拖曳', e: '🪢', ex: 'Water rescue dogs pull people to safety.', exZh: '水上救生犬把人拉到安全的地方。' },
      { w: 'chase', p: 'v. /tʃeɪs/', zh: '追趕、驅趕', e: '🏃', ex: 'He chased birds away from planes.', exZh: '牠把鳥兒從飛機旁趕走。' },
      { w: 'ruin', p: 'v. /ˈruːɪn/', zh: '毀壞、破壞', e: '🏚️', ex: 'Wood-eating insects can ruin buildings.', exZh: '吃木頭的昆蟲會毀壞建築物。' },
      { w: 'hidden', p: 'adj. /ˈhɪdn/', zh: '隱藏的', e: '🕵️', ex: 'Dogs use their strong nose to find hidden things.', exZh: '狗狗用靈敏的鼻子尋找隱藏的東西。' },
      { w: 'strong', p: 'adj. /strɔːŋ/', zh: '強壯的、敏銳的', e: '💪', ex: 'Big, strong dogs make good water rescue dogs.', exZh: '高大強壯的狗很適合當水上救生犬。' },
      { w: 'obedient', p: 'adj. /oʊˈbiːdiənt/', zh: '服從的、聽話的', e: '🎖️', ex: 'Working dogs are intelligent and obedient.', exZh: '工作犬既聰明又服從指令。' },
      // 課文與生活延伸名詞
      { w: 'owner', p: 'n. /ˈoʊnər/', zh: '飼主、主人', e: '🧑', ex: 'A service dog stays close to its owner.', exZh: '服務犬會緊緊待在主人身邊。' },
      { w: 'hiker', p: 'n. /ˈhaɪkər/', zh: '登山客、健行者', e: '🥾', ex: 'Rescue dogs can find lost hikers in the woods.', exZh: '搜救犬能在樹林裡找到迷路的登山客。' },
      { w: 'ground', p: 'n. /ɡraʊnd/', zh: '地面、土地', e: '🌱', ex: 'Some dogs smell the ground to find people.', exZh: '有些狗狗會嗅聞地面來找人。' },
      { w: 'safety', p: 'n. /ˈseɪfti/', zh: '安全', e: '🛟', ex: 'They work hard to bring people to safety.', exZh: '牠們努力工作把人們帶到安全處。' },
      { w: 'airport', p: 'n. /ˈerpɔːrt/', zh: '機場', e: '✈️', ex: 'Piper worked at an airport chasing birds.', exZh: '派珀在機場工作，負責趕走鳥兒。' },
      { w: 'purpose', p: 'n. /ˈpɜːrpəs/', zh: '目的（on purpose 故意地）', e: '🔥', ex: 'They can tell if someone started a fire on purpose.', exZh: '牠們能判斷是否有人故意縱火。' },
      { w: 'insects', p: 'n. /ˈɪnsekts/', zh: '昆蟲（複數）', e: '🪲', ex: 'Some insects eat wood and harm houses.', exZh: '有些昆蟲會吃木頭並破壞房屋。' },
      { w: 'wheelchair', p: 'n. /ˈwiːltʃer/', zh: '輪椅', e: '🦽', ex: 'Some service dogs help pull wheelchairs.', exZh: '有些服務犬會幫忙拉輪椅。' },
      { w: 'senses', p: 'n. /ˈsensɪz/', zh: '感官（複數）', e: '✨', ex: 'Dogs have very strong senses of smell and hearing.', exZh: '狗狗擁有非常敏銳的嗅覺與聽覺。' },
      { w: 'workers', p: 'n. /ˈwɜːrkərz/', zh: '工作者（複數）', e: '👷', ex: 'Working dogs are some of the best workers around.', exZh: '工作犬是身邊最優秀的工作者之一。' },
      { w: 'community', p: 'n. /kəˈmjuːnəti/', zh: '社區', e: '🏘️', ex: 'Write a story about a dog that helps someone in your community.', exZh: '寫一個關於狗狗幫助社區裡某個人的故事。' }
    ],
    rhymes: [
      { a: 'calm', b: 'palm', snd: '/ɑːm/' },
      { a: 'fast', b: 'last', snd: '/æst/' },
      { a: 'smell', b: 'well', snd: '/el/' },
      { a: 'sick', b: 'pick', snd: '/ɪk/' },
      { a: 'fire', b: 'wire', snd: '/aɪər/' },
      { a: 'wood', b: 'good', snd: '/ʊd/' }
    ],
    matchMode: {
      title: '🐕‍🦺 工作犬任務配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'therapy dog', b: '🩺 治療犬' },
      { a: 'service dog', b: '🐕‍🦺 服務犬' },
      { a: 'detection', b: '🔍 偵測／察覺' },
      { a: 'comfort', b: '💛 安慰／安撫' },
      { a: 'disabilities', b: '🧑‍🦽 身心障礙' },
      { a: 'medicine', b: '💊 藥物' },
      { a: 'criminals', b: '🚔 罪犯' },
      { a: 'chemicals', b: '🧪 化學物質' }
    ]
  },
    {
    id: 'lesson-40',
    date: '2026/12/18',
    title: 'Clean, Not Clean',
    subtitle: '乾淨與不乾淨',
    icon: '🧼',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What is the difference between clean and not clean?',
      zh: '「乾淨」和「不乾淨」之間有什麼差別呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 房間的對比（P.3-4）',
        emoji: '🛏️💥',
        lines: [
          { en: 'This room is clean.', zh: '這間房間很乾淨。' },
          { en: 'This room is not clean.', zh: '這間房間不乾淨。' }
        ],
        rh: ['room', 'clean', 'not']
      },
      {
        title: '第 2 組 · 鞋子的對比（P.5-6）',
        emoji: '👞💩',
        lines: [
          { en: 'This shoe is clean.', zh: '這隻鞋子很乾淨。' },
          { en: 'This shoe is not clean.', zh: '這隻鞋子不乾淨。' }
        ],
        rh: ['shoe', 'clean', 'not']
      },
      {
        title: '第 3 組 · 雙手的對比（P.7-8）',
        emoji: '🧼🍯',
        lines: [
          { en: 'This hand is clean.', zh: '這隻手很乾淨。' },
          { en: 'This hand is not clean.', zh: '這隻手不乾淨。' }
        ],
        rh: ['hand', 'clean', 'not']
      },
      {
        title: '第 4 組 · 食物的對比（P.9-10）',
        emoji: '🍨💧',
        lines: [
          { en: 'This food is clean.', zh: '這份食物很乾淨。' },
          { en: 'This food is not clean.', zh: '這份食物不乾淨。' }
        ],
        rh: ['food', 'clean', 'not']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Write two new pages for the book. Use the pattern from the book. Draw a picture for each page.',
        zh: '為這本書新寫兩頁內容。使用書中的句型，並為每一頁畫一張插圖。'
      },
      {
        icon: '🩺',
        label: 'Health · 健康生活',
        en: 'When is it important to have clean hands? Share your ideas with a partner.',
        zh: '什麼時候保持雙手乾淨非常重要呢？和夥伴分享你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'clean', p: 'adj. /kliːn/', zh: '乾淨的、整潔的', e: '✨', core: true, ex: 'This room is clean.', exZh: '這間房間很乾淨。' },
      { w: 'food', p: 'n. /fuːd/', zh: '食物', e: '🍨', core: true, ex: 'Do not eat food that fell on the ground.', exZh: '不要吃掉在地上的食物。' },
      { w: 'hand', p: 'n. /hænd/', zh: '手', e: '✋', core: true, ex: 'Wash your hands before you eat.', exZh: '吃飯前要洗手。' },
      { w: 'not', p: 'adv. /nɑːt/', zh: '不、不是', e: '❌', core: true, ex: 'This shoe is not clean.', exZh: '這隻鞋子不乾淨。' },
      { w: 'room', p: 'n. /ruːm/', zh: '房間', e: '🛏️', core: true, ex: 'The cats keep their room neat and clean.', exZh: '貓咪們把房間保持得整齊又乾淨。' },
      { w: 'shoe', p: 'n. /ʃuː/', zh: '鞋子', e: '👞', core: true, ex: 'He shines his shoe until it sparkles.', exZh: '他把鞋子擦得閃閃發亮。' },
      // Connections 與插圖延伸單字
      { w: 'dirty', p: 'adj. /ˈdɜːrti/', zh: '髒的、不乾淨的', e: '💩', ex: 'His shoe got dirty from the mud.', exZh: '他的鞋子沾到泥巴變髒了。' },
      { w: 'messy', p: 'adj. /ˈmesi/', zh: '凌亂的、雜亂的', e: '🌀', ex: 'The messy room has toys everywhere.', exZh: '凌亂的房間裡到處都是玩具。' },
      { w: 'neat', p: 'adj. /niːt/', zh: '整齊的、整潔的', e: '🧺', ex: 'A neat room is easy to play in.', exZh: '整齊的房間讓人玩起來很舒服。' },
      { w: 'soap', p: 'n. /soʊp/', zh: '肥皂、洗手乳', e: '🧼', ex: 'Use soap and water to wash your hands.', exZh: '用肥皂和水洗手。' },
      { w: 'wash', p: 'v. /wɑːʃ/', zh: '洗、清洗', e: '🚿', ex: 'Little Bear washes his hands at the sink.', exZh: '小熊在洗手台洗手。' },
      { w: 'sink', p: 'n. /sɪŋk/', zh: '洗手台、水槽', e: '🚰', ex: 'Turn on the water at the sink.', exZh: '打開洗手台的水龍頭。' },
      { w: 'bubbles', p: 'n. /ˈbʌblz/', zh: '泡泡（複數）', e: '🫧', ex: 'The soap makes lots of white bubbles.', exZh: '肥皂搓出好多白色的泡泡。' },
      { w: 'mud', p: 'n. /mʌd/', zh: '泥巴、泥濘', e: '🟤', ex: 'Do not track mud into the house!', exZh: '不要把泥巴踩進家裡！' },
      { w: 'honey', p: 'n. /ˈhʌni/', zh: '蜂蜜', e: '🍯', ex: 'The little bear has sticky honey on his hand.', exZh: '小熊的手上沾滿黏黏的蜂蜜。' },
      { w: 'sticky', p: 'adj. /ˈstɪki/', zh: '黏黏的', e: '🖐️', ex: 'Honey makes your fingers very sticky.', exZh: '蜂蜜會讓你的手指黏黏的。' },
      { w: 'ice cream', p: 'n. /ˈaɪs kriːm/', zh: '冰淇淋', e: '🍦', ex: 'The mouse dropped his ice cream on the ground.', exZh: '小老鼠把冰淇淋掉在地上了。' },
      { w: 'drop', p: 'v. /drɑːp/', zh: '掉落、弄掉', e: '⬇️', ex: 'Be careful not to drop your snack.', exZh: '小心不要把點心弄掉了。' },
      // 主題擴充（健康衛生與整理）
      { w: 'shine', p: 'v. /ʃaɪn/', zh: '擦亮、發亮', e: '🌟', ex: 'The donkey helps shine the black shoe.', exZh: '小驢子幫忙把黑皮鞋擦亮。' },
      { w: 'brush', p: 'n. /brʌʃ/', zh: '刷子', e: '🪥', ex: 'Use a brush to clean off the dust.', exZh: '用刷子把灰塵刷乾淨。' },
      { w: 'germs', p: 'n. /dʒɜːrmz/', zh: '細菌、病菌（複數）', e: '🦠', ex: 'Washing hands helps wash away germs.', exZh: '洗手有助於把細菌沖掉。' },
      { w: 'healthy', p: 'adj. /ˈhelθi/', zh: '健康的', e: '💪', ex: 'Clean hands help keep us healthy.', exZh: '乾淨的雙手幫助我們保持健康。' },
      { w: 'important', p: 'adj. /ɪmˈpɔːrtnt/', zh: '重要的', e: '❗', ex: 'When is it important to have clean hands?', exZh: '什麼時候保持雙手乾淨很重要？' },
      { w: 'pattern', p: 'n. /ˈpætərn/', zh: '句型、規律、圖案', e: '🔁', ex: 'Use the pattern from the book to write.', exZh: '使用書中的句型來寫作。' }
    ],
    rhymes: [
      { a: 'clean', b: 'green', snd: '/iːn/' },
      { a: 'room', b: 'broom', snd: '/uːm/' },
      { a: 'shoe', b: 'blue', snd: '/uː/' },
      { a: 'hand', b: 'sand', snd: '/ænd/' },
      { a: 'not', b: 'spot', snd: '/ɑːt/' },
      { a: 'sink', b: 'pink', snd: '/ɪŋk/' }
    ],
    matchMode: {
      title: '🧼 乾淨與清潔配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'clean', b: '✨ 乾淨的' },
      { a: 'dirty', b: '💩 髒的' },
      { a: 'room', b: '🛏️ 房間' },
      { a: 'shoe', b: '👞 鞋子' },
      { a: 'hand', b: '✋ 手' },
      { a: 'food', b: '🍨 食物' },
      { a: 'soap', b: '🧼 肥皂' },
      { a: 'wash', b: '🚿 洗／清洗' }
    ]
  },
    {
    id: 'lesson-41',
    date: '2026/12/18',
    title: 'I Read a Book',
    subtitle: '和家人一起看書',
    icon: '📖',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'Who does the girl read with in this book?',
      zh: '這本書裡的小女孩和誰一起看書呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 和爸爸媽媽共讀（P.3-4）',
        emoji: '👩👨',
        lines: [
          { en: 'I read with my mom.', zh: '我和媽媽一起看書。' },
          { en: 'I read with my dad.', zh: '我和爸爸一起看書。' }
        ],
        rh: ['read', 'mom', 'dad']
      },
      {
        title: '第 2 組 · 和爺爺奶奶共讀（P.5-6）',
        emoji: '👵👴',
        lines: [
          { en: 'I read with my grandma.', zh: '我和奶奶（外婆）一起看書。' },
          { en: 'I read with my grandpa.', zh: '我和爺爺（外公）一起看書。' }
        ],
        rh: ['read', 'grandma', 'grandpa']
      },
      {
        title: '第 3 組 · 和阿姨與姊妹共讀（P.7-8）',
        emoji: '👩‍🦰👧',
        lines: [
          { en: 'I read with my aunt.', zh: '我和阿姨（姑姑）一起看書。' },
          { en: 'I read with my sister.', zh: '我和姊姊（妹妹）一起看書。' }
        ],
        rh: ['read', 'aunt', 'sister']
      },
      {
        title: '第 4 組 · 和弟弟與狗狗共讀（P.9-10）',
        emoji: '👦🐶',
        lines: [
          { en: 'I read with my brother.', zh: '我和弟弟（哥哥）一起看書。' },
          { en: 'I read to my dog.', zh: '我唸書給我的狗狗聽。' }
        ],
        rh: ['read', 'brother', 'dog']
      }
    ],
    vocab: [
      // 課文核心單字（閱讀與家庭成員）
      { w: 'read', p: 'v. /riːd/', zh: '閱讀、唸書', e: '📖', core: true, ex: 'I read a book every day.', exZh: '我每天都看一本書。' },
      { w: 'book', p: 'n. /bʊk/', zh: '書、書本', e: '📚', core: true, ex: 'She holds a green book about a cat.', exZh: '她拿著一本關於貓咪的綠色書本。' },
      { w: 'mom', p: 'n. /mɑːm/', zh: '媽媽', e: '👩', core: true, ex: 'I read with my mom at the table.', exZh: '我和媽媽在桌邊一起看書。' },
      { w: 'dad', p: 'n. /dæd/', zh: '爸爸', e: '👨', core: true, ex: 'I read with my dad under the tree.', exZh: '我和爸爸在樹下一起看書。' },
      { w: 'grandma', p: 'n. /ˈɡrænmɑː/', zh: '奶奶、外婆', e: '👵', core: true, ex: 'I read with my grandma in the chair.', exZh: '我和奶奶在椅子上一起看書。' },
      { w: 'grandpa', p: 'n. /ˈɡrænpɑː/', zh: '爺爺、外公', e: '👴', core: true, ex: 'I read with my grandpa on the porch.', exZh: '我和爺爺在門廊一起看書。' },
      { w: 'aunt', p: 'n. /ænt/', zh: '阿姨、姑姑、伯母', e: '👩‍🦰', core: true, ex: 'I read with my aunt outside.', exZh: '我和阿姨在戶外一起看書。' },
      { w: 'sister', p: 'n. /ˈsɪstər/', zh: '姊姊、妹妹', e: '👧', core: true, ex: 'I read with my sister on the bed.', exZh: '我和姊姊在床上一起看書。' },
      { w: 'brother', p: 'n. /ˈbrʌðər/', zh: '哥哥、弟弟', e: '👦', core: true, ex: 'I read with my little brother on the rug.', exZh: '我和小弟弟在地毯上一起看書。' },
      { w: 'dog', p: 'n. /dɔːɡ/', zh: '狗、狗狗', e: '🐶', core: true, ex: 'I read to my dog.', exZh: '我唸書給我的狗狗聽。' },
      { w: 'with', p: 'prep. /wɪð/', zh: '和……一起', e: '🤝', core: true, ex: 'It is fun to read with my family.', exZh: '和家人一起看書真有趣。' },
      { w: 'to', p: 'prep. /tuː/', zh: '給、向（對象）', e: '🗣️', core: true, ex: 'I like to read stories to my dog.', exZh: '我喜歡唸故事給狗狗聽。' },
      // 插圖與家庭主題擴充單字
      { w: 'family', p: 'n. /ˈfæməli/', zh: '家人、家庭', e: '👨‍👩‍👧‍👦', ex: 'My family loves reading books together.', exZh: '我們全家都喜歡一起看書。' },
      { w: 'uncle', p: 'n. /ˈʌŋkl/', zh: '叔叔、舅舅、伯伯', e: '🧔', ex: 'My uncle gave me a new storybook.', exZh: '叔叔送了我一本新的故事書。' },
      { w: 'cousin', p: 'n. /ˈkʌzn/', zh: '堂／表兄弟姊妹', e: '🧑', ex: 'I read funny comic books with my cousin.', exZh: '我和表哥一起看有趣的漫畫書。' },
      { w: 'baby', p: 'n. /ˈbeɪbi/', zh: '寶寶、嬰兒', e: '👶', ex: 'The baby points at the pictures.', exZh: '小寶寶指著書上的圖畫。' },
      { w: 'glasses', p: 'n. /ˈɡlæsɪz/', zh: '眼鏡（複數）', e: '👓', ex: 'The girl wears round glasses to read.', exZh: '小女孩戴著圓框眼鏡看書。' },
      { w: 'lamp', p: 'n. /læmp/', zh: '檯燈、燈', e: '🛋️', ex: 'Turn on the lamp when you read.', exZh: '看書的時候要把檯燈打開。' },
      { w: 'bench', p: 'n. /bentʃ/', zh: '長椅', e: '🪑', ex: 'Dad and I sit on the park bench.', exZh: '爸爸和我坐在公園的長椅上。' },
      { w: 'bed', p: 'n. /bed/', zh: '床', e: '🛏️', ex: 'We read a bedtime story on the bed.', exZh: '我們在床上看睡前故事。' },
      { w: 'pillow', p: 'n. /ˈpɪloʊ/', zh: '枕頭', e: '🟧', ex: 'There is a soft orange pillow on the bed.', exZh: '床上有一個軟軟的橘色枕頭。' },
      { w: 'rug', p: 'n. /rʌɡ/', zh: '地毯', e: '🟢', ex: 'They sit on a green round rug.', exZh: '他們坐在綠色的圓地毯上。' },
      { w: 'story', p: 'n. /ˈstɔːri/', zh: '故事', e: '✨', ex: 'Grandma reads a great story to me.', exZh: '奶奶唸了一個很棒的故事給我聽。' },
      { w: 'page', p: 'n. /peɪdʒ/', zh: '書頁、頁', e: '📄', ex: 'Turn the page to see what happens next.', exZh: '翻到下一頁看看接下來發生什麼事。' }
    ],
    rhymes: [
      { a: 'read', b: 'feed', snd: '/iːd/' },
      { a: 'book', b: 'look', snd: '/ʊk/' },
      { a: 'dad', b: 'glad', snd: '/æd/' },
      { a: 'dog', b: 'frog', snd: '/ɔːɡ/' },
      { a: 'bed', b: 'red', snd: '/ed/' },
      { a: 'rug', b: 'hug', snd: '/ʌɡ/' }
    ],
    matchMode: {
      title: '📖 家人共讀配對樂',
      sub: '先點左邊英文單字、再點右邊對應的家人與中文配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文稱謂',
      rHdr: '➡️ 家人與中文'
    },
    matchPairs: [
      { a: 'mom', b: '👩 媽媽' },
      { a: 'dad', b: '👨 爸爸' },
      { a: 'grandma', b: '👵 奶奶／外婆' },
      { a: 'grandpa', b: '👴 爺爺／外公' },
      { a: 'aunt', b: '👩‍🦰 阿姨／姑姑' },
      { a: 'sister', b: '👧 姊姊／妹妹' },
      { a: 'brother', b: '👦 哥哥／弟弟' },
      { a: 'dog', b: '🐶 狗狗' }
    ]
  },
    {
    id: 'lesson-42',
    date: '2026/12/18',
    title: 'Easy, Not Easy',
    subtitle: '簡單與不簡單',
    icon: '🧩',
    defaultCard: 'dream',
    focusQuestion: {
      en: 'What is the difference between easy and not easy?',
      zh: '「簡單」和「不簡單」之間有什麼差別呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 拼圖的對比（P.3-4）',
        emoji: '🧩🤯',
        lines: [
          { en: 'This puzzle is easy.', zh: '這個拼圖很簡單。' },
          { en: 'This puzzle is not easy.', zh: '這個拼圖不簡單。' }
        ],
        rh: ['puzzle', 'easy', 'not']
      },
      {
        title: '第 2 組 · 數學的對比（P.5-6）',
        emoji: '➕📐',
        lines: [
          { en: 'This math is easy.', zh: '這個數學很簡單。' },
          { en: 'This math is not easy.', zh: '這個數學不簡單。' }
        ],
        rh: ['math', 'easy', 'not']
      },
      {
        title: '第 3 組 · 跳躍的對比（P.7-8）',
        emoji: '🦘🔥',
        lines: [
          { en: 'This jump is easy.', zh: '這個跳躍很簡單。' },
          { en: 'This jump is not easy.', zh: '這個跳躍不簡單。' }
        ],
        rh: ['jump', 'easy', 'not']
      },
      {
        title: '第 4 組 · 遊戲的對比（P.9-10）',
        emoji: '🎲🌀',
        lines: [
          { en: 'This game is easy.', zh: '這個遊戲很簡單。' },
          { en: 'This game is not easy.', zh: '這個遊戲不簡單。' }
        ],
        rh: ['game', 'easy', 'not']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Write two new pages for the book. Use the pattern from the book. Draw a picture for each page.',
        zh: '為這本書新寫兩頁內容。使用書中的句型，並為每一頁畫一張插圖。'
      },
      {
        icon: '🔬',
        label: 'Science · 自然科學',
        en: 'How can you sort the animals in the book? Share your ideas with a partner.',
        zh: '你可以怎麼把書裡的動物分類呢？和夥伴分享你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'easy', p: 'adj. /ˈiːzi/', zh: '簡單的、容易的', e: '👌', core: true, ex: 'This puzzle is easy.', exZh: '這個拼圖很簡單。' },
      { w: 'game', p: 'n. /ɡeɪm/', zh: '遊戲、比賽', e: '🎲', core: true, ex: 'Let us play a fun game together.', exZh: '我們一起玩個有趣的遊戲吧。' },
      { w: 'jump', p: 'n. /dʒʌmp/', zh: '跳躍（也作動詞：跳）', e: '🦘', core: true, ex: 'The bears do an easy jump over the rope.', exZh: '熊熊們輕鬆跳過跳繩。' },
      { w: 'math', p: 'n. /mæθ/', zh: '數學', e: '➕', core: true, ex: 'One plus one is easy math.', exZh: '一加一是簡單的數學。' },
      { w: 'not', p: 'adv. /nɑːt/', zh: '不、不是', e: '❌', core: true, ex: 'This math is not easy.', exZh: '這個數學不簡單。' },
      { w: 'puzzle', p: 'n. /ˈpʌzl/', zh: '拼圖、謎題', e: '🧩', core: true, ex: 'This huge puzzle has too many pieces.', exZh: '這個大拼圖有太多片了。' },
      // Connections 與插圖延伸單字
      { w: 'hard', p: 'adj. /hɑːrd/', zh: '困難的、難的', e: '😓', ex: 'A puzzle with 1,000 pieces is hard.', exZh: '一千片的拼圖很難。' },
      { w: 'difficult', p: 'adj. /ˈdɪfɪkəlt/', zh: '困難的、不易的', e: '🤯', ex: 'That long math problem looks difficult.', exZh: '那道長長的數學題看起來好難。' },
      { w: 'simple', p: 'adj. /ˈsɪmpl/', zh: '簡單的、單純的', e: '✨', ex: 'The shape board is a simple puzzle.', exZh: '這個形狀板是個簡單的拼圖。' },
      { w: 'shape', p: 'n. /ʃeɪp/', zh: '形狀', e: '⭐', ex: 'Put the star shape in the right spot.', exZh: '把星星形狀放到正確的位置。' },
      { w: 'piece', p: 'n. /piːs/', zh: '一片、一塊（拼圖）', e: '🧱', ex: 'Can you find the corner piece?', exZh: '你能找到角落那片拼圖嗎？' },
      { w: 'add', p: 'v. /æd/', zh: '相加、加起來', e: '➕', ex: 'We learn how to add numbers in math.', exZh: '我們在數學課學習怎麼把數字加起來。' },
      { w: 'board', p: 'n. /bɔːrd/', zh: '黑板、白板', e: '📋', ex: 'The teacher writes math on the board.', exZh: '老師在黑板上寫數學題。' },
      { w: 'rope', p: 'n. /roʊp/', zh: '繩子、跳繩', e: '🪢', ex: 'Two bears turn the jump rope.', exZh: '兩隻熊一起甩動跳繩。' },
      { w: 'scooter', p: 'n. /ˈskuːtər/', zh: '滑板車', e: '🛴', ex: 'The bear rides a blue scooter up the ramp.', exZh: '熊騎著藍色滑板車衝上斜坡。' },
      { w: 'ramp', p: 'n. /ræmp/', zh: '斜坡、跳台', e: '📐', ex: 'That tall ramp looks scary!', exZh: '那個高高的跳台看起來好嚇人！' },
      { w: 'fire', p: 'n. /ˈfaɪər/', zh: '火、火焰', e: '🔥', ex: 'Jumping through a ring of fire is not easy.', exZh: '跳過火圈一點也不簡單。' },
      { w: 'chalk', p: 'n. /tʃɔːk/', zh: '粉筆', e: '🖍️', ex: 'The mice draw numbers with chalk.', exZh: '小老鼠們用粉筆畫數字。' },
      // 主題擴充（遊戲、分類與學習）
      { w: 'hopscotch', p: 'n. /ˈhɑːpskɑːtʃ/', zh: '跳房子遊戲', e: '🔢', ex: 'Hopscotch is a fun and easy game.', exZh: '跳房子是一個好玩又簡單的遊戲。' },
      { w: 'tangle', p: 'v. /ˈtæŋɡl/', zh: '纏繞、糾結在一起', e: '🌀', ex: 'The mice got tangled up on the mat.', exZh: '小老鼠們在墊子上全部纏成一團。' },
      { w: 'sort', p: 'v. /sɔːrt/', zh: '分類、整理', e: '🗂️', ex: 'How can you sort the animals in the book?', exZh: '你可以怎麼把書裡的動物分類？' },
      { w: 'difference', p: 'n. /ˈdɪfrəns/', zh: '差異、不同之處', e: '🔍', ex: 'What is the difference between easy and not easy?', exZh: '簡單和不簡單之間有什麼差別？' },
      { w: 'pattern', p: 'n. /ˈpætərn/', zh: '句型、規律', e: '🔁', ex: 'Use the pattern from the book to write.', exZh: '使用書中的句型來寫作。' },
      { w: 'try', p: 'v. /traɪ/', zh: '嘗試、努力', e: '💪', ex: 'Keep trying even when something is not easy!', exZh: '就算事情不簡單，也要繼續嘗試！' }
    ],
    rhymes: [
      { a: 'not', b: 'hot', snd: '/ɑːt/' },
      { a: 'game', b: 'same', snd: '/eɪm/' },
      { a: 'jump', b: 'bump', snd: '/ʌmp/' },
      { a: 'math', b: 'path', snd: '/æθ/' },
      { a: 'hard', b: 'card', snd: '/ɑːrd/' },
      { a: 'rope', b: 'hope', snd: '/oʊp/' }
    ],
    matchMode: {
      title: '🧩 簡單與困難配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'easy', b: '👌 簡單的' },
      { a: 'hard', b: '😓 困難的' },
      { a: 'puzzle', b: '🧩 拼圖' },
      { a: 'math', b: '➕ 數學' },
      { a: 'jump', b: '🦘 跳躍' },
      { a: 'game', b: '🎲 遊戲' },
      { a: 'sort', b: '🗂️ 分類' },
      { a: 'try', b: '💪 嘗試' }
    ]
  },
    {
    id: 'lesson-43',
    date: '2026/12/23',
    title: 'Cockroaches',
    subtitle: '驚奇的小昆蟲：蟑螂',
    icon: '🪳',
    defaultCard: 'animal',
    focusQuestion: {
      en: 'What do cockroaches need to survive?',
      zh: '蟑螂需要什麼才能生存下來呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 昆蟲特徵與基本需求（P.4-5）',
        emoji: '🪳💧',
        lines: [
          { en: 'Cockroaches are insects. Insects have a head and two body parts. Insects have six legs, too.', zh: '蟑螂是昆蟲。昆蟲有一個頭和兩個身體部位，還有六隻腳。' },
          { en: 'Cockroaches have basic needs like other insects. Basic needs include food, water, and air.', zh: '蟑螂和其他昆蟲一樣有基本需求，基本需求包括食物、水和空氣。' }
        ],
        rh: ['insects', 'head', 'legs', 'needs']
      },
      {
        title: '第 2 組 · 空氣與食物（P.6-7）',
        emoji: '💨🍞',
        lines: [
          { en: 'Cockroaches can meet one basic need without a head! Cockroaches can breathe through their sides.', zh: '蟑螂沒有頭也能滿足一項基本需求！牠們可以透過身體兩側來呼吸。' },
          { en: 'Cockroaches do not need to eat every day. Cockroaches cannot eat without a head.', zh: '蟑螂不需要每天吃東西，但牠們沒有頭就無法進食。' }
        ],
        rh: ['breathe', 'sides', 'eat', 'head']
      },
      {
        title: '第 3 組 · 水分與維持生命（P.8-9）',
        emoji: '💧⏳',
        lines: [
          { en: 'Cockroaches do not need to drink every day. Cockroaches cannot drink without a head.', zh: '蟑螂不需要每天喝水，但牠們沒有頭就無法喝水。' },
          { en: 'Cockroaches can live for a while without eating. Cockroaches can live for a while without drinking, too.', zh: '蟑螂不吃東西也能活一段時間，不喝水也能活一段時間。' }
        ],
        rh: ['drink', 'live', 'while', 'without']
      },
      {
        title: '第 4 組 · 基本需求與害蟲（P.10-11）',
        emoji: '⚠️🏠',
        lines: [
          { en: 'Cockroaches need to eat, drink, and breathe to meet their basic needs. Cockroaches cannot live if these basic needs are not all met.', zh: '蟑螂需要吃、喝和呼吸來滿足基本需求。如果這些基本需求沒有全部被滿足，牠們就無法存活。' },
          { en: 'Only a few cockroaches are pests. Cockroaches that are pests can be trouble for people.', zh: '只有少數蟑螂是害蟲，成為害蟲的蟑螂會帶給人們麻煩。' }
        ],
        rh: ['meet', 'few', 'pests', 'trouble']
      },
      {
        title: '第 5 組 · 你怎麼想呢？（P.12）',
        emoji: '🤔✨',
        lines: [
          { en: 'Many people think of cockroaches only as pests. Cockroaches can be amazing, too.', zh: '許多人只把蟑螂當作害蟲，但蟑螂其實也很令人驚奇。' },
          { en: 'Cockroaches can live without a head! Are cockroaches amazing or pests?', zh: '蟑螂沒有頭也能活著！你覺得蟑螂很驚奇，還是害蟲呢？' }
        ],
        rh: ['amazing', 'pests', 'live', 'head']
      }
    ],
    connections: [
      {
        icon: '✍️',
        label: 'Writing · 寫作練習',
        en: 'Answer the question at the end of this book: Are cockroaches amazing or pests? Give three details that support your answer.',
        zh: '回答書本最後的問題：你覺得蟑螂很驚奇還是害蟲？舉出三個細節來支持你的答案。'
      },
      {
        icon: '🔬',
        label: 'Science · 自然科學',
        en: 'Design a habitat for a cockroach. Share your habitat with a partner.',
        zh: '為蟑螂設計一個棲息地，並和夥伴分享你的設計。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'amazing', p: 'adj. /əˈmeɪzɪŋ/', zh: '令人驚奇的、了不起的', e: '✨', core: true, ex: 'Cockroaches can be amazing, too.', exZh: '蟑螂其實也很令人驚奇。' },
      { w: 'breathe', p: 'v. /briːð/', zh: '呼吸', e: '💨', core: true, ex: 'Cockroaches can breathe through their sides.', exZh: '蟑螂可以透過身體兩側呼吸。' },
      { w: 'cockroaches', p: 'n. /ˈkɑːkroʊtʃɪz/', zh: '蟑螂（複數）', e: '🪳', core: true, ex: 'What do cockroaches need to survive?', exZh: '蟑螂需要什麼才能生存？' },
      { w: 'insect', p: 'n. /ˈɪnsekt/', zh: '昆蟲', e: '🪲', core: true, ex: 'Every insect has six legs.', exZh: '每隻昆蟲都有六隻腳。' },
      { w: 'need', p: 'n. /niːd/', zh: '需求（也作動詞：需要）', e: '💧', core: true, ex: 'Food, water, and air are basic needs.', exZh: '食物、水和空氣是基本需求。' },
      { w: 'pest', p: 'n. /pest/', zh: '害蟲、討厭的生物', e: '🚫', core: true, ex: 'Only a few cockroaches are pests.', exZh: '只有少數蟑螂是害蟲。' },
      // 課文與 Focus Question 重點單字
      { w: 'survive', p: 'v. /sərˈvaɪv/', zh: '生存、存活', e: '🌱', ex: 'All animals need water to survive.', exZh: '所有動物都需要水才能生存。' },
      { w: 'basic', p: 'adj. /ˈbeɪsɪk/', zh: '基本的、基礎的', e: '🧱', ex: 'Cockroaches have basic needs like other insects.', exZh: '蟑螂和其他昆蟲一樣有基本需求。' },
      { w: 'include', p: 'v. /ɪnˈkluːd/', zh: '包括、包含', e: '➕', ex: 'Basic needs include food, water, and air.', exZh: '基本需求包括食物、水和空氣。' },
      { w: 'meet', p: 'v. /miːt/', zh: '滿足、達成（需求）', e: '✅', ex: 'Cockroaches can meet one basic need without a head.', exZh: '蟑螂沒有頭也能滿足一項基本需求。' },
      { w: 'head', p: 'n. /hed/', zh: '頭、頭部', e: '🗣️', ex: 'Cockroaches cannot eat without a head.', exZh: '蟑螂沒有頭就無法吃東西。' },
      { w: 'body parts', p: 'n. /ˈbɑːdi pɑːrts/', zh: '身體部位（複數）', e: '🧩', ex: 'Insects have a head and two body parts.', exZh: '昆蟲有一個頭和兩個身體部位。' },
      { w: 'legs', p: 'n. /leɡz/', zh: '腳、腿（複數）', e: '🦵', ex: 'Insects have six legs, too.', exZh: '昆蟲也有六隻腳。' },
      { w: 'air', p: 'n. /er/', zh: '空氣', e: '🌬️', ex: 'Air goes into a cockroach through its sides.', exZh: '空氣從蟑螂身體兩側進入。' },
      { w: 'food', p: 'n. /fuːd/', zh: '食物', e: '🍞', ex: 'Cockroaches can live for days without food.', exZh: '蟑螂沒有食物也能活好幾天。' },
      { w: 'water', p: 'n. /ˈwɔːtər/', zh: '水、水分', e: '💧', ex: 'Living things need water to stay alive.', exZh: '生物需要水才能維持生命。' },
      { w: 'eat', p: 'v. /iːt/', zh: '吃、進食', e: '🍽️', ex: 'Cockroaches do not need to eat every day.', exZh: '蟑螂不需要每天吃東西。' },
      { w: 'drink', p: 'v. /drɪŋk/', zh: '喝、飲用', e: '🥤', ex: 'Cockroaches cannot drink without a head.', exZh: '蟑螂沒有頭就無法喝水。' },
      { w: 'sides', p: 'n. /saɪdz/', zh: '側面、兩側（複數）', e: '↔️', ex: 'Tiny holes on their sides help them breathe.', exZh: '身體兩側的小孔幫助牠們呼吸。' },
      { w: 'without', p: 'prep. /wɪˈðaʊt/', zh: '沒有、缺少', e: '❌', ex: 'They can live for a while without eating.', exZh: '牠們不吃東西也能活一段時間。' },
      { w: 'through', p: 'prep. /θruː/', zh: '透過、穿過', e: '➡️', ex: 'Air moves through tiny openings.', exZh: '空氣穿過微小的開口進入。' },
      { w: 'alive', p: 'adj. /əˈlaɪv/', zh: '活著的', e: '❤️', ex: 'Staying alive takes food, water, and air.', exZh: '維持生命需要食物、水和空氣。' },
      { w: 'while', p: 'n. /waɪl/', zh: '一段時間（for a while 一會兒）', e: '⏳', ex: 'Cockroaches can live for a while without water.', exZh: '蟑螂沒有水也能活上一段時間。' },
      { w: 'trouble', p: 'n. /ˈtrʌbl/', zh: '麻煩、困擾', e: '⚠️', ex: 'Cockroaches that are pests can be trouble for people.', exZh: '成為害蟲的蟑螂會帶給人們麻煩。' },
      { w: 'few', p: 'adj. /fjuː/', zh: '少數的、幾個', e: '🤏', ex: 'Only a few kinds of cockroaches live in homes.', exZh: '只有少數幾種蟑螂會住在人類家中。' },
      // Connections、圖表與昆蟲主題延伸單字
      { w: 'habitat', p: 'n. /ˈhæbɪtæt/', zh: '棲息地、生長環境', e: '🌿', ex: 'Design a habitat for a cockroach.', exZh: '為蟑螂設計一個棲息地。' },
      { w: 'design', p: 'v. /dɪˈzaɪn/', zh: '設計', e: '✏️', ex: 'Let us design a safe home for insects.', exZh: '讓我們為昆蟲設計一個安全的家。' },
      { w: 'detail', p: 'n. /ˈdiːteɪl/', zh: '細節', e: '📝', ex: 'Give three details that support your answer.', exZh: '舉出三個細節來支持你的答案。' },
      { w: 'support', p: 'v. /səˈpɔːrt/', zh: '支持、佐證', e: '🤝', ex: 'Use facts from the book to support your idea.', exZh: '用書中的事實來佐證你的想法。' },
      { w: 'chart', p: 'n. /tʃɑːrt/', zh: '圖表', e: '📊', ex: 'The chart shows how many days cockroaches can live.', exZh: '這張圖表顯示蟑螂能活幾天。' },
      { w: 'diagram', p: 'n. /ˈdaɪəɡræm/', zh: '圖解、示意圖', e: '🗺️', ex: 'A labeled diagram shows the insect\'s body parts.', exZh: '附標籤的圖解標示出昆蟲的身體部位。' },
      { w: 'antenna', p: 'n. /ænˈtenə/', zh: '觸角', e: '📡', ex: 'A cockroach has two long antennae on its head.', exZh: '蟑螂頭上有兩根長長的觸角。' },
      { w: 'wing', p: 'n. /wɪŋ/', zh: '翅膀', e: '🪽', ex: 'Some cockroaches have brown wings on their back.', exZh: '有些蟑螂背上有棕色的翅膀。' },
      { w: 'crawl', p: 'v. /krɔːl/', zh: '爬行', e: '🐾', ex: 'Insects crawl quickly on their six legs.', exZh: '昆蟲用六隻腳快速爬行。' },
      { w: 'hide', p: 'v. /haɪd/', zh: '躲藏', e: '🙈', ex: 'Cockroaches like to hide in small spaces.', exZh: '蟑螂喜歡躲在狹小的空間裡。' },
      { w: 'dark', p: 'adj. /dɑːrk/', zh: '黑暗的', e: '🌙', ex: 'They often come out at night in dark rooms.', exZh: '牠們常在夜晚的黑暗房間裡出來活動。' }
    ],
    rhymes: [
      { a: 'pest', b: 'best', snd: '/est/' },
      { a: 'need', b: 'feed', snd: '/iːd/' },
      { a: 'head', b: 'bread', snd: '/ed/' },
      { a: 'air', b: 'care', snd: '/er/' },
      { a: 'drink', b: 'think', snd: '/ɪŋk/' },
      { a: 'side', b: 'hide', snd: '/aɪd/' }
    ],
    matchMode: {
      title: '🪳 蟑螂小百科配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'cockroaches', b: '🪳 蟑螂' },
      { a: 'insect', b: '🪲 昆蟲' },
      { a: 'breathe', b: '💨 呼吸' },
      { a: 'amazing', b: '✨ 令人驚奇的' },
      { a: 'pest', b: '🚫 害蟲' },
      { a: 'survive', b: '🌱 生存' },
      { a: 'habitat', b: '🌿 棲息地' },
      { a: 'trouble', b: '⚠️ 麻煩' }
    ]
  },
    {
    id: 'lesson-44',
    date: '2026/12/25',
    title: 'Muscles',
    subtitle: '充滿力量的肌肉',
    icon: '💪',
    defaultCard: 'hero',
    focusQuestion: {
      en: 'What do muscles help you do?',
      zh: '肌肉可以幫助你做哪些事情呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 跳躍與跑步（P.3-4）',
        emoji: '🦘🏃',
        lines: [
          { en: 'Muscles help me jump.', zh: '肌肉幫助我跳躍。' },
          { en: 'Muscles help me run.', zh: '肌肉幫助我跑步。' }
        ],
        rh: ['jump', 'run']
      },
      {
        title: '第 2 組 · 推與舉起（P.5-6）',
        emoji: '🙌📦',
        lines: [
          { en: 'Muscles help me push.', zh: '肌肉幫助我推動東西。' },
          { en: 'Muscles help me lift.', zh: '肌肉幫助我舉起東西。' }
        ],
        rh: ['push', 'lift']
      },
      {
        title: '第 3 組 · 伸展與拉動（P.7-8）',
        emoji: '🧘🚜',
        lines: [
          { en: 'Muscles help me stretch.', zh: '肌肉幫助我伸展身體。' },
          { en: 'Muscles help me pull.', zh: '肌肉幫助我拉動東西。' }
        ],
        rh: ['stretch', 'pull']
      },
      {
        title: '第 4 組 · 踢腿與微笑（P.9-10）',
        emoji: '🥋😊',
        lines: [
          { en: 'Muscles help me kick.', zh: '肌肉幫助我踢腿。' },
          { en: 'Muscles help me smile.', zh: '肌肉幫助我微笑。' }
        ],
        rh: ['kick', 'smile']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Think of something else muscles help you do. Draw a picture and write about it.',
        zh: '想一想肌肉還能幫助你做什麼別的事情？畫一張圖並寫下來。'
      },
      {
        icon: '🔬',
        label: 'Science · 自然科學',
        en: 'Why is it important to use your muscles? Share your ideas with a partner.',
        zh: '為什麼常常使用肌肉很重要呢？和夥伴分享你的想法。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'muscles', p: 'n. /ˈmʌslz/', zh: '肌肉（複數）', e: '💪', core: true, ex: 'What do muscles help you do?', exZh: '肌肉可以幫助你做什麼呢？' },
      { w: 'jump', p: 'v. /dʒʌmp/', zh: '跳、跳躍', e: '🦘', core: true, ex: 'Muscles help me jump rope.', exZh: '肌肉幫助我跳繩。' },
      { w: 'run', p: 'v. /rʌn/', zh: '跑、跑步', e: '🏃', core: true, ex: 'The kids run fast on the grass.', exZh: '孩子們在草地上飛快奔跑。' },
      { w: 'push', p: 'v. /pʊʃ/', zh: '推、推動', e: '🙌', core: true, ex: 'He uses his muscles to push the big hay bale.', exZh: '他用肌肉推動巨大的乾草捆。' },
      { w: 'lift', p: 'v. /lɪft/', zh: '舉起、抬起', e: '📦', core: true, ex: 'She can lift the blue recycle bin.', exZh: '她可以抬起藍色的回收箱。' },
      { w: 'stretch', p: 'v. /stretʃ/', zh: '伸展、拉筋', e: '🧘', core: true, ex: 'Muscles help me stretch my arms and legs.', exZh: '肌肉幫助我伸展手臂和雙腿。' },
      { w: 'pull', p: 'v. /pʊl/', zh: '拉、拖曳', e: '🛷', core: true, ex: 'He pulls his friends in the red wagon.', exZh: '他拉著紅色小推車載朋友們。' },
      { w: 'kick', p: 'v. /kɪk/', zh: '踢、踢腿', e: '🥋', core: true, ex: 'She can kick very high in karate class.', exZh: '她在空手道課上可以踢得非常高。' },
      { w: 'smile', p: 'v. /smaɪl/', zh: '微笑', e: '😊', core: true, ex: 'Even your face has muscles that help you smile!', exZh: '連你的臉上都有幫助你微笑的肌肉喔！' },
      // 課文與 Connections 延伸單字
      { w: 'help', p: 'v. /help/', zh: '幫助', e: '🤝', ex: 'Muscles help our bodies move every day.', exZh: '肌肉每天幫助我們的身體活動。' },
      { w: 'body', p: 'n. /ˈbɑːdi/', zh: '身體', e: '🧍', ex: 'There are hundreds of muscles in your body.', exZh: '你的身體裡有好幾百塊肌肉。' },
      { w: 'move', p: 'v. /muːv/', zh: '移動、活動', e: '💃', ex: 'Muscles make it possible for us to move.', exZh: '肌肉讓我們能夠自由活動。' },
      { w: 'strong', p: 'adj. /strɔːŋ/', zh: '強壯的、有力的', e: '🏋️', ex: 'Using your muscles keeps them strong.', exZh: '常常使用肌肉能讓它們保持強壯。' },
      { w: 'important', p: 'adj. /ɪmˈpɔːrtnt/', zh: '重要的', e: '⭐', ex: 'Why is it important to use your muscles?', exZh: '為什麼使用肌肉很重要呢？' },
      // 插圖與身體運動主題擴充
      { w: 'arm', p: 'n. /ɑːrm/', zh: '手臂', e: '💪', ex: 'Reach your arm up high when you stretch.', exZh: '伸展時把手臂高高舉起。' },
      { w: 'leg', p: 'n. /leɡ/', zh: '腿、腳', e: '🦵', ex: 'Strong legs help you run and kick.', exZh: '強壯的雙腿幫助你跑步和踢腿。' },
      { w: 'face', p: 'n. /feɪs/', zh: '臉、臉部', e: '😄', ex: 'Muscles in your face help you laugh and smile.', exZh: '臉部肌肉幫助你大笑和微笑。' },
      { w: 'wagon', p: 'n. /ˈwæɡən/', zh: '四輪小推車', e: '🛒', ex: 'The kids ride inside the red wagon.', exZh: '小朋友們坐在紅色的小推車裡。' },
      { w: 'recycle', p: 'v. /ˌriːˈsaɪkl/', zh: '回收再利用', e: '♻️', ex: 'She lifts a box of bottles to recycle.', exZh: '她抬起一箱瓶子準備拿去回收。' },
      { w: 'mat', p: 'n. /mæt/', zh: '墊子、瑜珈墊', e: '🟧', ex: 'The boy stretches on an orange mat.', exZh: '小男孩在橘色墊子上做伸展。' },
      { w: 'rope', p: 'n. /roʊp/', zh: '繩子、跳繩', e: '🪢', ex: 'She jumps high over the pink rope.', exZh: '她高高跳過粉紅色的跳繩。' },
      { w: 'exercise', p: 'n. /ˈeksərsaɪz/', zh: '運動、鍛鍊', e: '🏃‍♀️', ex: 'Daily exercise makes your body healthy.', exZh: '每天運動讓你的身體更健康。' },
      { w: 'heavy', p: 'adj. /ˈhevi/', zh: '重的、沉重的', e: '🪨', ex: 'You need strong muscles to lift heavy things.', exZh: '抬起沉重的東西需要強壯的肌肉。' },
      { w: 'healthy', p: 'adj. /ˈhelθi/', zh: '健康的', e: '🥗', ex: 'Good food and exercise keep muscles healthy.', exZh: '營養的食物和運動讓肌肉保持健康。' }
    ],
    rhymes: [
      { a: 'jump', b: 'bump', snd: '/ʌmp/' },
      { a: 'run', b: 'fun', snd: '/ʌn/' },
      { a: 'kick', b: 'quick', snd: '/ɪk/' },
      { a: 'lift', b: 'gift', snd: '/ɪft/' },
      { a: 'pull', b: 'full', snd: '/ʊl/' },
      { a: 'smile', b: 'while', snd: '/aɪl/' }
    ],
    matchMode: {
      title: '💪 肌肉動作配對樂',
      sub: '先點左邊英文動作、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文動作',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'jump', b: '🦘 跳躍' },
      { a: 'run', b: '🏃 跑步' },
      { a: 'push', b: '🙌 推' },
      { a: 'lift', b: '📦 舉起' },
      { a: 'stretch', b: '🧘 伸展' },
      { a: 'pull', b: '🛷 拉' },
      { a: 'kick', b: '🥋 踢' },
      { a: 'smile', b: '😊 微笑' }
    ]
  },
    {
    id: 'lesson-45',
    date: '2026/12/25',
    title: 'Who Stole the North Pole?',
    subtitle: '是誰偷走了北極柱？',
    icon: '🎅',
    defaultCard: 'season',
    focusQuestion: {
      en: 'Who stole the North Pole? Why?',
      zh: '是誰偷走了北極柱？為什麼呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 北極柱失蹤與北極熊（P.3-4）',
        emoji: '❓🐻‍❄️',
        lines: [
          { en: 'The North Pole is missing! Who could have taken it?', zh: '北極柱不見了！會是誰拿走的呢？' },
          { en: 'Polar Bear did not take it.', zh: '北極熊沒有拿走它。' }
        ],
        rh: ['missing', 'taken', 'take']
      },
      {
        title: '第 2 組 · 聖誕老人與海象（P.5-6）',
        emoji: '🎅🦭',
        lines: [
          { en: 'Santa did not take it.', zh: '聖誕老人沒有拿走它。' },
          { en: 'Walrus did not take it.', zh: '海象沒有拿走它。' }
        ],
        rh: ['Santa', 'Walrus', 'take']
      },
      {
        title: '第 3 組 · 海豹與馴鹿（P.7-8）',
        emoji: '🦭🦌',
        lines: [
          { en: 'Seal did not take it.', zh: '海豹沒有拿走它。' },
          { en: 'Reindeer did not take it.', zh: '馴鹿沒有拿走它。' }
        ],
        rh: ['Seal', 'Reindeer', 'take']
      },
      {
        title: '第 4 組 · 真相大白：鯨魚與枴杖糖（P.9-10）',
        emoji: '🐋🍬',
        lines: [
          { en: 'Whale took it!', zh: '是鯨魚拿走的！' },
          { en: 'He thought it was a candy cane!', zh: '牠以為那是一根枴杖糖！' }
        ],
        rh: ['Whale', 'took', 'thought', 'candy cane']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'Write a different ending for this story. Draw a picture for your ending.',
        zh: '為這個故事寫一個不同的結局，並為你的結局畫一張插圖。'
      },
      {
        icon: '🌍',
        label: 'Social Studies · 社會探索',
        en: 'Mark the location of the North Pole on a map or globe.',
        zh: '在地圖或地球儀上標出北極的位置。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'candy cane', p: 'n. /ˈkændi keɪn/', zh: '枴杖糖', e: '🍬', core: true, ex: 'He thought the red and white pole was a candy cane!', exZh: '牠以為那根紅白相間的柱子是枴杖糖！' },
      { w: 'North Pole', p: 'n. /ˌnɔːrθ ˈpoʊl/', zh: '北極、北極柱', e: '🧭', core: true, ex: 'The North Pole is missing!', exZh: '北極柱不見了！' },
      { w: 'polar bear', p: 'n. /ˈpoʊlər ber/', zh: '北極熊', e: '🐻‍❄️', core: true, ex: 'Polar Bear lives in the cold snow.', exZh: '北極熊住在寒冷的雪地裡。' },
      { w: 'reindeer', p: 'n. /ˈreɪndɪr/', zh: '馴鹿（單複數同形）', e: '🦌', core: true, ex: 'Reindeer pull Santa\'s sleigh.', exZh: '馴鹿拉著聖誕老人的雪橇。' },
      { w: 'Santa', p: 'n. /ˈsæntə/', zh: '聖誕老人', e: '🎅', core: true, ex: 'Santa did not take the North Pole.', exZh: '聖誕老人沒有拿走北極柱。' },
      { w: 'taken', p: 'v. /ˈteɪkən/', zh: '拿走（take 的過去分詞）', e: '🖐️', core: true, ex: 'Who could have taken it?', exZh: '會是誰拿走的呢？' },
      // 課文重點動物與動詞
      { w: 'stole', p: 'v. /stoʊl/', zh: '偷走（steal 的過去式）', e: '🕵️', ex: 'Who stole the North Pole?', exZh: '是誰偷走了北極柱？' },
      { w: 'missing', p: 'adj. /ˈmɪsɪŋ/', zh: '失蹤的、不見的', e: '❓', ex: 'The pole that marks the North Pole is missing.', exZh: '標示北極的柱子不見了。' },
      { w: 'walrus', p: 'n. /ˈwɔːlrəs/', zh: '海象', e: '🦭', ex: 'A walrus has two long white tusks.', exZh: '海象有兩根長長的白牙。' },
      { w: 'seal', p: 'n. /siːl/', zh: '海豹', e: '🦭', ex: 'Seal rests on the ice near the water.', exZh: '海豹在水邊的冰上休息。' },
      { w: 'whale', p: 'n. /weɪl/', zh: '鯨魚', e: '🐋', ex: 'Whale jumped out of the icy water.', exZh: '鯨魚從冰冷的水中躍出。' },
      { w: 'took', p: 'v. /tʊk/', zh: '拿走（take 的過去式）', e: '⚡', ex: 'Whale took it by mistake!', exZh: '鯨魚不小心把它拿走了！' },
      { w: 'thought', p: 'v. /θɔːt/', zh: '以為、想（think 的過去式）', e: '💭', ex: 'He thought it was a giant treat.', exZh: '牠以為那是一份巨大的點心。' },
      // 插圖與 Connections 延伸單字
      { w: 'owl', p: 'n. /aʊl/', zh: '貓頭鷹（雪鴞）', e: '🦉', ex: 'A white owl sits on the wooden sign.', exZh: '一隻白色的貓頭鷹停在木牌上。' },
      { w: 'sleigh', p: 'n. /sleɪ/', zh: '雪橇', e: '🛷', ex: 'Santa\'s red sleigh waits on the snow.', exZh: '聖誕老人的紅色雪橇停在雪地上。' },
      { w: 'ice', p: 'n. /aɪs/', zh: '冰、冰塊', e: '🧊', ex: 'The animals walk on thick white ice.', exZh: '動物們走在厚厚的白冰上。' },
      { w: 'snow', p: 'n. /snoʊ/', zh: '雪、白雪', e: '❄️', ex: 'Snow covers the ground at the North Pole.', exZh: '白雪覆蓋著北極的地面。' },
      { w: 'mystery', p: 'n. /ˈmɪstəri/', zh: '謎團、神秘事件', e: '🔍', ex: 'This is a funny story about a mystery.', exZh: '這是一個關於謎團的有趣故事。' },
      { w: 'ending', p: 'n. /ˈendɪŋ/', zh: '結局、結尾', e: '📖', ex: 'Write a different ending for this story.', exZh: '為這個故事寫一個不同的結局。' },
      { w: 'location', p: 'n. /loʊˈkeɪʃn/', zh: '位置、地點', e: '📍', ex: 'Find the location of the North Pole.', exZh: '找出北極的位置。' },
      { w: 'map', p: 'n. /mæp/', zh: '地圖', e: '🗺️', ex: 'Look at the top of the map.', exZh: '看看地圖的最上方。' },
      { w: 'globe', p: 'n. /ɡloʊb/', zh: '地球儀', e: '🌍', ex: 'Spin the globe to see the whole world.', exZh: '轉動地球儀來看看整個世界。' },
      { w: 'stripe', p: 'n. /straɪp/', zh: '條紋', e: '💈', ex: 'The pole has red and white stripes.', exZh: '這根柱子有紅白相間的條紋。' },
      { w: 'sweet', p: 'adj. /swiːt/', zh: '甜的', e: '🍭', ex: 'Candy canes taste sweet and minty.', exZh: '枴杖糖嚐起來甜甜涼涼的。' }
    ],
    rhymes: [
      { a: 'pole', b: 'stole', snd: '/oʊl/' },
      { a: 'take', b: 'make', snd: '/eɪk/' },
      { a: 'bear', b: 'care', snd: '/er/' },
      { a: 'seal', b: 'real', snd: '/iːl/' },
      { a: 'whale', b: 'tail', snd: '/eɪl/' },
      { a: 'cane', b: 'rain', snd: '/eɪn/' }
    ],
    matchMode: {
      title: '🎅 北極尋寶配對樂',
      sub: '先點左邊英文單字、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 英文單字',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'North Pole', b: '🧭 北極／北極柱' },
      { a: 'polar bear', b: '🐻‍❄️ 北極熊' },
      { a: 'Santa', b: '🎅 聖誕老人' },
      { a: 'walrus', b: '🦭 海象' },
      { a: 'seal', b: '🦭 海豹' },
      { a: 'reindeer', b: '🦌 馴鹿' },
      { a: 'whale', b: '🐋 鯨魚' },
      { a: 'candy cane', b: '🍬 枴杖糖' }
    ]
  },
    {
    id: 'lesson-46',
    date: '2026/12/25',
    title: 'Christmas Cookies',
    subtitle: '動手做聖誕餅乾',
    icon: '🍪',
    defaultCard: 'season',
    focusQuestion: {
      en: 'How are the cookies in this book the same? How are they different?',
      zh: '這本書裡的餅乾有什麼相同的地方？又有什麼不同的地方呢？'
    },
    stanzas: [
      {
        title: '第 1 組 · 星星與鈴鐺餅乾（P.3-4）',
        emoji: '⭐🔔',
        lines: [
          { en: 'Make star cookies.', zh: '做星星餅乾。' },
          { en: 'Make bell cookies.', zh: '做鈴鐺餅乾。' }
        ],
        rh: ['star', 'bell']
      },
      {
        title: '第 2 組 · 雪花與聖誕樹餅乾（P.5-6）',
        emoji: '❄️🎄',
        lines: [
          { en: 'Make snowflake cookies.', zh: '做雪花餅乾。' },
          { en: 'Make tree cookies.', zh: '做聖誕樹餅乾。' }
        ],
        rh: ['snowflake', 'tree']
      },
      {
        title: '第 3 組 · 花朵與雪人餅乾（P.7-8）',
        emoji: '🌸⛄',
        lines: [
          { en: 'Make flower cookies.', zh: '做花朵餅乾。' },
          { en: 'Make snowman cookies.', zh: '做雪人餅乾。' }
        ],
        rh: ['flower', 'snowman']
      },
      {
        title: '第 4 組 · 蠟燭與聖誕老人餅乾（P.9-10）',
        emoji: '🕯️🎅',
        lines: [
          { en: 'Make candle cookies.', zh: '做蠟燭餅乾。' },
          { en: 'Make Santa cookies!', zh: '做聖誕老人餅乾！' }
        ],
        rh: ['candle', 'Santa']
      }
    ],
    connections: [
      {
        icon: '🎨',
        label: 'Writing and Art · 寫作與美術',
        en: 'What is your favorite holiday? Write about a cookie you would make for that holiday. Draw a picture of it and write this sentence. I make ______ cookies.',
        zh: '你最喜歡哪個節日？寫一種你會為那個節日做的餅乾，畫一張圖並完成句子：I make ______ cookies.'
      },
      {
        icon: '🔢',
        label: 'Math · 數學點數',
        en: 'How many cookies are in the book? Draw pictures to help you count all the cookies in the book.',
        zh: '這本書裡總共有幾塊餅乾呢？畫圖幫助你數出書裡所有的餅乾。'
      }
    ],
    vocab: [
      // 核心單字 (Words to Know)
      { w: 'bell', p: 'n. /bel/', zh: '鈴鐺、鐘', e: '🔔', core: true, ex: 'Make red and gold bell cookies.', exZh: '做紅色和金色的鈴鐺餅乾。' },
      { w: 'candle', p: 'n. /ˈkændl/', zh: '蠟燭', e: '🕯️', core: true, ex: 'The candle cookie has white icing on top.', exZh: '蠟燭餅乾上面有白色的糖霜。' },
      { w: 'cookies', p: 'n. /ˈkʊkiz/', zh: '餅乾（複數）', e: '🍪', core: true, ex: 'Most kids love making and eating cookies.', exZh: '大多數孩子都喜歡做餅乾和吃餅乾。' },
      { w: 'flower', p: 'n. /ˈflaʊər/', zh: '花朵', e: '🌸', core: true, ex: 'She made pink flower cookies.', exZh: '她做了粉紅色的花朵餅乾。' },
      { w: 'make', p: 'v. /meɪk/', zh: '製作、做', e: '👩‍🍳', core: true, ex: 'Let us make cookies together for Christmas!', exZh: '讓我們一起為聖誕節做餅乾吧！' },
      { w: 'Santa', p: 'n. /ˈsæntə/', zh: '聖誕老人', e: '🎅', core: true, ex: 'The Santa cookie wears a red suit.', exZh: '聖誕老人餅乾穿著紅色的衣服。' },
      { w: 'snowflake', p: 'n. /ˈsnoʊfleɪk/', zh: '雪花', e: '❄️', core: true, ex: 'Blue and white snowflake cookies look pretty.', exZh: '藍白相間的雪花餅乾看起來好漂亮。' },
      { w: 'snowman', p: 'n. /ˈsnoʊmæn/', zh: '雪人', e: '⛄', core: true, ex: 'The snowman cookie has a marshmallow head.', exZh: '這個雪人餅乾有著棉花糖做的頭。' },
      { w: 'tree', p: 'n. /triː/', zh: '樹、聖誕樹', e: '🎄', core: true, ex: 'We decorate tree cookies with tiny candies.', exZh: '我們用小糖果裝飾聖誕樹餅乾。' },
      // 課文與 Connections 延伸單字
      { w: 'star', p: 'n. /stɑːr/', zh: '星星', e: '⭐', ex: 'Make yellow and green star cookies.', exZh: '做黃色和綠色的星星餅乾。' },
      { w: 'Christmas', p: 'n. /ˈkrɪsməs/', zh: '聖誕節', e: '🎄', ex: 'We bake special cookies for Christmas.', exZh: '我們為聖誕節烘焙特別的餅乾。' },
      { w: 'holiday', p: 'n. /ˈhɑːlədeɪ/', zh: '節日、假日', e: '🎉', ex: 'What is your favorite holiday?', exZh: '你最喜歡哪一個節日？' },
      { w: 'same', p: 'adj. /seɪm/', zh: '相同的', e: '🔁', ex: 'How are the cookies in this book the same?', exZh: '書裡的餅乾有什麼相同之處？' },
      { w: 'different', p: 'adj. /ˈdɪfrənt/', zh: '不同的', e: '🌈', ex: 'Each cookie has a different shape and color.', exZh: '每塊餅乾都有不同的形狀和顏色。' },
      { w: 'count', p: 'v. /kaʊnt/', zh: '數、計算', e: '🔢', ex: 'Let us count all the cookies in the book.', exZh: '讓我們數一數書裡所有的餅乾。' },
      // 烘焙與裝飾主題擴充
      { w: 'bake', p: 'v. /beɪk/', zh: '烘烤、烘焙', e: '🔥', ex: 'Bake the cookies in the warm oven.', exZh: '把餅乾放進溫暖的烤箱裡烘烤。' },
      { w: 'decorate', p: 'v. /ˈdekəreɪt/', zh: '裝飾、點綴', e: '🎨', ex: 'Kids love to decorate cookies with icing.', exZh: '孩子們喜歡用糖霜裝飾餅乾。' },
      { w: 'icing', p: 'n. /ˈaɪsɪŋ/', zh: '糖霜', e: '🧁', ex: 'Use colorful icing to draw a smile.', exZh: '用彩色糖霜畫出一個微笑。' },
      { w: 'sugar', p: 'n. /ˈʃʊɡər/', zh: '糖', e: '🍬', ex: 'Sprinkle white sugar on the tree cookie.', exZh: '在聖誕樹餅乾上撒一點白糖。' },
      { w: 'dough', p: 'n. /doʊ/', zh: '麵糰', e: '🥣', ex: 'Roll out the cookie dough flat.', exZh: '把餅乾麵糰擀平。' },
      { w: 'shape', p: 'n. /ʃeɪp/', zh: '形狀', e: '🔷', ex: 'Cut the dough into fun holiday shapes.', exZh: '把麵糰切出有趣的節日形狀。' },
      { w: 'jam', p: 'n. /dʒæm/', zh: '果醬', e: '🍓', ex: 'There is red jam in the middle of the cookie.', exZh: '餅乾中間有紅色的果醬。' },
      { w: 'sweet', p: 'adj. /swiːt/', zh: '甜的', e: '😋', ex: 'These Christmas cookies taste sweet and yummy.', exZh: '這些聖誕餅乾嚐起來又甜又好吃。' },
      { w: 'share', p: 'v. /ʃer/', zh: '分享', e: '🤝', ex: 'Share your cookies with family and friends.', exZh: '把你的餅乾分享給家人和朋友。' }
    ],
    rhymes: [
      { a: 'make', b: 'bake', snd: '/eɪk/' },
      { a: 'star', b: 'jar', snd: '/ɑːr/' },
      { a: 'bell', b: 'smell', snd: '/el/' },
      { a: 'tree', b: 'see', snd: '/iː/' },
      { a: 'sweet', b: 'treat', snd: '/iːt/' },
      { a: 'same', b: 'game', snd: '/eɪm/' }
    ],
    matchMode: {
      title: '🍪 聖誕餅乾造型配對樂',
      sub: '先點左邊英文造型、再點右邊對應的中文意思配成一對！點英文就會發音喔！',
      lHdr: '⬅️ 餅乾造型',
      rHdr: '➡️ 中文意思'
    },
    matchPairs: [
      { a: 'star', b: '⭐ 星星' },
      { a: 'bell', b: '🔔 鈴鐺' },
      { a: 'snowflake', b: '❄️ 雪花' },
      { a: 'tree', b: '🎄 聖誕樹' },
      { a: 'flower', b: '🌸 花朵' },
      { a: 'snowman', b: '⛄ 雪人' },
      { a: 'candle', b: '🕯️ 蠟燭' },
      { a: 'Santa', b: '🎅 聖誕老人' }
    ]
  }
];
