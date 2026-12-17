package com.osdupotro.posmastercore.article;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
class ArticleRepository {

    private static final String COLUMNS = "id, uuid, title, content, author, version, created_at, updated_at";

    private final JdbcClient jdbcClient;

    ArticleRepository(JdbcClient jdbcClient) {
        this.jdbcClient = jdbcClient;
    }

    List<ArticleSummary> findSummaries(int limit, long offset) {
        return jdbcClient.sql("""
                        SELECT a.id, a.uuid, a.title, a.author, a.version, a.created_at, a.updated_at,
                               (SELECT COUNT(*) FROM child_articles c WHERE c.article_id = a.id) AS child_count
                        FROM articles a
                        ORDER BY a.id DESC
                        LIMIT :limit OFFSET :offset
                        """)
                .param("limit", limit)
                .param("offset", offset)
                .query((rs, rowNum) -> new ArticleSummary(
                        rs.getLong("id"),
                        rs.getObject("uuid", UUID.class),
                        rs.getString("title"),
                        rs.getString("author"),
                        rs.getInt("child_count"),
                        rs.getLong("version"),
                        rs.getObject("created_at", OffsetDateTime.class),
                        rs.getObject("updated_at", OffsetDateTime.class)))
                .list();
    }

    long count() {
        return jdbcClient.sql("SELECT COUNT(*) FROM articles")
                .query(Long.class)
                .single();
    }

    Optional<Article> findById(long id) {
        return jdbcClient.sql("SELECT " + COLUMNS + " FROM articles WHERE id = :id")
                .param("id", id)
                .query(ArticleRepository::mapRow)
                .optional();
    }

    boolean existsById(long id) {
        return jdbcClient.sql("SELECT EXISTS (SELECT 1 FROM articles WHERE id = :id)")
                .param("id", id)
                .query(Boolean.class)
                .single();
    }

    Article insert(String title, String content, String author) {
        return jdbcClient.sql("""
                        INSERT INTO articles (title, content, author)
                        VALUES (:title, :content, :author)
                        RETURNING %s""".formatted(COLUMNS))
                .param("title", title)
                .param("content", content)
                .param("author", author)
                .query(ArticleRepository::mapRow)
                .single();
    }

    /** Updates the article only if it still has {@code expectedVersion}; empty if it is missing or was changed. */
    Optional<Article> update(long id, long expectedVersion, String title, String content, String author) {
        return jdbcClient.sql("""
                        UPDATE articles
                        SET title = :title, content = :content, author = :author,
                            version = version + 1, updated_at = now()
                        WHERE id = :id AND version = :version
                        RETURNING %s""".formatted(COLUMNS))
                .param("id", id)
                .param("version", expectedVersion)
                .param("title", title)
                .param("content", content)
                .param("author", author)
                .query(ArticleRepository::mapRow)
                .optional();
    }

    boolean deleteById(long id) {
        return jdbcClient.sql("DELETE FROM articles WHERE id = :id")
                .param("id", id)
                .update() > 0;
    }

    private static Article mapRow(ResultSet rs, int rowNum) throws SQLException {
        return new Article(
                rs.getLong("id"),
                rs.getObject("uuid", UUID.class),
                rs.getString("title"),
                rs.getString("content"),
                rs.getString("author"),
                rs.getLong("version"),
                rs.getObject("created_at", OffsetDateTime.class),
                rs.getObject("updated_at", OffsetDateTime.class));
    }
}
