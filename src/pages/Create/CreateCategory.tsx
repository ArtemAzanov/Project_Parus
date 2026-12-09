import { useState } from 'react';

export default function CreateCategory() {
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setIsLoading(true);

    // Берем токен из localStorage (тот, который сохранили при входе)
    // Если вы сохраняли под ключом 'token', замените на 'token'
    const token = localStorage.getItem('jwt_token'); 

    try {
      // Отправляем запрос напрямую через fetch
      const response = await fetch('http://localhost:8080/api/v1/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Передаем токен
        },
        body: JSON.stringify({ name })
      });

      if (response.status === 403) {
        throw new Error("Доступ запрещен. Вы не администратор.");
      }

      if (!response.ok) {
        throw new Error("Ошибка при создании категории. Проверьте данные.");
      }

      setSuccess(true);
      setName('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h2>Создание категории</h2>
      
      {error && <div style={{ color: 'red', marginBottom: '15px', padding: '10px', backgroundColor: '#ffe6e6' }}>{error}</div>}
      {success && <div style={{ color: 'green', marginBottom: '15px', padding: '10px', backgroundColor: '#e6ffe6' }}>Категория успешно создана!</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Название категории:</label>
          <input 
            type="text" 
            placeholder="Например: Напитки"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required 
            style={{ width: '100%', padding: '10px' }}
          />
        </div>
        
        <button 
          type="submit" 
          disabled={isLoading}
          style={{ 
            padding: '10px', 
            backgroundColor: '#4CAF50', 
            color: 'white', 
            border: 'none', 
            cursor: isLoading ? 'not-allowed' : 'pointer' 
          }}
        >
          {isLoading ? 'Создание...' : 'Создать категорию'}
        </button>
      </form>
    </div>
  );
}