import bodyParser from 'koa-bodyparser';
import Koa from 'koa';
import Router from 'koa-router';
import { GetToDoList, CreateToDoList, UpdateToDoList, DeleteToDoList } from './api.js';

const app = new Koa();
const router = new Router();
app.use(bodyParser({
    enableTypes: ['json', 'form'],
    extendTypes: {
        json: ['application/json']
    }
}));

// 获得待办事项列表
router.get('/api/todos', GetToDoList);
// 创建待办事项
router.post('/api/todos', CreateToDoList)
// 更新待办事项
router.post('/api/todos/:id', UpdateToDoList)
// 删除待办事项
router.get('/api/todos/:id', DeleteToDoList)
// 使用路由
app.use(router.routes()).use(router.allowedMethods());

app.listen(3001, () => {
    console.log('Server running on http://localhost:3001');
});