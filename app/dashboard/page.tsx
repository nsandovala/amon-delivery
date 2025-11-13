import MetricCard from "@/components/ui/MetricCard";
import HeoPanel from "@/components/ui/HeoPanel";

export default function DashboardPage() {
  return (
    <main className="max-w-6xl mx-auto space-y-12">
      
      <div className="space-y-2">
        <span className="px-3 py-1 bg-emerald-600/30 rounded-full text-emerald-300 text-xs">
          Fase piloto · Placilla / Curauma
        </span>
        <h1 className="text-4xl font-bold">AMON Delivery</h1>
        <p className="text-gray-300">
          Panel pensado para manos cansadas. Sin ruido, solo datos que importan.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <MetricCard label="Meta 90 días" value="50 tiendas" helper="Validación real en la V Región." />
        <MetricCard label="Tickets medios" value="$8.000" helper="Promedio esperado por pedido." />
        <MetricCard label="Comisión AMON" value="$1.000" helper="Solo si tu venta se concreta." />
      </div>

      <HeoPanel username="Nelson" />

    </main>
  );
}
