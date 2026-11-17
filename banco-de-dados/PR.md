# Título

fix(db): adequa exercícios à execução pelo DBeaver e Compass

# Destino

main — mesma branch feat/exercicios-banco-de-dados do PR #2 aberto.

# Descrição

Aplica o feedback do avaliador: atividade de banco de dados com SQL no DBeaver e
JavaScript no shell do Compass, conectados aos bancos Docker existentes. Remove
a camada auxiliar de execução e suas definições de imagem/Compose, preservando
os serviços de banco, volumes, dados, usuários e secrets locais.

O exercício 3 passa a usar duas chamadas explícitas insertOne e find({}), com
IDs compatíveis com o exercício 4. Reexecução com os mesmos IDs gera erro de chave
duplicada; nenhum erro é convertido em sucesso e não há limpeza automática.

Preserva as soluções SQL aprovadas e as consultas do exercício 4. Retira somente
metacomandos específicos do psql para permitir a execução dos arquivos no DBeaver.
O guia orienta conexões, arquivos, ordem, credenciais locais e captura de evidências.

O Compose externo mantém PostgreSQL em 127.0.0.1:5433 e MongoDB em 27017. A
configuração é didática local e depende de credenciais provisionadas localmente.
Os prints históricos válidos permanecem identificados separadamente das sete
capturas atuais dos exercícios 3 e 4 executados pessoalmente no Compass.
As verificações e pendências ficam em VALIDACAO.md. Sem push ou merge nesta correção.

Validação técnica anterior, histórica: Compose válido; SQL em duas rodadas;
insertOne inicial validado e reexecução rejeitada com E11000; consultas do exercício
4 aprovadas duas vezes, em banco temporário, sem alterar dados dev/prod.
Esses testes anteriores não são apresentados como execução nas interfaces.
Evidências atuais incorporadas: dois insertOne e retornos, find({}), updateOne e
retorno, documento com comentário e filtros por tag, autor e campo aninhado.
Os arquivos foram copiados sem edição e os scripts aprovados foram preservados.
Cinco capturas reais do DBeaver foram incorporadas: cursos, alunos, INNER JOIN,
filtro por curso e curso sem alunos. Faltam apenas capturas SQL da rejeição pela
FK e da execução da transferência no DBeaver; existe roteiro com ROLLBACK, não
executado nesta revisão. Não houve push ou atualização do PR remoto.
