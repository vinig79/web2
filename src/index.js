import React from 'react';
import ReactDOM from 'react-dom/client';


//imports
import { createBrowserRouter , RouterProvider } from 'react-router-dom';

//import routes
import App from './App'
import StudentList from './viwels/StudentList/StudentList';
import StudentForm from './viwels/StudentForm/StudentForm';
import ClassList from './viwels/ClassList/ClassList';
import ClassForm from './viwels/ClassForm/ClassForm';
//types



const routes = [
    {
        path:'/',
        element : <App/>
    },
    {
        path:'/alunos',
        element : <StudentList/>
    },
    {
        path:'/aluno/novo',
        element : <StudentForm/>
    },
    {
        path:'/aluno/editar/:id',
        element : <StudentForm/>
    },
    {
        path:'/turmas',
        element : <ClassList/>
    },
    {
        path:'/turma/nova',
        element : <ClassForm/>
    },
    {
        path:'/turma/editar/:id',
        element : <ClassForm/>
    },
    
    
    
  
  
]

const router = createBrowserRouter(routes)

ReactDOM.createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}/>
)