package com.osdupotro.posmastercore.article;

import java.time.OffsetDateTime;
import java.util.UUID;

/** One row of the article list. Fetch {@code GET /api/articles/{id}} for the content and children. 
 */
public final class ArticleSummaryResponse {

    private final long id;

    private final UUID uuid;

    private final String title;

    private final String author;

    private final int childCount;

    private final long version;

    private final OffsetDateTime createdAt;

    private final OffsetDateTime updatedAt;

    public ArticleSummaryResponse(
            long id,
            UUID uuid,
            String title,
            String author,
            int childCount,
            long version,
            OffsetDateTime createdAt,
            OffsetDateTime updatedAt) {
        this.id = id;
        this.uuid = uuid;
        this.title = title;
        this.author = author;
        this.childCount = childCount;
        this.version = version;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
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

    public String getAuthor() {
        return author;
    }

    public int getChildCount() {
        return childCount;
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

    static ArticleSummaryResponse from(ArticleSummary summary) {
        return new ArticleSummaryResponse(
                summary.getId(),
                summary.getUuid(),
                summary.getTitle(),
                summary.getAuthor(),
                summary.getChildCount(),
                summary.getVersion(),
                summary.getCreatedAt(),
                summary.getUpdatedAt());
    }
}
