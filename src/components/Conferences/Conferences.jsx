import { Link } from 'react-router-dom';
import styles from './Conferences.module.css'

function Conferences() {
    const conferenceList = [
        {title: 'Перша всеукраїнська конференція вчителів', venue: 'Kyiv', date: '2026-01-03', href: 'https://www.google.com' }, 
        {title: '2nd International conference for lawyers', venue: 'Odessa', date: '2026-02-05', href: 'www.google.com' },
        {title: 'Ukrainian economic conference', venue: 'Vinnitsa', date: '2026-03-10', href: 'www.google.com' }
    ];
    return (
        <div className={styles.conferences}>
            <ul>
                {
                    conferenceList.map((item, index) => <li key={index}><Link to={item.href}>{item.title}, місце проведення: {item.venue}, дата проведення: {item.date}</Link></li>)
                }
            </ul>
        </div>
    )
}

export default Conferences;