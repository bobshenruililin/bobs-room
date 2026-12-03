import {interview, gallery, darkroom, kitchen, reading} from './rooms-inside.mjs';
import {roof, finish, balcony, cabin} from './rooms-outside.mjs';
import {train, gym, library, meditation} from './rooms-places.mjs';
import {cabinTurn} from './cabin-turn.mjs';
import {works, TURN} from './carryistic.mjs';

const frames = new URL('../../docs/redesign/ideation/round3/frames/', import.meta.url);
const print = (file, alt, detail) => ({type:'print', src:new URL(file, frames).href, alt, ...detail});
const link = {type:'link'};
const door = (enter, href) => ({type:'door', enter, href});

export const carryisticTurn = {
  title:'The Turn', duration:TURN.end, accent:'#ffce8c', backdrop:'#362321', make:cabinTurn,
  mobileReach:1.48,
  camera:{draft:[.86,0,1],note:[-1.13,0,1],read:[-.52,0,1],throw:[-.58,0,1],use:[-.58,0,.88]},
  lines:[[0,'Carry’s first portfolio was one long scroll.','pages'],[1.84,'Carry’s first portfolio was one long scroll.','tally'],[3.86,'Carry’s first portfolio was one long scroll.','tally'],[6,'A note slides under the door.','pages'],[8,'Carry wanted a way to choose.','cabin-note'],[10,'The scroll rolls up into a log.','pages'],[11.36,'Bob throws the log into the hearth.','throw'],[12.44,'One ray for each of Carry’s fifteen works.','turn']],
  actions:{
    photo:{...print('76.jpg','At sunset, Bob lifts a log over his head.'), type:'lens'},
    'mantel-photo':{type:'lens'},
    note:{type:'read-note'},
    log:{type:'throw-log'},
    handle:{type:'close-room'},
    ...Object.fromEntries(works.map(({id,href})=>['ray-'+id,{type:'link',href,ray:true}]))
  }
};

const read = {type:'read-note'};
const change = {type:'make-turn'};
const after = (href) => ({type:'link',phase:'use',href});
const cues = (draft,note,turn,use='spark') => [[0,'',draft],[6,'',note],[10,'',turn],[12.64,'',use]];

