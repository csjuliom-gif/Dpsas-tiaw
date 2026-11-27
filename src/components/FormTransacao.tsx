import { useState, type FormEvent } from 'react'
import type { Categoria, TipoTransacao, Transacao } from '../tipos'
import { categorias } from '../dados'

type FormTransacaoProps = {
  onAdicionar: (transacao: Transacao) => void
}

export function FormTransacao({ onAdicionar }: FormTransacaoProps) {
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [categoria, setCategoria] = useState<Categoria>('alimentação')
  const [tipo, setTipo] = useState<TipoTransacao>('despesa')
  const [enviado, setEnviado] = useState(false)

  const descricaoInvalida = descricao.trim().length < 3
  const valorInvalido = !(Number(valor) > 0)
  const invalido = descricaoInvalida || valorInvalido

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setEnviado(true)
    if (invalido) return

    onAdicionar({
      id: crypto.randomUUID(),
      descricao: descricao.trim(),
      valor: Number(valor),
      categoria,
      tipo,
      paga: false,
    })

    setDescricao('')
    setValor('')
    setEnviado(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow-md">
      <h2 className="text-xl font-bold text-cruzeiro">Nova transação</h2>

      <label className="block">
        <span className="text-sm font-semibold text-slate-700">Descrição</span>
        <input
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Ex.: Conta de água"
          className="mt-1 w-full rounded border px-3 py-2 focus:outline-2 focus:outline-cruzeiro"
        />
        {enviado && descricaoInvalida && (
          <p className="mt-1 text-sm text-red-600">A descrição precisa ter pelo menos 3 letras.</p>
        )}
      </label>

      <label className="block">
        <span className="text-sm font-semibold text-slate-700">Valor (R$)</span>
        <input
          type="number"
          step="0.01"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="0,00"
          className="mt-1 w-full rounded border px-3 py-2 focus:outline-2 focus:outline-cruzeiro"
        />
        {enviado && valorInvalido && <p className="mt-1 text-sm text-red-600">O valor precisa ser maior que zero.</p>}
      </label>

      <label className="block">
        <span className="text-sm font-semibold text-slate-700">Categoria</span>
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value as Categoria)}
          className="mt-1 w-full rounded border px-3 py-2 focus:outline-2 focus:outline-cruzeiro"
        >
          {categorias.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <div className="flex gap-6">
        <label className="flex items-center gap-2">
          <input type="radio" checked={tipo === 'receita'} onChange={() => setTipo('receita')} />
          Receita
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" checked={tipo === 'despesa'} onChange={() => setTipo('despesa')} />
          Despesa
        </label>
      </div>

      <button className="w-full rounded-lg bg-cruzeiro px-4 py-2 font-bold text-white transition hover:bg-cruzeiro-escuro active:scale-95">
        Adicionar
      </button>
    </form>
  )
}
