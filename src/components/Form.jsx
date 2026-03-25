import { useState, useMemo, useCallback } from 'react';
import { estados } from '../constants/estados';
import { generateCUE } from '../utils/cueGenerator';
import CueDisplay from './CueDisplay';

const Form = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    fechaNacimiento: '',
    genero: '',
    entidadFederativa: '',
    matricula: ''
  });

  const matriculaError = useMemo(() => {
    const matricula = formData.matricula;
    if (!matricula) return '';
    if (!/^\d+$/.test(matricula)) return 'Solo números';
    if (matricula.length !== 9) return 'Debe tener exactamente 9 dígitos';
    return '';
  }, [formData.matricula]);

  const cueResult = useMemo(() => {
    return generateCUE(formData);
  }, [formData]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    
    if (name === 'nombre' || name === 'apellidoPaterno' || name === 'apellidoMaterno') {
      if (/\d/.test(value)) return;
      setFormData(prev => ({ ...prev, [name]: value.toUpperCase() }));
      return;
    }
    
    if (name === 'matricula') {
      if (value && !/^\d*$/.test(value)) return;
      if (value.length <= 9) {
        setFormData(prev => ({ ...prev, [name]: value }));
      }
      return;
    }
    
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  return (
    <div className="form-container">
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre(s):</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej: JUAN"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="apellidoPaterno">Apellido Paterno:</label>
          <input
            type="text"
            id="apellidoPaterno"
            name="apellidoPaterno"
            value={formData.apellidoPaterno}
            onChange={handleChange}
            placeholder="Ej: PEREZ"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="apellidoMaterno">Apellido Materno:</label>
          <input
            type="text"
            id="apellidoMaterno"
            name="apellidoMaterno"
            value={formData.apellidoMaterno}
            onChange={handleChange}
            placeholder="Ej: LOPEZ"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="fechaNacimiento">Fecha de Nacimiento:</label>
          <input
            type="date"
            id="fechaNacimiento"
            name="fechaNacimiento"
            value={formData.fechaNacimiento}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="genero">Género:</label>
          <select
            id="genero"
            name="genero"
            value={formData.genero}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione...</option>
            <option value="H">Hombre (H)</option>
            <option value="M">Mujer (M)</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="entidadFederativa">Entidad Federativa:</label>
          <select
            id="entidadFederativa"
            name="entidadFederativa"
            value={formData.entidadFederativa}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione...</option>
            {estados.map(estado => (
              <option key={estado.codigo} value={estado.codigo}>
                {estado.nombre} ({estado.codigo})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="matricula">Matrícula Estudiantil (9 dígitos):</label>
          <input
            type="text"
            id="matricula"
            name="matricula"
            value={formData.matricula}
            onChange={handleChange}
            placeholder="Ej: 202315984"
            className={matriculaError ? 'error-input' : ''}
            required
          />
          {matriculaError && <span className="error-message">{matriculaError}</span>}
        </div>
      </form>

      <CueDisplay cueResult={cueResult} />
    </div>
  );
};

export default Form;