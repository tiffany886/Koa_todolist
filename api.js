import { randomUUID } from 'crypto';
import { promises as fs } from 'fs';


const filePath = 'todos.json';
export async function GetToDoList(context) {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        const todoList = JSON.parse(data);
        context.body = {
            success: true,
            data: todoList
        };
    } catch (error) {
        const emptyList = [];
        await fs.writeFile(filePath, JSON.stringify(emptyList, null, 2));
        context.body = {
            success: true,
            data: emptyList
        };
    }
}

export async function CreateToDoList(context) {
    try {
        if (!context.request.body || Object.keys(context.request.body).length === 0) {
            context.status = 400;
            context.body = {
                success: false,
                message: 'Request body is missing or empty'
            };
            return;
        }
        const newToDo = context.request.body;
        const resToDo = {};
        // 非对象
        if (typeof newToDo !== 'object' || Array.isArray(newToDo)) {
            context.status = 400;
            context.body = {
                success: false,
                message: 'Invalid to-do item format'
            };
            return;
        }

        // 标题缺失或空字符串
        if (newToDo.title === undefined || newToDo.title.trim() === '') {
            resToDo.title = 'Untitled Task';
        } else {
            resToDo.title = newToDo.title;
        }

        const data = await fs.readFile(filePath, 'utf8');
        const todoList = JSON.parse(data);

        resToDo.id = randomUUID();
        resToDo.updatedAt = new Date().toISOString();
        resToDo.createdAt = resToDo.updatedAt;
        resToDo.completed = false;

        todoList.push(resToDo);
        await fs.writeFile(filePath, JSON.stringify(todoList, null, 2));
        context.body = {
            success: true,
            data: todoList
        };
    } catch (error) {
        context.status = 500;
        context.body = {
            success: false,
            message: 'Internal Server Error'
        };
    }
}

export async function UpdateToDoList(context) {
    try {
        if (!context.request.body || Object.keys(context.request.body).length === 0) {
            context.status = 400;
            context.body = {
                success: false,
                message: 'Request body is missing or empty'
            };
            return;
        }

        const updateToDo = context.request.body;
        const id = context.params.id;
        const data = await fs.readFile(filePath, 'utf8');
        // 找到对应id的todo对象
        const todos = JSON.parse(data)

        let index = -1
        if (Array.isArray(todos)) {
            index = todos.findIndex((todo) => {
                return todo.id == id
            })
        }

        if (index == -1) {
            context.body = {
                success: false,
                message: 'not found'
            };
        } else {
            if (updateToDo.title) {
                todos[index].title = updateToDo.title
            }
            if (updateToDo.completed) {
                todos[index].completed = updateToDo.completed
            }
            todos[index].updatedAt = new Date().toISOString();
            await fs.writeFile(filePath, JSON.stringify(todos, null, 2));
            context.body = {
                success: true,
                data: todos
            }
        }


    } catch (error) {
        context.status = 500;
        context.body = {
            success: false,
            message: 'Internal Server Error'
        };
    }
}

export async function DeleteToDoList(context) {
    try {
        const id = context.params.id;
        const data = await fs.readFile(filePath, 'utf8');
        let arr = JSON.parse(data)
        console.log(arr)
        arr = Array.isArray(arr) && arr.filter((a) => { return a.id != id })
        console.log(arr)
        await fs.writeFile(filePath, JSON.stringify(arr, null, 2));
        context.body = {
            success: true,
            data: arr
        }
    } catch (error) {
        context.status = 500;
        context.body = {
            success: false,
            message: 'Internal Server Error'
        };

    }
}