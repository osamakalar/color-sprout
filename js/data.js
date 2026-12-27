/**
 * Color Sprout — Curriculum data, mixing recipes, and achievement badges.
 */
window.COLOR_SPROUT_DATA = (function () {
  const COLORS = [
    {
      id: 'red',
      name: 'Red',
      hex: '#E63946',
      textHex: '#FFFFFF',
      group: 'core',
      fact: 'Red is bright and warm—just like a crunchy apple or a friendly ladybug!',
      examples: [
        { id: 'apple', label: 'Apple', phrase: 'A red apple!' },
        { id: 'strawberry', label: 'Strawberry', phrase: 'A red strawberry!' },
        { id: 'ladybug', label: 'Ladybug', phrase: 'A red ladybug!' },
      ],
    },
    {
      id: 'blue',
      name: 'Blue',
      hex: '#2563EB',
      textHex: '#FFFFFF',
      group: 'core',
      fact: 'Look up at the sunny sky or down at the ocean—blue is calm and cool!',
      examples: [
        { id: 'whale', label: 'Whale', phrase: 'A blue whale!' },
        { id: 'blueberry', label: 'Blueberry', phrase: 'A blue blueberry!' },
        { id: 'umbrella', label: 'Umbrella', phrase: 'A blue umbrella!' },
      ],
    },
    {
      id: 'yellow',
      name: 'Yellow',
      hex: '#FACC15',
      textHex: '#3A2B00',
      group: 'core',
      fact: 'Yellow shines like sunshine and makes people smile!',
      examples: [
        { id: 'sun', label: 'Sun', phrase: 'A yellow sun!' },
        { id: 'banana', label: 'Banana', phrase: 'A yellow banana!' },
        { id: 'duck', label: 'Duckling', phrase: 'A yellow duckling!' },
      ],
    },
    {
      id: 'green',
      name: 'Green',
      hex: '#22A861',
      textHex: '#FFFFFF',
      group: 'core',
      fact: 'Trees, grass, and bouncy frogs love wearing green!',
      examples: [
        { id: 'frog', label: 'Frog', phrase: 'A green frog!' },
        { id: 'leaf', label: 'Leaf', phrase: 'A green leaf!' },
        { id: 'broccoli', label: 'Broccoli', phrase: 'Green broccoli!' },
      ],
    },
    {
      id: 'orange',
      name: 'Orange',
      hex: '#F97316',
      textHex: '#FFFFFF',
      group: 'core',
      fact: 'Orange is a happy mix of red and yellow—like pumpkins in autumn!',
      examples: [
        { id: 'carrot', label: 'Carrot', phrase: 'An orange carrot!' },
        { id: 'pumpkin', label: 'Pumpkin', phrase: 'An orange pumpkin!' },
        { id: 'orange-fruit', label: 'Orange', phrase: 'A juicy orange!' },
      ],
    },
    {
      id: 'purple',
      name: 'Purple',
      hex: '#8B5CF6',
      textHex: '#FFFFFF',
      group: 'core',
      fact: 'When red and blue dance together, they magically make purple!',
      examples: [
        { id: 'grapes', label: 'Grapes', phrase: 'Purple grapes!' },
        { id: 'eggplant', label: 'Eggplant', phrase: 'A purple eggplant!' },
        { id: 'butterfly', label: 'Butterfly', phrase: 'A purple butterfly!' },
      ],
    },
    {
      id: 'pink',
      name: 'Pink',
      hex: '#F472B6',
      textHex: '#4A0E2E',
      group: 'extra',
      fact: 'Pink is made by softening bright red with a splash of white!',
      examples: [
        { id: 'flamingo', label: 'Flamingo', phrase: 'A pink flamingo!' },
        { id: 'flower', label: 'Flower', phrase: 'A pink flower!' },
        { id: 'donut', label: 'Donut', phrase: 'A pink donut!' },
      ],
    },
    {
      id: 'brown',
      name: 'Brown',
      hex: '#8B5A2B',
      textHex: '#FFFFFF',
      group: 'extra',
      fact: 'Tree trunks, cozy teddy bears, and yummy cookies are brown!',
      examples: [
        { id: 'bear', label: 'Bear', phrase: 'A brown bear!' },
        { id: 'acorn', label: 'Acorn', phrase: 'A brown acorn!' },
        { id: 'cookie', label: 'Cookie', phrase: 'A brown cookie!' },
      ],
    },
    {
      id: 'black',
      name: 'Black',
      hex: '#2B2B30',
      textHex: '#FFFFFF',
      group: 'extra',
      fact: 'Black is as deep as the starry night sky or a cozy tuxedo penguin!',
      examples: [
        { id: 'cat', label: 'Cat', phrase: 'A black cat!' },
        { id: 'penguin', label: 'Penguin', phrase: 'A black penguin!' },
        { id: 'bat', label: 'Bat', phrase: 'A black bat!' },
      ],
    },
    {
      id: 'white',
      name: 'White',
      hex: '#FFFFFF',
      textHex: '#2D2520',
      isWhite: true,
      group: 'extra',
      fact: 'Fluffy clouds, winter snow, and soft sheep wool are crisp and white!',
      examples: [
        { id: 'cloud', label: 'Cloud', phrase: 'A white cloud!' },
        { id: 'snowman', label: 'Snowman', phrase: 'A white snowman!' },
        { id: 'sheep', label: 'Sheep', phrase: 'A white sheep!' },
      ],
    },
    {
      id: 'gray',
      name: 'Gray',
      hex: '#94A3B8',
      textHex: '#1E293B',
      group: 'extra',
      fact: 'Mix black and white together and you discover gentle gray!',
      examples: [
        { id: 'elephant', label: 'Elephant', phrase: 'A gray elephant!' },
        { id: 'moon', label: 'Moon', phrase: 'A gray moon!' },
        { id: 'koala', label: 'Koala', phrase: 'A gray koala!' },
      ],
    },
    {
      id: 'teal',
      name: 'Teal',
      hex: '#14B8A6',
      textHex: '#063B35',
      group: 'extra',
      fact: 'Teal blends green and blue together, just like sparkling sea water!',
      examples: [
        { id: 'turtle', label: 'Turtle', phrase: 'A teal turtle!' },
        { id: 'feather', label: 'Feather', phrase: 'A teal feather!' },
        { id: 'gem', label: 'Gemstone', phrase: 'A teal gemstone!' },
      ],
    },
  ];

  const MIX_JARS = [
    { id: 'red', name: 'Red', hex: '#E63946', textHex: '#FFFFFF' },
    { id: 'yellow', name: 'Yellow', hex: '#FACC15', textHex: '#3A2B00' },
    { id: 'blue', name: 'Blue', hex: '#2563EB', textHex: '#FFFFFF' },
    { id: 'green', name: 'Green', hex: '#22A861', textHex: '#FFFFFF' },
    { id: 'white', name: 'White', hex: '#FFFFFF', textHex: '#2D2520', isWhite: true },
    { id: 'black', name: 'Black', hex: '#2B2B30', textHex: '#FFFFFF' },
  ];

  const MIX_RECIPES = [
    { key: 'red+yellow', a: 'red', b: 'yellow', name: 'Orange', hex: '#F97316', textHex: '#FFFFFF' },
    { key: 'blue+yellow', a: 'yellow', b: 'blue', name: 'Green', hex: '#22A861', textHex: '#FFFFFF' },
    { key: 'blue+red', a: 'red', b: 'blue', name: 'Purple', hex: '#8B5CF6', textHex: '#FFFFFF' },
    { key: 'red+white', a: 'red', b: 'white', name: 'Pink', hex: '#F472B6', textHex: '#4A0E2E' },
    { key: 'blue+white', a: 'blue', b: 'white', name: 'Sky Blue', hex: '#7DD3FC', textHex: '#0C4A6E' },
    { key: 'black+white', a: 'black', b: 'white', name: 'Gray', hex: '#94A3B8', textHex: '#1E293B' },
    { key: 'green+yellow', a: 'yellow', b: 'green', name: 'Lime', hex: '#A3E635', textHex: '#2E4704' },
    { key: 'blue+green', a: 'blue', b: 'green', name: 'Teal', hex: '#14B8A6', textHex: '#063B35' },
    { key: 'green+red', a: 'red', b: 'green', name: 'Brown', hex: '#8B5A2B', textHex: '#FFFFFF' },
  ];

  const BADGES = [
    {
      id: 'first-splash',
      title: 'First Splash',
      desc: 'Explore your first color card',
      check: (p) => p.explored.length >= 1,
    },
    {
      id: 'core-explorer',
      title: 'Rainbow Friend',
      desc: 'Explore all 6 core colors',
      check: (p) => ['red', 'blue', 'yellow', 'green', 'orange', 'purple'].every((id) => p.explored.includes(id)),
    },
    {
      id: 'all-explorer',
      title: 'Color Master',
      desc: 'Explore all 12 colors',
      check: (p) => p.explored.length >= 12,
    },
    {
      id: 'quiz-detective',
      title: 'Sharp Eyes',
      desc: 'Get 5 right in Find It',
      check: (p) => p.quizCorrect >= 5,
    },
    {
      id: 'mix-scientist',
      title: 'Mix Wizard',
      desc: 'Discover 5 color mixes',
      check: (p) => p.mixes.length >= 5,
    },
    {
      id: 'super-sorter',
      title: 'Super Sorter',
      desc: 'Finish 2 sorting rounds',
      check: (p) => p.sortRounds >= 2,
    },
  ];

  function getRecipe(id1, id2) {
    if (id1 === id2) return null;
    const key = [id1, id2].sort().join('+');
    return MIX_RECIPES.find((r) => r.key === key) || null;
  }

  return {
    COLORS,
    MIX_JARS,
    MIX_RECIPES,
    BADGES,
    getRecipe,
  };
})();
