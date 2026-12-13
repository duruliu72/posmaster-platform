package com.osdupotro.posmastercore.product;

import java.util.HashMap;
import java.util.Map;

/**
 * Optional list filters. {@code search} matches name or SKU, case-insensitive, anywhere in the text.
 * Null or blank values mean "no filter".
 */
final class ProductFilter {

    private final String search;

    private final String category;

    private final ProductStatus status;

    ProductFilter(String search, String category, ProductStatus status) {
        this.search = search;
        this.category = category;
        this.status = status;
    }

    public String getSearch() {
        return search;
    }

    public String getCategory() {
        return category;
    }

    public ProductStatus getStatus() {
        return status;
    }

    Map<String, Object> toParams() {
        Map<String, Object> params = new HashMap<>(); // HashMap: values may be null
        params.put("search", isBlank(search) ? null : "%" + escapeLike(search.trim()) + "%");
        params.put("category", isBlank(category) ? null : category.trim());
        params.put("status", status == null ? null : status.name());
        return params;
    }

    private static boolean isBlank(String s) {
        return s == null || s.isBlank();
    }

    /** So that a user typing {@code %} or {@code _} searches for that character. Backslash is ILIKE's default escape. */
    private static String escapeLike(String s) {
        return s.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");
    }
}
