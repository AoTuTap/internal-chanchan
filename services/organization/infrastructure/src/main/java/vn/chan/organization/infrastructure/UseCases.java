package vn.chan.organization.infrastructure;

import vn.chan.organization.application.DepartmentRepository;
import vn.chan.organization.application.DepartmentService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration(proxyBeanMethods = false)
class UseCases {
    @Bean
    DepartmentService departmentService(DepartmentRepository repository) {
        return new DepartmentService(repository);
    }
}
