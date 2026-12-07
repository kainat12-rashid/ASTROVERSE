// Scene units are scaled for readability, not true to scale.
export const SUN = {
  id: "sun",
  name: "The Sun",
  type: "G-type Main-Sequence Star",
  radius: 3.2,
  color: "#ffb347",
  facts: {
    Diameter: "1,392,700 km",
    "Surface temp": "5,500 °C",
    Age: "4.6 billion years",
    Mass: "333,000 × Earth"
  },
  description:
    "The Sun holds 99.86% of the solar system's mass. Every second it fuses about 600 million tonnes of hydrogen into helium, and the light leaving its surface takes just over 8 minutes to reach Earth."
};

// Real surface maps (NASA/JPL-derived equirectangular maps, 2048×1024),
// stored locally in /public/images/planets.
// `tilt` = axial tilt in degrees, `spin` = visual rotation rate (rad/s,
// negative = retrograde). Spin rates are exaggerated for visibility.
const TEX = "/images/planets/";
export const PLANET_VISUALS = {
  sun: { map: `${TEX}2k_sun.jpg`, tilt: 7, spin: 0.05 },
  mercury: { map: `${TEX}2k_mercury.jpg`, tilt: 0, spin: 0.08 },
  venus: { map: `${TEX}2k_venus_atmosphere.jpg`, tilt: 177, spin: 0.04 },
  earth: { map: `${TEX}2k_earth_daymap.jpg`, tilt: 23.4, spin: 0.5 },
  mars: { map: `${TEX}2k_mars.jpg`, tilt: 25.2, spin: 0.48 },
  jupiter: { map: `${TEX}2k_jupiter.jpg`, tilt: 3.1, spin: 1.0 },
  saturn: { map: `${TEX}2k_saturn.jpg`, tilt: 26.7, spin: 0.9, ringMap: `${TEX}2k_saturn_ring_alpha.png` },
  uranus: { map: `${TEX}2k_uranus.jpg`, tilt: 97.8, spin: 0.6 },
  neptune: { map: `${TEX}2k_neptune.jpg`, tilt: 28.3, spin: 0.7 }
};

export const ALL_TEXTURE_URLS = [
  ...new Set(
    Object.values(PLANET_VISUALS).flatMap((v) => [v.map, v.ringMap].filter(Boolean))
  )
];

export const PLANETS = [
  {
    id: "mercury",
    name: "Mercury",
    type: "Terrestrial Planet",
    radius: 0.35,
    distance: 6,
    speed: 0.9,
    color: "#a89f94",
    accent: "#6f675e",
    facts: {
      Diameter: "4,879 km",
      "Day length": "58.6 Earth days",
      Year: "88 Earth days",
      Moons: "0",
      "Avg. temp": "167 °C"
    },
    description:
      "The smallest planet and closest to the Sun. With almost no atmosphere to retain heat, temperatures swing from 430 °C by day to −180 °C at night."
  },
  {
    id: "venus",
    name: "Venus",
    type: "Terrestrial Planet",
    radius: 0.62,
    distance: 8.4,
    speed: 0.65,
    color: "#e6c27a",
    accent: "#b98a3e",
    facts: {
      Diameter: "12,104 km",
      "Day length": "243 Earth days",
      Year: "225 Earth days",
      Moons: "0",
      "Avg. temp": "464 °C"
    },
    description:
      "Wrapped in thick carbon-dioxide clouds, Venus is the hottest planet thanks to a runaway greenhouse effect. It spins backwards, so the Sun rises in the west."
  },
  {
    id: "earth",
    name: "Earth",
    type: "Terrestrial Planet",
    radius: 0.66,
    distance: 11,
    speed: 0.5,
    color: "#3d7bd9",
    accent: "#2f9e5f",
    facts: {
      Diameter: "12,742 km",
      "Day length": "24 hours",
      Year: "365.25 days",
      Moons: "1",
      "Avg. temp": "15 °C"
    },
    description:
      "The only known world with life. Liquid water covers 71% of its surface, and a magnetic field shields the biosphere from the solar wind."
  },
  {
    id: "mars",
    name: "Mars",
    type: "Terrestrial Planet",
    radius: 0.45,
    distance: 14,
    speed: 0.4,
    color: "#c9552f",
    accent: "#8a2f17",
    facts: {
      Diameter: "6,779 km",
      "Day length": "24.6 hours",
      Year: "687 Earth days",
      Moons: "2",
      "Avg. temp": "−65 °C"
    },
    description:
      "A cold desert world with the tallest volcano in the solar system, Olympus Mons, and a canyon system that would span the continental United States."
  },
  {
    id: "jupiter",
    name: "Jupiter",
    type: "Gas Giant",
    radius: 1.8,
    distance: 20,
    speed: 0.22,
    color: "#d9b38c",
    accent: "#9c6b45",
    facts: {
      Diameter: "139,820 km",
      "Day length": "9.9 hours",
      Year: "11.9 Earth years",
      Moons: "95+",
      "Avg. temp": "−110 °C"
    },
    description:
      "More massive than all other planets combined. Its Great Red Spot is a storm wider than Earth that has raged for at least 350 years."
  },
  {
    id: "saturn",
    name: "Saturn",
    type: "Gas Giant",
    radius: 1.5,
    distance: 27,
    speed: 0.16,
    color: "#ead6a6",
    accent: "#b79d63",
    rings: true,
    facts: {
      Diameter: "116,460 km",
      "Day length": "10.7 hours",
      Year: "29.4 Earth years",
      Moons: "140+",
      "Avg. temp": "−140 °C"
    },
    description:
      "Famous for its spectacular ring system of ice and rock, Saturn is so light it would float in a big enough bathtub. Its moon Titan has a thick atmosphere and methane lakes."
  },
  {
    id: "uranus",
    name: "Uranus",
    type: "Ice Giant",
    radius: 1.0,
    distance: 33,
    speed: 0.11,
    color: "#8fe0e6",
    accent: "#5fb7c4",
    rings: true,
    facts: {
      Diameter: "50,724 km",
      "Day length": "17.2 hours",
      Year: "84 Earth years",
      Moons: "28",
      "Avg. temp": "−195 °C"
    },
    description:
      "Tipped on its side with a 98° axial tilt, Uranus rolls around the Sun. Its pale cyan colour comes from methane in the upper atmosphere."
  },
  {
    id: "neptune",
    name: "Neptune",
    type: "Ice Giant",
    radius: 0.98,
    distance: 38.5,
    speed: 0.09,
    color: "#3f5fe0",
    accent: "#2a3fa8",
    facts: {
      Diameter: "49,244 km",
      "Day length": "16.1 hours",
      Year: "164.8 Earth years",
      Moons: "16",
      "Avg. temp": "−200 °C"
    },
    description:
      "The windiest world, with supersonic storms reaching 2,100 km/h. Neptune was found in 1846 by mathematical prediction before it was ever seen through a telescope."
  }
];