export const turnPlays = {
  cabin:carryisticTurn,
  train:{
    title:'The poster was the parcel',accent:'#ffdcab',backdrop:'#292e42',duration:TURN.end,make:train,
    camera:{draft:[-.38,.09,1],note:[.22,0,.97],read:[0,0,.95],throw:[0,0,.91],use:[-.55,.02,.93]},
    lines:cues('bite','spark','rails','pages'),
    actions:{parcel:read,poster:change,doors:after(),apple:{type:'performance'},photo:print('screen/63.jpg','Bob holds an apple beside the red rail of a train.')},
  },
  library:{
    title:'The thermometer was a calendar',accent:'#ffce93',backdrop:'#3c302e',duration:TURN.end,make:library,
    camera:{draft:[.20,0,1.06],note:[-.22,.04,1.01],read:[-.38,.02,1],throw:[-.16,.18,.93,.11],use:[-.13,.24,.95,.14]},
    lines:cues('pages','spark','pages','spark'),
    actions:{diary:read,thermometer:change,photo:print('screen/52.jpg','Bob stands with his Heat & Health poster.')},
  },
  finish:{
    title:'The tape was yarn',accent:'#ffdfa2',backdrop:'#243c49',duration:TURN.end,make:finish,dragProp:'yarn',
    camera:{draft:[.25,0,1.03],note:[.32,0,1.02],read:[-.33,0,.93],throw:[-.23,.14,.92],use:[-.48,.09,.95]},
    lines:cues('pages','tally','pages','spark'),
    actions:{tape:read,yarn:change,pip:after(),photo:print('21.jpg','Bob holds a medal and a bright cardboard heart after the race.')},
  },
  gym:{
    title:'The building answers',accent:'#ffd19d',backdrop:'#293641',duration:TURN.end,make:gym,
    camera:{draft:[0,0,1.07],note:[0,.02,.96],read:[0,.02,.94],throw:[-.24,.02,.94],use:[-.16,0,.95]},
    lines:cues('rails','pages','drawer','spark'),
    actions:{choices:read,curtain:{...change,choiceRequired:true},chain:after(),photo:print('54.jpg','Bob holds two chains with his arms stretched out.')},
  },
  stage:{
    title:'The CV was the scenery',accent:'#ffcc9e',backdrop:'#482832',duration:TURN.end,make:interview,
    camera:{draft:[.14,0,1],note:[0,0,.95],read:[-.10,.045,.93],throw:[0,.03,.94],use:[0,.06,.96]},
    lines:cues('pages','tally','drawer','spark'),
    actions:{interview:read,question:change,cv:after(),photo:print('09.jpg','Bob with his award at the 2026 City Literary Awards.')},
  },
  darkroom:{
    title:'The prints were paper planes',accent:'#ffc0a4',backdrop:'#451e2d',duration:TURN.end,make:darkroom,dragProp:'develop',
    camera:{draft:[.42,0,1],note:[-.41,0,1],read:[-.40,.06,.97],throw:[-.03,.10,.94],use:[-.30,.06,.97]},
    lines:cues('tally','pages','pages','throw'),
    actions:{notebook:read,develop:change,exit:after(),photo:print('screen/34.jpg','Bob is caught midair beside a red-lit developing bench.')},
  },
  reading:{
    title:'One lamp, two rooms',accent:'#ffd0a5',backdrop:'#35233c',duration:TURN.end,make:reading,
    camera:{draft:[.35,0,1.02],note:[-.33,0,.95],read:[-.42,0,.94],throw:[-.35,.04,1],use:[-.23,.05,.97]},
    lines:cues('pages','tally','spark','spark'),
    actions:{clock:read,sync:change,magnifier:after(),photo:print('67.jpg','A goat peers back over Bob’s shoulder beside the sea.')},
  },
  meditation:{
    title:'The old room was a tile',accent:'#ffdcab',backdrop:'#362a49',duration:TURN.end,make:meditation,
    camera:{draft:[0,0,1],note:[-.25,.03,.99],read:[-.10,.03,.97],throw:[.02,.07,.95],use:[0,.04,.96]},
    lines:cues('pages','bark','pages','spark'),
    actions:{note:read,tile:change,doorway:after(),photo:print('85.jpg','Bob sits cross-legged inside the illuminated exhibit.')},
  },
  gallery:{
    title:'The visitor was the exhibit',accent:'#ffdfa6',backdrop:'#34322a',duration:TURN.end,make:gallery,
    camera:{draft:[.36,0,1.02],note:[.05,.02,.93],read:[.05,.01,.93],throw:[.06,.10,.90],use:[.06,.10,.93]},
    lines:cues('pages','pages','tally','spark'),
    actions:{statue:read,album:{type:'album'},photo:print('03.jpg','Bob opens his palms beneath the marble figure’s outstretched hands.')},
  },
  kitchen:{
    title:'The cloche',accent:'#ffdf9f',backdrop:'#273633',duration:TURN.end,make:kitchen,
    camera:{draft:[-.32,0,1],note:[-.38,0,1],read:[.21,.06,.98],throw:[.45,.06,1],use:[.21,.04,.99]},
    lines:cues('drawer','duck','pages','drawer'),
    actions:{fridge:read,cloche:change,dish:after('mailto:bobshenruililin@gmail.com?subject=Save%20me%20a%20taste'),photo:print('screen/26.jpg','Bob shows the open museum fridge. A duck sits on its top shelf.')},
  },
  balcony:{
    title:'The map was a notebook',accent:'#f9d7a4',backdrop:'#253a33',duration:TURN.end,make:balcony,
    camera:{draft:[.36,0,1],note:[-.35,0,.97],read:[-.31,0,.96],throw:[-.32,.09,.92,.095],use:[-.29,.07,.94,.12]},
    lines:cues('pages','throw','pages','spark'),
    actions:{catch:read,unfold:change,map:{type:'atlas',phase:'use'},photo:print('15.jpg','Bob uses a map as a sunshade in a deckchair.')},
  },
};

