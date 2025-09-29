import React, { useState, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';


const linkStyles = {
  textDecoration: 'none',
  color: '#007bff',
  fontWeight: 'bold',
};

// Componente para listar os alunos
const StudentList = () => {
  // O estado 'students' armazenará a lista de alunos.
  // Inicialmente, é um array vazio.
  const [students, setStudents] = useState([]);

  // useEffect é usado para buscar os dados quando o componente é montado.
  // O array vazio [] como segundo argumento faz com que ele rode apenas uma vez.
  useEffect(() => {
    // --- Simulação de chamada a uma API ---
    // Em um aplicativo real, você faria uma requisição a um backend aqui.
    // Ex: fetch('/api/students').then(res => res.json()).then(data => setStudents(data));
    const mockStudents = [
      { id: 1, name: 'João da Silva', email: 'joao.silva@example.com' },
      { id: 2, name: 'Maria Oliveira', email: 'maria.oliveira@example.com' },
      { id: 3, name: 'Pedro Souza', email: 'pedro.souza@example.com' },
    ];
    setStudents(mockStudents);
  }, []);

  return (
    <div>
      <h2>Listagem de Alunos</h2>
      {/* Botão para navegar para a página de criação de aluno */}
      <Link to="/aluno/novo" style={linkStyles}>Aluno novo</Link>

      {/* Tabela para exibir os alunos */}
      <table style={{ width: '100%', marginTop: '20px' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>
                {/* Botões de ação para cada aluno */}
                <button onClick={() => alert(`Editar aluno ${student.id}`)}>
                  Editar
                </button>
                <button onClick={() => alert(`Excluir aluno ${student.id}`)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
