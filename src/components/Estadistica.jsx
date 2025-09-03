
export const Estadistica = ({tarea}) => {
  const total = tarea.length;
  const completas = tarea.filter(t => t.completada).length;
  const progreso = total > 0 ? Math.round((completas / total) * 100) : 0;
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold mb-3 text-center">Estadistica de progreso</h3>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold">{total}</div>
          <div className="text-sm opacity-25">Total</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{completas}</div>
          <div className="text-sm opacity-25">completadas</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{progreso}</div>
          <div className="text-sm opacity-90">Progreso</div>
        </div>
      </div>
      <div className="mt-4 bg-white bg-opacity-20 rounded-full h-3">
        <div className="bg-yellow-400 h-3 rounded-full transition-all duration-500" style={{width: `${progreso}%`}}>

        </div>
      </div>
    </div>
  )
}
