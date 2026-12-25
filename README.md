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
- Llama 3.3 70B via Groq
- Retrieval-Augmented Generation (RAG)
- Vector Database
- Embeddings

---

## 📂 Project Structure

```
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   └── src/            # components, pages, context, hooks, services
│
└── backend/
    ├── server.js
    ├── indexKnowledge.js
    ├── knowledge_base/ # put the PDFs here
    └── src/            # routes, controllers, models, agents, langgraph, ...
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

Copy `backend/.env.example` to `backend/.env` and fill it in.

```env
# Include the database name in the URI
MONGO_URI=your_mongodb_connection_string

GROQ_API_KEY=your_groq_api_key

JWT_SECRET=your_secret_key

PORT=3000
```

## 📥 Index the Knowledge Base

1. Put the PDFs in `backend/knowledge_base/`.
2. Run `npm run index` inside `backend/`.
3. In MongoDB Atlas, create a Vector Search index named `knowledge_index` on the `knowledges` collection:

```json
{
  "fields": [
    { "type": "vector", "path": "embedding", "numDimensions": 384, "similarity": "cosine" }
  ]
}
```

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

## ⭐ If you found this project useful

Please consider giving this repository a ⭐ on GitHub.
