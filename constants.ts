import { Film } from './types';

export const INITIAL_FILMS: Film[] = [
  {
    id: 'top-gun',
    number: '01',
    title: 'The Canyon Run',
    movie: 'Top Gun: Maverick',
    year: '2022',
    director: 'Joseph Kosinski',
    description: "A masterclass in practical effects, Maverick leads a squadron through a treacherous canyon at low altitude, pushing G-forces to the limit.",
    generatedFact: "Shot with 6K Sony Venice cameras mounted inside the cockpit; actors pulled real 7.5G turns, distorting their faces naturally without CGI.",
    iconType: 'jet',
    imageUrl: 'https://picsum.photos/1920/1080?random=1'
  },
  {
    id: 'interstellar',
    number: '02',
    title: 'Docking Scene',
    movie: 'Interstellar',
    year: '2014',
    director: 'Christopher Nolan',
    description: "Cooper attempts the impossible: matching the rotation of the Endurance station spinning out of control in the vacuum of space.",
    generatedFact: "Hans Zimmer wrote the score knowing only the tempo; the 67-RPM rotation matches the ticking clock in the music perfectly.",
    iconType: 'rocket',
    imageUrl: 'https://picsum.photos/1920/1080?random=2'
  },
  {
    id: 'et',
    number: '03',
    title: 'Across the Moon',
    movie: 'E.T. the Extra-Terrestrial',
    year: '1982',
    director: 'Steven Spielberg',
    description: "Silhouette against the moon. A bicycle takes flight, escaping earthly bounds in one of cinema's most magical images.",
    generatedFact: "The iconic moon background was a real matte painting, not a composite; the puppets were moved via hidden wires in studio.",
    iconType: 'bicycle',
    imageUrl: 'https://picsum.photos/1920/1080?random=3'
  },
  {
    id: 'up',
    number: '04',
    title: 'Paradise Falls',
    movie: 'Up',
    year: '2009',
    director: 'Pete Docter',
    description: "Thousands of balloons lift Carl's house from its foundation, a colorful and emotional escape from the encroaching city.",
    generatedFact: "Pixar animators calculated it would take 26.5 million balloons to lift a real house, though only 10,297 were animated for the screen.",
    iconType: 'house',
    imageUrl: 'https://picsum.photos/1920/1080?random=4'
  },
  {
    id: 'avatar',
    number: '05',
    title: 'First Flight',
    movie: 'Avatar',
    year: '2009',
    director: 'James Cameron',
    description: "Jake Sully bonds with his Ikran, diving off the floating mountains of Pandora in a breathtaking display of stereoscopic 3D flight.",
    generatedFact: "Motion capture occurred on a plain grey stage; actors rode fiberglass rigs that were manually tilted by crew members to simulate banking.",
    iconType: 'dragon',
    imageUrl: 'https://picsum.photos/1920/1080?random=5'
  },
  {
    id: 'star-wars',
    number: '06',
    title: 'Trench Run',
    movie: 'Star Wars: A New Hope',
    year: '1977',
    director: 'George Lucas',
    description: "Luke Skywalker trusts the Force, speeding down the Death Star trench in his X-Wing to deliver the one-in-a-million shot.",
    generatedFact: "The trench walls were physical models filmed with a motion-control Dykstraflex camera to simulate extreme speed accurately.",
    iconType: 'xwing',
    imageUrl: 'https://picsum.photos/1920/1080?random=6'
  },
];