package vn.chan.organization.infrastructure;

import vn.chan.organization.application.DepartmentRepository;
import vn.chan.organization.domain.Department;
import java.util.Optional;
import java.util.UUID;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
class JdbcDepartmentRepository implements DepartmentRepository {
    private final JdbcClient jdbc;

    JdbcDepartmentRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    @Override
    public boolean insert(Department item) {
        try {
            jdbc.sql("insert into departments (id, code, name) values (?, ?, ?)")
                    .params(item.id(), item.code(), item.name())
                    .update();
            return true;
        } catch (DuplicateKeyException exception) {
            return false;
        }
    }

    @Override
    public Optional<Department> findById(UUID id) {
        return jdbc.sql("select id, code, name from departments where id = ?")
                .param(id)
                .query((row, index) -> new Department(row.getObject("id", UUID.class),
                        row.getString("code"), row.getString("name")))
                .optional();
    }
}
