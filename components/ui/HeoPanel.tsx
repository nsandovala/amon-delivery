"use client";

interface PanelProps {
  username: string;
}

export default function HeoPanel({ username }: PanelProps) {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/10 shadow-xl mt-6">
      <h2 className="text-lg font-semibold text-emerald-300">
        HEO • Asistente
      </h2>

      <p className="text-slate-300 text-sm mt-3 leading-relaxed">
        Hola {username}, hoy tu meta es validar tu primera ruta en Placilla.
        <br />
        Comienza con <strong>5 pedidos bien entregados</strong> antes de pensar en crecer.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="text-center p-3 rounded-xl bg-slate-800/40 border border-white/10">
          <p className="text-xs text-slate-400">Pedidos hoy</p>
          <p className="text-xl font-bold text-white">0 / 5</p>
        </div>

        <div className="text-center p-3 rounded-xl bg-slate-800/40 border border-white/10">
          <p className="text-xs text-slate-400">Tiempo estimado</p>
          <p className="text-xl font-bold text-white">2 h</p>
        </div>
      </div>

      <button className="mt-5 w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 transition-all font-semibold text-slate-900">
        Activar ruta piloto
      </button>

      <p className="text-xs text-slate-500 mt-3">
        HEO solo te mostrará los datos esenciales para tomar buenas decisiones.
      </p>
    </div>
  );
}
