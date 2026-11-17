# Validação e evidências — correções do PR #2

## Fluxo atual

SQL é executado no DBeaver e JavaScript no shell embutido do MongoDB Compass,
conectados aos bancos do docker-compose.yml externo, na pasta local `bootcamp-db`.
PostgreSQL: 127.0.0.1:5433, banco/usuário orion_exercicios_dev, schema public.
MongoDB: 127.0.0.1:27017, banco/usuário e authSource orion_exercicios_dev.
Os acessos estão no [README](README.md); nenhuma credencial ou cópia de segurança
integra as evidências. Os exercícios não dependem de Python ou executor auxiliar.

## Evidências atuais — consultas no DBeaver, 14/11/2026

As cinco capturas foram conferidas visualmente e incorporadas no mapeamento
fornecido pelo usuário. Originais preservados, sem recorte ou edição; hashes
SHA-256 das origens e cópias conferidos e idênticos. As imagens mostram a conexão
orion_exercicios_dev em 127.0.0.1:5433 e o schema public.

| Arquivo original (Captura de tela 2026-11-14) | O que efetivamente comprova | Evidência |
|---|---|---|
| 001940.png | SELECT de cursos, três linhas: Desenvolvimento Web, Ciência de Dados e Redes de Computadores | [Cursos](exercicio-1/evidencias/dbeaver-01-cursos.png) |
| 002014.png | SELECT de alunos, quatro linhas; Maria já está no curso 2 | [Alunos](exercicio-1/evidencias/dbeaver-02-alunos.png) |
| 002055.png | INNER JOIN retornando quatro alunos e respectivos cursos | [JOIN](exercicio-2/evidencias/dbeaver-01-join.png) |
| 002126.png | JOIN com WHERE por Desenvolvimento Web, retornando João | [Filtro](exercicio-2/evidencias/dbeaver-02-filtro.png) |
| 002205.png | LEFT JOIN com WHERE a.id IS NULL, retornando Redes de Computadores | [Curso sem alunos](exercicio-2/evidencias/dbeaver-03-cursos-sem-alunos.png) |

Essas imagens não comprovam criação de tabelas, execução do UPDATE ou rejeição de
INSERT pela FK. Maria aparecer no curso 2 é evidência do estado consultado, não
prova de que uma transferência foi executada no gerenciador. Para as duas capturas
SQL ainda pendentes, foi preparado o [roteiro DBeaver](ROTEIRO-DBEAVER.md), com
transações, preparação explícita do cenário e ROLLBACK. Ele não foi executado.

## Evidências atuais — MongoDB Compass, 16/11/2026

O usuário executou pessoalmente os comandos no shell embutido do Compass, no banco
orion_exercicios_dev. As sete imagens foram inspecionadas visualmente e copiadas
sem edição a partir dos arquivos locais fornecidos. A igualdade SHA-256 entre
originais e cópias foi conferida; não foram simuladas ou geradas capturas.

| Requisito comprovado | Arquivo original (Captura de tela 2026-11-16) | Evidência incorporada |
|---|---|---|
| Seleção do banco, dois insertOne, acknowledged true e insertedId post-1/post-2 | 225218.png | [Inserções](exercicio-3/evidencias/compass-01-insercoes.png) |
| find({}), dois documentos completos, primeiro sem tags e segundo com array nosql/flexivel | 225235.png | [Documentos](exercicio-3/evidencias/compass-02-find.png) |
| updateOne, acknowledged true, matchedCount 1, modifiedCount 1 e upsertedCount 0 | 225952.png | [Atualização](exercicio-4/evidencias/compass-01-atualizacao.png) |
| post-2 com comentarios como array de documentos e comentário de Ana | 230016.png | [Comentário](exercicio-4/evidencias/compass-02-documento-comentario.png) |
| Filtro tags: nosql retornando post-2 | 230040.png | [Tag](exercicio-4/evidencias/compass-03-filtro-tag.png) |
| Filtro autor: Maria retornando post-1 | 230108.png | [Autor](exercicio-4/evidencias/compass-04-filtro-autor.png) |
| Filtro comentarios.autor: Ana retornando post-2 | 230131.png | [Campo aninhado](exercicio-4/evidencias/compass-05-filtro-comentario.png) |

As capturas 222842/222903 da mesma pasta cobrem conteúdo redundante e não foram
adicionadas. Os originais fornecidos pelo usuário permanecem intocados.
O print de find precede a atualização e mostra os posts sem comentarios; os prints
seguintes mostram a adição do comentário pelo exercício 4. Isso corresponde à ordem
pedida pelo avaliador. O campo upsertedCount: 0 no retorno do updateOne não significa
que as inserções do exercício 3 usem upsert: elas são chamadas explícitas insertOne.

O [roteiro do exercício 4](exercicio-4/ROTEIRO-COMPASS.md) permanece como referência
manual. Os prints comprovam a atualização e os três filtros exigidos. A mensagem
final das asserções do script não aparece nas capturas recebidas; não se declara
que ela foi executada no Compass e não se exige nova captura redundante dos filtros.
Os arquivos SQL e JS aprovados não foram modificados nesta revisão.

A preparação seletiva anterior dos dois IDs foi autorizada e realizada pelo Compass
com backup completo salvo e relido fora do Git. O backup não foi versionado.
Depois, o usuário fez as inserções e atualização documentadas acima. Nesta revisão
não foram executados comandos nos bancos, cargas, exclusões, resets ou atualizações.
Prod, secrets, backups e volumes foram preservados.

## Evidências históricas preservadas

- [Carga SQL](evidencias/exercicio-1.png).
- [FK, JOINs, transferência e curso sem alunos](evidencias/exercicio-2.png).
- [Comentário e filtros MongoDB](evidencias/exercicio-4.png).
- [Registro textual de validação anterior](evidencias/validacao-direta.txt).

Os três PNGs históricos mostram um visualizador de saídas anteriores, não DBeaver
ou Compass. As evidências SQL históricas de UPDATE e FK foram produzidas no psql. O registro textual documenta testes anteriores em bancos temporários;
não é caminho de execução dos exercícios e não comprova uso das interfaces.
Nenhum teste antigo foi reapresentado como execução atual no gerenciador.

## Cobertura e pendências

- Exercícios 3 e 4: as sete capturas atuais cobrem todos os requisitos MongoDB
  solicitados; nenhuma repetição de inserção, limpeza ou atualização é necessária.
- Cursos, alunos, INNER JOIN, filtro e cursos sem alunos: cinco capturas reais do
  DBeaver incorporadas. Não há pendência nem necessidade de refazê-las.
- FK e transferência de Maria: faltam capturas da execução no DBeaver. O histórico
  psql permanece preservado, mas não substitui a comprovação no gerenciador.
  O roteiro preparado permite obter essas evidências sem persistir mudanças;
  nenhuma operação do roteiro foi executada nesta revisão.
- Falta revisão/aprovação externa antes da integração à main. Sem push, merge ou
  auto-merge nesta etapa; o PR remoto não foi atualizado.

Os links locais dos guias foram conferidos. git diff --check, revisão do stage e
busca de secrets precedem o commit de evidências/documentação. As capturas contêm
somente dados fictícios dos exercícios e parâmetros locais não secretos.
