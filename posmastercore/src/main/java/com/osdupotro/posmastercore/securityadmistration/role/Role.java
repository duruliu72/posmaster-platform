package com.osdupotro.posmastercore.securityadmistration.role;
import java.time.OffsetDateTime;
import java.util.UUID;

final class Role {
    private final long id;

    private final UUID uuid;

    private final String name;


    private final String content;

    private final String author;

    public Role(long id, UUID uuid, String name, String content, String author) {
        this.id = id;
        this.uuid = uuid;
        this.name = name;
        this.content = content;
        this.author = author;
    }

    public long getId() {
        return id;
    }

    public UUID getUuid() {
        return uuid;
    }

    public String getTitle() {
        return name;
    }

    public String getContent() {
        return content;
    }

    public String getAuthor() {
        return author;
    }
}
