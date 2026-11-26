import type { Transacao } from '../tipos'
import { moeda } from '../dados'

type ListaTransacoesProps = {
  transacoes: Transacao[]
  onAlternarPaga: (id: string) => void
  onRemover: (id: string) => void
}

export function ListaTransacoes({ transacoes, onAlternarPaga, onRemover }: ListaTransacoesProps) {
  if (transacoes.length === 0) {
    return <p className="rounded-lg bg-white p-6 text-center text-slate-500">Nenhuma transação encontrada.</p>
  }

  return (
    <ul className="space-y-2">
      {transacoes.map((t) => (
        <li key={t.id} className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm transition hover:shadow-md">
          <input
            type="checkbox"
            checked={t.paga}
            onChange={() => onAlternarPaga(t.id)}
            aria-label={`Marcar ${t.descricao} como paga`}
          />

          <div className="flex-1">
            <p className={t.paga ? 'font-semibold text-slate-400 line-through' : 'font-semibold text-slate-800'}>
              {t.descricao}
            </p>
            <p className="text-xs text-slate-500">
              {t.categoria} · {t.paga ? (t.tipo === 'receita' ? 'recebida' : 'paga') : 'pendente'}
            </p>
          </div>

          <span className={t.tipo === 'receita' ? 'font-bold text-emerald-600' : 'font-bold text-red-600'}>
            {t.tipo === 'receita' ? '+ ' : '− '}
            {moeda.format(t.valor)}
          </span>

          <button
            onClick={() => onRemover(t.id)}
            aria-label={`Remover ${t.descricao}`}
            className="rounded px-2 text-red-600 hover:bg-red-100"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}
