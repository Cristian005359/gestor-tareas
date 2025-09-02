function TareaItem({ t, onToggle, onDelete }){
  return (
    <div className="border rounded-xl p-4 flex flex-col gap-2">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <input type="checkbox" className="w-5 h-5" checked={t.estado==='completada'} onChange={()=>onToggle(t.id)} />
          <div>
            <p className={"font-medium " + (t.estado==='completada' ? 'line-through text-slate-500' : 'text-slate-800')}>{t.titulo}</p>
            <p className="text-sm text-slate-500">{t.descripcion || 'Sin descripción'}</p>
          </div>
        </div>
        <button onClick={()=>onDelete(t.id)} className="text-xs border px-2 py-1 rounded-md bg-red-50 border-red-200 text-red-600">Eliminar</button>
      </div>
      <div className="flex items-center gap-2">
        <span className="badge gray">{t.categoria}</span>
        {t.prioridad === 'Alta' && <span className="badge yellow">Prioridad alta</span>}
        {t.prioridad === 'Media' && <span className="badge gray">Prioridad media</span>}
        {t.prioridad === 'Baja' && <span className="badge green">Prioridad baja</span>}
      </div>
    </div>
  )
}

export default function ListaTareas({ tareas, filtro, onFiltro, onToggle, onDelete }){
  const tabs = [
    { key:'todas', label:'Todas' },
    { key:'pendientes', label:'Pendientes' },
    { key:'completadas', label:'Completadas' },
  ]
  const filtered = tareas.filter(t => {
    if(filtro==='pendientes') return t.estado!=='completada'
    if(filtro==='completadas') return t.estado==='completada'
    return true
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-800">Mis Tareas</h3>
        <div className="flex gap-2">
          {tabs.map(tab => (
            <button key={tab.key} className={'tab ' + (filtro===tab.key?'active':'')} onClick={()=>onFiltro(tab.key)}>{tab.label}</button>
          ))}
        </div>
      </div>

      {filtered.length===0 ? (
        <div className="text-center text-slate-500 py-10">
          <p>No hay tareas</p>
          <p className="text-xs">Agrega tu primera tarea</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(t => (
            <TareaItem key={t.id} t={t} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