// Each marked prop either reveals something or has a destination.
export const plays = {
  roof: {
    title:'Introducing Bob', duration:8.6, accent:'#f9cf85', backdrop:'#1b2540', make:roof,
    lines:[[.45,'A pigeon steals the spotlight.'],[2.45,'Bob Shen. Public health. Builds things.']],
    actions:{
      pigeon:print('40.jpg','Bob looks down through a blue climbing frame.'),
      card:link
    }
  },
  gallery: {
    title:'Answer the Museum', duration:8.5, accent:'#f4d9ae', backdrop:'#292622', make:gallery,
    lines:[[2.45,'','spark'],[3.70,'','pages']],
    actions:{
      statue:{type:'album'},
      photo:print('03.jpg','Bob opens his palms beneath the marble figure’s outstretched hands.')
    }
  },
  darkroom: {
    title:'Developing', duration:9.4, accent:'#ffb18d', backdrop:'#3b1722', make:darkroom,
    lines:[[.45,'Six prints hang out to dry.'],[2.75,'The prints start to move.'],[6.2,'All six take flight.']],
    actions:{
      photo:print('screen/34.jpg','Bob is caught midair beside a red-lit developing bench.'),
      notebook:door('Enter Six Flights')
    }
  },
  kitchen: {
    title:'Today’s Special', duration:5.8, accent:'#f4d799', backdrop:'#153334', make:kitchen,
    lines:[[.63,'','drawer'],[1.50,'','duck'],[4.66,'','pages']],
    actions:{
      photo:print('screen/26.jpg','Bob shows off the open museum fridge. There’s a duck on the top shelf.')
    }
  },
  train: {
    title:'Two Places, One Commute', duration:5.65, accent:'#eed7ae', backdrop:'#1f2a42', make:train,
    lines:[[0,'','bite'],[3.22,'','spark'],[3.80,'','drawer']],
    actions:{
      doors:{type:'link',href:'https://bobshenruililin.github.io/jamie-crossing-lives-site/#step-manager'},
      photo:print('screen/63.jpg','Bob takes a bite of fruit beside the red rail of a train.'),
      apple:{type:'performance'}
    }
  },
  stage: {
    title:'The Interview', duration:10.6, accent:'#ffd19e', backdrop:'#38202a', make:interview,
    lines:[[.4,'The duck asks for a writing sample.'],[3.2,'Bob answers with a tap dance.'],[7.1,'Two tens. The goat has the CV.']],
    actions:{
      photo:print('09.jpg','Bob with his award at the 2026 City Literary Awards.'),
      cv:door('Open the CV (PDF)')
    }
  },
  gym: {
    title:'Training Montage', duration:8.7, accent:'#f7cb8b', backdrop:'#273042', make:gym,
    lines:[[.4,'Bob takes the chains.'],[2.5,'The crane cheers him on.'],[6.3,'The chains lift the curtain.']],
    actions:{
      photo:print('54.jpg','Bob holds two chains with his arms stretched out.',{caption:'The photo that started the tug.'}),
      chain:door('Enter Asterwind')
    }
  },
  library: {
    title:'It’s Getting Hot In Here', duration:8.9, accent:'#f7d39d', backdrop:'#383022', make:library,
    lines:[[.3,'Sunlight moves across the library.'],[2.4,'The thermometer climbs.'],[5.45,'Bob fans himself with a book.']],
    actions:{
      photo:print('screen/52.jpg','Bob stands next to his Heat & Health research poster.',{
        caption:'Heat & Health in Hong Kong, 2013–2023', linkLabel:'Read the study design'
      })
    }
  },
  reading: {
    title:'Storytime', duration:8.4, accent:'#fed1a0', backdrop:'#30213b', make:reading,
    lines:[[.5,'The goat leans in.'],[4.7,'A closer look.']],
    actions:{
      magnifier:link,
      photo:print('67.jpg','A goat peers back over Bob’s shoulder beside the sea.')
    }
  },
  balcony: {
    title:'Gone With the Wind', duration:8.6, accent:'#f6d5a0', backdrop:'#213b30', make:balcony,
    lines:[[.4,'Bob falls asleep under a map.'],[2.1,'The wind makes off with it.'],[5.5,'The map lands on the table.']],
    actions:{
      map:{type:'atlas'},
      photo:print('15.jpg','Bob shades himself with a folded map on a sunny deck.')
    }
  },
  finish: {
    title:'The Last 100 Metres', duration:8.8, accent:'#ffe0a3', backdrop:'#233b4b', make:finish,
    lines:[[.3,'Bob runs for the tape.'],[2.9,'The tape bursts into a shower.'],[5.5,'One drop wears a knitted smile.']],
    actions:{
      pip:link,
      photo:print('21.jpg','Bob holds a medal and a bright cardboard heart after the race.')
    }
  },
  cabin: {
    title:'Carry That Weight', duration:8.4, accent:'#ffd79d', backdrop:'#3a261f', make:cabin,
    lines:[[.4,'Bob brings a log to the hearth.'],[2.6,'The little fire catches.'],[4.7,'One flame opens into fifteen coloured rays.']],
    actions:{photo:print('76.jpg','At sunset, Bob lifts a log over his head.'),fire:door('Enter Carryistic')}
  },
  meditation: {
    title:'Enlightenment, Briefly', duration:9, accent:'#ffddab', backdrop:'#2b2244', make:meditation,
    lines:[[.45,'Bob sits under the banners.'],[2.4,'The room fills with light.'],[5.5,'Duoji comes out of my first room.'],[6.36,'','bark']],
    actions:{
      photo:print('85.jpg','Bob sits cross-legged inside the illuminated exhibit.'),
      doorway:door('Enter the original Bob’s Room')
    }
  }
};
