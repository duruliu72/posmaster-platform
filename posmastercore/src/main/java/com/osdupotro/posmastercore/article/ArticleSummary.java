package com.osdupotro.posmastercore.article;

import java.time.OffsetDateTime;
import java.util.UUID;

/** Read model for article lists: the article without its content, plus how many children it has. 
 */
final class ArticleSummary {
    private final long id;

    private final UUID uuid;

    private final String title;

    private final String author;

    private final int childCount;

    private final long version;

    private final OffsetDateTime createdAt;

    private final OffsetDateTime updatedAt;

    ArticleSummary(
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
}
