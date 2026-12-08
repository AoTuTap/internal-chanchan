package vn.chan.organization.domain;

import java.util.Locale;
import java.util.UUID;

public record Department(UUID id, String code, String name) {
    public Department {
        if (code == null || !code.strip().matches("[A-Za-z0-9-]{1,32}")) {
            throw new IllegalArgumentException("Invalid code");
        }
        if (name == null || name.isBlank() || name.strip().length() > 120) {
            throw new IllegalArgumentException("Invalid name");
        }
        code = code.strip().toUpperCase(Locale.ROOT);
        name = name.strip();
    }

    public static Department create(String code, String name) {
        return new Department(UUID.randomUUID(), code, name);
    }
}
