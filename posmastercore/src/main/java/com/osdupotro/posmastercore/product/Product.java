package com.osdupotro.posmastercore.product;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

/** A product as stored in the {@code products} table. 
 */
final class Product {

    private final long id;

    private final String sku;

    private final String name;

    private final String category;

    private final BigDecimal price;

    private final int stock;

    private final ProductStatus status;

    private final long version;

    private final OffsetDateTime createdAt;

    private final OffsetDateTime updatedAt;

    Product(
            long id,
            String sku,
            String name,
            String category,
            BigDecimal price,
            int stock,
            ProductStatus status,
            long version,
            OffsetDateTime createdAt,
            OffsetDateTime updatedAt) {
        this.id = id;
        this.sku = sku;
        this.name = name;
        this.category = category;
        this.price = price;
        this.stock = stock;
        this.status = status;
        this.version = version;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public long getId() {
        return id;
    }

    public String getSku() {
        return sku;
    }

    public String getName() {
        return name;
    }

    public String getCategory() {
        return category;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public int getStock() {
        return stock;
    }

    public ProductStatus getStatus() {
        return status;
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
