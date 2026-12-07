export const MISSION_FILTERS = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Completed" },
  { id: "upcoming", label: "Upcoming" }
];

export const MISSIONS = [
  {
    id: "sputnik",
    year: 1957,
    name: "Sputnik 1",
    agency: "USSR",
    status: "completed",
    target: "Earth orbit",
    summary: "The first artificial satellite, beginning the Space Age.",
    details:
      "A polished 58 cm sphere with four antennas, Sputnik 1 orbited for three months and broadcast radio beeps heard around the world."
  },
  {
    id: "apollo11",
    year: 1969,
    name: "Apollo 11",
    agency: "NASA",
    status: "completed",
    target: "The Moon",
    summary: "Humans walk on another world for the first time.",
    details:
      "Neil Armstrong and Buzz Aldrin spent about 21 hours on the lunar surface while Michael Collins orbited above, returning 21.5 kg of samples."
  },
  {
    id: "voyager",
    year: 1977,
    name: "Voyager 1 & 2",
    agency: "NASA",
    status: "active",
    target: "Interstellar space",
    summary: "The most distant human-made objects, still transmitting.",
    details:
      "Together they toured the four giant planets. Voyager 1 entered interstellar space in 2012 and carries the Golden Record, a message for any who find it."
  },
  {
    id: "hubble",
    year: 1990,
    name: "Hubble Space Telescope",
    agency: "NASA / ESA",
    status: "active",
    target: "Low Earth orbit",
    summary: "Three decades of deep-field images that reshaped cosmology.",
    details:
      "Hubble helped pin down the age of the universe at about 13.8 billion years and revealed that cosmic expansion is accelerating."
  },
  {
    id: "cassini",
    year: 1997,
    name: "Cassini–Huygens",
    agency: "NASA / ESA / ASI",
    status: "completed",
    target: "Saturn",
    summary: "Thirteen years at Saturn, landing a probe on Titan.",
    details:
      "Cassini discovered water plumes erupting from Enceladus, hinting at a subsurface ocean, before a planned plunge into Saturn in 2017."
  },
  {
    id: "curiosity",
    year: 2012,
    name: "Curiosity & Perseverance",
    agency: "NASA",
    status: "active",
    target: "Mars",
    summary: "Rovers searching Mars for signs of ancient life.",
    details:
      "Curiosity confirmed Gale Crater once held a habitable lake. Perseverance is caching samples in Jezero Crater for eventual return to Earth."
  },
  {
    id: "newhorizons",
    year: 2015,
    name: "New Horizons",
    agency: "NASA",
    status: "active",
    target: "Pluto & Kuiper Belt",
    summary: "The first close look at Pluto and its heart-shaped plain.",
    details:
      "After a nine-year journey, New Horizons revealed Pluto's nitrogen glaciers and mountains of water ice, then flew past Arrokoth in 2019."
  },
  {
    id: "jwst",
    year: 2021,
    name: "James Webb Space Telescope",
    agency: "NASA / ESA / CSA",
    status: "active",
    target: "Sun–Earth L2",
    summary: "The largest infrared observatory ever flown.",
    details:
      "Its 6.5 m gold-coated mirror sees the earliest galaxies and analyses the atmospheres of distant exoplanets."
  },
  {
    id: "artemis",
    year: 2026,
    name: "Artemis Programme",
    agency: "NASA & partners",
    status: "upcoming",
    target: "The Moon",
    summary: "Returning humans to the Moon and building a sustained presence.",
    details:
      "Artemis aims to land the first woman and first person of colour on the Moon and establish a base camp near the south pole as a stepping stone to Mars."
  },
  {
    id: "europa",
    year: 2030,
    name: "Europa Clipper",
    agency: "NASA",
    status: "upcoming",
    target: "Jupiter / Europa",
    summary: "Investigating whether Europa's hidden ocean could support life.",
    details:
      "Launched in 2024, the spacecraft will make dozens of close flybys of the icy moon, probing the thickness of its shell and the chemistry of its ocean."
  }
];

export const SPACECRAFT = [
  { name: "Saturn V", role: "Heavy-lift rocket", stat: "111 m tall", year: 1967 },
  { name: "Space Shuttle", role: "Reusable orbiter", stat: "135 flights", year: 1981 },
  { name: "Falcon 9", role: "Reusable booster", stat: "Landing since 2015", year: 2010 },
  { name: "Starship", role: "Fully reusable system", stat: "121 m stacked", year: 2023 }
];

export const DISCOVERIES = [
  { value: 5800, suffix: "+", label: "Confirmed exoplanets" },
  { value: 13.8, suffix: " Gyr", label: "Age of the universe", decimals: 1 },
  { value: 4, suffix: "M ☉", label: "Mass of Sgr A*" },
  { value: 12, suffix: "", label: "Humans on the Moon" }
];
