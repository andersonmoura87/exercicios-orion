# Banco de dados

Atividade executada diretamente no DBeaver (SQL) e no shell embutido do MongoDB
Compass (JavaScript), conectados aos bancos Docker. Requer Docker Desktop com
Compose v2, DBeaver e MongoDB Compass.

## Bancos e conexão local

O Compose dos bancos é externo a este repositório. Neste laboratório:

```powershell
Set-Location 'C:\Users\ander\bootcamp-db'
docker compose -p bootcamp-db -f docker-compose.yml up -d --no-recreate db_postgres db_mongo
docker compose -p bootcamp-db -f docker-compose.yml config --quiet
```

`--no-recreate` preserva os containers e volumes já inicializados. Não use `down -v`.

| Campo | DBeaver / PostgreSQL | Compass / MongoDB |
|---|---|---|
| Host | 127.0.0.1 | 127.0.0.1 |
| Porta publicada | 5433 | 27017 |
| Banco | orion_exercicios_dev | orion_exercicios_dev |
| Usuário | orion_exercicios_dev | orion_exercicios_dev |
| Schema / authSource | public | orion_exercicios_dev |

PostgreSQL usa internamente 5432; a porta 5433 evita colisão com o PostgreSQL nativo
do Windows. No Compass, escolha Username/Password e informe o Authentication Database.
Os bancos e usuários de exercício já estão provisionados nesta instalação.

As senhas locais ficam no clone, em `banco-de-dados/secrets/dev.pg` e
`banco-de-dados/secrets/dev.mongo`. A pasta do clone existente é
`C:/Users/ander/exercicios-docker-onion-bootcamp/tmp/publicacao-exercicios-orion`.
Esses arquivos e os `.env` locais estão ignorados pelo Git; não aparecem no GitHub.
Digite a senha no campo da ferramenta, sem incluí-la nos prints. Não copie o Compose
externo com suas credenciais para o Git. Em outra máquina, a configuração de bancos,
usuários e secrets deve ser feita pelo responsável local antes da atividade;
editar variáveis de inicialização não altera senhas de bancos já inicializados.

## Exercícios 1 e 2 no DBeaver

Crie uma conexão PostgreSQL com os dados acima. Abra os arquivos pelo menu File >
Open File, associe cada editor à conexão e ao banco corretos e execute como script
SQL (`Alt+X`). Execute um arquivo por vez; em erro, interrompa e faça `ROLLBACK`.

1. [01-schema.sql](exercicio-1/01-schema.sql)
2. [02-carga.sql](exercicio-1/02-carga.sql)
3. [03-verificar.sql](exercicio-1/03-verificar.sql)
4. [01-consultas.sql](exercicio-2/01-consultas.sql)

O teste da FK captura a rejeição do curso inexistente e termina com ROLLBACK,
sem registro residual. As consultas mostram JOINs, filtro por curso, transferência
por ID e cursos sem alunos. Resultado: 3 cursos, 4 alunos; Maria (id 1) em Ciência
de Dados (id 2), João em Desenvolvimento Web e Redes de Computadores sem alunos.

## Exercícios 3 e 4 no MongoDB Compass

Conecte com os dados acima, abra **Open MongoDB shell** e selecione explicitamente:

```javascript
use orion_exercicios_dev
db.getName()
```

O shell executa comandos JavaScript. O campo **Filter** da aba Documents aceita
somente documentos de filtro, por exemplo `{ tags: "nosql" }`; não execute comandos
`db.posts...` nesse campo. Os arquivos SQL são executados no DBeaver, e os JS são
executados exclusivamente no shell embutido do Compass neste roteiro.

### Preparação seletiva para repetir as inserções — exige confirmação

O banco dev já contém os IDs do exercício. Antes de qualquer mudança, execute
somente estas consultas no shell do Compass:

```javascript
db.getName()
db.posts.find({ _id: { $in: ['post-1', 'post-2'] } }).sort({ _id: 1 })
db.posts.countDocuments({ _id: { $nin: ['post-1', 'post-2'] } })
```

Confira os documentos completos, inclusive comentários, e guarde uma cópia local
fora do Git antes da preparação. A inspeção de 16/11/2026 encontrou dois posts:
post-1 sem tags; post-2 com tags nosql/flexivel e um comentário de Ana. Não havia
outros documentos. Reconfira esse estado imediatamente antes de prosseguir.

**Não execute o próximo bloco sem confirmar explicitamente a remoção desses dois
posts.** Ele é uma preparação manual excepcional para os prints, não parte do
arquivo de inserção nem uma limpeza automática:

