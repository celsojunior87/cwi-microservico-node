# 🚀 Microsserviço Node.js

Um microsserviço simples em Node.js com Express para simular integração com o Laravel.

## 📋 **Sobre o Projeto**

Este microsserviço fornece endpoints básicos para:
- Health check
- CRUD de usuários (mock)
- Integração com aplicação Laravel

## 🛠️ **Tecnologias Utilizadas**

- **Node.js 18**
- **Express.js**
- **Docker**
- **Docker Compose**

## 🚀 **Como Executar**

### **Opção 1: Docker (Recomendado)**

```bash
# Navegue para a pasta do microsserviço
cd microsservico-node

# Execute o Docker Compose
docker compose up -d

# Verifique se está rodando
docker ps
```

### **Opção 2: Local (sem Docker)**

```bash
# Instale as dependências
npm install

# Execute o servidor
npm start
```

## 🌐 **Acessos**

- **API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## 📚 **Endpoints Disponíveis**

| Método | Endpoint | Descrição | Exemplo |
|--------|----------|-----------|---------|
| GET | `/health` | Status do microsserviço | `{"status":"ok","service":"microsservico-node","timestamp":"2025-09-25T14:12:25.556Z"}` |
| GET | `/usuarios` | Listar todos os usuários | `[{"id":1,"name":"João Silva","email":"joao@email.com"}]` |
| GET | `/usuarios/:id` | Buscar usuário por ID | `{"id":1,"name":"João Silva","email":"joao@email.com"}` |
| POST | `/usuarios` | Criar novo usuário | `{"name":"Maria","email":"maria@email.com"}` |

## 🧪 **Testando a API**

### **Health Check**
```bash
curl http://localhost:3001/health
```

### **Listar Usuários**
```bash
curl http://localhost:3001/usuarios
```

### **Buscar Usuário**
```bash
curl http://localhost:3001/usuarios/1
```

### **Criar Usuário**
```bash
curl -X POST http://localhost:3001/usuarios \
  -H "Content-Type: application/json" \
  -d '{"name":"Maria Silva","email":"maria@email.com"}'
```

## 🔧 **Comandos Úteis**

```bash
# Ver logs do container
docker compose logs microsservico

# Parar o microsserviço
docker compose down

# Reconstruir o container
docker compose up --build --force-recreate

# Executar comandos no container
docker compose exec microsservico sh
```

## 📁 **Estrutura do Projeto**

```
microsservico-node/
├── Dockerfile              # Configuração do Docker
├── docker-compose.yml      # Orquestração dos containers
├── package.json            # Dependências do Node.js
├── server.js              # Servidor Express principal
└── README.md              # Este arquivo
```

## 🔗 **Integração com Laravel**

Este microsserviço é consumido pela aplicação Laravel através dos endpoints:
- `GET /api/microsservico/health`
- `GET /api/microsservico/usuarios`
- `GET /api/microsservico/usuarios/{id}`
- `POST /api/microsservico/usuarios`

## 🚨 **Troubleshooting**

### **Problema: Porta 3001 já está em uso**
```bash
# Verifique o que está usando a porta
lsof -i :3001

# Pare o processo ou mude a porta no docker-compose.yml
```

### **Problema: Container não inicia**
```bash
# Verifique os logs
docker compose logs microsservico

# Reconstrua o container
docker compose up --build --force-recreate
```

### **Problema: Laravel não consegue conectar**
```bash
# Conecte o Laravel na rede do microsserviço
docker network connect microsservico-node_microsservico laravel_app
```

## 📝 **Notas Importantes**

- Os dados são armazenados em memória (não persistem após reinicialização)
- O microsserviço é apenas para demonstração/teste
- Para produção, considere usar um banco de dados real
- O ID dos usuários é auto-incrementado a partir de 1

## 🎯 **Próximos Passos**

- [ ] Adicionar validação de dados
- [ ] Implementar banco de dados real
- [ ] Adicionar autenticação
- [ ] Implementar logs estruturados
- [ ] Adicionar testes automatizados