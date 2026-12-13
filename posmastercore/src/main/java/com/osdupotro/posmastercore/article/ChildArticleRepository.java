package com.osdupotro.posmastercore.article;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
class ChildArticleRepository {

    private static final String COLUMNS = "id, article_id, title, content, version, created_at, updated_at";

    private final JdbcClient jdbcClient;

    ChildArticleRepository(JdbcClient jdbcClient) {
        this.jdbcClient = jdbcClient;
    }

    List<ChildArticle> findByArticleId(long articleId) {
        return jdbcClient.sql("SELECT " + COLUMNS + " FROM child_articles WHERE article_id = :articleId ORDER BY id")
                .param("articleId", articleId)
                .query(ChildArticleRepository::mapRow)
                .list();
    }

    Optional<ChildArticle> findByIdAndArticleId(long id, long articleId) {
        return jdbcClient.sql("SELECT " + COLUMNS + " FROM child_articles WHERE id = :id AND article_id = :articleId")
                .param("id", id)
                .param("articleId", articleId)
                .query(ChildArticleRepository::mapRow)
                .optional();
    }

    boolean existsByIdAndArticleId(long id, long articleId) {
        return jdbcClient.sql("SELECT EXISTS (SELECT 1 FROM child_articles WHERE id = :id AND article_id = :articleId)")
                .param("id", id)
                .param("articleId", articleId)
                .query(Boolean.class)
                .single();
    }

    /** Inserts the child in one statement only if the article exists; empty if it does not. */
    Optional<ChildArticle> insert(long articleId, String title, String content) {
        return jdbcClient.sql("""
                        INSERT INTO child_articles (article_id, title, content)
                        SELECT id, :title, :content FROM articles WHERE id = :articleId
                        RETURNING %s""".formatted(COLUMNS))
                .param("articleId", articleId)
                .param("title", title)
                .param("content", content)
                .query(ChildArticleRepository::mapRow)
                .optional();
    }

    /** Updates the child only if it still has {@code expectedVersion}; empty if it is missing or was changed. */
    Optional<ChildArticle> update(long id, long articleId, long expectedVersion, String title, String content) {
        return jdbcClient.sql("""
                        UPDATE child_articles
                        SET title = :title, content = :content, version = version + 1, updated_at = now()
                        WHERE id = :id AND article_id = :articleId AND version = :version
                        RETURNING %s""".formatted(COLUMNS))
                .param("id", id)
                .param("articleId", articleId)
                .param("version", expectedVersion)
                .param("title", title)
                .param("content", content)
                .query(ChildArticleRepository::mapRow)
                .optional();
    }

    boolean deleteByIdAndArticleId(long id, long articleId) {
        return jdbcClient.sql("DELETE FROM child_articles WHERE id = :id AND article_id = :articleId")
                .param("id", id)
                .param("articleId", articleId)
                .update() > 0;
    }

    private static ChildArticle mapRow(ResultSet rs, int rowNum) throws SQLException {
        return new ChildArticle(
                rs.getLong("id"),
                rs.getLong("article_id"),
                rs.getString("title"),
                rs.getString("content"),
                rs.getLong("version"),
                rs.getObject("created_at", OffsetDateTime.class),
                rs.getObject("updated_at", OffsetDateTime.class));
    }
}
