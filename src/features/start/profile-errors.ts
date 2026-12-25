import type { ProfileError } from './github'

// Carregado junto com a busca do perfil: só aparece depois dela.
export const PROFILE_ERROR_TEXT: Record<ProfileError, string> = {
  not_found:
    'Não encontramos esse usuário no GitHub. Confira o nome ou continue sem GitHub.',
  rate_limited:
    'O GitHub limitou as consultas por agora. Tente mais tarde ou continue sem GitHub.',
  network:
    'Não foi possível falar com o GitHub. Verifique sua conexão ou continue sem GitHub.',
  unexpected:
    'O GitHub não respondeu como esperado. Tente de novo ou continue sem GitHub.',
}
