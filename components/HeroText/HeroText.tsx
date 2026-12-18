import styles from './HeroText.module.css'
interface TextProps {
    title: string
    text: string
}

const HeroText =(props:TextProps)=>{
    const {
        title,
        text
    } = props
    return (
        <div className={styles.description}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.text}>{text}</p>
        </div>
    )
}
export default HeroText;