interface UserInfoHeaderProps {
  name: string
  avatarUrl: string
}

export function UserInfoHeader({ name, avatarUrl }: UserInfoHeaderProps) {
  return (
    <div className="user-info-header">
      <img src={avatarUrl} alt="Avatar do Usuário" className="user-avatar" />
      <div>
        <p className="user-greeting">Olá, {name}!</p>
        <p className="user-subtitle">Boa sorte no teste!</p>
      </div>
    </div>
  )
}
