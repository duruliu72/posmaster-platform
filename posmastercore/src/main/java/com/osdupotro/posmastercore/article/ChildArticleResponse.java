package com.osdupotro.posmastercore.article;

import java.time.OffsetDateTime;

public final class ChildArticleResponse {

    private final long id;

    private final long articleId;

    private final String title;

    private final String content;

    private final long version;

    private final OffsetDateTime createdAt;

    private final OffsetDateTime updatedAt;

    public ChildArticleResponse(
            long id,
            long articleId,
            String title,
            String content,
            long version,
            OffsetDateTime createdAt,
            OffsetDateTime updatedAt) {
        this.id = id;
        this.articleId = articleId;
        this.title = title;
        this.content = content;
        this.version = version;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public long getId() {
        return id;
    }

    public long getArticleId() {
        return articleId;
    }

    public String getTitle() {
        return title;
    }

    public String getContent() {
        return content;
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

    static ChildArticleResponse from(ChildArticle child) {
        return new ChildArticleResponse(
                child.getId(),
                child.getArticleId(),
                child.getTitle(),
                child.getContent(),
                child.getVersion(),
                child.getCreatedAt(),
                child.getUpdatedAt());
    }
}
