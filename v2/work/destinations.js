// Keys match the names on the building. Local links also work on a project Pages URL.
(() => {
  const base = document.currentScript.src;
  const contactURL = 'mailto:bobshenruililin@gmail.com';
  const rooms = {
    Roof: {
      title: 'About Bob',
      bridge: 'That’s me reaching out of the climbing frame. Games, public health research and an unreasonable number of posed photographs are all part of the introduction.',
      action: 'Meet Bob',
      credit: 'Shen Ruililin · Global Health and Development, HKU',
      href: 'about.html',
    },
    Gallery: {
      title: 'Answer the museum',
      bridge: 'The statue holds out its palms and I answer with mine. I made a little game of finding the missing gesture in a work of art. These six photos are my replies.',
      action: 'See the six photographs',
      credit: 'From Bob’s personal photo collection',
      href: 'gallery.html',
    },
    Darkroom: {
      title: 'Six Flights',
      bridge: 'A print develops slowly enough to notice who’s in the frame. We built Six Flights around a detail that’s just as easy to miss. Everyone wants a rooftop screening, but who carries the chairs? Your entry in Yan’s notebook changes the plan.',
      action: 'Open Yan’s notebook',
      credit: 'CCGL group project co-created with Bob · Workbook by Amanda, refined by Hannah',
      href: 'https://six-flights.vercel.app/',
    },
    Kitchen: {
      title: 'Eating Simulator',
      bridge: 'I’m presenting the open fridge like a chef showing off dinner. Then dinner flies out and lands on my head. That’s my invitation to play Eating Simulator, a game I made. Ask me for a copy.',
      action: 'Ask Bob for the game',
      credit: 'Eating Simulator · Bob’s game',
      href: contactURL + '?subject=I%E2%80%99d%20like%20to%20try%20Eating%20Simulator',
    },
    Train: {
      title: 'Crossing Lives',
      bridge: 'From a train window, a border crossing looks like a line on a map. Jamie Ko’s field accounts explain the trips. I built the visualisation so you can follow one person across for a repair, then another for work.',
      action: 'Follow a border crossing',
      credit: 'Research by Jamie Ko, AsiaGlobal Fellows · Interactive visualisation by Bob',
      href: 'https://bobshenruililin.github.io/jamie-crossing-lives-site/',
    },
    Stage: {
      title: 'Shen Ruililin’s CV',
      bridge: 'That’s the poetry award that put me on this stage. When the pages come down, one is my CV. It has the poem alongside the research and fieldwork I’ve done.',
      action: 'Read my CV (PDF)',
      credit: 'Shen Ruililin',
      href: '../../assets/Shen-Ruililin-CV.pdf',
    },
    Gym: {
      title: 'Asterwind',
      bridge: 'It looks as if I’m holding those enormous chains together by myself. In Asterwind, our leadership game, the interesting part is what happens when you need other people. Step into the paper theatre and choose what to say.',
      action: 'Begin the night in Asterwind',
      credit: 'Asterwind · A group project on leadership',
      href: 'https://asterwind.vercel.app/',
    },
    Library: {
      title: 'Heat & Health',
      bridge: 'The cartoon fits a hot day into three seconds. My study looks across eleven years. I lined up monthly temperatures with counts of first hospital stays in Hong Kong to ask how the two vary together.',
      action: 'Read the study design',
      credit: 'Research by Shen Ruililin · Supervised by Professor David Bishai, HKU',
      href: 'https://github.com/bobshenruililin/Laidlaw-Heat-Project#what-this-project-is-now',
    },
    'Reading room': {
      title: 'Glutamate Atlas',
      bridge: 'The goat nudges the lamp and it flares. What if a signal stayed on? In our poster, you slide between two views of the same synapse to see where glutamate clears and where it lingers.',
      action: 'Compare the two synapses',
      preview: 'synapse-preview.webp',
      credit: 'Poster by Boya Zhuang, Chen Yan Yiu, Lai Wei and Shen Ruililin',
      href: 'https://glutamate-atlas.vercel.app/#compare',
    },
    Balcony: {
      title: 'GX Board Counter',
      bridge: 'I’m using a map as a sunshade. Catch it and it’s just a sheet covered in marks. On a yellow mosquito trap, those marks matter. Our field tool estimates the count from a photo and lets you zoom in to check its work.',
      action: 'Try a sample mosquito sheet',
      credit: 'GX Foundation · Field prototype',
      href: 'https://gx-board-counter.vercel.app/',
    },
    'Finish line': {
      title: 'Pocket Rain',
      bridge: 'I cross the finish line holding a heart. In Pocket Rain the keepsake is Pip, a raindrop crocheted by hand. Follow that little piece of yarn from a Hong Kong classroom to a drinking-water project in Timor-Leste.',
      action: 'Follow Pip’s thread',
      credit: 'Crochet by DGS GX Club · Drinking-water project by GX Foundation',
      href: 'https://dgs-pocket-rain.vercel.app/',
    },
    'Log cabin': {
      title: 'Carryistic',
      bridge: 'The log goes into the fire and the colours fan out. That’s how I built Carry’s portfolio. Each of fifteen coloured rays leads you into a piece of her art or photography.',
      action: 'Follow a ray into Carry’s work',
      credit: 'Design, build and interactive rays by Bob · Art and photography by Carry',
      href: 'https://carryistic.vercel.app/',
    },
    Meditation: {
      title: 'The original Bob’s Room',
      bridge: 'I’m meditating under the banners of tech companies. Behind all that ceremony is the first room I built, a little pixel world you explore by walking around. Try changing the channel on the television.',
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
