import styles from './HeaderActions.module.css'
import {Link} from 'react-router-dom'
import { searchIcons } from '../../data'

const HeaderActions =()=>{
    return (
        <div className={styles["search-icons"]}>
            {searchIcons.map((icon)=>(
            <Link to={icon.url} className={styles["search-icon"]} key={icon.id} >
                <i className={icon.className}></i>
            </Link>
            ))}
        </div>
    )
}
export default HeaderActions