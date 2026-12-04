// The word list of Syllable Smith: every word an original clue written for this
// game, split into the syllables the player forges it from. Tier 1 words have two
// syllables, tier 2 three, tier 3 four (or a tricky three). Decoy syllables for a
// round are drawn from the same tier, so the tray always looks plausible.
export const WORDS = [
  // ---- Tier 1: two syllables (rounds 1-3) ----
  { word: 'RAINBOW', clue: 'Colours arched across the sky after the rain', syllables: ['RAIN', 'BOW'], tier: 1 },
  { word: 'POPCORN', clue: 'It pops in a hot pan at the movies', syllables: ['POP', 'CORN'], tier: 1 },
  { word: 'MIDNIGHT', clue: 'When the clock strikes twelve at night', syllables: ['MID', 'NIGHT'], tier: 1 },
  { word: 'CUPCAKE', clue: 'A tiny cake baked in a paper cup', syllables: ['CUP', 'CAKE'], tier: 1 },
  { word: 'BACKPACK', clue: 'You carry your books to school in it', syllables: ['BACK', 'PACK'], tier: 1 },
  { word: 'PANCAKE', clue: 'A flat cake you flip in a pan', syllables: ['PAN', 'CAKE'], tier: 1 },
  { word: 'STARFISH', clue: 'A five-armed creature resting on the sea floor', syllables: ['STAR', 'FISH'], tier: 1 },
  { word: 'SEAHORSE', clue: 'A tiny horse-shaped fish that swims upright', syllables: ['SEA', 'HORSE'], tier: 1 },
  { word: 'SNOWFLAKE', clue: 'A six-sided crystal that falls in winter', syllables: ['SNOW', 'FLAKE'], tier: 1 },
  { word: 'MOONLIGHT', clue: 'The pale glow the moon lends the night', syllables: ['MOON', 'LIGHT'], tier: 1 },
  { word: 'GOLDFISH', clue: 'A small orange fish swimming in a bowl', syllables: ['GOLD', 'FISH'], tier: 1 },
  { word: 'DRAGON', clue: 'A fire-breathing beast of old tales', syllables: ['DRAG', 'ON'], tier: 1 },
  { word: 'CASTLE', clue: 'A stone fortress where kings once lived', syllables: ['CAS', 'TLE'], tier: 1 },
  { word: 'GARDEN', clue: 'Where flowers and vegetables grow', syllables: ['GAR', 'DEN'], tier: 1 },
  { word: 'WIZARD', clue: 'A wise one who casts spells', syllables: ['WIZ', 'ARD'], tier: 1 },
  { word: 'PIRATE', clue: 'A sea robber hunting buried treasure', syllables: ['PI', 'RATE'], tier: 1 },
  { word: 'COMPASS', clue: 'It always points north for travellers', syllables: ['COM', 'PASS'], tier: 1 },
  { word: 'LANTERN', clue: 'A lamp you carry through the dark', syllables: ['LAN', 'TERN'], tier: 1 },
  { word: 'ISLAND', clue: 'Land with water all around it', syllables: ['IS', 'LAND'], tier: 1 },
  { word: 'ROCKET', clue: 'It blasts off toward the stars', syllables: ['ROCK', 'ET'], tier: 1 },
  { word: 'TIGER', clue: 'A great striped cat of the jungle', syllables: ['TI', 'GER'], tier: 1 },
  { word: 'GUITAR', clue: 'Six strings you strum to make music', syllables: ['GUI', 'TAR'], tier: 1 },
  { word: 'KITTEN', clue: 'A baby cat, small and soft', syllables: ['KIT', 'TEN'], tier: 1 },
  { word: 'PUZZLE', clue: 'Pieces you fit together to make a picture', syllables: ['PUZ', 'ZLE'], tier: 1 },
  { word: 'DOLPHIN', clue: 'A clever sea mammal that leaps the waves', syllables: ['DOL', 'PHIN'], tier: 1 },
  { word: 'FOREST', clue: 'A land thick with trees', syllables: ['FOR', 'EST'], tier: 1 },
  { word: 'EAGLE', clue: 'A keen-eyed bird of prey', syllables: ['EA', 'GLE'], tier: 1 },
  { word: 'BALLOON', clue: 'It floats up when you fill it with air', syllables: ['BAL', 'LOON'], tier: 1 },
  { word: 'CANDLE', clue: 'Wax and a wick that lights the dark', syllables: ['CAN', 'DLE'], tier: 1 },
  { word: 'HARBOR', clue: 'Where ships rest safe from the sea', syllables: ['HAR', 'BOR'], tier: 1 },
  { word: 'JUNGLE', clue: 'A wild tangle of green, loud with life', syllables: ['JUN', 'GLE'], tier: 1 },
  { word: 'MEADOW', clue: 'A soft field of grass and wildflowers', syllables: ['MEAD', 'OW'], tier: 1 },
  { word: 'NINJA', clue: 'A silent warrior of the shadows', syllables: ['NIN', 'JA'], tier: 1 },
  { word: 'OCEAN', clue: 'The great salt water covering most of Earth', syllables: ['O', 'CEAN'], tier: 1 },
  { word: 'SAILBOAT', clue: 'A boat that rides on the wind', syllables: ['SAIL', 'BOAT'], tier: 1 },
  { word: 'WHISTLE', clue: 'You blow it to make a sharp, clear note', syllables: ['WHIS', 'TLE'], tier: 1 },
  { word: 'ZIPPER', clue: 'It closes your jacket tooth by tooth', syllables: ['ZIP', 'PER'], tier: 1 },
  { word: 'THUNDER', clue: "The sky's loud rumble after lightning", syllables: ['THUN', 'DER'], tier: 1 },
  { word: 'PENGUIN', clue: 'A flightless bird that waddles on ice', syllables: ['PEN', 'GUIN'], tier: 1 },
  { word: 'SANDWICH', clue: 'Bread with a filling tucked inside', syllables: ['SAND', 'WICH'], tier: 1 },
  { word: 'FIREWORK', clue: 'It bursts in coloured sparks in the night sky', syllables: ['FIRE', 'WORK'], tier: 1 },
  { word: 'LIGHTHOUSE', clue: 'Its beam guides ships home in the dark', syllables: ['LIGHT', 'HOUSE'], tier: 1 },
  { word: 'TREASURE', clue: 'Gold and jewels buried or hidden away', syllables: ['TREAS', 'URE'], tier: 1 },
  { word: 'VAMPIRE', clue: 'A creature of the night that fears sunlight', syllables: ['VAM', 'PIRE'], tier: 1 },
  { word: 'AIRPLANE', clue: 'A machine with wings that flies people', syllables: ['AIR', 'PLANE'], tier: 1 },
  { word: 'EARTHQUAKE', clue: 'When the ground shakes under your feet', syllables: ['EARTH', 'QUAKE'], tier: 1 },
  { word: 'FRIENDSHIP', clue: 'The warm bond between true friends', syllables: ['FRIEND', 'SHIP'], tier: 1 },
  { word: 'KEYBOARD', clue: 'Its keys let you type and play music', syllables: ['KEY', 'BOARD'], tier: 1 },
  { word: 'MOUNTAIN', clue: 'A great peak that touches the clouds', syllables: ['MOUN', 'TAIN'], tier: 1 },
  { word: 'NOTEBOOK', clue: 'Paper pages bound for your writing', syllables: ['NOTE', 'BOOK'], tier: 1 },
  // ---- Tier 2: three syllables (rounds 4-7) ----
  { word: 'BUTTERFLY', clue: 'A winged insect that was once a caterpillar', syllables: ['BUT', 'TER', 'FLY'], tier: 2 },
  { word: 'WATERFALL', clue: 'A river that tumbles off a cliff', syllables: ['WA', 'TER', 'FALL'], tier: 2 },
  { word: 'LIBRARY', clue: 'A quiet building full of books you can borrow', syllables: ['LI', 'BRA', 'RY'], tier: 2 },
  { word: 'VOLCANO', clue: 'A mountain that can erupt with fire', syllables: ['VOL', 'CA', 'NO'], tier: 2 },
  { word: 'ELEPHANT', clue: 'The largest land animal, with a trunk', syllables: ['EL', 'E', 'PHANT'], tier: 2 },
  { word: 'DINOSAUR', clue: 'A giant lizard of long ago', syllables: ['DI', 'NO', 'SAUR'], tier: 2 },
  { word: 'CHOCOLATE', clue: 'A sweet brown treat made from cocoa', syllables: ['CHOC', 'O', 'LATE'], tier: 2 },
  { word: 'ADVENTURE', clue: 'A bold journey into the unknown', syllables: ['AD', 'VEN', 'TURE'], tier: 2 },
  { word: 'MYSTERY', clue: 'A puzzle no one has solved yet', syllables: ['MYS', 'TER', 'Y'], tier: 2 },
  { word: 'OCTOPUS', clue: 'An eight-armed creature of the deep', syllables: ['OC', 'TO', 'PUS'], tier: 2 },
  { word: 'GIRAFFE', clue: 'The tallest animal, with a neck like a tower', syllables: ['GI', 'RAFFE'], tier: 2 },
  { word: 'KANGAROO', clue: 'It hops across Australia with a pouch', syllables: ['KAN', 'GA', 'ROO'], tier: 2 },
  { word: 'TELESCOPE', clue: 'It brings far stars close to your eye', syllables: ['TEL', 'E', 'SCOPE'], tier: 2 },
  { word: 'UMBRELLA', clue: 'It keeps the rain off your head', syllables: ['UM', 'BREL', 'LA'], tier: 2 },
  { word: 'BICYCLE', clue: 'Two wheels and pedals you ride', syllables: ['BI', 'CY', 'CLE'], tier: 2 },
  { word: 'ASTRONAUT', clue: 'One who travels beyond Earth', syllables: ['AS', 'TRO', 'NAUT'], tier: 2 },
  { word: 'STRAWBERRY', clue: 'A small red berry with its seeds outside', syllables: ['STRAW', 'BER', 'RY'], tier: 2 },
  { word: 'RASPBERRY', clue: 'A soft red berry that grows on canes', syllables: ['RASP', 'BER', 'RY'], tier: 2 },
  { word: 'HAMBURGER', clue: 'A grilled patty tucked in a bun', syllables: ['HAM', 'BUR', 'GER'], tier: 2 },
  { word: 'JELLYFISH', clue: 'A soft, stinging creature drifting in the sea', syllables: ['JEL', 'LY', 'FISH'], tier: 2 },
  { word: 'LEMONADE', clue: 'A sour-sweet drink made from lemons', syllables: ['LEM', 'ON', 'ADE'], tier: 2 },
  { word: 'TORNADO', clue: 'A spinning funnel of wind and dust', syllables: ['TOR', 'NA', 'DO'], tier: 2 },
  { word: 'UNICORN', clue: 'A horse of legend with a single horn', syllables: ['U', 'NI', 'CORN'], tier: 2 },
  { word: 'XYLOPHONE', clue: 'Wooden bars you tap to ring a tune', syllables: ['XY', 'LO', 'PHONE'], tier: 2 },
  { word: 'YESTERDAY', clue: 'The day that has just gone by', syllables: ['YES', 'TER', 'DAY'], tier: 2 },
  { word: 'CROCODILE', clue: 'An armoured river hunter with great jaws', syllables: ['CROC', 'O', 'DILE'], tier: 2 },
  { word: 'VIOLIN', clue: 'Four strings played with a bow', syllables: ['VI', 'O', 'LIN'], tier: 2 },
  // ---- Tier 3: four syllables, a few tricky three (rounds 8-10) ----
  { word: 'HELICOPTER', clue: 'It flies with spinning blades overhead', syllables: ['HEL', 'I', 'COP', 'TER'], tier: 3 },
  { word: 'WATERMELON', clue: 'A big green fruit, red and juicy inside', syllables: ['WA', 'TER', 'MEL', 'ON'], tier: 3 },
  { word: 'CINDERELLA', clue: 'A girl in rags who danced at the ball', syllables: ['CIN', 'DER', 'EL', 'LA'], tier: 3 },
  { word: 'BUTTERSCOTCH', clue: 'A golden, buttery sweet you suck slowly', syllables: ['BUT', 'TER', 'SCOTCH'], tier: 3 },
  { word: 'KALEIDOSCOPE', clue: 'A tube of mirrors that turns light into patterns', syllables: ['KA', 'LEI', 'DO', 'SCOPE'], tier: 3 },
  { word: 'CUCUMBER', clue: 'A long green vegetable, cool and crisp', syllables: ['CU', 'CUM', 'BER'], tier: 3 },
  { word: 'ALLIGATOR', clue: 'A great scaled reptile of the swamps', syllables: ['AL', 'LI', 'GA', 'TOR'], tier: 3 },
  { word: 'MARSHMALLOW', clue: 'A soft white sweet you toast over fire', syllables: ['MARSH', 'MAL', 'LOW'], tier: 3 },
  { word: 'RHINOCEROS', clue: 'A horned giant that charges through the grass', syllables: ['RHI', 'NO', 'CER', 'OS'], tier: 3 },
  { word: 'CHRYSANTHEMUM', clue: 'A round autumn flower with a hundred petals', syllables: ['CHRY', 'SAN', 'THE', 'MUM'], tier: 3 },
];

/** Words of one tier, in list order. */
export function wordsOfTier(tier) {
  return WORDS.filter((entry) => entry.tier === tier);
}

/** Two decoy syllables for a round: syllables from other words of the same tier, never one of the answer's own. */
export function decoySyllables(answer, tier, random) {
  const pool = [];
  for (const entry of wordsOfTier(tier)) {
    if (entry.word === answer.word) continue;
    for (const part of entry.syllables) {
      if (!answer.syllables.includes(part) && !pool.includes(part)) pool.push(part);
    }
  }
  const decoys = [];
  while (decoys.length < 2 && pool.length > 0) {
    const pick = pool.splice(Math.floor(random() * pool.length), 1)[0];
    decoys.push(pick);
  }
  return decoys;
}
