package vn.chan.catalog.infrastructure;

import vn.chan.catalog.application.ProductRepository;
import vn.chan.catalog.application.ProductService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration(proxyBeanMethods = false)
class UseCases {
    @Bean
    ProductService productService(ProductRepository repository) {
        return new ProductService(repository);
    }
}
