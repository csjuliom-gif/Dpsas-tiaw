import type { Categoria, Transacao } from './tipos'

export const categorias: Categoria[] = ['salário', 'casa', 'alimentação', 'transporte', 'lazer', 'outros']

export const transacoesIniciais: Transacao[] = [
  { id: '1', descricao: 'Salário', valor: 2000, categoria: 'salário', tipo: 'receita', paga: true },
  { id: '2', descricao: 'Aluguel', valor: 700, categoria: 'casa', tipo: 'despesa', paga: true },
  { id: '3', descricao: 'Conta de luz', valor: 120, categoria: 'casa', tipo: 'despesa', paga: false },
  { id: '4', descricao: 'Mercado do mês', valor: 450, categoria: 'alimentação', tipo: 'despesa', paga: true },
  { id: '5', descricao: 'Passe de ônibus', valor: 220, categoria: 'transporte', tipo: 'despesa', paga: true },
  { id: '6', descricao: 'Cinema', valor: 60, categoria: 'lazer', tipo: 'despesa', paga: false },
]

export const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
