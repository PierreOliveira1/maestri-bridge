import { describe, expect, it } from 'vitest';
import { questionAnswer } from '../src/webview/chat-question.ts';

describe('questionAnswer', () => {
  it('cita a pergunta e põe a escolha no campo vazio', () => {
    expect(questionAnswer('', 'Qual banco usar?', 'Postgres')).toBe(
      '> Qual banco usar?\n\nPostgres',
    );
  });

  it('acrescenta a resposta numa nova linha quando o campo já tem texto', () => {
    expect(
      questionAnswer('> Qual banco usar?\n\nPostgres', 'Quais testes?', 'Unitários'),
    ).toBe('> Qual banco usar?\n\nPostgres\n> Quais testes?\n\nUnitários');

    expect(
      questionAnswer('> Qual banco usar?\n\nPostgres\n', 'Quais testes?', 'Unitários'),
    ).toBe('> Qual banco usar?\n\nPostgres\n> Quais testes?\n\nUnitários');
  });

  it('cita cada linha de um enunciado com várias linhas', () => {
    expect(questionAnswer('', 'Linha 1\nLinha 2', 'Sim')).toBe(
      '> Linha 1\n> Linha 2\n\nSim',
    );
  });

  it('acrescenta a nova escolha com ponto e vírgula quando a última citação é a mesma pergunta', () => {
    expect(
      questionAnswer('> Qual banco usar?\n\nPostgres', 'Qual banco usar?', 'SQLite'),
    ).toBe('> Qual banco usar?\n\nPostgres; SQLite');

    expect(
      questionAnswer('> Linha 1\n> Linha 2\n\nSim', 'Linha 1\nLinha 2', 'Não'),
    ).toBe('> Linha 1\n> Linha 2\n\nSim; Não');
  });

  it('cita de novo quando a mesma pergunta não é a última citação', () => {
    expect(
      questionAnswer(
        '> Qual banco usar?\n\nPostgres\n> Quais testes?\n\nUnitários',
        'Qual banco usar?',
        'SQLite',
      ),
    ).toBe(
      '> Qual banco usar?\n\nPostgres\n> Quais testes?\n\nUnitários\n> Qual banco usar?\n\nSQLite',
    );
  });

  it('não repete uma escolha que já está na resposta da mesma pergunta', () => {
    expect(
      questionAnswer('> Qual banco usar?\n\nPostgres; SQLite', 'Qual banco usar?', 'SQLite'),
    ).toBe('> Qual banco usar?\n\nPostgres; SQLite');
  });

  it('põe a escolha embaixo da citação quando a resposta foi apagada', () => {
    expect(
      questionAnswer('> Qual banco usar?\n\n', 'Qual banco usar?', 'SQLite'),
    ).toBe('> Qual banco usar?\n\nSQLite');

    expect(
      questionAnswer('> Qual banco usar?', 'Qual banco usar?', 'SQLite'),
    ).toBe('> Qual banco usar?\n\nSQLite');
  });
});
