import express from 'express';
import mongoose from 'mongoose';
import tasks from './seedData.js';
import Task from './task.js';
import cors from 'cors';
import { DATABASE_URL } from './constants.js';
//-----------------------------------------------------------------
const PORT = 3000;
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(DATABASE_URL).then(() => console.log('Connected to DB'));
// //-----------------------------------------------------------------

// app.get('/', (req, res) => {
//   res.send(
//     'Hello World, 우수수'
//   );
// });
// //-----------------------------------------------------------------

app.post('/tasks', async (req, res) => {
  const data = req.body;
  const newTask = await Task.create(data);
  res.status(201).send(newTask);
  // const ids = tasks.map((task) => task.id); //[1, 2, 3, 4 ]
  // const nextId = Math.max(...ids) + 1; //...ids => ids 에 있는 것을 쫙 펼쳐서 전달.
  // const now = new Date();
  // const newTask = {
  //   ...data,
  //   id: nextId,
  //   createdAt: now,
  //   updatedAt: now,
  //   isComplete: false,
  // };
  // tasks.push(newTask);

  // res.status(201).send(newTask);
});

//-----------------------------------------------------------------

app.get('/tasks', async (req, res) => {
  /* 쿼리 파라미터
   * - sort: 'oldest'인경우 오름차순
   * -
   */
  const sort = req.query.sort;
  let count = Number(req.query.count) || 0;

  if (count === 0) {
    return res.json([]);
    // .send({ message: '올바른 번호를 입력해주세요.' })
  }

  const sortOption =
    sort === 'oldest' ? ['createdAt', 'asc'] : ['createdAt', 'desc'];
  const tasks = await Task.find().limit(count).sort([sortOption]);

  res.send(tasks);
  //   const compareFn =
  //     sort === 'oldest'
  //       ? (a, b) => a.createdAt - b.createdAt
  //       : (a, b) => b.createdAt - a.createdAt;

  //   let newTask = tasks.sort(compareFn);

  //   if (count) {
  //     newTask = newTask.slice(0, count);
  //   }
  //   res.send(newTask);
});
//-----------------------------------------------------------------

app.get('/tasks/:id', async (req, res) => {
  // const id = Number(req.params.id);
  const task = await Task.findById(req.params.id);
  if (task) {
    res.send(task);
  } else {
    res.status(404).send({ message: 'Cannot find given id' });
  }
});

//-----------------------------------------------------------------

app.patch('/tasks/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task) {
    const { body } = req;
    Object.keys(body).forEach((key) => {
      task[key] = body[key];
    });
    await task.save();
    res.send(task);
  } else {
    res.status(404).send({ message: 'cannot find given id' });
  }
  // const id = Number(req.params.id);
  // const task = await tasks.find((task) => task.id === id);
  // if (task) {
  //   Object.keys(req.body).forEach((key) => {
  //     task[key] = req.body[key];
  //   });
  //   task.updatedAt = new Date();
  //   res.send(task);
  // } else {
  //   res.status(404).send({ message: 'cannot find given id' });}
});

//-----------------------------------------------------------------
app.delete('/tasks/:id', async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (task) {
    res.sendStatus(200);
  } else {
    res.status(404).send({ message: 'cannot find given id' });
  }
  // const id = Number(req.params.id);
  // const taskIdx = tasks.findIndex((task) => task.id === id);
  // if (taskIdx !== -1) {
  //   const deletedTask = tasks.splice(taskIdx, 1);
  //   res.send(deletedTask);
  // } else {
  //   res.status(404).send({ message: 'cannot find given id' });
  // }

  //---------------------------------------------------------------
});
app.listen(PORT, (err) => {
  console.log(`Server Starged : ${PORT}의 문이여, 열려라 참깨`);
  console.log(err);
});
