import React, { useState, useEffect } from 'react';

// Componente de formulário para criar ou editar uma turma.
// A prop 'classId' pode ser passada para carregar dados de uma turma existente.
const ClassForm = ({ classId }) => {
  // Estado para armazenar os dados do formulário
  const [formData, setFormData] = useState({
    name: '',
    teacher: '',
  });

  // Determina se o formulário está em modo de edição
  const isEditing = classId != null;

  // useEffect para buscar os dados da turma se estiver em modo de edição
  useEffect(() => {
    if (isEditing) {
      // --- Simulação de chamada a uma API para buscar uma turma específica ---
      // Ex: fetch(`/api/classes/${classId}`).then(res => res.json()).then(data => setFormData(data));
      console.log(`Carregando dados para a turma com ID: ${classId}`);
      const mockClass = { name: 'Turma Exemplo', teacher: 'Professor Exemplo' };
      setFormData(mockClass);
    }
  }, [classId, isEditing]);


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
      // Lógica para atualizar a turma (ex: requisição PUT para /api/classes/:id)
      alert(`Salvando alterações para a turma: ${JSON.stringify(formData)}`);
    } else {
      // Lógica para criar uma nova turma (ex: requisição POST para /api/classes)
      alert(`Criando nova turma: ${JSON.stringify(formData)}`);
    }
  };

  return (
    <div>
      {/* O título muda dependendo se está criando ou editando */}
      <h2>{isEditing ? 'Editar Turma' : 'Criar Nova Turma'}</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="name">Nome da Turma:</label>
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
          <label htmlFor="teacher">Professor:</label>
          <input
            type="text"
            id="teacher"
            name="teacher"
            value={formData.teacher}
            onChange={handleChange}
            required
            style={{ width: '100%' }}
          />
        </div>
        <button type="submit">
          {isEditing ? 'Salvar Alterações' : 'Criar Turma'}
        </button>
      </form>
    </div>
  );
};

export default ClassForm;
