BEGIN;

CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

CREATE TABLE "Exercicio" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "grupoMuscular" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "nivelDificuldade" TEXT NOT NULL,
    "userId" TEXT NOT NULL DEFAULT NULLIF(current_setting('app.current_user_id', true), ''),

    CONSTRAINT "Exercicio_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "Exercicio" ADD CONSTRAINT "Exercicio_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Exercicio" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Exercicio" FORCE ROW LEVEL SECURITY;

CREATE POLICY "rls_exercicio_all" ON "Exercicio"
    FOR ALL
    USING ("userId" = NULLIF(current_setting('app.current_user_id', true), ''))
    WITH CHECK ("userId" = NULLIF(current_setting('app.current_user_id', true), ''));

COMMIT;
