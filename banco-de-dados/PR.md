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
Prints válidos de SQL e exercício 4 são históricos; o exercício 3 exige nova captura.
As verificações e pendências ficam em VALIDACAO.md. Sem push ou merge nesta correção.

Validação: Compose real válido; SQL executado diretamente em duas rodadas;
insertOne inicial validado e reexecução rejeitada com E11000; consultas do exercício
4 aprovadas duas vezes. Testes isolados em orion_validacao_feedback_20261116_cfd0e2aa, sem alterar dados dev/prod.
Nova captura das duas inserções e de find({}) no Compass permanece pendente;
não foram fabricadas evidências nem realizados testes nas interfaces nesta etapa.
