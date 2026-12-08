package vn.chan.catalog.application;

import vn.chan.catalog.domain.Product;
import java.util.Optional;
import java.util.UUID;

public record ProductService(ProductRepository repository) {
    public Optional<Product> create(String sku, String name) {
        Product item = Product.create(sku, name);
        return repository.insert(item) ? Optional.of(item) : Optional.empty();
    }

    public Optional<Product> findById(UUID id) {
        return repository.findById(id);
    }
}
