import { moeda } from '../dados'

type ResumoProps = {
  receitas: number
  despesas: number
  saldo: number
}

export function Resumo({ receitas, despesas, saldo }: ResumoProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl bg-white p-5 shadow-md">
        <h3 className="text-sm font-semibold text-slate-500">Receitas</h3>
        <p className="mt-1 text-2xl font-bold text-emerald-600">{moeda.format(receitas)}</p>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-md">
        <h3 className="text-sm font-semibold text-slate-500">Despesas</h3>
        <p className="mt-1 text-2xl font-bold text-red-600">{moeda.format(despesas)}</p>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-md">
        <h3 className="text-sm font-semibold text-slate-500">Saldo</h3>
        <p className={saldo < 0 ? 'mt-1 text-2xl font-bold text-red-600' : 'mt-1 text-2xl font-bold text-cruzeiro'}>
          {moeda.format(saldo)}
        </p>
      </div>
    </section>
  )
}
