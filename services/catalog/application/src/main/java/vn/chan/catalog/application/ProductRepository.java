package vn.chan.catalog.application;

import vn.chan.catalog.domain.Product;
import java.util.Optional;
import java.util.UUID;

public interface ProductRepository {
    boolean insert(Product item);

    Optional<Product> findById(UUID id);
}
