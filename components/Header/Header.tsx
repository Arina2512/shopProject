import styles from './Header.module.css'
import Logo from '../Logo/Logo'
import SearchLine from "../SearchLine/SearchLine";
import HeaderActions from "../HeaderActions/HeaderActions"
import { Link } from "react-router-dom"
import { navLinks } from '../../data'
const Header = () => {
    return (
        <div className={styles.header}>
            <div className='container'>
                <div className={styles.header__content}>
                    <Logo name='SHOP.CO'/>
                    <ul className={styles.header__list}>
                        { navLinks.map((link)=>(
                            <li className={styles['header__list-item']} key={link.id}>
                                <Link to={link.url} className={styles['header__list-link']}>{link.link}</Link>
                            </li>
                        ))}
                    </ul>
                    <i id="header__burger" className="fa-solid fa-bars"></i>
                    <SearchLine/>
                    <HeaderActions/>
                </div>
            </div>
        </div>
    )
}
export default Header;