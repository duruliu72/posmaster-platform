package com.osdupotro.posmastercore.article;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Full replacement of a child article.
 */
public final class UpdateChildArticleRequest {

    @NotBlank @Size(max = 200)
    private String title;

    @NotBlank
    private String content;

    /** the version the client last read; see {@link UpdateArticleRequest#getVersion()} */
    @NotNull
    private Long version;

    public UpdateChildArticleRequest() {
    }

    public UpdateChildArticleRequest(String title, String content, Long version) {
        this.title = title;
        this.content = content;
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

    public Long getVersion() {
        return version;
    }

    public void setVersion(Long version) {
        this.version = version;
    }
}
