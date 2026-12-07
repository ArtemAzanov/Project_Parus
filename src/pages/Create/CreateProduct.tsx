import { productsController } from '@/services/api/controllers/products-controller';
import React, { useState } from 'react';
// Если вы используете useNavigate, импортируйте его:
// import { useNavigate } from 'react-router-dom';

const CreateProduct: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setIsLoading(true);

    const data = {
      price: Number(price),
      description: description,
      name: name
    }

    productsController.createProduct(data)
      .then(() => {
        setSuccess(true);
        setName('');
        setDescription('');
        setPrice('');
      })
      .catch((error) => console.log(error));




  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2>Создание нового продукта</h2>

      {error && <div style={{ color: 'red', marginBottom: '15px' }}>{error}</div>}
      {success && <div style={{ color: 'green', marginBottom: '15px' }}>Продукт успешно создан!</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="text"
          placeholder="Название"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: '10px' }}
        />
        <textarea
          placeholder="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          style={{ padding: '10px' }}
        />
        <input
          type="number"
          placeholder="Цена"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={{ padding: '10px' }}
        />

        <button
          type="submit"
          disabled={isLoading}
          style={{ padding: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none' }}
        >
          {isLoading ? 'Отправка...' : 'Создать продукт'}
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;