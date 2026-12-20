// Positions are percentages of the uncropped frame, measured from the top left.
export type Sample = { hex: string; x: number; y: number };

export type Still = {
  title: string;
  note: string;
  portrait: boolean;
  id: string;
  alt: string;
  palette: [Sample, Sample, Sample, Sample, Sample];
};

type Portrait = Still & { portrait: true };
type Landscape = Still & { portrait: false };

export const featuredRows: [
  [Portrait, Portrait, Landscape, Landscape],
  [Landscape, Landscape, Portrait, Portrait],
] = [
  [
    {
      id: "pinatubo",
      title: "Mount Pinatubo",
      note: "Gold grass meets a cool, hazy ridgeline. Even the clouds hold a little warmth.",
      portrait: true,
      palette: [
        { hex: "#4e4030", x: 74, y: 92 },
        { hex: "#836d19", x: 38, y: 60 },
        { hex: "#6c6f67", x: 26, y: 46 },
        { hex: "#babeb3", x: 35, y: 32 },
        { hex: "#e2ddc8", x: 78, y: 39 },
      ],
      alt: "A dirt road through golden grassland near Mount Pinatubo",
    },
    {
      id: "fashion-week",
      title: "SM Fashion Week",
      note: "Cool gray sets off peach tones in the skin and jacket. White light traces the hair.",
      portrait: true,
      palette: [
        { hex: "#221918", x: 7, y: 91 },
        { hex: "#48514e", x: 64, y: 41 },
        { hex: "#b38069", x: 54, y: 31 },
        { hex: "#bca28f", x: 69, y: 56 },
        { hex: "#d0d5cf", x: 27, y: 17 },
      ],
      alt: "Side light on a blond model at SM Fashion Week",
    },
    {
      id: "yambo",
      title: "Lake Yambo",
      note: "The white shirt picks up the blue-green cast of the forest and lake.",
      portrait: false,
      palette: [
        { hex: "#070b0f", x: 54, y: 30 },
        { hex: "#1b363d", x: 80, y: 38 },
        { hex: "#838788", x: 80, y: 87 },
        { hex: "#b5c0c1", x: 52, y: 71 },
        { hex: "#cad3d2", x: 39, y: 11 },
      ],
      alt: "Two men under a thatched roof at the edge of Lake Yambo",
    },
    {
      id: "frangipani",
      title: "Frangipani",
      note: "Pale pink edges soften the white petals against the dark green leaves.",
      portrait: false,
      palette: [
        { hex: "#1c3017", x: 24, y: 24 },
        { hex: "#4b5a43", x: 80, y: 91 },
        { hex: "#828270", x: 69, y: 31 },
        { hex: "#cba6a7", x: 41.9, y: 20.4 },
        { hex: "#d3d4cf", x: 39, y: 45 },
      ],
      alt: "White frangipani flowers against deep green leaves",
    },
  ],
  [
    {
      id: "crossing",
      title: "Night crossing",
      note: "Blue light pools on the asphalt. A pinprick of red marks the crossing.",
      portrait: false,
      palette: [
        { hex: "#000201", x: 49, y: 51 },
        { hex: "#091619", x: 63, y: 54 },
        { hex: "#464f53", x: 15, y: 82 },
        { hex: "#b96143", x: 52.5, y: 25.9 },
        { hex: "#84a5b5", x: 30, y: 51.7 },
      ],
      alt: "Three people waiting to cross a city street at night",
    },
    {
      id: "trattoria",
      title: "Buon Appetito",
      note: "Olive green cuts across the brick red and honey tones of the café wall.",
      portrait: false,
      palette: [
        { hex: "#1f120b", x: 80, y: 8 },
        { hex: "#511d0d", x: 37, y: 39 },
        { hex: "#313a20", x: 64, y: 84 },
        { hex: "#a1783d", x: 43, y: 72 },
        { hex: "#928776", x: 20, y: 41 },
      ],
      alt: "A warm red restaurant wall with a Buon Appetito sign",
    },
    {
      id: "blue-shirt",
      title: "Powder blue",
      note: "The dusty brown wall makes the shirt look cooler and the trousers brighter.",
      portrait: true,
      palette: [
        { hex: "#29262c", x: 20, y: 23 },
        { hex: "#5d5452", x: 47, y: 16 },
        { hex: "#516b80", x: 40, y: 54 },
        { hex: "#aa8377", x: 48, y: 38 },
        { hex: "#d6d8d9", x: 50, y: 71 },
      ],
      alt: "A model in a blue shirt beneath a tree",
    },
    {
      id: "trail",
      title: "On the trail",
      note: "Sunlight draws the same warmth from the hiker’s cheek and ochre shirt.",
      portrait: true,
      palette: [
        { hex: "#261d1d", x: 34, y: 48 },
        { hex: "#4b7889", x: 29, y: 11 },
        { hex: "#ba6e3a", x: 65, y: 83 },
        { hex: "#c27d54", x: 53, y: 59 },
        { hex: "#e7d3b1", x: 53, y: 85 },
      ],
      alt: "A hiker facing the camera on the Pinatubo trail",
    },
  ],
];

