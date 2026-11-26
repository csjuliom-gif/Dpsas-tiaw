import { useState } from 'react'
import { FormTransacao } from './components/FormTransacao'
import { Resumo } from './components/Resumo'
import { Filtros } from './components/Filtros'
import { ListaTransacoes } from './components/ListaTransacoes'
import { transacoesIniciais } from './dados'
import type { FiltroCategoria, FiltroTipo, Transacao } from './tipos'

function App() {
  const [transacoes, setTransacoes] = useState<Transacao[]>(transacoesIniciais)
  const [filtroTipo, setFiltroTipo] = useState<FiltroTipo>('todos')
  const [filtroCategoria, setFiltroCategoria] = useState<FiltroCategoria>('todas')

  const adicionar = (t: Transacao) => setTransacoes((ts) => [...ts, t])
  const alternarPaga = (id: string) =>
    setTransacoes((ts) => ts.map((t) => (t.id === id ? { ...t, paga: !t.paga } : t)))
  const remover = (id: string) => setTransacoes((ts) => ts.filter((t) => t.id !== id))

  const listaReceitas = transacoes.filter((t) => t.tipo === 'receita')
  const listaDespesas = transacoes.filter((t) => t.tipo === 'despesa')
  let receitas = 0
  for (const t of listaReceitas) receitas += t.valor
  let despesas = 0
  for (const t of listaDespesas) despesas += t.valor
  const saldo = receitas - despesas

  const visiveis = transacoes.filter(
    (t) =>
      (filtroTipo === 'todos' ? true : t.tipo === filtroTipo) &&
      (filtroCategoria === 'todas' ? true : t.categoria === filtroCategoria),
  )

  return (
    <div className="bg-slate-50">
      <header className="bg-cruzeiro text-white">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="text-3xl font-bold">Controle de Gastos</h1>
          <p className="mt-1 text-blue-100">Receitas e despesas do mês</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <Resumo receitas={receitas} despesas={despesas} saldo={saldo} />

        <div className="grid gap-6 lg:grid-cols-3">
          <FormTransacao onAdicionar={adicionar} />

          <section className="space-y-4 lg:col-span-2">
            <h2 className="text-xl font-bold text-cruzeiro">Transações</h2>
            <Filtros
              filtroTipo={filtroTipo}
              onMudarTipo={setFiltroTipo}
              filtroCategoria={filtroCategoria}
              onMudarCategoria={setFiltroCategoria}
            />
            <ListaTransacoes transacoes={visiveis} onAlternarPaga={alternarPaga} onRemover={remover} />
          </section>
        </div>
      </main>

      <footer className="mt-12 bg-cruzeiro-escuro py-6 text-center text-sm text-blue-200">
        Julio Cesar Martins Junior - TIAW IFTM - 2026
      </footer>
    </div>
  )
}

export default App
