# Validação e evidências

## Correção de escopo — 16/11/2026

O PR #2 permanece aberto; as correções ficam na mesma feature, sem reescrever
commits anteriores. A atividade agora usa os arquivos SQL diretamente no DBeaver
e os arquivos JS no shell embutido do Compass, com o Compose externo dos bancos.

Foram removidos os arquivos da antiga camada de execução e suas evidências de
ambientes automatizados. Não foram apagados containers, imagens, redes, volumes,
bancos, usuários ou secrets locais. A publicação PostgreSQL permanece
127.0.0.1:5433:5432; MongoDB permanece na porta 27017.

As consultas SQL aprovadas foram preservadas. Somente metacomandos exclusivos do
psql foram retirados para os arquivos funcionarem como SQL no DBeaver. A estrutura,
constraints, carga, JOINs, WHERE, UPDATE por ID e consulta extra não foram alterados.

Os prints SQL `exercicio-1.png` e `exercicio-2.png`, e o print MongoDB do exercício 4,
permanecem como evidências históricas dos resultados, não como captura de nova
execução pela interface. A captura antiga do exercício 3 foi retirada: não comprova
as chamadas de inserção exigidas. As novas evidências desse exercício estão pendentes.

## Verificações executadas

- Compose real dos bancos validado sem renderizar secrets:
  `docker compose -p bootcamp-db -f C:\Users\ander\bootcamp-db\docker-compose.yml config --quiet`.
  A única mensagem foi o aviso de que a chave version é obsoleta; a configuração é válida.
- Scripts SQL enviados diretamente ao psql no PostgreSQL, na ordem do README,
  duas vezes: schema, carga, FK com rollback, JOINs, WHERE, UPDATE por ID e extra
  aprovados. Só metacomandos do psql foram retirados dos arquivos aprovados.
- Arquivo do exercício 3 executado diretamente com mongosh: duas chamadas insertOne,
  dois documentos; post-1 sem tags e post-2 com o array nosql/flexivel esperado.
- Segunda execução do mesmo arquivo retornou código não zero e E11000 duplicate key.
  A verificação externa confirmou que ainda havia apenas dois documentos; isso é
  sucesso da asserção de integridade, não sucesso da inserção rejeitada.
- Exercício 4 executado duas vezes: updateOne com um comentário, filtros por tag,
  autor e campo aninhado aprovados; nenhuma duplicação do comentário.
- Banco temporário identificado nos dois servidores: `orion_validacao_feedback_20261116_cfd0e2aa`.
  Os bancos temporários foram preservados; nenhuma exclusão foi feita. PostgreSQL
  usou o usuário limitado existente como proprietário; MongoDB usou autenticação
  administrativa somente para acessar esse banco separado, sem criar novos usuários.
- Comparações antes/depois dos dados SQL e posts MongoDB confirmaram que os bancos
  orion_exercicios_dev e orion_exercicios_prod existentes não foram alterados.
- Prints 1, 2 e 4 e o arquivo JS do exercício 4 são idênticos aos anteriores.
- Busca de referências quebradas, revisão de links locais e git diff --check
  concluídas; stage conferido contra secrets locais/dos containers e padrões de tokens.

O [registro textual](evidencias/validacao-direta.txt) contém saídas reais e o resumo
da falha esperada. Não foram gerados prints artificiais. Nesta correção, os scripts
foram verificados nos bancos via psql/mongosh; não foi executado teste de interface
no DBeaver ou Compass. O README orienta a execução manual nessas ferramentas.

## Prints a atualizar no MongoDB Compass

Em banco de atividade novo, vazio e autorizado, com credencial que possa escrever
nele, selecione o banco no shell e capture, antes de executar o exercício 4:

1. Primeira chamada insertOne completa, com o post-1 sem tags, e o retorno
   acknowledged: true / insertedId: post-1.
2. Segunda chamada insertOne completa, com tags como array nosql/flexivel, e o
   retorno acknowledged: true / insertedId: post-2.
3. db.posts.find({}) com os dois documentos visíveis, comprovando a diferença
   estrutural. O campo Filter da aba Documents não executa esses comandos.

Não repita insertOne no dev atual, onde os IDs já existem, e não apague a coleção
para obter o print. Depois, o exercício 4 pode ser demonstrado nesse mesmo banco.
Se forem exigidas capturas recentes nas interfaces, refaça também SQL e exercício 4;
os três PNGs preservados são históricos e não comprovam uso das interfaces nesta etapa.

Sem push, atualização do PR remoto ou merge. O commit local anterior de porta 5433
foi preservado, e as correções permanecem na branch do PR #2 aberto.
