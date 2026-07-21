# Multi-Agent-AI-Customer-Support-Assistant
# 🤖 Multi-Agent AI Customer Support System

An AI-powered customer support platform that leverages **LangGraph**, **LangChain**, and **Retrieval-Augmented Generation (RAG)** to provide accurate, context-aware responses through multiple specialized AI agents. The system intelligently routes customer queries to the appropriate agent, delivering fast and reliable support with a modern React frontend and Node.js backend.

---

## 🚀 Features

- 🤖 Multi-Agent AI architecture using LangGraph
- 🧠 Retrieval-Augmented Generation (RAG)
- 📚 Vector database for semantic knowledge retrieval
- 💬 Conversational AI chatbot
- 🔀 Intelligent query routing
- 📦 Product Information Agent
- 💰 Pricing Agent
- 🚚 Shipping Agent
- 🛡️ Warranty Agent
- ❓ FAQ Agent
- 👨‍💼 Escalation Agent
- 🔐 JWT-based user authentication
- 👤 User registration and login
- 💾 MongoDB conversation history storage
- ⚡ React + Vite frontend
- 🌐 RESTful API with Express.js
- 📱 Responsive user interface

---

## 🏗️ System Architecture

```
                    User
                      │
                      ▼
              React Frontend
                      │
                      ▼
          Express.js Backend API
                      │
          Authentication (JWT)
                      │
                      ▼
              LangGraph Workflow
                      │
      ┌───────────────┼───────────────┐
      │               │               │
 Product Agent   Pricing Agent   Shipping Agent
      │               │               │
 Warranty Agent   FAQ Agent   Escalation Agent
      │               │               │
      └───────────────┼───────────────┘
                      │
                      ▼
                RAG Pipeline
                      │
      Vector Database + Knowledge Base
                      │
                      ▼
                LLM Response
```

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- React Router
- Axios
- Tailwind CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

### AI Stack

- LangChain
- LangGraph
- OpenAI GPT
- Retrieval-Augmented Generation (RAG)
- Vector Database
- Embeddings

---

## 📂 Project Structure

```
Multi-Agent-AI/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── context/
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── graph/
│   │   ├── nodes/
│   │   ├── prompts/
│   │   └── workflow.js
│   ├── knowledge_base/
│   ├── vectorstore/
│   └── server.js
│
├── README.md
└── package.json
```

---

## 📚 Knowledge Base

The RAG system retrieves information from a custom knowledge base containing:

- Products.pdf
- Pricing.pdf
- ShippingPolicy.pdf
- RefundPolicy.pdf
- Warranty.pdf
- FAQ.pdf
- UserManual.pdf
- InstallationGuide.pdf

These documents are embedded into the vector database for semantic search.

---

## 🔄 Workflow

1. User logs in.
2. User submits a query.
3. LangGraph classifies the request.
4. Query is routed to the appropriate AI agent.
5. Relevant documents are retrieved using RAG.
6. The LLM generates a context-aware response.
7. Chat history is stored in MongoDB.

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/multi-agent-ai-customer-support.git

cd multi-agent-ai-customer-support
```

---

### Install Frontend

```bash
cd frontend

npm install

npm run dev
```

---

### Install Backend

```bash
cd backend

npm install

npm start
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```env
OPENAI_API_KEY=your_openai_api_key

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

PORT=3000
```

---

## 📸 Screenshots

Add screenshots here.

- Login Page
- Registration Page
- Chat Interface
- AI Response
- Agent Routing Flow

---

## 🎯 Future Improvements

- Voice-based customer support
- Multi-language support
- Admin dashboard
- Analytics and reporting
- Email integration
- WhatsApp integration
- Sentiment analysis
- Human agent handoff
- Docker deployment
- Kubernetes support

---

## 👨‍💻 Author

**Avinab Samanta**

B.Tech CSE Student

AI | Machine Learning | Full Stack Development | Generative AI

---

## 📄 License

This project is licensed under the MIT License.

---

## ⭐ If you found this project useful

Please consider giving this repository a ⭐ on GitHub.
