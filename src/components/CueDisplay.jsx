const CueDisplay = ({ cueResult }) => {
  const { cue, error } = cueResult;

  return (
    <div className="cue-display">
      <h2>Código Único Estudiantil (CUE)</h2>
      <div className={`cue-box ${error ? 'error' : 'success'}`}>
        {error ? (
          <span className="error-text">{error}</span>
        ) : cue ? (
          <span className="cue-text">{cue}</span>
        ) : (
          <span className="placeholder-text">Complete todos los campos para generar el código</span>
        )}
      </div>
    </div>
  );
};

export default CueDisplay;