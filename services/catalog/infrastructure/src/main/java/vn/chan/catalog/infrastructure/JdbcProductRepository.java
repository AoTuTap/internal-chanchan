package vn.chan.catalog.infrastructure;

import vn.chan.catalog.application.ProductRepository;
import vn.chan.catalog.domain.Product;
import java.util.Optional;
import java.util.UUID;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
class JdbcProductRepository implements ProductRepository {
    private final JdbcClient jdbc;

    JdbcProductRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    @Override
    public boolean insert(Product item) {
        try {
            jdbc.sql("insert into products (id, sku, name) values (?, ?, ?)")
                    .params(item.id(), item.sku(), item.name())
                    .update();
            return true;
        } catch (DuplicateKeyException exception) {
            return false;
        }
    }

    @Override
    public Optional<Product> findById(UUID id) {
        return jdbc.sql("select id, sku, name from products where id = ?")
                .param(id)
                .query((row, index) -> new Product(row.getObject("id", UUID.class),
                        row.getString("sku"), row.getString("name")))
                .optional();
    }
}
