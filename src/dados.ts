import type { Categoria, Transacao } from './tipos'

export const categorias: Categoria[] = ['trabalho', 'transporte', 'lanche', 'games', 'futebol', 'faculdade', 'outros']

export const transacoesIniciais: Transacao[] = [
  { id: '1', descricao: 'Bolsa de estágio', valor: 1200, categoria: 'trabalho', tipo: 'receita', paga: true },
  { id: '2', descricao: 'Passe de ônibus', valor: 220, categoria: 'transporte', tipo: 'despesa', paga: true },
  { id: '3', descricao: 'Lanche da cantina', valor: 25.5, categoria: 'lanche', tipo: 'despesa', paga: false },
  { id: '4', descricao: 'Ingresso do Cruzeiro', valor: 90, categoria: 'futebol', tipo: 'despesa', paga: false },
]

export const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
