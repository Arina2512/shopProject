import styles from './Statistic.module.css'
import StatisticCard from '../StatisticCard/StatisticCard'

interface StatProps {
    stats: {
        id: number;
        value: string;
        note: string }[]
}
const Statistic = ({stats}:StatProps) => {

    return (
        <div className={styles.stat}>
            {stats.map(item => (
                <StatisticCard key={item.id} value={item.value} note={item.note}/>
            ))}
        </div>
    )
}
export default Statistic;
