// Quantas respostas tem cada pergunta, na ordem de questions.ts. Fica separado
// dos textos para validar o progresso salvo sem baixar as perguntas, que são
// carregadas à parte. Um teste confere que os dois arquivos batem.
export const ANSWER_COUNTS: readonly number[] = Array.from(
  { length: 30 },
  () => 4,
)
