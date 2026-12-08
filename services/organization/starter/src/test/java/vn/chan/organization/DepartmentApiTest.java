package vn.chan.organization;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:organization")
@AutoConfigureMockMvc
class DepartmentApiTest {
    private static final String PATH = "/api/v1/departments";

    @Autowired
    private MockMvc mvc;

    @Test
    void createsReadsAndRejectsDuplicateNormalizedCode() throws Exception {
        String location = mvc.perform(post(PATH).contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"code":" abc-123 ", "name":" Sample "}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.code").value("ABC-123"))
                .andReturn().getResponse().getHeader("Location");

        mvc.perform(get(location))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Sample"));

        mvc.perform(post(PATH).contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"code":"ABC-123", "name":"Duplicate"}
                                """))
                .andExpect(status().isConflict());

        mvc.perform(get(PATH + "/00000000-0000-0000-0000-000000000000"))
                .andExpect(status().isNotFound());
    }

    @Test
    void rejectsInvalidInput() throws Exception {
        mvc.perform(post(PATH).contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"code":"a b", "name":"Sample"}
                                """))
                .andExpect(status().isBadRequest());
    }
}
