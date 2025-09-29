import React from 'react';
import { Link, Outlet } from 'react-router-dom';

// Estilos simples para a navegação (pode ser movido para um arquivo CSS)
const navStyles = {
  display: 'flex',
  gap: '1rem',
  padding: '1rem',
  backgroundColor: '#f0f0f0',
  borderBottom: '1px solid #ccc',
  listStyle: 'none',
};

const linkStyles = {
  textDecoration: 'none',
  color: '#007bff',
  fontWeight: 'bold',
};

/**
 * Este é o componente de Layout.
 * Ele não contém a lógica do roteador (<BrowserRouter>), apenas os elementos visuais
 * que se repetem em todas as páginas, como o menu de navegação.
 * O componente <Outlet /> é o espaço onde as páginas das rotas filhas serão renderizadas.
 */
function App() {
  return (
    <div>
      {/* Menu de Navegação */}
      <nav>
        <ul style={navStyles}>
          <li>
            <Link to="/alunos" style={linkStyles}>Listar Alunos</Link>
          </li>
          <li>
            <Link to="/turmas" style={linkStyles}>Listar Turmas</Link>
          </li>
        </ul>
      </nav>

      <hr />

      {/* Área onde as páginas (StudentList, ClassList, etc.) serão renderizadas */}
      <main style={{ padding: '1rem' }}>
        <Outlet />
      </main>
    </div>
  );
}

export default App;
