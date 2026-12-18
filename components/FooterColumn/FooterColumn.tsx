import { Link } from 'react-router-dom'
import styles from './FooterColumn.module.css'

interface FooterColumnProps {
    title: string
    links: string[]
}
const FooterColumn =(props:FooterColumnProps)=>{
    const {
        title,
        links,
    } = props
    return (
        <div className={styles.column}>
            <div className={styles['list-title']}>{title}</div>
            <ul className={styles.list}>
                {
                    links.map((link, index)=> {
                        return (
                            <li className={styles['list-item']} key={index}>
                                <Link to={`/${link.toLowerCase().replace(/\s+/g, '-')}`} className={styles['list-link']}>{link}</Link>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}
export default FooterColumn;