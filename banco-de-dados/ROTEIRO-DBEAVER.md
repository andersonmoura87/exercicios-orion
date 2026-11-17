# DBeaver — demonstração transacional de FK e transferência

Roteiro executado pessoalmente pelo usuário; evidências concluídas no inventário de [validação](VALIDACAO.md). Não repetir nesta entrega. Não executado pelo assistente. Nenhuma carga ou reset é
necessário. Use o editor SQL do DBeaver conectado a orion_exercicios_dev, schema
public, PostgreSQL em 127.0.0.1:5433. Não use prod.

Abra um editor dedicado sem alterações/transações pendentes. Se houver trabalho
pendente, conclua-o conscientemente antes de iniciar esta demonstração. Use o modo
**Manual** (Auto-commit desativado); não configure commits automáticos durante o
script. Execute por seleção, com Ctrl+Enter, um bloco por vez, mantendo a mesma
conexão/editor. Não execute o documento inteiro de uma vez, pois a FK gera erro
intencional e é preciso capturá-lo antes de recuperar a transação.

Primeiro confirme a conexão, sem mudar dados:

```sql
SELECT current_database(), current_user, current_schema();
```

Esperado: banco/usuário orion_exercicios_dev e schema public. Caso contrário, pare.
Após essa leitura inicial, execute ROLLBACK para fechar a transação de leitura
antes de iniciar o bloco seguinte no modo Manual. Não use COMMIT nas demonstrações. Em erro inesperado ou interrupção, execute
ROLLBACK na mesma conexão; não deixe a transação/linha bloqueada ao terminar.

## 1. Rejeição pela FK

Inicie a transação e confira que os IDs reservados ao teste estão livres:

```sql
BEGIN;
SELECT id FROM public.cursos WHERE id = -1;
SELECT id FROM public.alunos WHERE id = -1;
SELECT count(*) AS alunos_antes FROM public.alunos;
```

As duas primeiras consultas devem retornar zero linhas. Se alguma retornar uma
linha, execute ROLLBACK e pare; não sobrescreva nem exclua dados existentes.
Guarde a contagem inicial de alunos, que deve ser 4 no conjunto do exercício.

```sql
SAVEPOINT teste_fk;
```

Execute apenas o INSERT abaixo e capture o comando com o erro do DBeaver:

```sql
INSERT INTO public.alunos (id, nome, email, curso_id)
VALUES (-1, 'Teste FK', 'teste.fk@example.com', -1);
```

Esperado: violação de chave estrangeira, SQLSTATE 23503, informando que curso_id=-1
não existe em cursos. Outro erro (por exemplo, chave primária duplicada) não
comprova a FK. Nome sugerido: `dbeaver-03-fk.png`, na pasta de evidências do exercício 1.
A captura foi incorporada ao inventário de validação.

Depois de fechar o diálogo de erro, recupere a transação e desfaça o teste:

```sql
ROLLBACK TO SAVEPOINT teste_fk;
ROLLBACK;
```

Mantenha o controle manual de rollback no DBeaver. Se a ferramenta tiver revertido
a transação inteira automaticamente ao erro, o savepoint não existirá mais; não
repita o INSERT. Execute ROLLBACK e confirme o estado com as consultas seguintes.

```sql
SELECT count(*) AS registros_residuais FROM public.alunos WHERE id = -1;
SELECT count(*) AS alunos_depois FROM public.alunos;
```

Esperado: registros_residuais=0 e alunos_depois igual à contagem inicial.
Essas consultas de conferência são somente leitura; no modo Manual, finalize
novamente com ROLLBACK para encerrar qualquer transação de leitura aberta.

## 2. Maria: preparação temporária, antes, UPDATE e depois

Os prints já recebidos mostram Maria no curso 2. Para demonstrar a transferência
real, prepare temporariamente o curso 1, dentro da mesma transação que será desfeita.
Antes da preparação, registre o estado original e bloqueie a linha para manter a
demonstração consistente:

```sql
BEGIN;
SELECT a.id, a.nome, a.curso_id, c.nome_curso
FROM public.alunos a
JOIN public.cursos c ON c.id = a.curso_id
WHERE a.id = 1
FOR UPDATE OF a;

SELECT id, nome_curso FROM public.cursos WHERE id IN (1, 2) ORDER BY id;
```

Confira Maria no id 1, curso 1=Desenvolvimento Web e curso 2=Ciência de Dados. Se
não corresponder, faça ROLLBACK e pare. Guarde o resultado original para comparar
com a última consulta. O rollback restaura esse estado, mesmo que já seja curso 2.

**Preparação do cenário — não apresentar como a transferência exigida:**

```sql
-- PREPARAÇÃO TEMPORÁRIA: Maria em Desenvolvimento Web, sem persistir.
UPDATE public.alunos SET curso_id = 1 WHERE id = 1;
```

**Antes da transferência:**

```sql
SELECT a.id, a.nome, a.curso_id, c.nome_curso
FROM public.alunos a
JOIN public.cursos c ON c.id = a.curso_id
WHERE a.id = 1;
```

Esperado: Maria, curso 1, Desenvolvimento Web. Capture identificando que o cenário
foi preparado dentro de uma transação.

**Transferência por ID — comando e retorno:**

```sql
UPDATE public.alunos SET curso_id = 2 WHERE id = 1
RETURNING id, nome, curso_id;
```

Esperado: uma linha, Maria com curso_id=2. RETURNING apenas mostra a linha alterada;
a solução aprovada no arquivo original permanece inalterada.

**Depois da transferência:**

```sql
SELECT a.id, a.nome, a.curso_id, c.nome_curso
FROM public.alunos a
JOIN public.cursos c ON c.id = a.curso_id
WHERE a.id = 1;
```

Esperado: Maria em Ciência de Dados. Capture antes, UPDATE e depois de forma legível.
As capturas incorporadas são dbeaver-04-transferencia-antes.png, dbeaver-05-transferencia-update.png e dbeaver-06-transferencia-depois.png, nas evidências do exercício 2.
Se não couber legivelmente, divida em duas imagens; não é preciso repetir operações.

**Obrigatório: desfazer preparação e transferência e conferir restauração:**

```sql
ROLLBACK;
SELECT a.id, a.nome, a.curso_id, c.nome_curso
FROM public.alunos a
JOIN public.cursos c ON c.id = a.curso_id
WHERE a.id = 1;
```

O resultado deve coincidir com o estado original, antes da preparação. No modo
Manual, encerre também a transação da consulta final com ROLLBACK. Não use COMMIT.
O objetivo é provar a operação e preservar o estado atual, não refazer a carga.
