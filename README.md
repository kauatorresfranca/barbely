# Barbely

Barbely é uma aplicação full stack para gestão de barbearias e agendamento de serviços. O projeto possui uma área administrativa para o dono da barbearia e uma página pública para clientes agendarem horários.

## Visão geral

A aplicação permite que uma barbearia:

- Crie uma conta, faça login e recupere sua senha.
- Gerencie informações, endereço, imagem, horário de funcionamento e status de abertura.
- Cadastre profissionais, serviços, clientes e custos.
- Crie, consulte, atualize e cancele agendamentos.
- Visualize métricas de faturamento, custos, lucro, ticket médio e clientes atendidos por período.
- Configure métodos de pagamento e personalize regras de agendamento.
- Assine planos por meio do Stripe, incluindo período de teste.
- Compartilhe uma página pública com um slug próprio.

O cliente pode:

- Acessar a página pública da barbearia por slug.
- Consultar serviços, profissionais, endereço e horários de funcionamento.
- Criar uma conta, entrar e recuperar sua senha.
- Fazer um agendamento em etapas, escolhendo serviço, profissional, horário, pagamento e dados.
- Consultar seus agendamentos.

## Arquitetura

```text
barbely/
├── backend/                 # API Django REST Framework
│   ├── barbely/             # Configurações, URLs e middleware do projeto
│   ├── users/               # Usuários, barbearias, clientes, serviços e agendamentos
│   ├── subscriptions/       # Assinaturas Stripe e controle de acesso
│   ├── manage.py
│   └── requirements.txt
└── frontend/                # Aplicação React
    ├── src/
    │   ├── components/
    │   ├── hooks/
    │   ├── models/
    │   ├── pages/
    │   ├── services/
    │   └── utils/
    ├── package.json
    └── package-lock.json
```

O frontend utiliza `VITE_API_URL` para apontar para a API. Quando a variável não é definida, o padrão é `http://localhost:8000/api`.

## Stack

### Backend

- Python 3.10+
- Django 5.1
- Django REST Framework
- Simple JWT
- PostgreSQL
- `dj-database-url`
- django-filter
- django-cors-headers
- Cloudinary e django-cloudinary-storage
- Stripe
- Pillow
- Gunicorn

### Frontend

- React 19
- TypeScript 5.7
- Vite 6
- React Router DOM 7
- Axios
- Styled Components
- Framer Motion
- Chart.js / React ChartJS 2 / Recharts
- React Datepicker / React Day Picker
- date-fns
- Stripe.js
- QRCode React

## Pré-requisitos

- Python 3.10 ou superior
- Node.js 18 ou superior
- npm
- PostgreSQL
- Conta Cloudinary, caso queira armazenar imagens na nuvem
- Conta Stripe, para criar checkout e processar webhooks
- Conta de e-mail SMTP, para recuperação de senha

## Configuração

### 1. Clonar o projeto

```bash
git clone <URL_DO_REPOSITORIO>
cd barbely
```

### 2. Configurar o backend

Crie e ative um ambiente virtual:

```bash
cd backend
python -m venv .venv
```

Windows (PowerShell):

```powershell
.venv\Scripts\Activate.ps1
```

Linux/macOS:

```bash
source .venv/bin/activate
```

Instale as dependências:

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

Crie um arquivo `backend/.env` com as configurações necessárias:

```env
SECRET_KEY=troque-esta-chave
DEBUG=True
DATABASE_URL=postgresql://usuario:senha@localhost:5432/barberly_db

FRONTEND_URL=http://localhost:5173

STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

EMAIL_HOST_USER=seu-email@gmail.com
EMAIL_HOST_PASSWORD=sua-senha-ou-token-de-aplicativo
DEFAULT_FROM_EMAIL=seu-email@gmail.com
```

Observações:

- `DATABASE_URL` deve apontar para um banco PostgreSQL existente.
- `STRIPE_SECRET_KEY` e `STRIPE_WEBHOOK_SECRET` são obrigatórias no carregamento das configurações.
- O projeto também possui valores padrão de desenvolvimento para algumas configurações, mas valores reais devem ser fornecidos em produção.
- Em produção, configure `DEBUG=False`, uma `SECRET_KEY` segura e os hosts permitidos.
- A recuperação de senha usa SMTP Gmail por padrão.
- As imagens usam Cloudinary quando configuradas; o código possui fallback para armazenamento local.

