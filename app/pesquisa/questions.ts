/* =========================================================
   PESQUISA DE LEAD · AULA FECHADA 2ª FASE (07/12)
   origem: 'base' = mesma pergunta/opções da pesquisa da Repescagem OAB 47
                    (permite reaproveitar o modelo de score da 2ª fase)
           'nova' = sugestão nova para esta aula
   A área de 2ª fase vai no formulário, não aqui.
   A chave enviada pro endpoint é o próprio texto da pergunta.
   ========================================================= */

export type Answers = Record<string, string>

export type Question = {
  id: string
  origem: 'base' | 'nova'
  q: string
  opts: string[]
  show?: (a: Answers) => boolean
}

export const QUESTIONS: Question[] = [
  {
    id: 'idade',
    origem: 'base',
    q: 'Qual a sua idade?',
    opts: ['18-24 anos', '25-29 anos', '30-34 anos', '35-39 anos', '40-44 anos', '45-49 anos', '50 anos ou +'],
  },
  {
    id: 'formacao',
    origem: 'base',
    q: 'É bacharel ou estudante de Direito?',
    opts: ['Bacharel', 'Estudante'],
  },
  {
    id: 'repescagem',
    origem: 'nova',
    q: 'Você vai fazer a 2ª fase pela repescagem?',
    opts: ['Sim, vou pela repescagem', 'Não, ainda vou fazer a 1ª fase', 'Ainda não sei'],
  },
  {
    id: 'vezes',
    origem: 'nova',
    q: 'Quantas vezes você já fez a prova da 2ª fase?',
    opts: ['Nenhuma, será a primeira', '1 vez', '2 vezes', '3 vezes ou mais'],
  },
  {
    id: 'dificuldade',
    origem: 'nova',
    q: 'O que mais pesa pra você na prova da 2ª fase?',
    opts: ['A peça prático-profissional', 'As questões discursivas', 'O tempo de prova', 'Usar o vade mecum na prova', 'Ainda não sei'],
  },
  {
    id: 'tempo_estudo',
    origem: 'base',
    q: 'Há quanto tempo estuda pra OAB?',
    opts: ['Ainda não comecei', '1 - 6 meses', '6 meses - 1 ano', '1 ano - 2 anos', '2 - 3 anos', 'Mais de 3 anos'],
  },
  {
    id: 'aluno',
    origem: 'base',
    q: 'É ou já foi aluno VDE OAB?',
    opts: ['Não', 'Já. 1ª Fase', 'Já. 2ª Fase', 'Já. 1ª e 2ª Fase'],
  },
  {
    id: 'conhece',
    origem: 'base',
    q: 'Há quanto tempo conhece o Método VDE?',
    opts: ['Conheci agora', '1 - 6 meses', '7 meses - 1 ano', '1 ano - 2 anos', 'Mais de 2 anos'],
  },
  {
    id: 'quando',
    origem: 'base',
    q: 'Pretende voltar a estudar para a 2ª fase quando?',
    opts: ['Imediatamente', 'Ainda neste mês', 'Daqui 1 mês', 'Não pensei nisso'],
  },
]

/** Pergunta aberta opcional no fim (base, mesma da Repescagem OAB 47) */
export const OPEN_QUESTION = 'Se você fosse fazer um curso pago para a 2ª fase da OAB, o que tornaria ele perfeito?'
