import styles from "./NotFound.module.css";
import { Link } from "react-router-dom";
import Button from "../components/Button/Button.tsx";

const NotFound =()=>{
    return (
        <div className={styles.error}>
            <div className="container">
                <div className={styles.content}>
                    <h1 className={styles.title}>404</h1>
                    <p className={styles.text}>The page you are looking for doesn't exist or has been moved!</p>
                    <Link to="/" className={styles.link}>
                        <Button type="button">Back to Home</Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
export default NotFound