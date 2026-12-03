(() => {
  const base=document.currentScript.src;
  const local=path=>new URL(path,base).href;
  const photo=(id,format='jpg')=>local('../../docs/redesign/ideation/round3/frames/'+id+'.'+format);
  const evidence=file=>local('../theatre/art/evidence/'+file+'.webp');
  const crossing='https://bobshenruililin.github.io/jamie-crossing-lives-site/';
  const crossingArchive=crossing+'review/connected-20261106/snapshot/#services';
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
        captions:captions('The first draft began with a policy poster.','A parcel comes through the train doors.','Jamie put daily life first.','The poster was the parcel.','Follow the everyday crossings.'),
        noticed:'The services chapter opened with a healthcare programme.',
        changed:'Start with field observations and their limits.',
        whoseCall:'Jamie Ko’s research and feedback. I designed and built the site.',
        quote:'Advertising, not completed applications.',
        quoteCredit:'Crossing Lives · Caveat on licence conversion',
        papers:[
          {title:'Before · Healthcare first ↗',href:crossingArchive,image:evidence('train-before')},
          fieldPhoto('After · Licence sign ↗','train-licence'),
          fieldPhoto('After · Parcel delivery ↗','train-parcels'),
          {title:'Read the tuition account ↗',href:crossing+'#service-trail'},
        ],
        links:[link('See the 6 November version ↗',crossingArchive)],
        photoLabel:'See the train photograph',
        carry:{id:'parcel',label:'Carry the parcel',target:'kitchen'},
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
        links:[link('How a question changed ↗',diary+'week1_recalibration.md'),link('How many ways can a month be hot? ↗',diary+'week2_definitions_and_waiting.md'),link('The study design ↗',heat+'reports/laidlaw_stage3/README.md')],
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
      turn:{
        openLabel:'Hear the choices',turnLabel:'Raise the curtain',
        captions:captions('Holding it together alone.','The chains slip.','What do you say?','The chains were the curtain ropes.','Begin Asterwind’s first night.'),
        noticed:'Asterwind’s nine situations turn on what a character says.',
        changed:'Let the player speak and see consequences.',
        whoseCall:'Group project. I built the paper theatre.',
        note:'Asterwind adapts nine workbook situations as conversations. This room has its own three choices.',
        choices:[
          {id:'pull',label:'Keep pulling',feedback:'The chains slip a little further.'},
          {id:'help',label:'Call for help',advances:true,confirm:true,feedback:'The building answers.'},
          {id:'drop',label:'Let go',feedback:'The floor has an opinion.'},
        ],
        photoLabel:'See the chain photograph',
      },
    },
    Stage:{
      why:'Three judges ask about the things in my CV. The answers come straight from the PDF.',
      action:'Download CV (PDF)',
      turn:{
        openLabel:'Begin the interview',turnLabel:'Ask the next question',useLabel:'Download CV',
        captions:captions('The interview.','Three questions from three judges.','The judges are listening.','The CV was the scenery.','Take a copy of the CV.'),
        questions:[
          {prompt:'Where do you study?',answer:'BASc in Global Health and Development, HKUMed.'},
          {prompt:'What did you research?',answer:'Analysing the relationship between extreme temperatures and cardiovascular admissions in Hong Kong using Hospital Authority data.'},
          {prompt:'Anything else?',answer:'City Literary Awards: New Poetry Recommended Award for Temple of Cement.'},
        ],
        résumé:[
          ['Education','BASc in Global Health and Development, HKUMed.'],
          ['Research','Laidlaw undergraduate research on extreme temperatures and cardiovascular admissions.'],
          ['Selected work','Interactive visualisations for Jamie Ko’s research through AsiaGlobal Fellows.'],
          ['Award','City Literary Awards · Temple of Cement.'],
        ],
        note:'BASc in Global Health and Development, HKUMed. Laidlaw undergraduate researcher. City Literary Awards, New Poetry Recommended Award for Temple of Cement.',
        links:[link('Say hello ↗','mailto:bobshenruililin@gmail.com')],
        photoLabel:'See the award photograph',
      },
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
        captions:captions('Bob answers the statue.','Six prints fly in.','Which pose would you try?','The visitor was the exhibit.','Spot the exchange in the photograph.'),
        note:'Six photographs of Bob borrowing a pose, answering a gesture or lining himself up with something in the room.',
        useLabel:'See the six photographs',
        choices:[
          {id:'palms',label:'Open palms',advances:true,photo:0},
          {id:'offer',label:'Reach out',advances:true,photo:1},
          {id:'angel',label:'Offer a hand',advances:true,photo:2},
          {id:'catch',label:'Ready to catch',advances:true,photo:3},
          {id:'scale',label:'Match the scale',advances:true,photo:4},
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
