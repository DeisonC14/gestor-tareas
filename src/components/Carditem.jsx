

export const Carditem = ({tareas, finalizar, eliminar}) => {
  return (
    <div className={`p-4 rounded-lg border-2 transition-all duration-300 ${
      tareas.completada ? 'bg-green-100 border-green-300 text-green-800' : 'bg-white border-gray-300 hover:border-blue-400'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <input 
          type="checkbox"
          onChange={()=>finalizar(tareas.id)}
          checked={tareas.completada} 
          className="w-5 text-blue-600 rounded focus:ring-blue-500"
          />
          <span className={`font-medium ${tareas.completada ? 'line-through' : ''}`}>
            {tareas.titulo}
          </span>
        </div>
        <button onClick={()=>eliminar(tareas.id)} className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors duration-200">Eliminar</button>

      </div>
      <p className="mt-2 text-sm text-gray-600">{tareas.descripcion}</p>
      <div className="mt-2 flex space-x-2 ">
        <span className={`px-2 py-1 text-xs rounded-full ${tareas.prioridad === 'alta' ? 'bg-red-200 text-red-800' : tareas.prioridad === 'media' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'}`}>
          {tareas.prioridad}

        </span>
        <span className="px-2 py-1 text-xs bg-gray-200 text-gray-800 rounded-full">
          {tareas.categoria}
        </span>
      </div>
    </div>
  )
}
