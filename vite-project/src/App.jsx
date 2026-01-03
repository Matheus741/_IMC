import { useState } from 'react'
import './App.css'

function App() {

  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularIMC = () => {
    const alturaNum = parseFloat(altura);
    const pesoNum = parseFloat(peso);


    if (!alturaNum || !pesoNum) {
      alert('Preencha os campos corretamente!');
      return;
    }

    const imc = pesoNum / (alturaNum * alturaNum);
    let classificacao = '';

    if (imc < 18.5) classificacao = 'Abaixo do peso';
    else if (imc < 24.9) classificacao = 'Peso normal';
    else if (imc < 29.9) classificacao = 'Sobrepeso';
    else if (imc < 34.9) classificacao = 'Obesidade grau I';
    else if (imc < 39.9) classificacao = 'Obesidade grau II';
    else classificacao = 'Obesidade grau III';

    setResultado({ imc: imc.toFixed(2), classificacao });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Calculadora de IMC</h1>
      <input type="number" placeholder="Altura (m)" value={altura} onChange={(e) => setAltura(e.target.value)} />
      <input type="number" placeholder="Peso (kg)"value={peso} onChange={(e) => setPeso(e.target.value)}/>
      <button onClick={calcularIMC}>Calcular</button>

      {resultado && (
        <div>
          <h2>IMC: {resultado.imc}</h2>
          <p>Classificação: {resultado.classificacao}</p>
        </div>
      )}
    </div>
  );
}

export default App
