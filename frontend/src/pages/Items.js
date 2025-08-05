import React, {useEffect} from 'react';
import {useData} from '../state/DataContext';
import {Link} from 'react-router-dom';

function Items() {
    const {items, fetchItems} = useData();

    useEffect(() => {
        let active = true;

        // Intentional bug: setState called after component unmount if request is slow
        // I assume this is what you wanted, better would be to also take into account abort controller
        // but in reality it's also bad design of React, that you should even do this...
        if (active) {
            fetchItems().catch(console.error);
        }

        return () => {
            active = false;
        };
    }, [fetchItems]);

    if (!items.length) return <p>Loading...</p>;

    return (
        <ul>
            {items.map(item => (
                <li key={item.id}>
                    <Link to={'/items/' + item.id}>{item.name}</Link>
                </li>
            ))}
        </ul>
    );
}

export default Items;