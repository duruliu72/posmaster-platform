CREATE TABLE child_articles (
    id         BIGSERIAL    PRIMARY KEY,
    article_id BIGINT       NOT NULL REFERENCES articles (id) ON DELETE CASCADE,
    title      VARCHAR(200) NOT NULL,
    content    TEXT         NOT NULL,
    created_at TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE INDEX idx_child_articles_article_id ON child_articles (article_id);
