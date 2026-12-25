import styles from './ProfileBadge.module.css'

interface ProfileBadgeProps {
  name: string
  avatarUrl: string
}

export function ProfileBadge({ name, avatarUrl }: ProfileBadgeProps) {
  return (
    <div className={styles.badge}>
      <img
        src={avatarUrl}
        alt=""
        width={28}
        height={28}
        className={styles.avatar}
      />
      <span className={styles.name}>{name}</span>
    </div>
  )
}
