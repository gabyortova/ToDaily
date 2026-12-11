import { useParams } from 'react-router-dom';
import { toIsoDate } from '../utils/dateHelpers';
import AddTaskForm from "../components/аddTaskForm/AddTaskForm";

const MyDayPage = () => {
    const { date } = useParams<{ date: string }>();

    const isoDate = toIsoDate(date);

    return (
        <div>
            <h1>Моят ден</h1>
            <p>Дата от URL: {date}</p>

            <AddTaskForm key={isoDate} defaultDate={isoDate}/>
        </div>
    );
};

export default MyDayPage;