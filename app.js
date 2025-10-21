import express from 'express';
import tasks from './seedData.js';
import mongoose from 'mongoose';
import { DATABASE_URL } from './constants.js';

mongoose.connect(DATABASE_URL).then(() => console.log('Connected to DB'));

const PORT = 3000;
const app = express();
app.use(express.json());

// app.get('/', (req, res) => {
//   res.send(
//     'Hello World, 이걸 공부하는게 맞는것일까 사람들 우수수 떨어져나가는중'
//   );
// });

app.post('/tasks', (req, res) => {
  const data = req.body;
  const ids = tasks.map((task) => task.id); //[1, 2, 3, 4 ]
  const nextId = Math.max(...ids) + 1; //...ids => ids 에 있는 것을 쫙 펼쳐서 전달.
  const now = new Date();
  const newTask = {
    ...data,
    id: nextId,
    createdAt: now,
    updatedAt: now,
    isComplete: false,
  };
  tasks.push(newTask);

  res.status(201).send(newTask);
});

app.get('/tasks', (req, res) => {
  /* 쿼리 파라미터
   * - sort: 'oldest'인경우 오름차순
   * -
   */
  const sort = req.query.sort;
  let count = Number(req.query.count);

  const compareFn =
    sort === 'oldest'
      ? (a, b) => a.createdAt - b.createdAt
      : (a, b) => b.createdAt - a.createdAt;

  let newTask = tasks.sort(compareFn);

  if (count) {
    newTask = newTask.slice(0, count);
  }
  res.send(newTask);
});

app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((task) => task.id === id);
  if (task) {
    res.send(task);
  } else {
    res.status(404).send({ message: 'Cannot find given id' });
  }
});

app.patch('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((task) => task.id === id);
  if (task) {
    Object.keys(req.body).forEach((key) => {
      task[key] = req.body[key];
    });
    task.updatedAt = new Date();
    res.send(task);
  } else {
    res.status(404).send({ message: 'cannot find given id' });
  }
});

app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const taskIdx = tasks.findIndex((task) => task.id === id);
  if (taskIdx !== -1) {
    const deletedTask = tasks.splice(taskIdx, 1);
    res.send(deletedTask);
  } else {
    res.status(404).send({ message: 'cannot find given id' });
  }
});
app.listen(PORT, (err) => {
  console.log(`Server Starged : ${PORT}의 문이여, 열려라 참깨`);
  console.log(err);
});
