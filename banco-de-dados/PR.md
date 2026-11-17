# Título

fix(db): adequa exercícios à execução pelo DBeaver e Compass

# Destino

main — branch feat/exercicios-banco-de-dados do PR #2.

# Descrição

A atividade passa a ser executada diretamente no DBeaver (SQL) e no shell
embutido do MongoDB Compass (JS), conectados aos bancos do docker-compose.yml
local. Remove Python, Dockerfile, imagem e serviços Compose exclusivos do
executor auxiliar, preservando os bancos, volumes, usuários e credenciais locais.

O exercício 3 usa duas chamadas explícitas insertOne, com post-1 sem tags e
post-2 com as tags nosql e flexivel, seguidas de find({}). Os IDs continuam
compatíveis com o exercício 4. Reexecução gera erro de chave duplicada:
não há limpeza automática nem tratamento desse erro como sucesso.
As soluções SQL, JOINs, WHERE, UPDATE por ID e os filtros MongoDB aprovados
foram preservados; somente metacomandos psql foram retirados para uso no DBeaver.

## Evidências e validação

- Onze capturas reais do DBeaver: cursos, alunos, INNER JOIN, filtro por curso,
  curso sem alunos, rejeição da FK (SQLSTATE 23503), conferência de quatro alunos
  e zero resíduos, Maria antes, UPDATE por ID com retorno do curso 2, depois e
  conferência após rollback.
- Maria já estava no curso 2. O curso 1 foi preparado temporariamente dentro
  da transação; a transferência para o curso 2 e a preparação foram desfeitas
  com ROLLBACK, mantendo o estado original.
- Sete capturas reais do Compass: os dois insertOne e retornos, find dos dois
  documentos, updateOne e retorno, comentário de Ana e filtros por tag, autor
  e comentário aninhado.
- Imagens conferidas visualmente e preservadas sem edição. Links relativos
  verificados; scripts aprovados e evidências históricas preservados.
- README, VALIDACAO e roteiros descrevem os gerenciadores, a ordem dos arquivos,
  a reexecução e os acessos: PostgreSQL 127.0.0.1:5433 (interno 5432) e MongoDB
  127.0.0.1:27017. Secrets e backups permanecem fora do Git.
- Revisão do diff/stage, git diff --check e verificação de secrets.
  Nenhuma operação nos bancos foi repetida na revisão final.

Inventário e links das evidências: [README](README.md) e
[VALIDACAO](VALIDACAO.md). Os registros históricos do psql e dos
testes diretos anteriores estão identificados separadamente e não são
apresentados como execução nos gerenciadores.

## Limitações e pendências

Configuração didática local, não infraestrutura de produção; o Compose dos
bancos é externo ao repositório e depende dos acessos locais documentados.
A publicação anterior do MongoDB fora de loopback foi preservada.
A mensagem final das asserções do exercício 4 não consta dos prints; as capturas
comprovam os filtros exigidos. Não é necessária captura redundante.
O PR permanece aberto para revisão e aprovação do avaliador, sem merge
ou auto-merge.
