# Banco de dados

Atividade executada no **DBeaver** (arquivos SQL) e no **shell embutido do MongoDB
Compass** (arquivos JS), conectados aos bancos do `docker-compose.yml` local.
Pré-requisitos: Docker Desktop com Compose v2, DBeaver e MongoDB Compass.

## Bancos e acessos

O Compose dos bancos é externo ao repositório. Abra o terminal na pasta local
`bootcamp-db`, que contém `docker-compose.yml`, e suba os serviços existentes sem
recriar containers ou volumes:

```powershell
docker compose -p bootcamp-db -f docker-compose.yml up -d --no-recreate db_postgres db_mongo
docker compose -p bootcamp-db -f docker-compose.yml config --quiet
```

| Campo | DBeaver / PostgreSQL | Compass / MongoDB |
|---|---|---|
| Host | 127.0.0.1 | 127.0.0.1 |
| Porta publicada | 5433 | 27017 |
| Banco | orion_exercicios_dev | orion_exercicios_dev |
| Usuário | orion_exercicios_dev | orion_exercicios_dev |
| Schema / authSource | public | orion_exercicios_dev |

No Compass, escolha Username/Password e informe o Authentication Database da tabela.
PostgreSQL permanece em 5432 entre containers; a publicação 5433 evita colisão com
PostgreSQL nativo do Windows. Não mude serviços nativos ou volumes para executar a atividade.

Os usuários e bancos já estão configurados nesta instalação. As senhas ficam no
clone local em `banco-de-dados/secrets/dev.pg` e `banco-de-dados/secrets/dev.mongo`.
Esses caminhos são relativos à raiz do clone local `exercicios-orion`.
Secrets e arquivos `.env` locais são ignorados pelo Git. Digite as senhas nos campos
das ferramentas; não as inclua nos prints nem copie credenciais para o repositório.
Em outra máquina, o responsável local deve configurar os acessos previamente;
editar variáveis de inicialização não muda senhas de bancos já inicializados.

## Exercícios 1 e 2 — DBeaver

Crie uma conexão PostgreSQL com os dados da tabela. Use File > Open File para abrir
os arquivos, associe o editor à conexão/banco corretos e execute como script SQL
(`Alt+X`), um arquivo por vez. Em erro, interrompa e faça `ROLLBACK`.

1. [Schema](exercicio-1/01-schema.sql).
2. [Carga](exercicio-1/02-carga.sql).
3. [Verificação da FK](exercicio-1/03-verificar.sql).
4. [JOINs, filtro, transferência e extra](exercicio-2/01-consultas.sql).

Esperado: três cursos, quatro alunos, FK rejeitando curso inexistente sem registro
residual, Maria (id 1) em Ciência de Dados (id 2), João em Desenvolvimento Web e
Redes de Computadores sem alunos. A verificação da FK termina com ROLLBACK.
Schema/carga aceitam reexecução compatível sem duplicar IDs; o exercício 2 mantém
Maria no destino. Para demonstrar novamente antes/depois, prepare explicitamente
o cenário dentro de uma transação e finalize com ROLLBACK. Não execute resets.

## Exercício 3 — Compass

Abra **Open MongoDB shell** na conexão e confirme:

```javascript
use orion_exercicios_dev
db.getName()
```

[01-posts.js](exercicio-3/01-posts.js) contém duas chamadas `insertOne` e `find({})`.
Em uma execução inicial, cole cada insertOne separadamente, capture seu retorno
e depois execute `db.posts.find({})`. O primeiro post não tem tags; o segundo tem
`tags: ['nosql', 'flexivel']`.

**Estado atual:** o usuário já executou pessoalmente as duas inserções e o find no
Compass; as duas capturas reais estão incorporadas e listadas abaixo. Não repita
as inserções nem remova documentos. `insertOne` não é idempotente; repetir estes IDs gera erro de
chave duplicada, que não deve ser tratado como sucesso. Não há limpeza automática.
A preparação seletiva anterior foi autorizada e concluída com cópia local fora do
Git; ela não faz parte do script nem deve ser repetida para esta entrega.

## Exercício 4 — Compass

Os posts já inseridos são a entrada de [01-consultas.js](exercicio-4/01-consultas.js).
O usuário já executou e capturou a atualização e os três filtros do
[roteiro](exercicio-4/ROTEIRO-COMPASS.md):
confirmação do banco, comentário de Ana adicionado ao post-2, leitura de `resultado`,
documento com comentário e filtros por tag, autor e campo de comentário aninhado.
O updateOne usa `$addToSet` para não duplicar o mesmo comentário. Se repetir o arquivo
inteiro, abra uma nova sessão de shell e selecione o banco para evitar redeclarações.

