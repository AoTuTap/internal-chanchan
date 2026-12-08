package vn.chan.catalog.api;

import vn.chan.catalog.application.ProductService;
import java.net.URI;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping(ProductController.PATH)
class ProductController {
    static final String PATH = "/api/v1/products";

    private final ProductService service;

    ProductController(ProductService service) {
        this.service = service;
    }

    @PostMapping
    ResponseEntity<ItemResponse> create(@RequestBody CreateRequest request) {
        try {
            var item = service.create(request.sku(), request.name())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.CONFLICT, "Duplicate sku"));
            return ResponseEntity.created(URI.create(PATH + "/" + item.id()))
                    .body(new ItemResponse(item.id(), item.sku(), item.name()));
        } catch (IllegalArgumentException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, exception.getMessage());
        }
    }

    @GetMapping("/{id}")
    ResponseEntity<ItemResponse> find(@PathVariable UUID id) {
        return ResponseEntity.of(service.findById(id)
                .map(item -> new ItemResponse(item.id(), item.sku(), item.name())));
    }

    record CreateRequest(String sku, String name) {}

    record ItemResponse(UUID id, String sku, String name) {}
}
