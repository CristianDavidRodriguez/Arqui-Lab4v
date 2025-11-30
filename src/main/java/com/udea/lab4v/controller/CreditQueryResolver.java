package com.udea.lab4v.controller;

import com.udea.lab4v.entity.Credit;
import com.udea.lab4v.entity.CreditCategory;
import com.udea.lab4v.service.CreditService;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import java.util.List;

@Controller
public class CreditQueryResolver {

    private final CreditService creditService;

    public CreditQueryResolver(CreditService creditService) {
        this.creditService = creditService;
    }

    @QueryMapping
    public List<Credit> allCredits() {
        return creditService.listAllCredits();
    }

    @QueryMapping
    public Credit creditById(Long id) {
        return creditService.getCreditById(id);
    }

    @QueryMapping
    public List<Credit> creditsByCategory(CreditCategory category) {
        return creditService.listByCategory(category);
    }
}