Execute as migrations e o servidor:

```bash
python manage.py migrate
python manage.py runserver
```

A API ficará disponível em `http://localhost:8000`, com o prefixo `/api`.

Para criar um usuário administrativo:

```bash
python manage.py createsuperuser
```

O Django Admin estará em `http://localhost:8000/admin/`.

### 3. Configurar o frontend

Em outro terminal:

```bash
cd frontend
npm install
```

Crie `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000/api
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O frontend estará disponível em `http://localhost:5173`.

## Scripts disponíveis

### Frontend

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor Vite |
| `npm run build` | Executa o TypeScript e gera o build de produção |
| `npm run lint` | Executa o ESLint |
| `npm run preview` | Servidor local para visualizar o build |

### Backend

| Comando | Descrição |
| --- | --- |
| `python manage.py runserver` | Inicia o servidor Django |
| `python manage.py migrate` | Aplica migrations |
| `python manage.py makemigrations` | Cria novas migrations |
| `python manage.py test` | Executa os testes Django |
| `python manage.py createsuperuser` | Cria um usuário administrativo |

## Rotas do frontend

| Rota | Descrição |
| --- | --- |
| `/` | Página inicial |
| `/login` | Login da barbearia |
| `/cadastro` | Cadastro da barbearia |
| `/esqueci-senha-barbearia` | Solicitar recuperação de senha da barbearia |
| `/reset-password-barbearia/:token` | Redefinir senha da barbearia |
| `/barbearia/:slug/esqueci-senha` | Solicitar recuperação de senha do cliente |
| `/barbearia/:slug/reset-password/:token` | Redefinir senha do cliente |
| `/dashboard` | Dashboard protegido da barbearia |
| `/subscriptions` | Planos e assinaturas, rota protegida |
| `/cliente/dashboard` | Página de confirmação de login do cliente |
| `/barbearia/:slug` | Página pública da barbearia |
| `/success` | Retorno de checkout Stripe concluído |
| `/cancel` | Retorno de checkout Stripe cancelado |
| `*` | Página não encontrada |

As rotas `/dashboard` e `/subscriptions` exigem autenticação da barbearia no `sessionStorage`.

## Rotas da API

Todas as rotas abaixo começam com `/api`, exceto o Django Admin.