```javascript
if (db.getName() === 'orion_exercicios_dev') {
  db.posts.deleteMany({ _id: { $in: ['post-1', 'post-2'] } });
} else {
  throw new Error('Pare: banco diferente do dev autorizado');
}
```

Esperado após autorização: `acknowledged: true`, `deletedCount: 2`. Somente esses
IDs são removidos, incluindo os comentários neles contidos. Outros documentos,
coleções, bancos, usuários e credenciais não são alterados. Não há rollback dessa
exclusão em MongoDB standalone; os dois posts serão reinseridos a seguir, e o
comentário de Ana será recriado pelo exercício 4. Não use dropDatabase, drop ou
um filtro vazio de exclusão.

Depois da preparação autorizada, confira que os IDs ficaram livres e que a
quantidade dos demais documentos permaneceu igual à leitura anterior:

```javascript
db.posts.countDocuments({ _id: { $in: ['post-1', 'post-2'] } })
db.posts.countDocuments({ _id: { $nin: ['post-1', 'post-2'] } })
```

O primeiro resultado deve ser 0. Na inspeção registrada, o segundo também era 0.
Se o estado tiver mudado ou o retorno da exclusão divergir do esperado, pare e
confira antes de inserir. A preparação está pendente de autorização; este guia
não significa que ela tenha sido executada.

### Execução pessoal e prints no Compass

Abra [01-posts.js](exercicio-3/01-posts.js) em um editor de texto. Após a preparação
seletiva autorizada, copie os blocos para o shell do Compass **um por vez**:

1. Execute apenas o primeiro `db.posts.insertOne({ ... })`. Capture o comando e
   seu retorno `acknowledged: true`, `insertedId: 'post-1'`.
2. Execute apenas o segundo `db.posts.insertOne({ ... })`. Capture o comando e
   seu retorno `acknowledged: true`, `insertedId: 'post-2'`.
3. Execute `db.posts.find({})`. Capture os dois documentos: o primeiro sem tags,
   o segundo com tags como array `['nosql', 'flexivel']`. Se necessário, use
   `.toArray()` para expandir a visualização; mantenha find({}) visível no print.
4. Só então abra [01-consultas.js](exercicio-4/01-consultas.js), copie seu conteúdo
   para o mesmo shell e execute. O updateOne adiciona o comentário de Ana, e as
   consultas mostram posts por tag, autor e campo de comentário aninhado. Capture
   os resultados e a mensagem final de verificação.

Não cole o arquivo inteiro do exercício 3 de uma vez se precisar capturar cada
retorno de insertOne separadamente. Não rode as inserções novamente depois dos
prints: IDs repetidos causam erro de chave duplicada, que não é sucesso.

## Reexecução e evidências

SQL aceita o schema esperado e evita duplicar os IDs da carga; o exercício 2 mantém
Maria no destino em reexecuções. Para demonstrar antes/depois sem alteração permanente,
prepare o cenário em uma transação e finalize com ROLLBACK, identificando a preparação.
O exercício 3 usa duas chamadas explícitas `insertOne`. Essa operação não é
idempotente: sem `_id` fixo, repetições podem duplicar documentos; neste exercício,
os IDs fixos causam erro de chave duplicada ao repetir, e o erro não é sucesso.
Para refazer os prints no dev, siga somente a preparação seletiva acima, após
confirmação explícita, e execute pessoalmente cada bloco no shell do Compass.
A remoção preparatória não pertence ao script de inserção e não deve ser automática.
Não há limpeza automática. O exercício 4 mantém `updateOne` com `$addToSet`, que
evita repetir o mesmo comentário. Para colar novamente o arquivo inteiro do
exercício 4, abra uma nova sessão de shell e selecione o banco novamente, evitando
redeclaração das constantes JavaScript. Confira o banco antes de qualquer inserção.
Não apague dados automaticamente nem execute a atividade em outro banco por engano.

Prints históricos preservados: [carga SQL](evidencias/exercicio-1.png),
[FK, JOINs e transferência](evidencias/exercicio-2.png) e
[comentários e filtros MongoDB](evidencias/exercicio-4.png).
O print do exercício 3 precisa ser atualizado para mostrar as chamadas de inserção
e seus resultados. Veja [VALIDACAO.md](VALIDACAO.md).

Esta é uma configuração didática local. O MongoDB externo ainda possui publicação
fora de loopback; o Compose e suas credenciais locais não são modelo de produção.
Os serviços e materiais da pasta `docker/` pertencem a outra atividade e são preservados.

Referências das ferramentas: [execução SQL no DBeaver](https://dbeaver.com/docs/dbeaver/SQL-Execution/)
e [shell embutido do Compass](https://www.mongodb.com/docs/compass/embedded-shell/).
