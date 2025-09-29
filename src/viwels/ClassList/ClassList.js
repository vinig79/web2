import React, { useState, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';

const linkStyles = {
  textDecoration: 'none',
  color: '#007bff',
  fontWeight: 'bold',
};

// Componente para listar as turmas
const ClassList = () => {
  // O estado 'classes' armazenará a lista de turmas.
  const [classes, setClasses] = useState([]);

  // useEffect é usado para buscar os dados quando o componente é montado.
  useEffect(() => {
    // --- Simulação de chamada a uma API ---
    // Em um aplicativo real, você faria uma requisição a um backend aqui.
    // Ex: fetch('/api/classes').then(res => res.json()).then(data => setClasses(data));
    const mockClasses = [
      { id: 'T1', name: 'Turma de React Avançado', teacher: 'Prof. Carlos' },
      { id: 'T2', name: 'Turma de Node.js', teacher: 'Profa. Ana' },
      { id: 'T3', name: 'Turma de Banco de Dados', teacher: 'Prof. Marcos' },
    ];
    setClasses(mockClasses);
  }, []);

  return (
    <div>
      <h2>Listagem de Turmas</h2>
      {/* Botão para navegar para a página de criação de turma */}
      <Link to="/turma/nova" style={linkStyles}>adicionar turma</Link>

      {/* Tabela para exibir as turmas */}
      <table style={{ width: '100%', marginTop: '20px' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome da Turma</th>
            <th>Professor</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((cls) => (
            <tr key={cls.id}>
              <td>{cls.id}</td>
              <td>{cls.name}</td>
              <td>{cls.teacher}</td>
              <td>
                {/* Botões de ação para cada turma */}
                <button onClick={() => alert(`Editar turma ${cls.id}`)}>
                  Editar
                </button>
                <button onClick={() => alert(`Excluir turma ${cls.id}`)}>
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

export default ClassList;
