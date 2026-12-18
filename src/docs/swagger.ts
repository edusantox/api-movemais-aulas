export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "MoveMais — API de Gerenciamento de Exercícios",
    version: "1.0.0",
    description:
      "Documentação da API REST para cadastro de usuários, login e gerenciamento de exercícios.",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor de Desenvolvimento",
    },
  ],
  tags: [
    {
      name: "Autenticação",
      description: "Cadastro de usuários e emissão do token JWT.",
    },
    {
      name: "Exercícios",
      description: "Operações relacionadas ao catálogo de exercícios",
    },
  ],
  paths: {
    "/register": {
      post: {
        tags: ["Autenticação"],
        summary: "Cadastrar um usuário",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CadastroRequest",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Usuário cadastrado com sucesso.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["message", "user"],
                  properties: {
                    message: { type: "string", example: "Usuário cadastrado com sucesso." },
                    user: {
                      allOf: [
                        { $ref: "#/components/schemas/Usuario" },
                        {
                          type: "object",
                          required: ["createdAt"],
                          properties: {
                            createdAt: { type: "string", format: "date-time" },
                          },
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
          "400": {
            description: "Campo obrigatório ausente, senha com menos de seis caracteres ou usuário já cadastrado.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/MensagemAutenticacao" },
              },
            },
          },
          "500": {
            $ref: "#/components/responses/ErroInternoAutenticacao",
          },
        },
      },
    },
    "/login": {
      post: {
        tags: ["Autenticação"],
        summary: "Entrar e receber o token JWT",
        description: "Copie o campo `token` e cole apenas o valor em Authorize para testar as rotas protegidas. O token expira em 15 segundos.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/LoginRequest",
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Login realizado com sucesso.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["message", "token", "user"],
                  properties: {
                    message: { type: "string", example: "Login realizado com sucesso." },
                    token: { type: "string", description: "Token JWT válido por 15 segundos." },
                    user: { $ref: "#/components/schemas/Usuario" },
                  },
                },
              },
            },
          },
          "400": {
            description: "Email ou senha ausente.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/MensagemAutenticacao" },
              },
            },
          },
          "401": {
            description: "Email ou senha inválidos.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/MensagemAutenticacao" },
              },
            },
          },
          "500": {
            $ref: "#/components/responses/ErroInternoAutenticacao",
          },
        },
      },
    },
    "/exercicios": {
      get: {
        tags: ["Exercícios"],
        summary: "Listar todos os exercícios",
        description: "Retorna uma lista com todos os exercícios cadastrados no banco de dados.",
        responses: {
          "200": {
            description: "Lista de exercícios retornada com sucesso.",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/Exercicio",
                  },
                },
                example: [
                  {
                    _id: "65f1a2b3c4d5e6f7a8b9c0d1",
                    nome: "Supino reto",
                    descricao: "Exercício realizado em banco reto com barra.",
                    grupoMuscular: "Peito",
                    nivelDificuldade: "Intermediário",
                  },
                ],
              },
            },
          },
          "500": {
            description: "Erro interno no servidor ao buscar os exercícios.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Erro ao buscar exercício.",
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Exercícios"],
        security: [{ bearerAuth: [] }],
        summary: "Cadastrar um novo exercício",
        description: "Valida os dados enviados e cadastra um novo exercício no banco de dados.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CriarExercicioRequest",
              },
              example: {
                nome: "Supino reto",
                descricao: "Exercício realizado em banco reto com barra.",
                grupoMuscular: "Peito",
                nivelDificuldade: "Intermediário",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Exercício cadastrado com sucesso.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    mensagem: {
                      type: "string",
                    },
                    exercicio: {
                      $ref: "#/components/schemas/Exercicio",
                    },
                  },
                },
                example: {
                  mensagem: "Exercício cadastrado com sucesso!",
                  exercicio: {
                    _id: "65f1a2b3c4d5e6f7a8b9c0d1",
                    nome: "Supino reto",
                    descricao: "Exercício realizado em banco reto com barra.",
                    grupoMuscular: "Peito",
                    nivelDificuldade: "Intermediário",
                  },
                },
              },
            },
          },
          "400": {
            description: "Erro de validação nos dados enviados (Zod).",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErroValidacao",
                },
                example: {
                  mensagem: "Erro de validação nos dados enviados.",
                  erros: [
                    {
                      campo: "nome",
                      mensagem: "O nome deve ter pelo menos 3 caracteres.",
                    },
                  ],
                },
              },
            },
          },
          "401": {
            $ref: "#/components/responses/TokenInvalido",
          },
          "500": {
            description: "Erro interno no servidor ao cadastrar o exercício.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Erro ao cadastrar exercício.",
                },
              },
            },
          },
        },
      },
    },
    "/exercicios/busca": {
      get: {
        tags: ["Exercícios"],
        summary: "Filtrar exercícios por critérios opcionais",
        description:
          "Busca exercícios utilizando parâmetros de consulta (query params). Grupo muscular e nível de dificuldade usam correspondência exata. Nome e descrição usam busca parcial sem distinção entre maiúsculas e minúsculas.",
        parameters: [
          {
            name: "grupoMuscular",
            in: "query",
            required: false,
            description: "Filtra pelo grupo muscular exato.",
            schema: {
              type: "string",
            },
            example: "Peito",
          },
          {
            name: "nivelDificuldade",
            in: "query",
            required: false,
            description: "Filtra pelo nível de dificuldade exato.",
            schema: {
              type: "string",
            },
            example: "Intermediário",
          },
          {
            name: "descricao",
            in: "query",
            required: false,
            description: "Filtra por correspondência parcial (case-insensitive) da descrição do exercício.",
            schema: {
              type: "string",
            },
            example: "banco reto",
          },
          {
            name: "nome",
            in: "query",
            required: false,
            description: "Filtra por correspondência parcial (case-insensitive) do nome do exercício.",
            schema: {
              type: "string",
            },
            example: "Supino",
          },
        ],
        responses: {
          "200": {
            description: "Lista de exercícios filtrados retornada com sucesso.",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/Exercicio",
                  },
                },
                example: [
                  {
                    _id: "65f1a2b3c4d5e6f7a8b9c0d1",
                    nome: "Supino reto",
                    descricao: "Exercício realizado em banco reto com barra.",
                    grupoMuscular: "Peito",
                    nivelDificuldade: "Intermediário",
                  },
                ],
              },
            },
          },
          "500": {
            description: "Erro interno no servidor ao filtrar os exercícios.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Erro ao filtrar exercícios.",
                },
              },
            },
          },
        },
      },
    },
    "/exercicios/{id}": {
      get: {
        tags: ["Exercícios"],
        summary: "Buscar exercício por ID",
        description: "Retorna os detalhes de um exercício específico a partir do seu identificador.",
        parameters: [
          {
            $ref: "#/components/parameters/ExercicioIdParam",
          },
        ],
        responses: {
          "200": {
            description: "Exercício encontrado com sucesso.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Exercicio",
                },
                example: {
                  _id: "65f1a2b3c4d5e6f7a8b9c0d1",
                  nome: "Supino reto",
                  descricao: "Exercício realizado em banco reto com barra.",
                  grupoMuscular: "Peito",
                  nivelDificuldade: "Intermediário",
                },
              },
            },
          },
          "404": {
            description: "Exercício não encontrado para o ID informado.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Exercício não encontrado.",
                },
              },
            },
          },
          "500": {
            description: "Erro interno no servidor ao buscar o exercício por ID.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Erro ao buscar exercício por ID.",
                },
              },
            },
          },
        },
      },
      put: {
        tags: ["Exercícios"],
        security: [{ bearerAuth: [] }],
        summary: "Atualizar completamente um exercício",
        description:
          "Substitui todos os dados de um exercício existente pelo ID. Exige todos os campos obrigatórios definidos no schema de criação.",
        parameters: [
          {
            $ref: "#/components/parameters/ExercicioIdParam",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CriarExercicioRequest",
              },
              example: {
                nome: "Supino inclinado",
                descricao: "Exercício realizado em banco inclinado com barra.",
                grupoMuscular: "Peito",
                nivelDificuldade: "Intermediário",
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Exercício atualizado com sucesso.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    mensagem: {
                      type: "string",
                    },
                    exercicio: {
                      $ref: "#/components/schemas/Exercicio",
                    },
                  },
                },
                example: {
                  mensagem: "Exercício atualizado com sucesso!",
                  exercicio: {
                    _id: "65f1a2b3c4d5e6f7a8b9c0d1",
                    nome: "Supino inclinado",
                    descricao: "Exercício realizado em banco inclinado com barra.",
                    grupoMuscular: "Peito",
                    nivelDificuldade: "Intermediário",
                  },
                },
              },
            },
          },
          "400": {
            description: "Erro de validação nos dados enviados (Zod).",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErroValidacao",
                },
                example: {
                  mensagem: "Erro de validação nos dados enviados.",
                  erros: [
                    {
                      campo: "grupoMuscular",
                      mensagem: "O grupo muscular deve ter pelo menos 2 caracteres.",
                    },
                  ],
                },
              },
            },
          },
          "401": {
            $ref: "#/components/responses/TokenInvalido",
          },
          "404": {
            description: "Exercício não encontrado para o ID informado.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Exercício não encontrado!",
                },
              },
            },
          },
          "500": {
            description: "Erro interno no servidor ao atualizar o exercício.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Erro ao atualizar exercício.",
                },
              },
            },
          },
        },
      },
      patch: {
        tags: ["Exercícios"],
        security: [{ bearerAuth: [] }],
        summary: "Atualizar parcialmente um exercício",
        description:
          "Atualiza apenas os campos informados no corpo da requisição de um exercício existente.",
        parameters: [
          {
            $ref: "#/components/parameters/ExercicioIdParam",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/AtualizarExercicioRequest",
              },
              example: {
                grupoMuscular: "Peito",
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Exercício atualizado parcialmente com sucesso.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    mensagem: {
                      type: "string",
                    },
                    exercicio: {
                      $ref: "#/components/schemas/Exercicio",
                    },
                  },
                },
                example: {
                  mensagem: "Exercício atualizado parcialmente com sucesso!",
                  exercicio: {
                    _id: "65f1a2b3c4d5e6f7a8b9c0d1",
                    nome: "Supino reto",
                    descricao: "Exercício realizado em banco reto com barra.",
                    grupoMuscular: "Peito",
                    nivelDificuldade: "Intermediário",
                  },
                },
              },
            },
          },
          "400": {
            description: "Erro de validação nos dados enviados (Zod).",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErroValidacao",
                },
                example: {
                  mensagem: "Erro de validação nos dados enviados.",
                  erros: [
                    {
                      campo: "nivelDificuldade",
                      mensagem: "O nível de dificuldade deve ter pelo menos 3 caracteres.",
                    },
                  ],
                },
              },
            },
          },
          "401": {
            $ref: "#/components/responses/TokenInvalido",
          },
          "404": {
            description: "Exercício não encontrado para o ID informado.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Exercício não encontrado!",
                },
              },
            },
          },
          "500": {
            description: "Erro interno no servidor ao atualizar parcialmente o exercício.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Erro ao atualizar parcialmente o exercício.",
                },
              },
            },
          },
        },
      },
      delete: {
        tags: ["Exercícios"],
        security: [{ bearerAuth: [] }],
        summary: "Remover um exercício",
        description: "Remove permanentemente um exercício do banco de dados a partir do seu ID.",
        parameters: [
          {
            $ref: "#/components/parameters/ExercicioIdParam",
          },
        ],
        responses: {
          "200": {
            description: "Exercício removido com sucesso.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    mensagem: {
                      type: "string",
                    },
                  },
                },
                example: {
                  mensagem: "Exercício removido com sucesso!",
                },
              },
            },
          },
          "401": {
            $ref: "#/components/responses/TokenInvalido",
          },
          "404": {
            description: "Exercício não encontrado para o ID informado.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Exercício não encontrado!",
                },
              },
            },
          },
          "500": {
            description: "Erro interno no servidor ao remover o exercício.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MensagemErro",
                },
                example: {
                  mensagem: "Erro ao remover exercício.",
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    responses: {
      TokenInvalido: {
        description: "Token de autenticação ausente, inválido ou expirado.",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/MensagemAutenticacao" },
            example: { message: "Token inválido ou expirado." },
          },
        },
      },
      ErroInternoAutenticacao: {
        description: "Erro interno ao processar a autenticação.",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/MensagemAutenticacao" },
          },
        },
      },
    },
    parameters: {
      ExercicioIdParam: {
        name: "id",
        in: "path",
        required: true,
        description: "Identificador do exercício (ObjectId no MongoDB ou UUID no PostgreSQL).",
        schema: {
          type: "string",
        },
        example: "65f1a2b3c4d5e6f7a8b9c0d1",
      },
    },
    schemas: {
      CadastroRequest: {
        type: "object",
        required: ["name", "email", "password"],
        properties: {
          name: { type: "string", example: "Ana Souza" },
          email: { type: "string", format: "email", example: "ana@example.com" },
          password: { type: "string", format: "password", minLength: 6, example: "SenhaExemplo123" },
        },
      },
      LoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email", example: "ana@example.com" },
          password: { type: "string", format: "password", example: "SenhaExemplo123" },
        },
      },
      Usuario: {
        type: "object",
        required: ["id", "name", "email"],
        properties: {
          id: { type: "string", format: "uuid" },
          name: { type: "string", example: "Ana Souza" },
          email: { type: "string", format: "email", example: "ana@example.com" },
        },
      },
      MensagemAutenticacao: {
        type: "object",
        required: ["message"],
        properties: {
          message: { type: "string" },
        },
      },
      Exercicio: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: "Identificador retornado pelo PostgreSQL.",
          },
          _id: {
            type: "string",
            description: "Identificador retornado pelo MongoDB.",
            example: "65f1a2b3c4d5e6f7a8b9c0d1",
          },
          nome: {
            type: "string",
            minLength: 3,
            description: "Nome do exercício.",
            example: "Supino reto",
          },
          descricao: {
            type: "string",
            minLength: 3,
            description: "Descrição do exercício.",
            example: "Exercício realizado em banco reto com barra.",
          },
          grupoMuscular: {
            type: "string",
            minLength: 2,
            description: "Grupo muscular trabalhado.",
            example: "Peito",
          },
          nivelDificuldade: {
            type: "string",
            minLength: 3,
            description: "Nível de dificuldade do exercício.",
            example: "Intermediário",
          },
        },
        required: ["nome", "descricao", "grupoMuscular", "nivelDificuldade"],
      },
      CriarExercicioRequest: {
        type: "object",
        required: ["nome", "descricao", "grupoMuscular", "nivelDificuldade"],
        properties: {
          nome: {
            type: "string",
            minLength: 3,
            description: "Nome do exercício (mínimo de 3 caracteres).",
            example: "Supino reto",
          },
          descricao: {
            type: "string",
            minLength: 3,
            description: "Descrição do exercício (mínimo de 3 caracteres).",
            example: "Exercício realizado em banco reto com barra.",
          },
          grupoMuscular: {
            type: "string",
            minLength: 2,
            description: "Grupo muscular (mínimo de 2 caracteres).",
            example: "Peito",
          },
          nivelDificuldade: {
            type: "string",
            minLength: 3,
            description: "Nível de dificuldade (mínimo de 3 caracteres).",
            example: "Intermediário",
          },
        },
      },
      AtualizarExercicioRequest: {
        type: "object",
        properties: {
          nome: {
            type: "string",
            minLength: 3,
            description: "Nome do exercício (mínimo de 3 caracteres).",
            example: "Supino reto",
          },
          descricao: {
            type: "string",
            minLength: 3,
            description: "Descrição do exercício (mínimo de 3 caracteres).",
            example: "Exercício realizado em banco reto com barra.",
          },
          grupoMuscular: {
            type: "string",
            minLength: 2,
            description: "Grupo muscular (mínimo de 2 caracteres).",
            example: "Peito",
          },
          nivelDificuldade: {
            type: "string",
            minLength: 3,
            description: "Nível de dificuldade (mínimo de 3 caracteres).",
            example: "Intermediário",
          },
        },
      },
      ErroValidacao: {
        type: "object",
        properties: {
          mensagem: {
            type: "string",
            example: "Erro de validação nos dados enviados.",
          },
          erros: {
            type: "array",
            items: {
              type: "object",
              properties: {
                campo: {
                  type: "string",
                  example: "nome",
                },
                mensagem: {
                  type: "string",
                  example: "O nome deve ter pelo menos 3 caracteres.",
                },
              },
            },
          },
        },
      },
      MensagemErro: {
        type: "object",
        properties: {
          mensagem: {
            type: "string",
            example: "Exercício não encontrado.",
          },
        },
      },
    },
  },
};
