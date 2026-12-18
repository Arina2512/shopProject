import { Link } from 'react-router-dom'
import styles from './Logo.module.css'

interface LogoProps {
    name: string
}
const Logo = ({name}:LogoProps) => {
    return (
        <div className={styles.logo}>
            <Link to='/' className={styles["logo-link"]}>{name}</Link>
        </div>
    )
}
export default Logo