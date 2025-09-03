import { useState } from "react"
import { Carditem } from "./Carditem.jsx"
export const Listado = ({listadoTarea, finalizar, eliminar}) => {

  const [filtro,setFiltro] =  useState("Todas")
  const filtradoTareas = listadoTarea.filter(tarea => {
    if(filtro === "Completadas") return tarea.completada;
    if(filtro === "Pendientes") return !tarea.completada
    return true;
  })
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-800"> 📃 Mis Tareas</h2>
      </div>
      <div className="flex space-x-2 mb-6 ">
        {
          ['Todas', 'Pendientes', 'Completadas'].map
          (tipoFiltro =>(
            <button
              key={tipoFiltro}
              onClick={()=> setFiltro(tipoFiltro)}
              className={`px-3 text-sm rounded-full font-medium transition-all duration-200 ${
                filtro === tipoFiltro
                ? 'bg-blue-500 text-white shadow-lg'
                :"bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {tipoFiltro}
            </button>
          ))
        }

      </div>
      <div className="space-y-3 max-h-96 overflow-auto">
        {filtradoTareas.length === 0 ? (
          
        <div className="text-center py-8">
          <div className="text-4xl mb-3">📑</div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">No hay Tareas {filtro === 'Todas' ? '' : filtro}</h3>
          <p className="text-sm text-gray-500 ">
            {
              filtro === 'Todas'
              ? 'Agrega tus tareas para que puedas verlas aqui'
              : `No tienes tareas ${filtro}`
            }
          </p>
        </div>
        ):(
            filtradoTareas.map(t=>{
              return <Carditem 
              key={t.id} 
              tareas={t} 
              finalizar={finalizar}
              eliminar={eliminar}
              />
            })
          )}
      </div>
    </div>
  )
}
