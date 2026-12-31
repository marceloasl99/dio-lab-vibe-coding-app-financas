export interface UserProfile {
  id: string;
  name: string;
  tagline: string;
  avatar: string;
}

/** Perfis fictícios para demonstração educacional — sem login, dados só no navegador. */
export const TEST_USERS: UserProfile[] = [
  { id: 'ana', name: 'Ana Souza', tagline: 'Iniciante em finanças', avatar: '👩' },
  { id: 'bruno', name: 'Bruno Lima', tagline: 'Organizando o primeiro salário', avatar: '🧑' },
  { id: 'carla', name: 'Carla Mendes', tagline: 'Quer montar reserva', avatar: '👩‍🦰' },
  { id: 'diego', name: 'Diego Alves', tagline: 'Controlando assinaturas', avatar: '👨' },
  { id: 'elisa', name: 'Elisa Rocha', tagline: 'Planejando uma viagem', avatar: '👱‍♀️' },
  { id: 'felipe', name: 'Felipe Santos', tagline: 'Saindo das dívidas', avatar: '🧔' },
];

export function findUser(id: string): UserProfile | undefined {
  return TEST_USERS.find((u) => u.id === id);
}

/** Apaga os dados de todos os perfis fictícios neste navegador. */
export function clearAllUserData(): void {
  for (const u of TEST_USERS) {
    localStorage.removeItem(`finai-state-v1-${u.id}`);
    localStorage.removeItem(`finai-state-v2-${u.id}`);
    localStorage.removeItem(`finai-state-v3-${u.id}`);
    localStorage.removeItem(`finai-state-v4-${u.id}`);
  }
  localStorage.removeItem('finai-prefs-v2');
}
