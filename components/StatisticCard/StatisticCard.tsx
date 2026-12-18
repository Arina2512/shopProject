import styles from './StatisticCard.module.css'
interface StatCardProps {
    value: string
    note: string
}

const StatisticCard = (props:StatCardProps) => {
    const {
        value,
        note
    } = props
    return (
        <div className={styles["stat-card"]}>
            <div className={styles.value}>{value}</div>
            <span className={styles.note}>{note}</span>
        </div>
    )
}
export default StatisticCard;