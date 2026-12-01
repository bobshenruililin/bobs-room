import {interview, gallery, darkroom, kitchen, reading} from './rooms-inside.mjs';
import {roof, finish, balcony, cabin} from './rooms-outside.mjs';
import {train, gym, library, meditation} from './rooms-places.mjs';

// The scene, copy and cue are separate from the room's existing project destination.
export const plays = {
  roof: {
    title:'Introducing Bob', duration:8.6, accent:'#f9cf85', backdrop:'#1b2540', make:roof,
    lines:[[.45,'A pigeon steals the spotlight.'],[2.45,'Bob Shen. Public health. Builds things.'],[5.6,'The introduction needs more cards.']],
    bridge:'I study public health, make games and build websites. Here’s a little more about me and the photographs that keep turning up in my work.'
  },
  gallery: {
    title:'Do Not Touch the Art', duration:8.8, accent:'#f4d9ae', backdrop:'#292622', make:gallery,
    lines:[[.3,'Bob copies a statue.'],[2.6,'The statue starts copying back.'],[6.5,'A guard catches them in the same pose.']],
    bridge:'I mirrored the statue’s open palms. I made a gallery game about finding what my gesture adds to the artwork.'
  },
  darkroom: {
    title:'Developing', duration:9.4, accent:'#ffb18d', backdrop:'#3b1722', make:darkroom,
    lines:[[.45,'Six prints hang out to dry.'],[2.75,'The prints start to move.'],[6.2,'All six take flight.']],
    bridge:'Six Flights is a story about who carries the work. We built a notebook where your choices change who carries twenty-four chairs up to a rooftop screening.'
  },
  kitchen: {
    title:'Today’s Special', duration:8.4, accent:'#f4d799', backdrop:'#153334', make:kitchen,
    lines:[[.4,'The kitchen is open.'],[2.3,'Dinner gets out of the fridge.'],[5.5,'The duck takes Bob’s order.']],
    bridge:'I was showing off a museum fridge. In this kitchen the guest turns the tables. Ask me for a copy of Eating Simulator, a game I made.'
  },
  train: {
    title:'Two Places, One Commute', duration:9.3, accent:'#eed7ae', backdrop:'#1f2a42', make:train,
    lines:[[.5,'Bob eats an apple as the train moves.'],[3.1,'The apple rolls away.'],[6.4,'Someone sends it back. The doors open.']],
    bridge:'A bite of fruit makes travel feel ordinary. I visualised Jamie Ko’s field accounts so you can see why people cross a border for a repair, a meal or a shift at work.',
    discovery:{
      prop:'doors', closeLabel:'Close the train doors', label:'From Jamie Ko’s fieldwork', title:'A meal across the border',
      text:'A Sheung Shui store manager lives in Fanling. About once a month she visits Shenzhen, mainly to eat.',
      action:'Read her account', href:'https://bobshenruililin.github.io/jamie-crossing-lives-site/#step-manager'
    }
  },
  stage: {
    title:'The Interview', duration:10.6, accent:'#ffd19e', backdrop:'#38202a', make:interview,
    lines:[[.4,'The duck asks for a writing sample.'],[3.2,'Bob answers with a tap dance.'],[7.1,'The statue gives him ten. The goat eats the CV.']],
    bridge:'My CV puts my public health research and fieldwork alongside my writing, including the 2026 City Literary Awards commendation for Temple of Cement.',
    credit:'Shen Ruililin · Global Health and Development, HKU',
    discovery:{
      prop:'statue', closeLabel:'Show the score', label:'City Literary Awards · 2026', title:'Temple of Cement',
      text:'New Poetry Recommended Award', action:'Find it on my CV',
      href:new URL('../../assets/Shen-Ruililin-CV.pdf#page=1',import.meta.url).href,
      image:new URL('../../docs/redesign/ideation/round3/frames/09.jpg',import.meta.url).href,
      alt:'Bob with his award at the 2026 City Literary Awards ceremony'
    }
  },
  gym: {
    title:'Training Montage', duration:8.7, accent:'#f7cb8b', backdrop:'#273042', make:gym,
    lines:[[.4,'Bob tries to move two lengths of chain.'],[2.5,'A paper crane shows him where to pull.'],[6.3,'The chains lift the curtain on a tiny stage.']],
    bridge:'The chains look like a test of strength. In Asterwind, our leadership game, they open onto a choice about what to say and whom to listen to.'
  },
  library: {
    title:'It’s Getting Hot In Here', duration:8.9, accent:'#f7d39d', backdrop:'#383022', make:library,
    lines:[[.3,'Sunlight moves across the library.'],[2.4,'The thermometer climbs.'],[5.45,'Bob fans himself with a book.']],
    bridge:'The play speeds up a hot day. In my research I matched eleven years of monthly temperatures to first cardiovascular hospital stays in Hong Kong.',
    discovery:{
      prop:'book', closeLabel:'Close the book', label:'From the study', title:'Eleven years, month by month',
      text:'I paired Hong Kong’s temperatures with first hospital stays from January 2013 through December 2023.',
      action:'Read the study design', href:'https://github.com/bobshenruililin/Laidlaw-Heat-Project#what-this-project-is-now',
      image:new URL('../../docs/redesign/ideation/round3/frames/screen/52.jpg',import.meta.url).href,
      alt:'Bob beside the Heat & Health research poster'
    }
  },
  reading: {
    title:'Storytime', duration:8.4, accent:'#fed1a0', backdrop:'#30213b', make:reading,
    lines:[[.5,'Bob opens a book. The goat leans in.'],[2.6,'The goat takes a bite of the page.'],[5.1,'The lamp lights two paths. One stays lit.']],
    bridge:'In our illustrated poster you can compare two synapses after the same pulse. Watch where glutamate clears and where it lingers.'
  },
  balcony: {
    title:'Gone With the Wind', duration:9.2, accent:'#f6d5a0', backdrop:'#213b30', make:balcony,
    lines:[[.4,'Bob falls asleep under a map.'],[2.1,'The wind makes off with it.'],[5.5,'The paper lands as a sheet full of tiny things to count.']],
    bridge:'A sheet full of marks deserves a closer look. Our field prototype estimates how many mosquitoes it sees in a photo and lets you correct the count.'
  },
  finish: {
    title:'The Last 100 Metres', duration:8.8, accent:'#ffe0a3', backdrop:'#233b4b', make:finish,
    lines:[[.3,'Bob runs for the tape.'],[2.9,'The tape bursts into a shower.'],[5.5,'One drop wears a knitted smile.']],
    bridge:'My race photo has a handmade heart. In Pocket Rain you follow Pip, crocheted by the DGS GX Club, into GX Foundation’s drinking-water project in Timor-Leste.'
  },
  cabin: {
    title:'Carry That Weight', duration:8.4, accent:'#ffd79d', backdrop:'#3a261f', make:cabin,
    lines:[[.4,'Bob brings a log to the hearth.'],[2.6,'The little fire catches.'],[4.7,'One flame opens into fifteen coloured rays.']],
    bridge:'The flame becomes the way through Carry’s portfolio. I built the interface so that each of fifteen coloured rays opens a piece of her art or photography.'
  },
  meditation: {
    title:'Enlightenment, Briefly', duration:9, accent:'#ffddab', backdrop:'#2b2244', make:meditation,
    lines:[[.45,'Bob sits under the banners.'],[2.4,'The room fills with light.'],[5.5,'The doors open onto a pixel cat and my first website.']],
    bridge:'An over-the-top portal to the first Bob’s Room. Inside, a little pixel world explains who I am through the things you choose to touch.'
  }
};
