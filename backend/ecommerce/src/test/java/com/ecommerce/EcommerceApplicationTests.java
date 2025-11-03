package com.ecommerce;


import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ContextConfiguration;

@SpringBootTest
@ContextConfiguration(classes= {EcommerceApplication.class})
class EcommerceApplicationTests {

	@Test
    void contextLoads() {
    	// This test method is intentionally empty.
        // It's used to verify that the Spring application context loads successfully.
        // If the context fails to load, this test will fail.
        // No further assertions are needed for this basic test.
    }

}