export const stills: Still[] = [
  ...featuredRows.flat(),
  {
    id: "staircase",
    title: "Sunlit steps",
    note: "The gold of the skirt spills into the stone and the yellow-green leaves.",
    portrait: true,
    palette: [
      { hex: "#302217", x: 81, y: 55 },
      { hex: "#9c5b21", x: 48, y: 55 },
      { hex: "#5c7f36", x: 29, y: 20 },
      { hex: "#cfbd95", x: 52, y: 9 },
      { hex: "#e9eac3", x: 10, y: 26 },
    ],
    alt: "A woman in a gold skirt on a sunlit staircase",
  },
  {
    id: "fountain",
    title: "Courtyard",
    note: "Turquoise glaze bridges the red brick and the deep greens of the courtyard.",
    portrait: true,
    palette: [
      { hex: "#151b1e", x: 80, y: 31 },
      { hex: "#934e35", x: 67, y: 31.7 },
      { hex: "#387364", x: 35.8, y: 78.3 },
      { hex: "#cabdb8", x: 22, y: 30 },
      { hex: "#ebdfd6", x: 14, y: 77 },
    ],
    alt: "A fountain framed by foliage and a red brick arch",
  },
  {
    id: "balcony",
    title: "Balcony",
    note: "Terracotta and dark green frame a patch of pure white at the balcony door.",
    portrait: true,
    palette: [
      { hex: "#0c1015", x: 61, y: 40 },
      { hex: "#254636", x: 8.4, y: 32.4 },
      { hex: "#7e5a54", x: 74, y: 61 },
      { hex: "#b09789", x: 18, y: 25 },
      { hex: "#d4d3cd", x: 55, y: 52 },
    ],
    alt: "A woman looking out from an ornate brick balcony",
  },
  {
    id: "studio",
    title: "Studio red",
    note: "Scarlet sequins catch the eye against cool whites and glossy blacks.",
    portrait: false,
    palette: [
      { hex: "#11181a", x: 75, y: 29 },
      { hex: "#930911", x: 8.4, y: 88.2 },
      { hex: "#776361", x: 32, y: 41 },
      { hex: "#aa8c80", x: 63, y: 30 },
      { hex: "#e3e3e3", x: 70, y: 67 },
    ],
    alt: "Two models in red and white against a pale studio background",
  },
  {
    id: "reflection",
    title: "Brass reflection",
    note: "Dark bronze fades to pale gold in a ring of light around the face.",
    portrait: true,
    palette: [
      { hex: "#25221a", x: 33, y: 67 },
      { hex: "#583e2b", x: 73, y: 58 },
      { hex: "#8b7a64", x: 30, y: 44 },
      { hex: "#c2af96", x: 92, y: 66 },
      { hex: "#ece9df", x: 78, y: 43 },
    ],
    alt: "A portrait reflected in a curved brass surface",
  },
  {
    id: "car",
    title: "Off duty",
    note: "The ivory collar stands out against the jacket and echoes the stripes on the car.",
    portrait: true,
    palette: [
      { hex: "#080d0c", x: 65, y: 15 },
      { hex: "#642312", x: 28.8, y: 55.5 },
      { hex: "#927969", x: 7, y: 59 },
      { hex: "#bba38b", x: 89, y: 84 },
      { hex: "#e2ddd1", x: 77, y: 48 },
    ],
    alt: "A man in a dark jacket sitting beside a car",
  },
  {
    id: "party",
    title: "Window light",
    note: "Blue shadows separate dark jackets from warm faces in the window light.",
    portrait: false,
    palette: [
      { hex: "#0e1417", x: 50, y: 62 },
      { hex: "#986d52", x: 39, y: 40 },
      { hex: "#968e6f", x: 73, y: 44 },
      { hex: "#afc9b7", x: 10, y: 16 },
      { hex: "#edf3ea", x: 36, y: 11 },
    ],
    alt: "A group of five people dressed in black at an event",
  },
  {
    id: "mirror",
    title: "In the mirror",
    note: "A streak of pink runs down the mirror and turns up again in the pen.",
    portrait: false,
    palette: [
      { hex: "#231e1d", x: 60, y: 65 },
      { hex: "#523f35", x: 34, y: 46 },
      { hex: "#8f4162", x: 92, y: 21 },
      { hex: "#857e7c", x: 16, y: 64 },
      { hex: "#b0a99c", x: 71, y: 83 },
    ],
    alt: "Guests looking into a pink-framed mirror",
  },
  {
    id: "friends",
    title: "The reception",
    note: "The blue shirt breaks up the warm shades of ivory on either side.",
    portrait: false,
    palette: [
      { hex: "#1a1d1c", x: 31, y: 59 },
      { hex: "#665347", x: 55, y: 34 },
      { hex: "#767e85", x: 47, y: 61 },
      { hex: "#b7ae9d", x: 20, y: 36 },
      { hex: "#eee2d6", x: 92, y: 79 },
    ],
    alt: "Three guests posing together at a reception",
  },
  {
    id: "perfume",
    title: "Fragrance",
    note: "Against deep navy, a flash of gold draws the eye along the perfume strip.",
    portrait: false,
    palette: [
      { hex: "#0d1316", x: 43, y: 63 },
      { hex: "#473023", x: 28, y: 55 },
      { hex: "#825d43", x: 70, y: 83 },
      { hex: "#ac8559", x: 23, y: 76 },
      { hex: "#e4c86d", x: 75.1, y: 55.3 },
    ],
    alt: "A woman testing a fragrance on a paper strip",
  },
];
