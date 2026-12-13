package com.osdupotro.posmastercore.product;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

public final class ProductResponse {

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

    public ProductResponse(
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

    static ProductResponse from(Product p) {
        return new ProductResponse(p.getId(), p.getSku(), p.getName(), p.getCategory(), p.getPrice(), p.getStock(), p.getStatus(),
                p.getVersion(), p.getCreatedAt(), p.getUpdatedAt());
    }
}
