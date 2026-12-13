package com.osdupotro.posmastercore.product;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

import com.osdupotro.posmastercore.common.PageResponse;
import com.osdupotro.posmastercore.common.ResourceNotFoundException;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.BDDMockito.given;
import static org.mockito.BDDMockito.willThrow;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ProductController.class)
class ProductControllerTest {

    private static final String VALID_CREATE = """
            {"sku":"COF-1001","name":"Espresso Blend 500g","category":"Coffee","price":12.50}""";

    @Autowired
    MockMvc mvc;

    @MockitoBean
    ProductService productService;

    private static ProductResponse product(long id, long version) {
        OffsetDateTime now = OffsetDateTime.parse("2026-12-13T09:30:00+06:00");
        return new ProductResponse(id, "COF-1001", "Espresso Blend 500g", "Coffee", new BigDecimal("12.50"), 0,
                ProductStatus.ACTIVE, version, now, now);
    }

    @Test
    void listPassesFiltersAndPaging() throws Exception {
        given(productService.findAll("esp", "Coffee", ProductStatus.DRAFT, 1, 10))
                .willReturn(PageResponse.of(List.of(product(1, 0)), 1, 10, 11));

        mvc.perform(get("/api/products?search=esp&category=Coffee&status=DRAFT&page=1&size=10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].sku").value("COF-1001"))
                .andExpect(jsonPath("$.totalPages").value(2));
    }

    @Test
    void listRejectsTooLargePage() throws Exception {
        mvc.perform(get("/api/products?size=500"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.size").exists());
        verifyNoInteractions(productService);
    }

    @Test
    void getMissingIs404Problem() throws Exception {
        given(productService.findById(9)).willThrow(new ResourceNotFoundException("Product not found with id 9"));

        mvc.perform(get("/api/products/9"))
                .andExpect(status().isNotFound())
                .andExpect(header().string("Content-Type", MediaType.APPLICATION_PROBLEM_JSON_VALUE))
                .andExpect(jsonPath("$.detail").value("Product not found with id 9"));
    }

    @Test
    void createReturns201WithLocation() throws Exception {
        given(productService.create(any())).willReturn(product(5, 0));

        mvc.perform(post("/api/products").contentType(MediaType.APPLICATION_JSON).content(VALID_CREATE))
                .andExpect(status().isCreated())
                .andExpect(header().string("Location", "http://localhost/api/products/5"))
                .andExpect(jsonPath("$.status").value("ACTIVE"));
    }

    @Test
    void createValidatesFields() throws Exception {
        mvc.perform(post("/api/products").contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"sku":"","name":"X","category":"Coffee","price":-1,"stock":-3}"""))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.sku").exists())
                .andExpect(jsonPath("$.errors.price").exists())
                .andExpect(jsonPath("$.errors.stock").exists());
        verifyNoInteractions(productService);
    }

    @Test
    void duplicateSkuIs409() throws Exception {
        given(productService.create(any())).willThrow(new DuplicateKeyException("products_sku_key"));

        mvc.perform(post("/api/products").contentType(MediaType.APPLICATION_JSON).content(VALID_CREATE))
                .andExpect(status().isConflict());
    }

    @Test
    void staleUpdateIs409() throws Exception {
        given(productService.update(eq(1L), any())).willThrow(new OptimisticLockingFailureException("stale"));

        mvc.perform(put("/api/products/1").contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"sku":"COF-1001","name":"N","category":"Coffee","price":1,"stock":2,
                                 "status":"ARCHIVED","version":0}"""))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.detail").value("stale"));
    }

    @Test
    void updateRequiresVersion() throws Exception {
        mvc.perform(put("/api/products/1").contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"sku":"COF-1001","name":"N","category":"Coffee","price":1,"stock":2,"status":"ACTIVE"}"""))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.version").exists());
    }

    @Test
    void deleteReturns204() throws Exception {
        mvc.perform(delete("/api/products/3")).andExpect(status().isNoContent());
        verify(productService).delete(3);
    }

    @Test
    void deleteMissingIs404() throws Exception {
        willThrow(new ResourceNotFoundException("Product not found with id 3")).given(productService).delete(3);
        mvc.perform(delete("/api/products/3")).andExpect(status().isNotFound());
    }
}
