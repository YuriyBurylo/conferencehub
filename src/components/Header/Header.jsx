import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';

const menu = [
    {section: 'Головна', href: '/'},
    {section: 'Актуальні конференції', href: '/conferences'},
    {section: 'Архів конференцій', href: 'archives'},
    {section: 'Вимоги', href: 'requirements'},
    {section: 'Оплата', href: 'fees'}
];

function Header() {
    return (
        <header>
            <div className={styles.heading}>
                <h1>CONFERENCE <span>HUB</span></h1>
                <h2>наукові конференції</h2>
            </div>
            <nav className={styles.menu}>
                <ul>
                    {
                        menu.map((item, index) => <li key={index}><NavLink to={item.href}>{item.section}</NavLink></li>)
                    }
                </ul>
            </nav>
        </header>
    )
}

export default Header;