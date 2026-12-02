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
      bridge: 'I like finding a pose that makes a sculpture look as if it’s answering me. Here are six from my camera roll.',
      action: 'See the six photographs',
      reveal: 'statue',
      href: '../?room=gallery',
    },
    Darkroom: {
      title: 'Six Flights',
      bridge: 'The darkroom gets the film ready for a rooftop screening. In Six Flights, you open Yan’s notebook and make the decisions that get the group there.',
      action: 'Open Yan’s notebook',
      credit: 'CCGL group project co-created with Bob · Workbook by Amanda, refined by Hannah',
      href: 'https://six-flights.vercel.app/',
    },
    Kitchen: {
      title: 'The museum fridge',
      bridge: 'I opened a fridge in a museum and found a duck on the top shelf. Naturally, I posed like I was about to serve dinner.',
      action: 'See the fridge photo',
      reveal: 'photo',
      href: '../?room=kitchen',
    },
    Train: {
      title: 'Crossing Lives',
      bridge: 'I built an interactive miniature for Jamie Ko’s fieldwork. It lets you follow the parts of a life that cross the border, like a meal or a family visit.',
      action: 'Read Crossing Lives',
      credit: 'Research by Jamie Ko, AsiaGlobal Fellows · Interactive visualisation by Bob',
      href: 'https://bobshenruililin.github.io/jamie-crossing-lives-site/',
      note: 'train',
    },
    Stage: {
      title: 'Shen Ruililin’s CV',
      bridge: 'My CV collects the research, fieldwork and writing I’ve done, including Temple of Cement, a poem recognised at the 2026 City Literary Awards.',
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
      bridge: 'What counts as a hot month? I compared eleven years of Hong Kong weather with monthly counts of first hospital stays after a cardiovascular diagnosis.',
      action: 'Read the research poster',
      credit: 'Research by Shen Ruililin · Supervised by Professor David Bishai, HKU',
      href: 'https://laidlawscholars.network/documents/heat-cold-and-first-hospitalisation-after-cardiovascular-diagnosis-in-hong-kong-7ebff123-246d-4fe8-a630-c4c1e6ec7b4e',
      note: 'library',
    },
    'Reading room': {
      title: 'Glutamate Atlas',
      bridge: 'Our biochemistry poster asked what ends a signal. We gave two drawings a shared clock so readers could see how the same pulse plays out under different conditions.',
      action: 'Open the full comparison',
      preview: 'synapse-preview.webp',
      credit: 'Poster by Boya Zhuang, Chen Yan Yiu, Lai Wei and Shen Ruililin',
      href: 'https://glutamate-atlas.vercel.app/#compare',
      note: 'reading',
      featured: true,
    },
    Balcony: {
      title: 'Travel',
      bridge: 'I used a folded map as a sunshade. Unfold it to see the places I’ve visited.',
      action: 'Open my atlas',
      reveal: 'map',
      href: '../?room=balcony',
      note: 'balcony',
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
