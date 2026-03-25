// Función para normalizar caracteres (quitar acentos y Ñ)
const normalizeText = (text) => {
  const replacements = {
    'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U',
    'Ü': 'U', 'Ñ': 'N', 'á': 'a', 'é': 'e', 'í': 'i',
    'ó': 'o', 'ú': 'u', 'ü': 'u', 'ñ': 'n'
  };
  
  return text.replace(/[ÁÉÍÓÚÜÑáéíóúüñ]/g, match => replacements[match]);
};

// Obtener primera vocal interna del apellido paterno
const getFirstInternalVowel = (apellido) => {
  const normalizedApellido = normalizeText(apellido).toUpperCase();
  
  // Buscar la primera vocal después de la primera letra
  for (let i = 1; i < normalizedApellido.length; i++) {
    const char = normalizedApellido[i];
    if ('AEIOU'.includes(char)) {
      return char;
    }
  }
  
  // Si no hay vocal interna, buscar la primera vocal en todo el apellido
  for (let i = 0; i < normalizedApellido.length; i++) {
    const char = normalizedApellido[i];
    if ('AEIOU'.includes(char)) {
      return char;
    }
  }
  
  return 'X'; // Si no hay vocales, usar X
};

// Obtener las 4 letras iniciales del CUE
const getInitialLetters = (apellidoPaterno, apellidoMaterno, nombre) => {
  // Normalizar y convertir a mayúsculas
  const normalizedPaterno = normalizeText(apellidoPaterno).toUpperCase();
  const normalizedMaterno = normalizeText(apellidoMaterno).toUpperCase();
  const normalizedNombre = normalizeText(nombre).toUpperCase();
  
  // Validar que no estén vacíos
  const primeraLetraPaterno = normalizedPaterno[0] || 'X';
  const primeraVocalInterna = getFirstInternalVowel(normalizedPaterno);
  const primeraLetraMaterno = normalizedMaterno[0] || 'X';
  const primeraLetraNombre = normalizedNombre[0] || 'X';
  
  console.log('Debug Letras:', {
    paterno: normalizedPaterno,
    primeraLetraPaterno,
    primeraVocalInterna,
    materno: normalizedMaterno,
    primeraLetraMaterno,
    nombre: normalizedNombre,
    primeraLetraNombre,
    resultado: `${primeraLetraPaterno}${primeraVocalInterna}${primeraLetraMaterno}${primeraLetraNombre}`
  });
  
  return `${primeraLetraPaterno}${primeraVocalInterna}${primeraLetraMaterno}${primeraLetraNombre}`;
};

// Obtener la fecha en formato YYMMDD (CORREGIDO - SIN PROBLEMAS DE ZONA HORARIA)
const getFormattedDate = (fecha) => {
  if (!fecha) return '';
  
  // Parsear la fecha manualmente para evitar problemas de zona horaria
  const [year, month, day] = fecha.split('-');
  const twoDigitYear = year.slice(-2);
  const formattedDate = `${twoDigitYear}${month}${day}`;
  
  console.log('Fecha procesada:', { 
    fechaOriginal: fecha, 
    año: year, 
    mes: month, 
    día: day,
    formattedDate 
  });
  
  return formattedDate;
};

// Validar matrícula
const validateMatricula = (matricula) => {
  if (!matricula) return { isValid: false, error: 'Matrícula requerida' };
  const matriculaStr = matricula.toString();
  if (!/^\d+$/.test(matriculaStr)) return { isValid: false, error: 'Solo números' };
  if (matriculaStr.length !== 9) return { isValid: false, error: 'Debe tener exactamente 9 dígitos' };
  return { isValid: true, error: null };
};

// Calcular suma de los últimos 4 dígitos
const calculateSumLastDigits = (matricula) => {
  const matriculaStr = matricula.toString();
  const lastDigits = matriculaStr.slice(-4);
  const sum = lastDigits.split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);
  
  console.log('Matrícula procesada:', {
    matricula: matriculaStr,
    ultimos4: lastDigits,
    suma: sum
  });
  
  return sum;
};

// Función principal para generar el CUE
export const generateCUE = (data) => {
  const { 
    nombre = '', 
    apellidoPaterno = '', 
    apellidoMaterno = '', 
    fechaNacimiento = '', 
    genero = '', 
    entidadFederativa = '',
    matricula = ''
  } = data;
  
  console.log('Datos recibidos:', data);
  
  // Validar matrícula primero
  const validation = validateMatricula(matricula);
  if (!validation.isValid) {
    return { cue: null, error: validation.error };
  }
  
  // Validar que todos los campos estén llenos
  if (!nombre || !apellidoPaterno || !apellidoMaterno) {
    return { cue: null, error: 'Complete nombres y apellidos' };
  }
  
  if (!fechaNacimiento) {
    return { cue: null, error: 'Seleccione fecha de nacimiento' };
  }
  
  if (!genero) {
    return { cue: null, error: 'Seleccione género' };
  }
  
  if (!entidadFederativa) {
    return { cue: null, error: 'Seleccione entidad federativa' };
  }
  
  try {
    // 1. Generar las 4 letras iniciales
    const letters = getInitialLetters(apellidoPaterno, apellidoMaterno, nombre);
    
    // 2. Formatear fecha
    const formattedDate = getFormattedDate(fechaNacimiento);
    
    // 3. Género y estado
    const generoEstado = `${genero}${entidadFederativa}`;
    
    // 4. Calcular suma matemática
    const sum = calculateSumLastDigits(matricula);
    
    // 5. Construir CUE final
    const cue = `${letters}${formattedDate}${generoEstado}-${sum}`;
    
    console.log('CUE Generado:', {
      letters,
      formattedDate,
      generoEstado,
      sum,
      cue
    });
    
    return { cue, error: null };
  } catch (error) {
    console.error('Error generando CUE:', error);
    return { cue: null, error: 'Error al generar el código' };
  }
};