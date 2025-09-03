import { HeaderTarea } from "./components/HeaderTarea.jsx"
import { Estadistica } from "./components/Estadistica.jsx"
import { useEffect, useState, useRef } from "react"
import { Listado } from "./components/Listado.jsx"
function App() {
  // const tareas = [
  //   {
  //     id:1,
  //     titulo:"Prueba",
  //     Prioridad: "alta",
  //     categoria: "Soporte",
  //     completada: true
  //   },
  //    {
  //     id:2,
  //     titulo:"Prueba",
  //     Prioridad: "alta",
  //     categoria: "Mantenimiento",
  //     completada: false
  //   }
  // ]
  const [tarea, setTarea]= useState([])
  const[total, setTotal]=useState(0)
  const[newTarea, setNewTarea] = useState({
      titulo:"",
      prioridad: "media",
      categoria: "",
      completada: false,
      descripcion: ""
})
const tituloRef = useRef(null);
useEffect(()=>{
  if(tituloRef.current){
    tituloRef.current.focus();
  }}, [])

const agregarTarea = ()=>{
  if(newTarea.titulo.trim()==='' && newTarea.descripcion.trim() === '' && newTarea.categoria.trim() === ''){
    alert("Por favor completa el titulo y la descripcion")
    return
  }
  const objeto={
    id:total + 1,
    titulo:newTarea.titulo,
    prioridad: newTarea.prioridad,
    categoria: newTarea.categoria,
    completada: false,
    descripcion:newTarea.descripcion
  }
  setTotal(total+1)
  setTarea((siguiente) =>[...siguiente,objeto])
  setNewTarea({
    titulo:"",
    prioridad: "media",
    categoria: "",
    completada: false,
    descripcion: ""
})
}

const finalizarTarea = (id)=>{
  setTarea(tarea.map(t=>
    t.id === id ? { ...t, completada: !t.completada } : t
  ))
}
const eliminar =(id)=>{
  setTarea(tarea.filter(t=> t.id !== id));
}


  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
        <div className="max-w-4xl mx-auto">
            <HeaderTarea />
            <Estadistica tarea={tarea}/>
            <div className="grid lg:grid-cols-2 grid-cols-1 gap-8 mt-8" >
              <div className="bg-white rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">➕  Agregar nueva tarea</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Titulo</label>
                    <input ref={tituloRef} type="text" value={newTarea.titulo} onChange={(e)=>setNewTarea({...newTarea, titulo:e.target.value})} className="w-full px-4 py-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Crear Tarea" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">categoria</label>
                    <input type="text" value={newTarea.categoria} onChange={(e)=>setNewTarea({...newTarea, categoria:e.target.value})} className="w-full px-4 py-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Bug, Soporte, Reporte" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Descripcion</label>
                    <textarea value={newTarea.descripcion} onChange={(e)=>setNewTarea({...newTarea, descripcion:e.target.value})}className="w-full px-4 py-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Escribe los detalles de las tareas " rows={3}></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Prioridad</label>
                    <select 
                    value={newTarea.prioridad} onChange={(e)=>setNewTarea({...newTarea, prioridad: e.target.value})}className="w-full px-4 py-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="baja">Baja</option>
                      <option value="media">Media</option>
                      <option value="alta">Alta</option>

                    </select>
                  </div>
                  <div>
                    <button onClick={agregarTarea}
                    className="w-full bg-gradient-to-br from-blue-500 to bg-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-500 hover:to-purple-700 transition-all duration-300 hover:scale-105 cursor-pointer">Agregar tarea</button>
                  </div>
                </div>

              </div>
              <div>
                <Listado listadoTarea={tarea} finalizar={finalizarTarea} eliminar={eliminar}/>
              </div>
            </div>
        </div>
      </div>
        
    </>
  )
}

export default App;
