import type { Character } from '../../src/types/rickAndMorty'

export const mockCharacters: Character[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: {
      name: 'Earth (C-137)',
      url: 'https://rickandmortyapi.com/api/location/1',
    },
    location: {
      name: 'Citadel of Ricks',
      url: 'https://rickandmortyapi.com/api/location/3',
    },
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    episode: ['https://rickandmortyapi.com/api/episode/1'],
    url: 'https://rickandmortyapi.com/api/character/1',
    created: '2017-11-04T18:48:46.250Z',
  },
  {
    id: 3,
    name: 'Summer Smith',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Female',
    origin: {
      name: 'Earth (Replacement Dimension)',
      url: 'https://rickandmortyapi.com/api/location/20',
    },
    location: {
      name: 'Earth (Replacement Dimension)',
      url: 'https://rickandmortyapi.com/api/location/20',
    },
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
    episode: ['https://rickandmortyapi.com/api/episode/6'],
    url: 'https://rickandmortyapi.com/api/character/3',
    created: '2017-11-04T19:09:56.428Z',
  },
  {
    id: 47,
    name: 'Birdperson',
    status: 'Dead',
    species: 'Alien',
    type: '',
    gender: 'Male',
    origin: {
      name: 'Bird World',
      url: 'https://rickandmortyapi.com/api/location/15',
    },
    location: {
      name: 'Planet Squanch',
      url: 'https://rickandmortyapi.com/api/location/35',
    },
    image: 'https://rickandmortyapi.com/api/character/avatar/47.jpeg',
    episode: ['https://rickandmortyapi.com/api/episode/11'],
    url: 'https://rickandmortyapi.com/api/character/47',
    created: '2017-11-05T11:26:46.544Z',
  },
]
