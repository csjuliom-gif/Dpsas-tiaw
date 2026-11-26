import type { FiltroCategoria, FiltroTipo } from '../tipos'
import { categorias } from '../dados'

type FiltrosProps = {
  filtroTipo: FiltroTipo
  onMudarTipo: (filtro: FiltroTipo) => void
  filtroCategoria: FiltroCategoria
  onMudarCategoria: (filtro: FiltroCategoria) => void
}

export function Filtros({ filtroTipo, onMudarTipo, filtroCategoria, onMudarCategoria }: FiltrosProps) {
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {(['todos', 'receita', 'despesa'] as const).map((f) => (
          <button
            key={f}
            onClick={() => onMudarTipo(f)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              filtroTipo === f ? 'bg-cruzeiro text-white' : 'bg-cruzeiro-claro text-cruzeiro'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        <button
          onClick={() => onMudarCategoria('todas')}
          className={`rounded-full px-3 py-1 text-sm ${
            filtroCategoria === 'todas' ? 'bg-cruzeiro text-white' : 'bg-slate-200 text-slate-700'
          }`}
        >
          todas
        </button>
        {categorias.map((c) => (
          <button
            key={c}
            onClick={() => onMudarCategoria(c)}
            className={`rounded-full px-3 py-1 text-sm ${
              filtroCategoria === c ? 'bg-cruzeiro text-white' : 'bg-slate-200 text-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
