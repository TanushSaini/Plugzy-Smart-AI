package com.plugzy.ai.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**") //Appply to all endpoints starting with /api
                .allowedOrigins("http://localhost:3000") //Allow request from frontend
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") //Allow HTTP methods
                .allowedHeaders("*") //Allow all headers
                .allowCredentials(false) //Disable cookies and auth headers
                .maxAge(3600); //Cache preflight requests for 1 hour
    }
}
