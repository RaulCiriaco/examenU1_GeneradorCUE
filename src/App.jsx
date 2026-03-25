import Form from './components/Form';
import './App.css';

function App() {
  return (
    <div className="app">
      <header>
        <h1>Generador de Código Único Estudiantil (CUE)</h1>
        <p>Ingrese los datos del estudiante para generar su CUE</p>
      </header>
      <main>
        <Form />
      </main>
      <footer>
        <p>RAÚL CIRIACO CASTILLO 3801 ISIC</p>
      </footer>
    </div>
  );
}

export default App;