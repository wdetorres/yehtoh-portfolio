export type Still = {
  id: string;
  alt: string;
};

const portraits: Still[] = [
  { id: "pinatubo", alt: "A dirt road through golden grassland near Mount Pinatubo" },
  { id: "fashion-week", alt: "Side light on a blond model at SM Fashion Week" },
  { id: "blue-shirt", alt: "A model in a blue shirt beneath a tree" },
  { id: "trail", alt: "A hiker facing the camera on the Pinatubo trail" },
];

const landscapes: Still[] = [
  { id: "yambo", alt: "Two men under a thatched roof at the edge of Lake Yambo" },
  { id: "frangipani", alt: "White frangipani flowers against deep green leaves" },
  { id: "crossing", alt: "Three people waiting to cross a city street at night" },
  { id: "trattoria", alt: "A warm red restaurant wall with a Buon Appetito sign" },
];

export const featured = [
  ...portraits.map((still) => ({ ...still, portrait: true })),
  ...landscapes.map((still) => ({ ...still, portrait: false })),
];

export const stills: Still[] = [
  ...featured,
  { id: "staircase", alt: "A woman in a gold skirt on a sunlit staircase" },
  { id: "fountain", alt: "A fountain framed by foliage and a red brick arch" },
  { id: "balcony", alt: "A woman looking out from an ornate brick balcony" },
  { id: "studio", alt: "Two models in red and white against a pale studio background" },
  { id: "reflection", alt: "A portrait reflected in a curved brass surface" },
  { id: "car", alt: "A man in a dark jacket sitting beside a car" },
  { id: "party", alt: "A group of five people dressed in black at an event" },
  { id: "mirror", alt: "Guests looking into a pink-framed mirror" },
  { id: "friends", alt: "Three guests posing together at a reception" },
  { id: "perfume", alt: "A woman testing a fragrance on a paper strip" },
];
