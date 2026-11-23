import places from './places.json';
export { places };
export type Place = (typeof places)[number];
export type Lang = 'en' | 'es';
export const groups = {
  wall: ['Baluartes','Bastions'], museum: ['Museos','Museums'], square: ['Plazas','Squares'],
  church: ['Iglesias','Churches'], park: ['Parques','Parks'],
};
export const cityMap = 'https://atuladocartagena.com/wp-content/uploads/2025/12/city-map.pdf';
export const wallsSource = 'https://fortificacionescartagena.com.co/es/bienes-administrados/';
export const placePath = (place: Place, lang: Lang) => (lang === 'es' ? '/lugares/' : '/en/places/') + place.slug + '/';
