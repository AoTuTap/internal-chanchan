package vn.chan.catalog.domain;

import java.util.Locale;
import java.util.UUID;

public record Product(UUID id, String sku, String name) {
    public Product {
        if (sku == null || !sku.strip().matches("[A-Za-z0-9-]{1,32}")) {
            throw new IllegalArgumentException("Invalid sku");
        }
        if (name == null || name.isBlank() || name.strip().length() > 120) {
            throw new IllegalArgumentException("Invalid name");
        }
        sku = sku.strip().toUpperCase(Locale.ROOT);
        name = name.strip();
    }

    public static Product create(String sku, String name) {
        return new Product(UUID.randomUUID(), sku, name);
    }
}
