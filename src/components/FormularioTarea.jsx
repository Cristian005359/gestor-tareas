import { useState } from 'react'

const categorias = ['Bug', 'Soporte', 'Feature', 'Documentación']
const prioridades = ['Baja', 'Media', 'Alta']

export default function FormularioTarea({ onAdd }){
  const [titulo, setTitulo] = useState('')
  const [categoria, setCategoria] = useState(categorias[0])
  const [descripcion, setDescripcion] = useState('')
  const [prioridad, setPrioridad] = useState(prioridades[1])

  const handleSubmit = (e)=>{
    e.preventDefault()
    if(!titulo.trim()) return
    onAdd({ titulo, categoria, descripcion, prioridad })
    setTitulo(''); setDescripcion(''); setCategoria(categorias[0]); setPrioridad(prioridades[1])
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
        <span className="text-slate-500">＋</span> Agregar Nueva Tarea
      </h3>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-slate-700">Título de la tarea*</label>
        <input className="input" placeholder="Ej: Crear módulo tareas" value={titulo} onChange={e=>setTitulo(e.target.value)} />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-slate-700">Categoría*</label>
        <select className="select" value={categoria} onChange={e=>setCategoria(e.target.value)}>
          {categorias.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-slate-700">Descripción</label>
        <textarea className="input h-24 resize-y" placeholder="Describe los detalles de la tarea..." value={descripcion} onChange={e=>setDescripcion(e.target.value)} />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-slate-700">Prioridad</label>
        <select className="select" value={prioridad} onChange={e=>setPrioridad(e.target.value)}>
          {prioridades.map(p => <option key={p}>{p}</option>)}
        </select>
      </div>

      <div className="pt-2">
        <button type="submit" className="btn-primary w-full">Agregar Tarea</button>
      </div>
    </form>
  )
}
