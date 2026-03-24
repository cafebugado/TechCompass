const UserInfoHeader = ({ user }) => {
  return (
    <div className="user-info-header">
      <img 
        src={user.avatar_url} 
        alt="Avatar do Usuário" 
        className="user-avatar"
      />
      <div>
        <p className="user-greeting">Olá, {user.name}!</p>
        <p className="user-subtitle">Boa sorte no teste!</p>
      </div>
    </div>
  )
}

export default UserInfoHeader