package com.osdupotro.posmastercore.article;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Full replacement of an article.
 */
public final class UpdateArticleRequest {

    @NotBlank @Size(max = 200)
    private String title;

    @NotBlank
    private String content;

    @NotBlank @Size(max = 100)
    private String author;

    /**
     * The version the client last read. The update is rejected with 409 Conflict
     * if someone else changed the article since then (optimistic locking).
     */
    @NotNull
    private Long version;

    public UpdateArticleRequest() {
    }

    public UpdateArticleRequest(String title, String content, String author, Long version) {
        this.title = title;
        this.content = content;
        this.author = author;
        this.version = version;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public Long getVersion() {
        return version;
    }

    public void setVersion(Long version) {
        this.version = version;
    }
}
