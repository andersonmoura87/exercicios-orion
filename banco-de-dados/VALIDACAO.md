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

A configuração dos bancos foi validada com `docker compose ... config --quiet`,
sem revelar credenciais. As verificações diretas adicionais serão registradas após
a correção do exercício 3. Não se deve repetir cargas nos bancos dev/prod existentes.
