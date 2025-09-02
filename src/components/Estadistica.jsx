export default function Estadistica({ stats }) {
  return (
    <div className="space-y-4">
      {/* Barra de progreso */}
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="bg-blue-500 h-4 text-xs text-center text-white font-semibold"
          style={{ width: `${stats.progreso}%` }}
        >
          {stats.progreso}%
        </div>
      </div>
    </div>
  );
}