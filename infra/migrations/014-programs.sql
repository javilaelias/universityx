-- Migración 014: modelo académico (carreras piloto, openspec carreras-piloto §1).
-- Aditiva e idempotente: se puede correr a mano sobre una BD ya creada (docs/06-despliegue.md).
CREATE TABLE IF NOT EXISTS programs (
    id                UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    slug              VARCHAR(120) UNIQUE NOT NULL,
    name              VARCHAR(300) NOT NULL,       -- ES en el piloto; columnas _en con el primer cliente EN
    description       TEXT,
    certificate_title VARCHAR(300),                -- "Certificado de Programa en ...": no es título oficial
    terms             SMALLINT     NOT NULL DEFAULT 10 CHECK (terms BETWEEN 1 AND 14),
    is_published      BOOLEAN      NOT NULL DEFAULT false,
    created_at        TIMESTAMPTZ  DEFAULT NOW(),
    updated_at        TIMESTAMPTZ  DEFAULT NOW()
);

-- Un curso común es una sola fila de courses enlazada desde varias carreras.
CREATE TABLE IF NOT EXISTS program_courses (
    program_id UUID        NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
    course_id  UUID        NOT NULL REFERENCES courses(id)  ON DELETE RESTRICT,  -- un curso en una malla no se borra
    term       SMALLINT    NOT NULL CHECK (term BETWEEN 1 AND 14),
    credits    SMALLINT    NOT NULL CHECK (credits BETWEEN 1 AND 10),   -- referenciales
    area       VARCHAR(20) NOT NULL CHECK (area IN ('general','base','specialty','elective','capstone')),
    position   SMALLINT    NOT NULL,
    PRIMARY KEY (program_id, course_id),
    UNIQUE (program_id, term, position)
);
CREATE INDEX IF NOT EXISTS idx_program_courses_course ON program_courses(course_id);

ALTER TABLE content_items ADD COLUMN IF NOT EXISTS body_markdown TEXT;
ALTER TABLE courses       ADD COLUMN IF NOT EXISTS source VARCHAR(40);   -- 'cursoapp' en importados
