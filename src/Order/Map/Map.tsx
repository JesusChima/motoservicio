import { type CSSProperties } from 'react';

const estiloMapa: CSSProperties = {
  backgroundImage: `url('https://via.placeholder.com/600x300')`,
};

const estiloFont: CSSProperties = {
  fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24",
};

function Map() {
  return (
    <section className="bg-surface-container-lowest rounded-2xl border border-border-subtle/80">
      <div className="px-5 py-3 border-b border-border-subtle/80 flex items-center justify-between">
        <h2 className="text-xs font-bold text-on-surface uppercase tracking-wider">
          Ruta proyectada
        </h2>
        <span className="text-xs font-bold text-secondary bg-surface-container-low px-2 py-1 rounded">
          3.8 km • 12 min
        </span>
      </div>

      <div className="relative w-full h-64 bg-slate-100 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center filter saturate-75 brightness-95 opacity-80" 
          style={estiloMapa}
        >
          <div className="absolute left-6 bottom-7 flex flex-col items-center">
            <span className="bg-slate-900/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow mb-1 whitespace-nowrap">
              Mi Ubicación
            </span>
            <span 
              className="material-symbols-outlined text-orange-600 bg-white border-2 border-white shadow-md flex items-center justify-center rounded-full p-1" 
              style={estiloFont}
            >
              location_on
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Map;