import styles from "./DashboardPage.module.css";
import { useAuthStore } from "../stores/AuthStore.ts";
import { Link } from "react-router-dom";
import Button from "../components/Button/Button.tsx";
// import icon from "../assets/icons/Frame.svg";

const recentOrders = [
    { id: "#ORD-8492", date: "Oct 24, 2023", total: 245.0, status: "Delivered" },
    { id: "#ORD-8493", date: "Oct 28, 2023", total: 189.5, status: "Shipped" },
    { id: "#ORD-8494", date: "Oct 31, 2023", total: 312.0, status: "Processing" },
];

const DashboardPage = () => {
    const user = useAuthStore((s) => s.user);
    const logout = useAuthStore((s) => s.logout);

    if (!user) {
        return (
            <div className={styles.dashboard}>
                <div className="container">
                    <div className={styles.content}>
                        <h1 className={styles.title}>You are not authorized!</h1>
                        <p className={styles.text}>
                            Log in or register to access your personal account
                        </p>
                        <div className={styles.actions}>
                            <Link to="/signup">
                                <Button>sign up</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.dashboard}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>Dashboard</h1>
                        <p className={styles.text}>Welcome back, {user.name}! Your status: {user.role === 'manager' ? 'Manager' : 'User'}</p>
                        <Button
                            onClick={logout}
                        >
                            Exit
                        </Button>
                    </div>
                    <div className={styles.actions}>
                        <Button
                            className={styles.btn}
                        >
                            My orders
                        </Button>
                        <Button
                            className={styles.btn}
                        >
                            Wishlist
                        </Button>
                        <Button
                            className={styles.btn}
                        >
                            Setting
                        </Button>
                    </div>
                    <div className={styles.table}>
                        <h2 className={styles.subtitle}>Recent Orders</h2>
                        <div className={styles.grid}>
                            <h3 className={styles['grid-title']}>order</h3>
                            <h3 className={styles['grid-title']}>date</h3>
                            <h3 className={styles['grid-title']}>price</h3>
                            <h3 className={styles['grid-title']}>status</h3>
                        </div>
                        {recentOrders.map((order) => (
                            <div key={order.id} className={styles['grid-item']}>
                                <span>{order.id}</span>
                                <span>{order.date}</span>
                                <span>${order.total.toFixed(2)}</span>
                                <span className={styles[order.status.toLowerCase()]}>
                                    {order.status}
                                </span>
                            </div>
                        ))}

                        <Button
                            className={styles['grid-btn']}
                            onClick={()=>{}}
                        >View All Orders</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default DashboardPage;