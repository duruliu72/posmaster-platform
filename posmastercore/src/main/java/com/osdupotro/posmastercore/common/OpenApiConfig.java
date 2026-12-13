package com.osdupotro.posmastercore.common;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** API description served at /v3/api-docs, with Swagger UI at /swagger-ui.html. */
@Configuration(proxyBeanMethods = false)
class OpenApiConfig {
    @Bean
    OpenAPI posmasterOpenApi() {
        return new OpenAPI().info(new Info()
                .title("POSMaster Core API")
                .version("v1")
                .description("Products, articles and their child articles. Errors use RFC 9457 problem details."));
    }
}
