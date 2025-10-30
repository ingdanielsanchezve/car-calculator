import { useState, useEffect } from 'react';
import './App.css';

type Currency = 'AED' | 'EUR';

function App() {
  // Estado para la moneda y valores
  const [currency, setCurrency] = useState<Currency>('AED');
  const [exchangeRate, setExchangeRate] = useState<number>(0.25);
  const [vehiclePrice, setVehiclePrice] = useState<number>(40000);
  const [mechanicalRevision, setMechanicalRevision] = useState<number>(180);
  const [rtaDocumentation, setRtaDocumentation] = useState<number>(500);
  const [internationalTransport, setInternationalTransport] = useState<number>(2800);
  const [homologation, setHomologation] = useState<number>(2100);
  const [technicalModifications, setTechnicalModifications] = useState<number>(600);
  const [specialITV, setSpecialITV] = useState<number>(165);

  // Valores calculados
  const [ivaBase, setIvaBase] = useState<number>(0);
  const [iva, setIva] = useState<number>(0);
  const [dua, setDua] = useState<number>(0);
  const [registrationTax, setRegistrationTax] = useState<number>(0);
  const [totalCost, setTotalCost] = useState<number>(0);

  // Obtener precio del vehículo en EUR
  const getVehiclePriceInEUR = (): number => {
    if (currency === 'AED') {
      return vehiclePrice * exchangeRate;
    }
    return vehiclePrice;
  };

  // Formatear moneda
  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatAED = (value: number): string => {
    return new Intl.NumberFormat('es-ES', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value) + ' AED';
  };

  // Obtener texto de conversión
  const getConversionText = (): string => {
    const price = vehiclePrice;
    if (currency === 'AED') {
      const priceEUR = price * exchangeRate;
      return `≈ ${formatCurrency(priceEUR)}`;
    } else {
      const priceAED = price / exchangeRate;
      return `≈ ${formatAED(priceAED)}`;
    }
  };

  // Cambiar moneda
  const handleCurrencyChange = (newCurrency: Currency) => {
    const currentPrice = vehiclePrice;

    if (newCurrency === 'AED' && currency === 'EUR') {
      // Convertir de EUR a AED
      setVehiclePrice(Math.round(currentPrice / exchangeRate));
      setCurrency('AED');
    } else if (newCurrency === 'EUR' && currency === 'AED') {
      // Convertir de AED a EUR
      setVehiclePrice(Math.round(currentPrice * exchangeRate));
      setCurrency('EUR');
    }
  };

  // Calcular todos los valores
  useEffect(() => {
    const vehicleEUR = getVehiclePriceInEUR();

    // Base IVA = Vehículo + Transporte + Revisión + RTA
    const calculatedIvaBase = vehicleEUR + internationalTransport + mechanicalRevision + rtaDocumentation;

    // IVA = Base IVA × 21%
    const calculatedIva = calculatedIvaBase * 0.21;

    // DUA = Precio Vehículo × 10%
    const calculatedDua = vehicleEUR * 0.10;

    // Impuesto Matriculación = Base IVA × 14.75%
    const calculatedRegistrationTax = calculatedIvaBase * 0.1475;

    // Costo Total
    const calculatedTotal = vehicleEUR + mechanicalRevision + rtaDocumentation + internationalTransport +
                           calculatedIva + calculatedDua + calculatedRegistrationTax +
                           homologation + technicalModifications + specialITV;

    setIvaBase(calculatedIvaBase);
    setIva(calculatedIva);
    setDua(calculatedDua);
    setRegistrationTax(calculatedRegistrationTax);
    setTotalCost(calculatedTotal);
  }, [currency, exchangeRate, vehiclePrice, mechanicalRevision, rtaDocumentation,
      internationalTransport, homologation, technicalModifications, specialITV]);

  return (
    <div className="container">
      <h1>🚗 Calculadora de Vehículo</h1>
      <p className="subtitle">Calcula el costo total de compra e importación</p>

      {/* Costos Básicos */}
      <div className="section">
        <h2 className="section-title">💰 Costos Básicos</h2>

        <div className="input-group">
          <label className="input-label">Tipo de Cambio AED → EUR</label>
          <input
            type="number"
            className="input-field"
            value={exchangeRate}
            onChange={(e) => setExchangeRate(parseFloat(e.target.value) || 0.25)}
            min="0"
            step="0.01"
            placeholder="Ej: 0.25"
          />
          <div className="intermediate-calc" style={{ marginTop: '8px' }}>
            Tasa de conversión actual (1 AED = X EUR)
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">1. Precio del Vehículo</label>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <button
              className={`currency-btn ${currency === 'AED' ? 'active' : ''}`}
              onClick={() => handleCurrencyChange('AED')}
            >
              AED (درهم)
            </button>
            <button
              className={`currency-btn ${currency === 'EUR' ? 'active' : ''}`}
              onClick={() => handleCurrencyChange('EUR')}
            >
              EUR (€)
            </button>
          </div>
          <input
            type="number"
            className="input-field"
            value={vehiclePrice}
            onChange={(e) => setVehiclePrice(parseFloat(e.target.value) || 0)}
            min="0"
            step="100"
          />
          <div className="conversion-display" style={{ marginTop: '8px' }}>
            {getConversionText()}
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">2. Revisión Mecánica</label>
          <input
            type="number"
            className="input-field"
            value={mechanicalRevision}
            onChange={(e) => setMechanicalRevision(parseFloat(e.target.value) || 0)}
            min="0"
            step="10"
          />
        </div>

        <div className="input-group">
          <label className="input-label">3. Documentación RTA</label>
          <input
            type="number"
            className="input-field"
            value={rtaDocumentation}
            onChange={(e) => setRtaDocumentation(parseFloat(e.target.value) || 0)}
            min="0"
            step="10"
          />
        </div>

        <div className="input-group">
          <label className="input-label">4. Transporte Internacional</label>
          <input
            type="number"
            className="input-field"
            value={internationalTransport}
            onChange={(e) => setInternationalTransport(parseFloat(e.target.value) || 0)}
            min="0"
            step="100"
          />
        </div>
      </div>

      {/* Costos Variables */}
      <div className="section">
        <h2 className="section-title">⚙️ Costos Variables</h2>

        <div className="slider-container">
          <div className="slider-header">
            <label className="input-label">8. Homologación</label>
            <span className="slider-value">{formatCurrency(homologation)}</span>
          </div>
          <input
            type="range"
            className="slider"
            min="1200"
            max="3000"
            value={homologation}
            onChange={(e) => setHomologation(parseFloat(e.target.value))}
            step="50"
          />
          <div className="slider-range">
            <span>1200€</span>
            <span>3000€</span>
          </div>
        </div>

        <div className="slider-container">
          <div className="slider-header">
            <label className="input-label">9. Modificaciones Técnicas</label>
            <span className="slider-value">{formatCurrency(technicalModifications)}</span>
          </div>
          <input
            type="range"
            className="slider"
            min="300"
            max="900"
            value={technicalModifications}
            onChange={(e) => setTechnicalModifications(parseFloat(e.target.value))}
            step="50"
          />
          <div className="slider-range">
            <span>300€</span>
            <span>900€</span>
          </div>
        </div>

        <div className="slider-container">
          <div className="slider-header">
            <label className="input-label">10. ITV Especial</label>
            <span className="slider-value">{formatCurrency(specialITV)}</span>
          </div>
          <input
            type="range"
            className="slider"
            min="150"
            max="180"
            value={specialITV}
            onChange={(e) => setSpecialITV(parseFloat(e.target.value))}
            step="5"
          />
          <div className="slider-range">
            <span>150€</span>
            <span>180€</span>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div className="section results">
        <h2 className="section-title">📊 Cálculos e Impuestos</h2>

        <div className="result-row">
          <span className="result-label">Base IVA</span>
          <span className="result-value">{formatCurrency(ivaBase)}</span>
        </div>
        <div className="intermediate-calc">
          Vehículo + Transporte + Revisión + RTA
        </div>

        <div className="result-row">
          <span className="result-label">5. IVA (21%)</span>
          <span className="result-value">{formatCurrency(iva)}</span>
        </div>

        <div className="result-row">
          <span className="result-label">6. DUA (10%)</span>
          <span className="result-value">{formatCurrency(dua)}</span>
        </div>
        <div className="intermediate-calc">
          10% sobre el precio del vehículo
        </div>

        <div className="result-row">
          <span className="result-label">7. Impuesto Matriculación (14.75%)</span>
          <span className="result-value">{formatCurrency(registrationTax)}</span>
        </div>
        <div className="intermediate-calc">
          14.75% sobre la Base IVA
        </div>
      </div>

      {/* Total */}
      <div className="total-section">
        <div className="total-label">💎 COSTO TOTAL</div>
        <div className="total-value">{formatCurrency(totalCost)}</div>
      </div>
    </div>
  );
}

export default App;
