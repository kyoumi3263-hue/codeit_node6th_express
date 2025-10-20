import express from 'express';

const PORT = 3000;
const app = express();

app.get('/', (req, res) => {
  res.send(
    'Hello World, 마라탕을 먹고 속이 쓰리다. 그렇게까지 맵지도 않았던것같은데...'
  );
});

app.listen(PORT, (err) => {
  console.log(`Server Starged : ${PORT}의 문이여, 열려라 참깨`);
  console.log(err);
});
