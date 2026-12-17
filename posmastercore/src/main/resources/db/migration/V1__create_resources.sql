CREATE TABLE resources (
     id         BIGSERIAL    PRIMARY KEY,
     uuid       UUID         NOT NULL DEFAULT gen_random_uuid(),
     name      VARCHAR(200) NOT NULL,
     content    TEXT         NOT NULL,
     author     VARCHAR(100) NOT NULL,
     created_at TIMESTAMPTZ  NOT NULL DEFAULT now(),
     updated_at TIMESTAMPTZ  NOT NULL DEFAULT now(),
     CONSTRAINT uq_resources_uuid UNIQUE (uuid)
);
