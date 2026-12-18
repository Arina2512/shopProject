import styles from './Footer.module.css'
import FooterColumn from "../FooterColumn/FooterColumn";
import Logo from '../Logo/Logo.jsx'
// import {footerLinksData, socialLinksData, footerPaymentsData} from '../../data';
import { footerLinksData, socialLinksData } from '../../data';

const Footer = () => {
    return (
        <div className={styles.footer}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.main}>
                        <div className={styles.about}>
                            <Logo name='SHOP.CO'/>
                            <div className={styles.description}>
                                We have clothes that suits your style and which you’re proud to wear. From women to men.
                            </div>
                            <div className={styles.socials}>
                                {socialLinksData.map((social)=> (
                                    <a className={styles['social-link']}
                                       key={social.id}
                                       href={social.url}
                                       target="_blank"
                                       rel="noopener noreferrer"
                                    >
                                        <i className={social.iconClass}></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                        <div className={styles.columns}>
                            {
                                footerLinksData.map((column)=> (
                                    <FooterColumn
                                        key={column.id}
                                        title={column.title}
                                        links={column.links}
                                    />
                                ))
                            }
                        </div>
                    </div>
                    <div className={styles.line}></div>
                    <div className={styles.bottom}>
                        <div className={styles.copyright}>Shop.co © 2000-2023, All Rights Reserved</div>
                    {/*    <div className="footer__payments">*/}
                    {/*        { footerPaymentsData.map((payment)=> (*/}
                    {/*            <img key={payment.id} src={payment.image} className="footer__payment-icon" alt=""/>*/}
                    {/*        ))}*/}
                    {/*    </div>*/}
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Footer;