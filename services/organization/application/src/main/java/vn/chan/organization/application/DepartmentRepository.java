package vn.chan.organization.application;

import vn.chan.organization.domain.Department;
import java.util.Optional;
import java.util.UUID;

public interface DepartmentRepository {
    boolean insert(Department item);

    Optional<Department> findById(UUID id);
}
