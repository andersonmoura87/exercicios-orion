// Execução inicial em banco sem os IDs abaixo; repetir causa erro de chave duplicada.
db.posts.insertOne({
  _id: 'post-1',
  titulo: 'Primeiro post',
  autor: 'Maria',
  conteudo: 'Um documento sem tags.'
});

db.posts.insertOne({
  _id: 'post-2',
  titulo: 'Schema flexível',
  autor: 'João',
  conteudo: 'Campos podem variar.',
  tags: ['nosql', 'flexivel']
});

db.posts.find({});
