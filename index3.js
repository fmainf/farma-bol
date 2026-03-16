import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

const App = () => {
  // Variables usando useState (concepto de estado en React)
  const [counter, setCounter] = useState(0);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#ffffff');

  // Función para incrementar el contador
  function incrementCounter() {
    setCounter(counter + 1);
  }

  // Función para decrementar el contador
  function decrementCounter() {
    setCounter(counter - 1);
  }

  // Función para generar un color aleatorio
  function generateRandomColor() {
    const letters = '0123456789ABCDEF';
    let newColor = '#';
    for (let i = 0; i < 6; i++) {
      newColor += letters[Math.floor(Math.random() * 16)];
    }
    setColor(newColor);
  }

  // Función para manejar el envío del formulario
  function handleSubmit(event) {
    event.preventDefault();
    alert(`¡Hola ${name}! Bienvenido a JavaScript`);
    setName('');
  }

  return (
    <div style={{
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h1>Aprendiendo JavaScript</h1>

      {/* Sección 1: Contador */}
      <section style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ccc' }}>
        <h2>1. Contador</h2>
        <p>Valor actual: {counter}</p>
        <button onClick={decrementCounter} style={{ marginRight: '10px' }}>
          Restar (-1)
        </button>
        <button onClick={incrementCounter}>
          Sumar (+1)
        </button>
      </section>

      {/* Sección 2: Colores Aleatorios */}
      <section style={{ 
        marginBottom: '30px', 
        padding: '20px', 
        border: '1px solid #ccc',
        backgroundColor: color
      }}>
        <h2>2. Colores Aleatorios</h2>
        <p>Color actual: {color}</p>
        <button onClick={generateRandomColor}>
          Cambiar Color
        </button>
      </section>

      {/* Sección 3: Formulario */}
      <section style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ccc' }}>
        <h2>3. Formulario Simple</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <label>
              Tu nombre:
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ marginLeft: '10px' }}
              />
            </label>
          </div>
          <button type="submit">Enviar</button>
        </form>
      </section>

      {/* Sección 4: Conceptos Básicos */}
      <section style={{ padding: '20px', border: '1px solid #ccc' }}>
        <h2>4. Conceptos que estás aprendiendo:</h2>
        <ul>
          <li>Variables y Estados</li>
          <li>Funciones</li>
          <li>Eventos (click, submit)</li>
          <li>Manipulación del DOM</li>
          <li>Condicionales y Bucles</li>
          <li>Manejo de formularios</li>
        </ul>
      </section>
    </div>
  );
};

const container = document.getElementById('renderDiv');
const root = ReactDOM.createRoot(container);
root.render(<App />);