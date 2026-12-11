import type { TaskInput } from './task'

export interface ValidationErrors {
  nome?: string
  descricao?: string
  data?: string
}

export function validateTaskInput(input: Partial<TaskInput>): ValidationErrors {
  const errors: ValidationErrors = {}
  const nome = (input.nome ?? '').trim()
  const descricao = (input.descricao ?? '').trim()
  const data = (input.data ?? '').trim()

  if (!nome) {
    errors.nome = 'O nome é obrigatório.'
  } else if (nome.length < 2) {
    errors.nome = 'O nome deve ter pelo menos 2 caracteres.'
  } else if (nome.length > 120) {
    errors.nome = 'O nome deve ter no máximo 120 caracteres.'
  }

  if (descricao.length > 1000) {
    errors.descricao = 'A descrição deve ter no máximo 1000 caracteres.'
  }

  if (!data) {
    errors.data = 'A data é obrigatória.'
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) {
    errors.data = 'Informe uma data válida.'
  } else {
    const parsed = new Date(data + 'T00:00:00')
    if (Number.isNaN(parsed.getTime())) {
      errors.data = 'Informe uma data válida.'
    }
  }

  return errors
}

export function isValidTaskInput(input: Partial<TaskInput>): input is TaskInput {
  return Object.keys(validateTaskInput(input)).length === 0
}

export function validateSubtaskName(nome: string): string | null {
  const trimmed = (nome ?? '').trim()
  if (!trimmed) return 'O nome da subtarefa é obrigatório.'
  if (trimmed.length > 120) return 'O nome deve ter no máximo 120 caracteres.'
  return null
}
