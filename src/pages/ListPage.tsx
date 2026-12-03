import { useParams } from 'react-router-dom';

const ListsPage = () => {
    const { listId } = useParams<{ listId: string }>();

    return (
        <div>
            <h1>Категория</h1>
            <p>Ид на листа от URL: {listId}</p>
        </div>
    );
};

export default ListsPage;