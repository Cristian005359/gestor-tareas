import { useMemo, useState, useEffect } from 'react'
import HeaderTarea from './components/HeaderTarea.jsx'
import Estadistica from './components/Estadistica.jsx'
import FormularioTarea from './components/FormularioTarea.jsx'
import ListaTareas from './components/ListaTareas.jsx'
import './App.css'

function App() {
  const [tareas, setTareas] = useState(() => {
    const raw = localStorage.getItem('tareas')
    return raw ? JSON.parse(raw) : []
  })
  const [filtro, setFiltro] = useState('todas') // todas | pendientes | completadas

  useEffect(() => {
    localStorage.setItem('tareas', JSON.stringify(tareas))
  }, [tareas])

  const agregarTarea = (t) => {
    setTareas(prev => [{ id: crypto.randomUUID(), estado: 'pendiente', ...t }, ...prev])
  }

  const completarTarea = (id) => {
    setTareas(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, estado: t.estado === 'completada' ? 'pendiente' : 'completada' }
          : t
      )
    )
  }

  const eliminarTarea = (id) => {
    setTareas(prev => prev.filter(t => t.id !== id))
  }

  // estadísticas de progreso
  const stats = useMemo(() => {
    const total = tareas.length
    const completadas = tareas.filter(t => t.estado === 'completada').length
    const progreso = total ? Math.round((completadas / total) * 100) : 0
    return { total, completadas, progreso }
  }, [tareas])

  return (
    <div className="min-h-screen">
      {/* Pasamos las estadísticas al header */}
      <HeaderTarea
        total={stats.total}
        completadas={stats.completadas}
        progreso={stats.progreso}
      />

      <main className="max-w-5xl mx-auto px-4 pb-12 -mt-16">
        <div className="card p-4 md:p-6 bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white">
          <Estadistica stats={stats} />
        </div>

        <section className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="card p-4 md:p-6">
            <FormularioTarea onAdd={agregarTarea} />
          </div>
          <div className="card p-4 md:p-6">
            <ListaTareas
              tareas={tareas}
              filtro={filtro}
              onFiltro={setFiltro}
              onToggle={completarTarea}
              onDelete={eliminarTarea}
            />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
