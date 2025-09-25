const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const usuarios = [
  { id: 1, name: 'João Silva', email: 'joao@email.com' },
  { id: 2, name: 'Maria Santos', email: 'maria@email.com' },
  { id: 3, name: 'Pedro Costa', email: 'pedro@email.com' }
];

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'microsservico-node', timestamp: new Date().toISOString() });
});

app.get('/usuarios', (req, res) => {
  res.json({
    success: true,
    message: 'Usuários listados com sucesso',
    data: usuarios
  });
});

app.get('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);
  
  if (!usuario) {
    return res.status(404).json({
      success: false,
      message: 'Usuário não encontrado'
    });
  }
  
  res.json({
    success: true,
    message: 'Usuário encontrado com sucesso',
    data: usuario
  });
});

app.post('/usuarios', (req, res) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Nome e email são obrigatórios'
    });
  }
  
  const novoUsuario = {
    id: usuarios.length + 1,
    name,
    email
  };
  
  usuarios.push(novoUsuario);
  
  res.status(201).json({
    success: true,
    message: 'Usuário criado com sucesso',
    data: novoUsuario
  });
});

app.listen(PORT, () => {
  console.log(`Microsserviço rodando na porta ${PORT}`);
});