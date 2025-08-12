import express from 'express';
import http from 'http';
// import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser';
import compression from 'compression';
import cors from 'cors';
import mongoose from 'mongoose';
import { getEnvVar } from "./util/util.js";
import authRouter from './router/auth.js';
import usersRouter from './router/users.js';
const app = express();
const port = 3000;
mongoose.connect(getEnvVar('MONGODB_URI')).then(() => {
    console.log('Connected to MongoDB');
}).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});
app.use(cors({ credentials: true }));
app.use(compression());
app.use(cookieParser());
// app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/', authRouter);
app.use('/', usersRouter);
const server = http.createServer(app);
server.listen(port, () => {
    console.log(`server running on http://localhost:${port}/`);
});
//# sourceMappingURL=index.js.map