O campo **Filter** da aba Documents aceita apenas documentos de filtro, como
`{ tags: 'nosql' }` ou `{ 'comentarios.autor': 'Ana' }`. Comandos `insertOne`,
`updateOne` e `find` devem ser executados no shell, não no campo Filter.

## Evidências

**Atuais — execução pessoal no shell embutido do Compass em 16/11/2026:**

- Exercício 3: [duas inserções e retornos](exercicio-3/evidencias/compass-01-insercoes.png)
  e [find com os dois documentos completos](exercicio-3/evidencias/compass-02-find.png).
- Exercício 4: [updateOne e retorno](exercicio-4/evidencias/compass-01-atualizacao.png),
  [documento com comentário](exercicio-4/evidencias/compass-02-documento-comentario.png),
  [filtro por tag](exercicio-4/evidencias/compass-03-filtro-tag.png),
  [filtro por autor](exercicio-4/evidencias/compass-04-filtro-autor.png) e
  [filtro por comentário aninhado](exercicio-4/evidencias/compass-05-filtro-comentario.png).

As capturas foram conferidas e copiadas sem edição. Não repita operações para
reproduzi-las: os dois posts e o comentário já foram criados pelo usuário.

Preservados como **históricos**, obtidos do visualizador de logs e não do DBeaver
ou Compass: [carga SQL](evidencias/exercicio-1.png),
[FK, JOINs e transferência](evidencias/exercicio-2.png) e
[comentários/filtros](evidencias/exercicio-4.png). O histórico SQL foi produzido no
psql e exibido em um visualizador de logs; não comprova execução no DBeaver.

**Consultas reais no DBeaver — 14/11/2026:**

- [Cursos](exercicio-1/evidencias/dbeaver-01-cursos.png): SELECT com três cursos.
- [Alunos](exercicio-1/evidencias/dbeaver-02-alunos.png): SELECT com quatro alunos.
- [INNER JOIN](exercicio-2/evidencias/dbeaver-01-join.png): quatro alunos com seus cursos.
- [Filtro por Desenvolvimento Web](exercicio-2/evidencias/dbeaver-02-filtro.png): João.
- [Cursos sem alunos](exercicio-2/evidencias/dbeaver-03-cursos-sem-alunos.png): LEFT JOIN
  com WHERE a.id IS NULL retornando Redes de Computadores.

**Integridade e transferência no DBeaver — 16/11/2026:**

- [Rejeição pela FK](exercicio-1/evidencias/dbeaver-03-fk.png): INSERT com curso inexistente rejeitado com SQLSTATE 23503.
- [Conferência após rollback](exercicio-1/evidencias/dbeaver-04-fk-sem-residuos.png): total_alunos = 4 e registros_residuais = 0.
- [Maria antes](exercicio-2/evidencias/dbeaver-04-transferencia-antes.png): curso 1, Desenvolvimento Web, preparado temporariamente dentro da transação.
- [UPDATE por ID](exercicio-2/evidencias/dbeaver-05-transferencia-update.png): WHERE id = 1 e RETURNING com Maria no curso 2.
- [Maria depois](exercicio-2/evidencias/dbeaver-06-transferencia-depois.png): Ciência de Dados.
- [Conferência após rollback](exercicio-2/evidencias/dbeaver-07-transferencia-restaurada.png): Maria no curso 2, estado original anterior à preparação.

O usuário concluiu pessoalmente essas operações no DBeaver seguindo o
[roteiro transacional](ROTEIRO-DBEAVER.md). Maria já estava no curso 2; a preparação
no curso 1 e a transferência de volta ao curso 2 ocorreram na mesma transação,
desfeita com ROLLBACK. As capturas de antes/depois e a conferência final documentam
a demonstração sem persistir a preparação. A conferência da FK mostra quatro
alunos e nenhum registro de teste residual. Nesta revisão documental não foram
executadas operações nos bancos. As imagens foram conferidas visualmente,
sem edição; apenas a extensão duplicada .png.png foi normalizada, com SHA-256
preservado. Não é necessário repetir operações ou capturas.

Veja o inventário completo em [VALIDACAO.md](VALIDACAO.md).

Configuração didática local: o MongoDB externo mantém sua publicação anterior fora
de loopback. Não é infraestrutura de produção. A pasta `docker/` pertence a outra
atividade e foi preservada. Os exercícios não dependem de Python, imagem auxiliar
ou execução dos scripts por clientes de terminal.
