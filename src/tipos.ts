
export type TipoTransacao = 'receita' | 'despesa'

export type Categoria = 'salário' | 'casa' | 'alimentação' | 'transporte' | 'lazer' | 'outros'

export type Transacao = {
  id: string
  descricao: string
  valor: number
  categoria: Categoria
  tipo: TipoTransacao
  paga: boolean
}

export type FiltroCategoria = 'todas' | Categoria
export type FiltroTipo = 'todos' | TipoTransacao
