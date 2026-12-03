(() => {
  const base=document.currentScript.src;
  const local=path=>new URL(path,base).href;
  const photo=(id,format='jpg')=>local('../../docs/redesign/ideation/round3/frames/'+id+'.'+format);
  const evidence=file=>local('../theatre/art/evidence/'+file+'.webp');
  const crossing='https://bobshenruililin.github.io/jamie-crossing-lives-site/';
  const heat='https://github.com/bobshenruililin/Laidlaw-Heat-Project/blob/main/';
  const diary=heat+'reports/blog/';
  const study=heat+'outputs/ShenRuililin_Laidlaw_Stage3Report.pdf';
  const heatPoster=heat+'outputs/ShenRuililin_Laidlaw_Stage3Poster.pdf';
  const pocket='https://dgs-pocket-rain.vercel.app/#journey';
  const fieldPhoto=(title,id)=>({title,href:crossing+'#service-trail',image:evidence(id)});
  const captions=(draft,note,read,change,use)=>({draft,note,read,throw:change,use});
  const link=(title,href)=>({title,href});

  window.BobRoomStories = {
    Train:{
      why:'A border crossing can be as ordinary as going for lunch. Jamie’s fieldwork showed that, so the chapter had to start there.',
      href:crossing+'#services',
      turn:{
        openLabel:'Open the parcel',turnLabel:'Fold the poster',
        captions:captions('The chapter opened with a healthcare poster.','A parcel comes through the doors.','Jamie put daily life first.','The poster was the parcel.','Follow an everyday crossing.'),
        noticed:'The services chapter opened with a healthcare programme.',
        changed:'Start with an everyday crossing from the fieldwork.',
        whoseCall:'Jamie Ko’s research and feedback. I designed and built the site.',
        papers:[fieldPhoto('Parcels at the border · field photo ↗','train-parcels')],
        photoLabel:'See the train photograph',
      },
    },
    Library:{
      why:'I compared eleven years of Hong Kong weather with first hospital stays after a cardiovascular diagnosis. The study looks at both heat and cold.',
      action:'Read the study report (PDF)',
      href:study,
      turn:{
        openLabel:'Read the diary',turnLabel:'Unroll the thermometer',
        captions:captions('The first question was about heat.','Snow falls inside the library.','The local literature also pointed to cold.','The thermometer was a calendar.','Eleven years, month by month.'),
        noticed:'The hospital file didn’t say why someone was admitted. Earlier Hong Kong research also made winter worth looking at.',
        changed:'Compare heat and cold with first stays by month.',
        whoseCall:'My study, supervised by Professor David Bishai, HKU. Hogan shaped the weather measures and Roro the outcome rules.',
        note:'My Research Question Changed Its Mind. The hospital file gave me monthly counts, without reasons for admission.',
        quoteCredit:'From the research diary',
        papers:[
          {title:'Bob with the research poster ↗',href:photo('52'),image:photo('52')},
          {title:'Open the full poster ↗',href:heatPoster,image:evidence('heat-poster')},
        ],
        links:[link('Read the diary entry: how a question changed ↗',diary+'week1_recalibration.md')],
      },
    },
    'Finish line':{
      why:'A crocheted raindrop takes a Hong Kong classroom’s story to a drinking-water project in Timor-Leste. I built the site that follows her yarn.',
      href:pocket,
      credit:'Built by Bob · Crochet by DGS GX Club · Drinking-water project by GX Foundation',
      turn:{
        openLabel:'Take hold of the tape',turnLabel:'Pull the yarn',
        captions:captions('I ran for the medal.','The tape didn’t snap.','A little blue thread held on.','The tape was yarn.','Follow Pip to Timor-Leste.'),
        note:'Pocket Rain follows its crocheted narrator from two cups in a Hong Kong classroom to a drinking-water project in Timor-Leste.',
        papers:[{title:'Follow the yarn on the real map ↗',href:pocket,image:evidence('pocket-rain-map')}],
        photoLabel:'See the finish-line photograph',
        carry:{id:'pip',label:'Carry Pip',target:'library'},
      },
    },
    Gym:{
      why:'In Asterwind, you choose what to say. The people around you respond, and you get to sit with the consequences.',
      credit:'Built by Bob · Asterwind, a group project on leadership',
      href:'https://asterwind.vercel.app/#seam',
      // The accepted tug: Bob takes the chains and they lift the curtain.
    },
    Stage:{
      // The accepted interview: the duck asks, Bob tap-dances, two tens go up
      // and the goat raises the CV. One route out: the PDF.
      why:'Three judges, one tap dance, two tens. The goat has the CV.',
      action:'Open the CV (PDF)',
    },
    Darkroom:{
      why:'Six Flights hands you Yan’s notebook and asks you to get everyone to a rooftop screening.',
      href:'https://six-flights.vercel.app/?show=find,round&at=thu',
      credit:'Built by Bob · Co-created in a CCGL group project · Workbook by Amanda, refined by Hannah',
      turn:{
        openLabel:'Open the notebook',turnLabel:'Develop the prints',
        captions:captions('Six blank prints.','Yan’s notebook lands on the bench.','Twenty-four chairs still have to go upstairs.','The prints were paper planes.','Open Yan’s notebook.'),
        noticed:'On Thursday the chairs all go upstairs. Earlier decisions change who helps.',
        changed:'Let earlier choices change who carries the chairs.',
        whoseCall:'CCGL group project. I built Yan’s notebook. Workbook by Amanda, refined by Hannah.',
        note:'Twenty-four chairs go up six flights. Who helps depends on your earlier choices.',
        photoLabel:'See the darkroom photograph',
      },
    },
    'Reading room':{
      why:'Our poster asked what ends a signal. One shared clock lets you compare two views of the same pulse.',
      credit:'Built by Bob · Poster by Boya Zhuang, Chen Yan Yiu, Lai Wei and Shen Ruililin',
      turn:{
        openLabel:'Look at the clock',turnLabel:'Set both lamps to the same beat',
        captions:captions('Two drawings, two speeds.','A paper clock drops between them.','Give both pictures the same tick.','One lamp, two rooms.','Drag the divider in the real poster.'),
        changed:'Put both views on one clock.',
        noticed:'A side-by-side view needs a common starting point.',
        whoseCall:'Poster by Boya, Yan Yiu, Wei and Bob. I built the interactive version.',
        note:'Both views start together. The paper lamps demonstrate the timing. The poster is where the science lives.',
        papers:[{title:'Open the full poster ↗',href:'https://glutamate-atlas.vercel.app/assets/poster/full.svg',image:evidence('glutamate-full')}],
        photoLabel:'See the goat photograph',
      },
    },
    Meditation:{
      why:'My first portfolio was a pixel room you explored by walking. I put the work behind twelve checkpoints. This building gives each project a door.',
      turn:{
        openLabel:'Read Duoji’s note',turnLabel:'Fold the old room into a tile',
        captions:captions('The first room.','Duoji brings a sticky note.','The projects were behind twelve checkpoints.','The old room was a tile.','Walk into the original room.'),
        noticed:'The work was hard to find behind twelve checkpoints.',
        changed:'Give each project a door.',
        whoseCall:'I rebuilt the site after reviewing the first room.',
        note:'The first version used objects and a journal to reveal the work. This building lets a visitor choose a project at the door.',
        links:[link('How this building was made ↗',local('making-of.html'))],
        photoLabel:'See the meditation photograph',
      },
    },
    Gallery:{
      reveal:'album',
      turn:{
        openLabel:'Look through the prints',turnLabel:'Pick a pose',
        captions:captions('Bob answers the statue.','Six prints fly in.','Pick a pose to borrow.','The visitor was the exhibit.','Spot the exchange in the photograph.'),
        note:'Six photographs of Bob borrowing a pose, answering a gesture or lining himself up with something in the room.',
        useLabel:'See the six photographs',
        choices:[
          // Three poses fit one row on a phone; the album still holds all six.
          {id:'palms',label:'Open palms',advances:true,photo:0},
          {id:'angel',label:'Offer a hand',advances:true,photo:2},
          {id:'seat',label:'Take a seat',advances:true,photo:5},
        ],
      },
    },
    Kitchen:{
      turn:{
        openLabel:'Open the museum fridge',turnLabel:'Lift the lid',useLabel:'Save me a taste',
        captions:captions('A duck lives in the museum fridge.','There’s something on the stove.','The duck wants a look.','The lid opens an inch.','Not ready yet.'),
        note:'The fridge’s guest is straight from a museum photograph.',
        links:[link('Save me a taste ↗','mailto:bobshenruililin@gmail.com?subject=Save%20me%20a%20taste')],
        photoLabel:'See the museum fridge photograph',
      },
    },
    Balcony:{
      why:'I used a map as a sunshade. It opens here as a notebook of photographs and places.',
      action:'Open the travel notebook',
      href:local('travel-notes.html'),
      reveal:null,
      turn:{
        openLabel:'Catch the map',turnLabel:'Unfold the notebook',useLabel:'Open my atlas',
        captions:captions('Do not disturb.','The wind took the map.','It landed on the balcony table.','The map was a notebook.','Turn a page or open the atlas.'),
        note:'A few pages from my camera roll. The atlas lists the places I’ve visited.',
        papers:[
          {title:'The map as a sunshade ↗',href:photo('15'),image:photo('15')},
          {title:'The goat at the coast ↗',href:photo('67'),image:photo('67')},
          {title:'Last light ↗',href:photo('76'),image:photo('76')},
        ],
      },
    },
  };
})();
