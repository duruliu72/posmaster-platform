CREATE TABLE roles (
    id         BIGSERIAL    PRIMARY KEY,
    uuid       UUID         NOT NULL DEFAULT gen_random_uuid(),
    name      VARCHAR(200) NOT NULL,
    roleKey     VARCHAR(50) NOT NULL,
    created_at TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ  NOT NULL DEFAULT now(),
    status INTEGER DEFAULT 1,
    created_by INTEGER
    CONSTRAINT uq_roles_uuid UNIQUE (uuid)
);
