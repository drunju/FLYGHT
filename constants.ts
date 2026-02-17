import { Film } from './types';

export const INITIAL_FILMS: Film[] = [
  {
    id: 'top-gun',
    number: '01',
    title: 'Mach 10',
    movie: 'Top Gun: Maverick',
    year: '2022',
    director: 'Joseph Kosinski',
    description: "Maverick pushes the Darkstar experimental aircraft to its breaking point, soaring through the stratosphere in a blinding display of speed and light.",
    generatedFact: "The Darkstar mockup was so realistic that China reportedly re-oriented spy satellites to inspect it on the studio lot.",
    iconType: 'jet',
    imageUrl: 'https://images.unsplash.com/photo-1483304528321-0674f0040030?q=80&w=2670&auto=format&fit=crop' // Bright blue sky with contrail
  },
  {
    id: 'interstellar',
    number: '02',
    title: 'Leaving Earth',
    movie: 'Interstellar',
    year: '2014',
    director: 'Christopher Nolan',
    description: "The Ranger launch vehicle pierces the atmosphere, transitioning from the dusty blight of Earth to the pristine, terrifying silence of space.",
    generatedFact: "The launch sequence audio mix intentionally drowns out dialogue to simulate the overwhelming physical vibration of leaving gravity.",
    iconType: 'rocket',
    imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2672&auto=format&fit=crop' // Earth horizon, bright
  },
  {
    id: 'aviator',
    number: '03',
    title: 'The XF-11 Crash',
    movie: 'The Aviator',
    year: '2004',
    director: 'Martin Scorsese',
    description: "Howard Hughes tests his revolutionary spy plane over Beverly Hills. A mechanical failure turns a triumph of engineering into a fight for survival.",
    generatedFact: "Scorsese used miniature models for the crash sequence to capture the physical weight of the plane tearing through houses.",
    iconType: 'biplane',
    imageUrl: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?q=80&w=2670&auto=format&fit=crop' // Vintage plane in clouds
  },
  {
    id: 'dunkirk',
    number: '04',
    title: 'The Channel Crossing',
    movie: 'Dunkirk',
    year: '2017',
    director: 'Christopher Nolan',
    description: "Spitfires glide over the English Channel. The vast, bright emptiness of the sea contrasts with the claustrophobic tension of fuel gauges running low.",
    generatedFact: "IMAX cameras were strapped to the wings of real Spitfires; the vibration was so intense it often broke the camera lenses.",
    iconType: 'spitfire',
    imageUrl: 'https://images.unsplash.com/photo-1559494007-9f5847c49d94?q=80&w=2574&auto=format&fit=crop' // Beach/Ocean flight vibe
  },
  {
    id: 'gravity',
    number: '05',
    title: 'Detached',
    movie: 'Gravity',
    year: '2013',
    director: 'Alfonso Cuarón',
    description: "Dr. Stone is untethered, spinning helplessly into the infinite black void, illuminated only by the blinding white reflection of Earth.",
    generatedFact: "The 'light box' used to film actors consisted of 4,096 LED panels to simulate the harsh, shifting lighting of orbital sunrise.",
    iconType: 'satellite',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop' // Bright earth/space
  },
  {
    id: 'dragon',
    number: '06',
    title: 'Test Drive',
    movie: 'How to Train Your Dragon',
    year: '2010',
    director: 'Dean DeBlois',
    description: "Hiccup and Toothless sync their movements for the first time, diving through sea stacks and skimming the water in a euphoric dance of flight.",
    generatedFact: "Flight physics were modeled after real aircraft and eagles to give the dragon's movement a sense of weight and aerodynamic lift.",
    iconType: 'dragon',
    imageUrl: 'https://images.unsplash.com/photo-1534234828563-023027b4096a?q=80&w=2574&auto=format&fit=crop' // Fantasy clouds
  },
];