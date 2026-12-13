package com.osdupotro.posmastercore.article;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public final class CreateArticleRequest {

    @NotBlank @Size(max = 200)
    private String title;

    @NotBlank
    private String content;

    @NotBlank @Size(max = 100)
    private String author;

    public CreateArticleRequest() {
    }

    public CreateArticleRequest(String title, String content, String author) {
        this.title = title;
        this.content = content;
        this.author = author;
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
}
