package com.udea.lab4v.controller;

import com.udea.lab4v.entity.Credit;
import com.udea.lab4v.entity.CreditCategory;
import com.udea.lab4v.entity.CreditStatus;
import com.udea.lab4v.service.CreditService;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.stereotype.Controller;

@Controller
public class CreditMutationResolver {

    private final CreditService creditService;

    public CreditMutationResolver(CreditService creditService) {
        this.creditService = creditService;
    }

    @MutationMapping
    public Credit requestCredit(String clientName,
                                String clientIdentifier,
                                Double amount,
                                Double interestRate,
                                Integer termMonths,
                                CreditCategory category,
                                String notes) {

        return creditService.createCredit(
                clientName,
                clientIdentifier,
                amount,
                interestRate,
                termMonths,
                category,
                notes
        );
    }

    @MutationMapping
    public Credit updateCreditStatus(Long id, CreditStatus newStatus, String notes) {
        return creditService.updateStatus(id, newStatus, notes);
    }
}

