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

Abra os arquivos em um editor de texto e cole o conteúdo no shell, na ordem:

1. [01-posts.js](exercicio-3/01-posts.js)
2. [01-consultas.js](exercicio-4/01-consultas.js)

O shell executa comandos JavaScript como `insertOne`, `updateOne` e `find`.
O campo **Filter** da aba Documents aceita somente o documento do filtro,
por exemplo `{ tags: "nosql" }`, `{ autor: "Maria" }` ou
`{ "comentarios.autor": "Ana" }`; não cole nele comandos `db.posts...` ou arquivos JS.
Esperado: dois posts, primeiro sem tags, segundo com as tags nosql/flexivel;
o exercício 4 adiciona um comentário de Ana e consulta tag, autor e campo aninhado.

## Reexecução e evidências

SQL aceita o schema esperado e evita duplicar os IDs da carga; o exercício 2 mantém
Maria no destino em reexecuções. Para demonstrar antes/depois sem alteração permanente,
prepare o cenário em uma transação e finalize com ROLLBACK, identificando a preparação.
O exercício 3 usa duas chamadas explícitas `insertOne`. Essa operação não é
idempotente: sem `_id` fixo, repetições podem duplicar documentos; neste exercício,
os IDs fixos causam erro de chave duplicada ao repetir, e o erro não é sucesso.
Os posts atuais do banco dev já existem: consulte-os com `db.posts.find({})`, sem
repetir a carga. Para uma nova demonstração das inserções, use um banco de atividade
separado e vazio, autorizado pelo responsável; selecione-o explicitamente no shell.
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