### Autenticação e recuperação de senha

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/api/clientes/login/` | Login do cliente |
| `POST` | `/api/token/refresh/` | Renovar access token JWT |
| `POST` | `/api/clientes/password/reset/` | Solicitar recuperação de senha do cliente |
| `POST` | `/api/clientes/password/reset/confirm/` | Confirmar nova senha do cliente |
| `POST` | `/api/barbearias/password/reset/` | Solicitar recuperação de senha da barbearia |
| `POST` | `/api/barbearias/password/reset/confirm/` | Confirmar nova senha da barbearia |
| `POST` | `/api/barbearias/login/` | Login da barbearia |

### Recursos REST

Os recursos abaixo usam rotas padrão do DRF:

| Recurso | Rotas |
| --- | --- |
| Barbearias | `/api/barbearias/`, `/api/barbearias/{id}/` |
| Perfil da barbearia | `/api/barbearia-perfil/`, `/api/barbearia-perfil/{id}/` |
| Horários | `/api/horarios/`, `/api/horarios/{id}/` |
| Clientes | `/api/clientes/`, `/api/clientes/{id}/` |
| Funcionários | `/api/funcionarios/`, `/api/funcionarios/{id}/` |
| Serviços | `/api/servicos/`, `/api/servicos/{id}/` |
| Endereços | `/api/endereco-barbearia/`, `/api/endereco-barbearia/{id}/` |
| Custos | `/api/custos/`, `/api/custos/{id}/` |
| Agendamentos | `/api/agendamentos/`, `/api/agendamentos/{id}/` |

Cada coleção aceita `GET` e `POST`; cada item aceita `GET`, `PUT`, `PATCH` e `DELETE`, conforme as permissões do recurso.

### Rotas específicas

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/barbearias/buscar-por-slug/{slug}/` | Buscar barbearia pelo slug |
| `GET` | `/api/barbearias/metodos-pagamento/` | Consultar métodos de pagamento |
| `GET`/`PUT` | `/api/barbearias/update/` | Consultar ou atualizar dados da barbearia autenticada |
| `GET` | `/api/endereco-barbearia-publico/{slug}/` | Consultar endereço público da barbearia |
| `GET` | `/api/clientes/user-info/` | Consultar dados do cliente autenticado |
| `GET` | `/api/clientes/barbearia/{barbearia_id}/` | Listar clientes de uma barbearia |
| `GET`/`PUT`/`DELETE` | `/api/barbearia/clientes/{cliente_id}/` | Consultar, atualizar ou remover cliente |
| `GET` | `/api/clientes/agendamentos/` | Listar agendamentos do cliente autenticado |
| `GET` | `/api/barbearia/agendamentos/` | Listar agendamentos da barbearia autenticada |
| `POST` | `/api/barbearia/agendamentos/criar/` | Criar agendamento pela barbearia |
| `POST` | `/api/agendamentos/criar/` | Criar agendamento pelo cliente |
| `PATCH` | `/api/agendamentos/{pk}/cancelar/` | Cancelar agendamento |
| `GET` | `/api/agendamentos/horarios-disponiveis/` | Consultar horários disponíveis |
| `GET` | `/api/barbearias-overview/` | Consultar métricas da barbearia |
| `PATCH` | `/api/clientes/{id}/update-status/` | Atualizar status do cliente |
| `GET` | `/api/clientes/{id}/historico/` | Consultar histórico do cliente |
| `GET` | `/api/funcionarios/{id}/historico/` | Consultar histórico do funcionário |

Os filtros de `servicos`, `funcionarios` e `horarios` podem usar parâmetros como `barbearia_slug` ou `slug`, conforme o recurso.

### Assinaturas Stripe

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/api/subscriptions/create-checkout-session/` | Criar sessão de checkout |
| `GET` | `/api/subscriptions/check-session/{session_id}/` | Validar sessão concluída |
| `POST` | `/api/subscriptions/webhook/` | Receber eventos do Stripe |

Para testes locais do webhook, use o Stripe CLI apontando para:

```text
http://localhost:8000/api/subscriptions/webhook/
```

## Autenticação

O projeto utiliza JWT para barbearias e clientes. Os tokens são enviados no header:

```http
Authorization: Bearer <access_token>
```

O frontend guarda os tokens no `sessionStorage`:

- `access_token_barbearia` e `refresh_token_barbearia`
- `access_token_cliente` e `refresh_token_cliente`

O access token possui validade configurada de 5 minutos e o refresh token de 1 dia.

## Banco de dados e mídia

- Banco padrão: PostgreSQL.
- O nome do banco usado no exemplo é `barberly_db`.
- Migrations ficam em `backend/users/migrations/` e `backend/subscriptions/migrations/`.
- Imagens são enviadas para Cloudinary quando configurado.
- O diretório `backend/media/` contém arquivos locais de desenvolvimento e fallback.

## Testes e validação

Backend:

```bash
cd backend
python manage.py test
```

Frontend:

```bash
cd frontend
npm run lint
npm run build
```

## Build de produção

Frontend:

```bash
cd frontend
npm run build
```

Os arquivos gerados ficam em `frontend/dist/`.

Backend:

```bash
cd backend
gunicorn barbely.wsgi:application
```

Em produção, configure `DATABASE_URL`, `SECRET_KEY`, `DEBUG=False`, `FRONTEND_URL`, CORS, SMTP, Cloudinary e Stripe por variáveis de ambiente.

## Segurança

- Não versione arquivos `.env`.
- Não utilize credenciais reais em exemplos ou commits.
- Troque todas as chaves padrão antes de publicar a aplicação.
- Configure um webhook Stripe com assinatura válida.
- Restrinja `ALLOWED_HOSTS` e os domínios permitidos pelo CORS em produção.
