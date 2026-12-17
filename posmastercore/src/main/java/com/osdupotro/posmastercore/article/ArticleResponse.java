package com.osdupotro.posmastercore.article;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

public final class ArticleResponse {

    private final long id;

    private final UUID uuid;

    private final String title;

    private final String content;

    private final String author;

    private final long version;

    private final OffsetDateTime createdAt;

    private final OffsetDateTime updatedAt;

    private final List<ChildArticleResponse> children;

    public ArticleResponse(
            long id,
            UUID uuid,
            String title,
            String content,
            String author,
            long version,
            OffsetDateTime createdAt,
            OffsetDateTime updatedAt,
            List<ChildArticleResponse> children) {
        this.id = id;
        this.uuid = uuid;
        this.title = title;
        this.content = content;
        this.author = author;
        this.version = version;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.children = children;
    }

    public long getId() {
        return id;
    }

    public UUID getUuid() {
        return uuid;
    }

    public String getTitle() {
        return title;
    }

    public String getContent() {
        return content;
    }

    public String getAuthor() {
        return author;
    }

    public long getVersion() {
        return version;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }

    public OffsetDateTime getUpdatedAt() {
        return updatedAt;
    }

    public List<ChildArticleResponse> getChildren() {
        return children;
    }

    static ArticleResponse from(Article article, List<ChildArticle> children) {
        return new ArticleResponse(
                article.getId(),
                article.getUuid(),
                article.getTitle(),
                article.getContent(),
                article.getAuthor(),
                article.getVersion(),
                article.getCreatedAt(),
                article.getUpdatedAt(),
                children.stream().map(ChildArticleResponse::from).toList());
    }
}
