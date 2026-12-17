package com.osdupotro.posmastercore.article;

import java.time.OffsetDateTime;
import java.util.UUID;

/** An article as stored in the {@code articles} table. 
 */
final class Article {

    private final long id;

    private final UUID uuid;

    private final String title;

    private final String content;

    private final String author;

    private final long version;

    private final OffsetDateTime createdAt;

    private final OffsetDateTime updatedAt;

    Article(
            long id,
            UUID uuid,
            String title,
            String content,
            String author,
            long version,
            OffsetDateTime createdAt,
            OffsetDateTime updatedAt) {
        this.id = id;
        this.uuid = uuid;
        this.title = title;
        this.content = content;
        this.author = author;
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
}
