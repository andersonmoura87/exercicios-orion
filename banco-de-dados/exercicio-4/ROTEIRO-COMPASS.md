# Exercício 4 — execução pessoal no shell do Compass

O usuário já executou a atualização e as consultas no Compass. As capturas reais
foram incorporadas: este roteiro é referência, não solicitação para repetir operações.

Abra Open MongoDB shell na conexão local documentada no README. Não repita as
inserções do exercício 3 e não exclua documentos. O arquivo aprovado
[01-consultas.js](01-consultas.js) permanece inalterado. Os blocos abaixo preservam
seu código; `resultado` e a consulta por `_id` são leituras adicionais para os prints.
Execute um bloco por vez, em uma sessão onde estas constantes ainda não foram declaradas.

## 1. Confirmar o banco

```javascript
use orion_exercicios_dev
db.getName()
```

Só prossiga se o retorno for orion_exercicios_dev. Não use prod.

## 2. Atualizar e mostrar o retorno

```javascript
const resultado = db.posts.updateOne({_id: 'post-2'}, {$addToSet: {
  comentarios: {autor: 'Ana', texto: 'Bom exemplo de documento flexível.'}
}});
if (resultado.matchedCount !== 1) throw new Error('Execute primeiro o exercício 3');
```

Depois, execute separadamente para exibir o objeto já retornado, sem nova atualização:

```javascript
resultado
```

Esperado na primeira atualização após os inserts: acknowledged: true, matchedCount: 1,
modifiedCount: 1. Se o comentário já existisse, modifiedCount: 0 seria possível;
registre o retorno real, sem remover/recriar dados apenas para mudar esse número.

## 3. Conferir o documento com o comentário

```javascript
db.posts.find({_id: 'post-2'});
```

Capturas recebidas: [updateOne e retorno](evidencias/compass-01-atualizacao.png) e
[documento com comentário](evidencias/compass-02-documento-comentario.png).

## 4. Filtros por tag e autor (blocos do arquivo aprovado)

```javascript
print('Posts com tag nosql');
printjson(db.posts.find({tags: 'nosql'}).sort({_id: 1}).toArray());
```

Esperado: post-2, contendo o comentário de Ana.

```javascript
print('Posts de Maria');
printjson(db.posts.find({autor: 'Maria'}).sort({_id: 1}).toArray());
```

Esperado: post-1. Capturas recebidas: [tag](evidencias/compass-03-filtro-tag.png)
e [autor](evidencias/compass-04-filtro-autor.png).

## 5. Campo aninhado e verificação final (blocos do arquivo aprovado)

```javascript
print('Posts com comentário de Ana');
printjson(db.posts.find({'comentarios.autor': 'Ana'}).sort({_id: 1}).toArray());
```

Esperado: post-2.

```javascript
const ids = filtro => db.posts.find(filtro).sort({_id: 1}).toArray().map(p => p._id);
if (JSON.stringify(ids({tags: 'nosql'})) !== '["post-2"]' ||
    JSON.stringify(ids({autor: 'Maria'})) !== '["post-1"]' ||
    JSON.stringify(ids({'comentarios.autor': 'Ana'})) !== '["post-2"]' ||
    JSON.stringify(db.posts.findOne({_id: 'post-2'}).comentarios) !==
      JSON.stringify([{autor: 'Ana', texto: 'Bom exemplo de documento flexível.'}])) {
  throw new Error('Falha nos filtros ou comentário duplicado/incompatível');
}
print('OK: tags, autor e comentário aninhado; sem duplicação');
```

Captura recebida: [consulta por comentário aninhado](evidencias/compass-05-filtro-comentario.png).
A mensagem final das asserções não consta nos prints enviados; o bloco acima é
preservado como parte do arquivo aprovado, sem alegar nova execução dele na interface.
Os filtros exigidos já estão comprovados e não precisam ser capturados novamente.

As imagens recebidas foram preservadas sem edição. Não inclua credenciais ou a
cópia de segurança em prints. Não é necessário repetir as operações desta entrega.
