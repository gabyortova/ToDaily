import { useParams } from 'react-router-dom';

const CalendarPage = () => {
    const { monthYear } = useParams<{ monthYear: string }>();

    return (
        <div>
            <h1>Календар</h1>
            <p>Месец година от URL: {monthYear}</p>
        </div>
    );
};

export default CalendarPage;