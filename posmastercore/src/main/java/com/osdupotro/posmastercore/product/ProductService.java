package com.osdupotro.posmastercore.product;

import java.util.List;

import com.osdupotro.posmastercore.common.PageResponse;
import com.osdupotro.posmastercore.common.ResourceNotFoundException;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ProductService {

    private final ProductRepository productRepository;

    ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public PageResponse<ProductResponse> findAll(String search, String category, ProductStatus status,
                                                 int page, int size) {
        ProductFilter filter = new ProductFilter(search, category, status);
        List<ProductResponse> content = productRepository.find(filter, size, (long) page * size).stream()
                .map(ProductResponse::from)
                .toList();
        return PageResponse.of(content, page, size, productRepository.count(filter));
    }

    public ProductResponse findById(long id) {
        return productRepository.findById(id)
                .map(ProductResponse::from)
                .orElseThrow(() -> notFound(id));
    }

    /** A duplicate SKU surfaces as DuplicateKeyException, which the error handler maps to 409. */
    @Transactional
    public ProductResponse create(CreateProductRequest request) {
        Product product = productRepository.insert(
                request.getSku().trim(),
                request.getName(),
                request.getCategory(),
                request.getPrice(),
                request.getStock() == null ? 0 : request.getStock(),
                request.getStatus() == null ? ProductStatus.ACTIVE : request.getStatus());
        return ProductResponse.from(product);
    }

    @Transactional
    public ProductResponse update(long id, UpdateProductRequest request) {
        return productRepository
                .update(id, request.getVersion(), request.getSku().trim(), request.getName(), request.getCategory(),
                        request.getPrice(), request.getStock(), request.getStatus())
                .map(ProductResponse::from)
                .orElseThrow(() -> updateFailure(id));
    }

    @Transactional
    public void delete(long id) {
        if (!productRepository.deleteById(id)) {
            throw notFound(id);
        }
    }

    /** The update matched no row: either the product is gone, or its version changed since the client read it. */
    private RuntimeException updateFailure(long id) {
        if (!productRepository.existsById(id)) {
            return notFound(id);
        }
        return new OptimisticLockingFailureException(
                "Product " + id + " was changed by someone else. Reload it and apply your changes again.");
    }

    private static ResourceNotFoundException notFound(long id) {
        return new ResourceNotFoundException("Product not found with id " + id);
    }
}
