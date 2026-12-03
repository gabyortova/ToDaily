import { useParams } from 'react-router-dom';

const MyDayPage = () => {
    const { date } = useParams<{ date: string }>();

    return (
        <div>
            <h1>Моят ден</h1>
            <p>Дата от URL: {date}</p>
        </div>
    );
};

export default MyDayPage;