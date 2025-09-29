import React, { useState, useEffect } from 'react';

// Componente de formulário para criar ou editar um aluno.
// A prop 'studentId' pode ser passada para carregar dados de um aluno existente.
const StudentForm = ({ studentId }) => {
  // Estado para armazenar os dados do formulário
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  // Determina se o formulário está em modo de edição
  const isEditing = studentId != null;

  // useEffect para buscar os dados do aluno se estiver em modo de edição
  useEffect(() => {
    if (isEditing) {
      // --- Simulação de chamada a uma API para buscar um aluno específico ---
      // Ex: fetch(`/api/students/${studentId}`).then(res => res.json()).then(data => setFormData(data));
      console.log(`Carregando dados para o aluno com ID: ${studentId}`);
      const mockStudent = { name: 'Aluno Exemplo', email: 'exemplo@example.com' };
      setFormData(mockStudent);
    }
  }, [studentId, isEditing]);


  // Função para lidar com mudanças nos campos do formulário
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Função para lidar com o envio do formulário
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      // Lógica para atualizar o aluno (ex: requisição PUT para /api/students/:id)
      alert(`Salvando alterações para o aluno: ${JSON.stringify(formData)}`);
    } else {
      // Lógica para criar um novo aluno (ex: requisição POST para /api/students)
      alert(`Criando novo aluno: ${JSON.stringify(formData)}`);
    }
  };

  return (
    <div>
      {/* O título muda dependendo se está criando ou editando */}
      <h2>{isEditing ? 'Editar Aluno' : 'Criar Novo Aluno'}</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="name">Nome:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: '100%' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: '100%' }}
          />
        </div>
        <button type="submit">
          {isEditing ? 'Salvar Alterações' : 'Criar Aluno'}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
