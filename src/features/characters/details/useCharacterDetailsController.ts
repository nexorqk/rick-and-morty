import { useQuery } from '@tanstack/react-query'
import { useLocation, useParams } from 'react-router-dom'
import { fetchCharacterById } from '../../../api/rickAndMorty'

interface CharacterDetailsRouteState {
  fromSearch?: string
}

export function useCharacterDetailsController() {
  const { characterId } = useParams<{ characterId: string }>()
  const location = useLocation()
  const numericCharacterId = Number(characterId)
  const isValidCharacterId = Number.isInteger(numericCharacterId) && numericCharacterId > 0
  const fromSearch = getFromSearch(location.state)

  const characterQuery = useQuery({
    queryKey: ['character', numericCharacterId],
    enabled: isValidCharacterId,
    queryFn: ({ signal }) => fetchCharacterById(numericCharacterId, signal),
  })

  return {
    characterQuery,
    fromSearch,
    isValidCharacterId,
    numericCharacterId,
  }
}

function getFromSearch(state: unknown) {
  if (
    typeof state === 'object' &&
    state !== null &&
    'fromSearch' in state &&
    typeof (state as CharacterDetailsRouteState).fromSearch === 'string'
  ) {
    return (state as CharacterDetailsRouteState).fromSearch ?? ''
  }

  return ''
}
