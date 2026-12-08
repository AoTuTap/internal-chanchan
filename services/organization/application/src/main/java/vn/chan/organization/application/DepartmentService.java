package vn.chan.organization.application;

import vn.chan.organization.domain.Department;
import java.util.Optional;
import java.util.UUID;

public record DepartmentService(DepartmentRepository repository) {
    public Optional<Department> create(String code, String name) {
        Department item = Department.create(code, name);
        return repository.insert(item) ? Optional.of(item) : Optional.empty();
    }

    public Optional<Department> findById(UUID id) {
        return repository.findById(id);
    }
}
