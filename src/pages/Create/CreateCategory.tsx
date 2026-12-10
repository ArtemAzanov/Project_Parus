import { categoriesController } from '@/services/api/controllers/categories-controller';
import React, { useState } from 'react';

const CreateCategory: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setIsLoading(true);

    // Отправляем данные, соответствующие CategoryRequest / CategoryDto
    const data = { name };

    categoriesController.createCategory(data)
      .then(() => {
        setSuccess(true);
        setName('');
      })
      .catch((error) => {
        console.log(error);
        setError("Ошибка при создании категории. Возможно, вы не администратор.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2>Создание новой категории</h2>

      {error && <div style={{ color: 'red', marginBottom: '15px' }}>{error}</div>}
      {success && <div style={{ color: 'green', marginBottom: '15px' }}>Категория успешно создана!</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="text"
          placeholder="Название категории"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: '10px' }}
        />

        <button
          type="submit"
          disabled={isLoading}
          style={{ padding: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          {isLoading ? 'Отправка...' : 'Создать категорию'}
        </button>
      </form>
    </div>
  );
};

export default CreateCategory;