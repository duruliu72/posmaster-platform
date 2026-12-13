package com.osdupotro.posmastercore.product;

/** Lifecycle of a product. Only {@code ACTIVE} products are sold at the register. */
public enum ProductStatus {
    ACTIVE,
    DRAFT,
    ARCHIVED
}
