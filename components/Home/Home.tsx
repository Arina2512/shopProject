import HeroText from "../HeroText/HeroText";
import Button from "../Button/Button";
import Statistic from "../Statistic/Statistic";
import styles from './Home.module.css'

import { useNavigate } from 'react-router-dom'

interface Stat {
    id: number
    value: string
    note: string
}

interface HomeProps {
    stats: Stat[]
}

const Home = ({stats}: HomeProps) => {
    const navigate = useNavigate()

    const handleShopNowClick = () => {
        navigate('/catalog')
    }

    return (
        <div className={styles.home}>
            <div className="container">
                <div className={styles.content}>
                    <HeroText
                        title='FIND CLOTHES THAT MATCHES YOUR STYLE'
                        text='Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.'
                    />
                    <Button className={styles.home__btn} onClick={handleShopNowClick}>Shop Now</Button>
                    <Statistic stats={stats}/>
                </div>
            </div>
        </div>
    )
}
export default Home;