import * as dotenv from 'dotenv';
dotenv.config();

// export const DATABASE_URL =
//   'mongodb+srv://kmina617:epdy716!@kym-cluster.qjs54yn.mongodb.net/todo-api?retryWrites=true&w=majority&appName=kym-Cluster';
export const DATABASE_URL = process.env.DATABASE_URL;
export const PORT = process.env.PORT;
