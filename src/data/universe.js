export const UNIVERSE_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "galaxy", label: "Galaxies" },
  { id: "nebula", label: "Nebulae" },
  { id: "star", label: "Stars" },
  { id: "phenomenon", label: "Phenomena" }
];

// `hue` drives the procedural glow on each card (no external images needed).
export const UNIVERSE_OBJECTS = [
  {
    id: "andromeda",
    name: "Andromeda Galaxy",
    category: "galaxy",
    type: "Spiral Galaxy",
    distance: "2.5 million ly",
    size: "220,000 ly",
    hue: 250,
    image: "/images/galaxy-panorama.png",
    position: "20% 50%",
    summary:
      "The nearest large galaxy to the Milky Way, home to roughly a trillion stars.",
    details:
      "Andromeda (M31) is approaching the Milky Way at about 110 km/s. In roughly 4.5 billion years the two galaxies will begin merging into a single elliptical system sometimes called Milkomeda."
  },
  {
    id: "milky-way",
    name: "Milky Way",
    category: "galaxy",
    type: "Barred Spiral Galaxy",
    distance: "Home",
    size: "100,000 ly",
    hue: 220,
    image: "/images/hero-galaxy.jpg",
    position: "50% 50%",
    summary:
      "Our home galaxy, a barred spiral containing 100–400 billion stars.",
    details:
      "The Sun sits about 26,000 light-years from the galactic centre, where the supermassive black hole Sagittarius A* anchors the entire structure. One orbit around the galaxy takes about 230 million years."
  },
  {
    id: "whirlpool",
    name: "Whirlpool Galaxy",
    category: "galaxy",
    type: "Interacting Spiral",
    distance: "31 million ly",
    size: "76,000 ly",
    hue: 280,
    image: "/images/galaxy-panorama.png",
    position: "80% 40%",
    summary:
      "A grand-design spiral being stretched by a smaller companion galaxy.",
    details:
      "M51 shows how gravitational encounters trigger waves of star formation. Its sharply defined arms are among the most photographed structures in the night sky."
  },
  {
    id: "orion",
    name: "Orion Nebula",
    category: "nebula",
    type: "Emission Nebula",
    distance: "1,344 ly",
    size: "24 ly",
    hue: 330,
    image: "/images/hero-galaxy.jpg",
    position: "80% 30%",
    summary:
      "A stellar nursery visible to the naked eye, forging hundreds of new stars.",
    details:
      "At the heart of M42 sits the Trapezium, four hot young stars whose ultraviolet light makes the surrounding hydrogen gas glow. It is the closest massive star-forming region to Earth."
  },
  {
    id: "crab",
    name: "Crab Nebula",
    category: "nebula",
    type: "Supernova Remnant",
    distance: "6,500 ly",
    size: "11 ly",
    hue: 190,
    image: "/images/galaxy-panorama.png",
    position: "60% 70%",
    summary:
      "The expanding debris of a star that exploded in the year 1054.",
    details:
      "Chinese astronomers recorded the supernova in daylight. At the centre spins a pulsar, a neutron star rotating about 30 times per second, powering the nebula's glowing filaments."
  },
  {
    id: "pillars",
    name: "Pillars of Creation",
    category: "nebula",
    type: "Star-forming Columns",
    distance: "6,500 ly",
    size: "4–5 ly tall",
    hue: 25,
    image: "/images/hero-galaxy.jpg",
    position: "30% 60%",
    summary:
      "Towering columns of gas and dust in the Eagle Nebula, sculpting new stars.",
    details:
      "Famously imaged by Hubble and later in infrared by the James Webb Space Telescope, the pillars are being eroded by radiation from nearby massive stars while embedding protostars at their tips."
  },
  {
    id: "betelgeuse",
    name: "Betelgeuse",
    category: "star",
    type: "Red Supergiant",
    distance: "~550 ly",
    size: "~700× the Sun",
    hue: 15,
    image: "/images/hero-galaxy.jpg",
    position: "10% 20%",
    summary:
      "A swollen red giant in Orion, destined to end its life as a supernova.",
    details:
      "If placed at the Sun's position, Betelgeuse would swallow the orbit of Mars. In 2019–2020 it dimmed dramatically, a fluctuation attributed to a vast dust cloud ejected from its surface."
  },
  {
    id: "sirius",
    name: "Sirius",
    category: "star",
    type: "Binary Star System",
    distance: "8.6 ly",
    size: "1.7× the Sun",
    hue: 205,
    image: "/images/galaxy-panorama.png",
    position: "40% 20%",
    summary:
      "The brightest star in Earth's night sky, accompanied by a faint white dwarf.",
    details:
      "Sirius A is about 25 times more luminous than the Sun. Its companion, Sirius B, is a white dwarf packing the mass of the Sun into a body roughly the size of Earth."
  },
  {
    id: "black-hole",
    name: "Sagittarius A*",
    category: "phenomenon",
    type: "Supermassive Black Hole",
    distance: "26,000 ly",
    size: "~24 million km",
    hue: 270,
    image: "/images/hero-galaxy.jpg",
    position: "50% 90%",
    summary:
      "The 4-million-solar-mass black hole at the centre of our galaxy.",
    details:
      "Imaged by the Event Horizon Telescope in 2022, Sgr A* confirms Einstein's predictions: a bright ring of superheated gas surrounds a dark shadow where light cannot escape."
  },
  {
    id: "pulsar",
    name: "Vela Pulsar",
    category: "phenomenon",
    type: "Neutron Star",
    distance: "960 ly",
    size: "~20 km",
    hue: 175,
    image: "/images/galaxy-panorama.png",
    position: "90% 80%",
    summary:
      "A city-sized stellar corpse spinning about eleven times every second.",
    details:
      "Pulsars sweep beams of radiation across space like lighthouses. Vela occasionally 'glitches', briefly spinning faster, offering a rare window into the interior of neutron stars."
  },
  {
    id: "grav-waves",
    name: "Gravitational Waves",
    category: "phenomenon",
    type: "Spacetime Ripples",
    distance: "Billions of ly",
    size: "—",
    hue: 240,
    image: "/images/hero-galaxy.jpg",
    position: "70% 55%",
    summary:
      "Ripples in spacetime produced by colliding black holes and neutron stars.",
    details:
      "First detected by LIGO in 2015 from two black holes merging 1.3 billion light-years away. Gravitational-wave astronomy now lets us 'hear' events invisible to every telescope."
  },
  {
    id: "wolf-rayet",
    name: "WR 124 (Wolf-Rayet)",
    category: "star",
    type: "Dying Massive Star",
    distance: "15,000 ly",
    size: "—",
    hue: 300,
    image: "/images/galaxy-panorama.png",
    position: "15% 75%",
    summary:
      "A massive star shedding its outer layers into a glowing shell of gas and dust.",
    details:
      "Captured in stunning detail by JWST, WR 124 is ejecting material so fast that the cooling gas condenses into dust, a possible source of the cosmic dust that seeds new planets."
  }
];
