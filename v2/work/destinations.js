// Keys match the names on the building. Local links also work on a project Pages URL.
(() => {
  const base = document.currentScript.src;
  const contactURL = 'mailto:bobshenruililin@gmail.com';
  const rooms = {
    Roof: {
      title: 'About Bob',
      bridge: 'That hand reaching out of the climbing frame is mine. Hi, I’m Bob.',
      action: 'Meet Bob',
      credit: 'Shen Ruililin · Global Health and Development, HKU',
      href: 'about.html',
    },
    Gallery: {
      title: 'Answer the museum',
      bridge: 'The first statue opens both hands. I open mine back. Five more encounters follow.',
      action: 'See the six photographs',
      credit: 'From Bob’s personal photo collection',
      href: 'gallery.html',
    },
    Darkroom: {
      title: 'Six Flights',
      bridge: 'A print dries into a notebook page. What you write there changes who carries the chairs up to Friday’s rooftop screening.',
      action: 'Open Yan’s notebook',
      credit: 'CCGL group project co-created with Bob · Workbook by Amanda, refined by Hannah',
      href: 'https://six-flights.vercel.app/',
    },
    Kitchen: {
      title: 'Eating Simulator',
      bridge: 'The duck got the last word in the kitchen. Drop me a line if you’d like to try the game.',
      action: 'Ask Bob for the game',
      credit: 'Eating Simulator · Bob’s game',
      href: contactURL + '?subject=I%E2%80%99d%20like%20to%20try%20Eating%20Simulator',
    },
    Train: {
      title: 'Crossing Lives',
      bridge: 'The city outside the window changes. One person crosses for a repair. Another moves for work. Choose a field account to see what takes each across the border.',
      action: 'Follow a border crossing',
      credit: 'Research by Jamie Ko, AsiaGlobal Fellows · Interactive visualisation by Bob',
      href: 'https://bobshenruililin.github.io/jamie-crossing-lives-site/',
    },
    Stage: {
      title: 'Shen Ruililin’s CV',
      bridge: 'One page falls out of the spotlight. On it are my research appointments, fieldwork and the poem that brought me to this stage.',
      action: 'Read my CV (PDF)',
      credit: 'Shen Ruililin',
      href: '../../assets/Shen-Ruililin-CV.pdf',
    },
    Gym: {
      title: 'Asterwind',
      bridge: 'The chains go slack and the curtain lifts. Someone in the paper theatre needs an answer. You choose what to say.',
      action: 'Begin the night in Asterwind',
      credit: 'Asterwind · A group project on leadership',
      href: 'https://asterwind.vercel.app/',
    },
    Library: {
      title: 'Heat & Health',
      bridge: 'Watch a day get hotter, then change the scale. My study puts eleven years of Hong Kong weather beside hospital admissions, month by month.',
      action: 'Read the study design',
      credit: 'Research by Shen Ruililin · Supervised by Professor David Bishai, HKU',
      href: 'https://github.com/bobshenruililin/Laidlaw-Heat-Project#what-this-project-is-now',
    },
    'Reading room': {
      title: 'Glutamate Atlas',
      bridge: 'Look closer at that branching light. Inside the poster you can open a synapse and operate the receptor that receives the signal.',
      action: 'Explore the interactive poster',
      credit: 'Poster by Boya Zhuang, Chen Yan Yiu, Lai Wei and Shen Ruililin',
      href: 'https://glutamate-atlas.vercel.app/',
    },
    Balcony: {
      title: 'GX Board Counter',
      bridge: 'Catch a sheet and look closely. On a yellow mosquito trap you can magnify each mark and correct the count yourself.',
      action: 'Try a sample mosquito sheet',
      credit: 'GX Foundation · Field prototype',
      href: 'https://gx-board-counter.vercel.app/',
    },
    'Finish line': {
      title: 'Pocket Rain',
      bridge: 'The finish tape falls like rain. One drop is made of yarn. Give Pip a squish, then scroll from Hong Kong to Timor-Leste.',
      action: 'Follow Pip’s thread',
      credit: 'Crochet by DGS GX Club · Drinking-water project by GX Foundation',
      href: 'https://dgs-pocket-rain.vercel.app/',
    },
    'Log cabin': {
      title: 'Carryistic',
      bridge: 'A spark leaves the fire as a coloured ray. There are fifteen in Carry’s portfolio, one to follow into each artwork.',
      action: 'Follow a ray into Carry’s work',
      credit: 'Design, build and interactive rays by Bob · Art and photography by Carry',
      href: 'https://carryistic.vercel.app/',
    },
    Meditation: {
      title: 'The original Bob’s Room',
      bridge: 'Beyond the temple door is the first room I built. Walk over to the little television and change the channel.',
      action: 'Walk into the original room',
      credit: 'Bob’s Room · Shen Ruililin',
      href: '../../original.html',
    },
  };

  window.BobDestinations = {
    rooms,
    contactURL,
    destinationFor(name) { return new URL(rooms[name].href, base).href; },
  };
})();
