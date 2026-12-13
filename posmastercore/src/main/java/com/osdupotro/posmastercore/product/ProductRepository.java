package com.osdupotro.posmastercore.product;

import java.math.BigDecimal;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
class ProductRepository {

    private static final String COLUMNS = "id, sku, name, category, price, stock, status, version, created_at, updated_at";

    /** Every filter is optional: a null parameter matches all rows. */
    private static final String FILTER = """
            WHERE (CAST(:search AS TEXT) IS NULL OR name ILIKE :search OR sku ILIKE :search)
              AND (CAST(:category AS TEXT) IS NULL OR category = :category)
              AND (CAST(:status AS TEXT) IS NULL OR status = :status)
            """;

    private final JdbcClient jdbcClient;

    ProductRepository(JdbcClient jdbcClient) {
        this.jdbcClient = jdbcClient;
    }

    List<Product> find(ProductFilter filter, int limit, long offset) {
        return jdbcClient.sql("SELECT " + COLUMNS + " FROM products " + FILTER
                        + "ORDER BY id DESC LIMIT :limit OFFSET :offset")
                .params(filter.toParams())
                .param("limit", limit)
                .param("offset", offset)
                .query(ProductRepository::mapRow)
                .list();
    }

    long count(ProductFilter filter) {
        return jdbcClient.sql("SELECT COUNT(*) FROM products " + FILTER)
                .params(filter.toParams())
                .query(Long.class)
                .single();
    }

    Optional<Product> findById(long id) {
        return jdbcClient.sql("SELECT " + COLUMNS + " FROM products WHERE id = :id")
                .param("id", id)
                .query(ProductRepository::mapRow)
                .optional();
    }

    boolean existsById(long id) {
        return jdbcClient.sql("SELECT EXISTS (SELECT 1 FROM products WHERE id = :id)")
                .param("id", id)
                .query(Boolean.class)
                .single();
    }

    Product insert(String sku, String name, String category, BigDecimal price, int stock, ProductStatus status) {
        return jdbcClient.sql("""
                        INSERT INTO products (sku, name, category, price, stock, status)
                        VALUES (:sku, :name, :category, :price, :stock, :status)
                        RETURNING %s""".formatted(COLUMNS))
                .param("sku", sku)
                .param("name", name)
                .param("category", category)
                .param("price", price)
                .param("stock", stock)
                .param("status", status.name())
                .query(ProductRepository::mapRow)
                .single();
    }

    /** Updates the product only if it still has {@code expectedVersion}; empty if it is missing or was changed. */
    Optional<Product> update(long id, long expectedVersion, String sku, String name, String category,
                             BigDecimal price, int stock, ProductStatus status) {
        return jdbcClient.sql("""
                        UPDATE products
                        SET sku = :sku, name = :name, category = :category, price = :price, stock = :stock,
                            status = :status, version = version + 1, updated_at = now()
                        WHERE id = :id AND version = :version
                        RETURNING %s""".formatted(COLUMNS))
                .param("id", id)
                .param("version", expectedVersion)
                .param("sku", sku)
                .param("name", name)
                .param("category", category)
                .param("price", price)
                .param("stock", stock)
                .param("status", status.name())
                .query(ProductRepository::mapRow)
                .optional();
    }

    boolean deleteById(long id) {
        return jdbcClient.sql("DELETE FROM products WHERE id = :id")
                .param("id", id)
                .update() > 0;
    }

    private static Product mapRow(ResultSet rs, int rowNum) throws SQLException {
        return new Product(
                rs.getLong("id"),
                rs.getString("sku"),
                rs.getString("name"),
                rs.getString("category"),
                rs.getBigDecimal("price"),
                rs.getInt("stock"),
                ProductStatus.valueOf(rs.getString("status")),
                rs.getLong("version"),
                rs.getObject("created_at", OffsetDateTime.class),
                rs.getObject("updated_at", OffsetDateTime.class));
    }
}
