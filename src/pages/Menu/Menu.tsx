import { useState } from 'react';
import './Menu.scss';
const categories = [
    {
        id: 0,
        name: 'Напитки'
    },
    {
        id: 1,
        name: 'Горячие блюда'
    },
    {
        id: 2,
        name: 'Салаты'
    },
    {
        id: 3,
        name: 'Десерты'
    }
]

const dishes = [
    { id: 1, name: 'Кола', price: 150, quantity: 10, categoryId: 0 },
    { id: 2, name: 'Сок апельсиновый', price: 200, quantity: 5, categoryId: 0 },
    { id: 3, name: 'Борщ', price: 350, quantity: 8, categoryId: 1 },
    { id: 4, name: 'Стейк', price: 900, quantity: 3, categoryId: 1 },
    { id: 5, name: 'Цезарь', price: 400, quantity: 6, categoryId: 2 },
    { id: 6, name: 'Оливье', price: 300, quantity: 7, categoryId: 2 },
    { id: 7, name: 'Чизкейк', price: 350, quantity: 4, categoryId: 3 },
    { id: 8, name: 'Тирамису', price: 400, quantity: 2, categoryId: 3 },
];

const Menu = () => {
    const [filter, setFilter] = useState<null | number>(null);
    return (
        <div className="home-page">
            <div className="container">
                <h1>Меню буфета</h1>

                {categories.map((category) => (

                    <button onClick={() => setFilter(category.id)} key={category.id}>
                        <h2>{category.name}</h2>
                    </button>

                ))}

                {dishes.map((dish) => (
                    dish.categoryId === filter ?
                        <div key={dish.id}>
                            <span>{dish.name}</span>
                            <span> — {dish.price} ₽</span>
                            <span> (осталось: {dish.quantity})</span>
                        </div>
                        :
                        filter == null ?
                            <div key={dish.id}>
                                <span>{dish.name}</span>
                                <span> — {dish.price} ₽</span>
                                <span> (осталось: {dish.quantity})</span>
                            </div>
                            :
                            null
                ))}
            </div>
        </div>
    );
};



export default Menu;