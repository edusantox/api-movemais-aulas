export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "MoveMais — API de Gerenciamento de Exercícios",
    version: "1.0.0",
    description:
      "Documentação completa da API REST para cadastro, consulta, filtragem, atualização e remoção de exercícios.",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor de Desenvolvimento",
    },
  ],
  tags: [
    {
      name: "Exercícios",
      description: "Operações relacionadas ao catálogo de exercícios",
    },
  ],
  paths: {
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
