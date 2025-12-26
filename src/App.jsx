import { useState } from 'react';
import { saveToken } from './store';

function App() {
  const [email, setEmail] = useState('eve.holt@reqres.in');
  const [password, setPassword] = useState('cityslicka');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 
          'application/json',
          'x-api-key': 
          'reqres-free-v1',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error);
        return;
      }

      saveToken(data.token);
      alert('Успешный вход');
    } catch {
      alert('Ошибка запроса');
    }
  };

  return (
    <div>
      <h2>Вход</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}

        />

        <br />

        <button>Войти</button>
      </form>
    </div>
  );
}

export default App;
