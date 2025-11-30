package com.udea.lab4v.service;

import com.udea.lab4v.entity.*;
import com.udea.lab4v.repository.CreditRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CreditService {

    private final CreditRepository creditRepository;

    public CreditService(CreditRepository creditRepository) {
        this.creditRepository = creditRepository;
    }

    public Credit createCredit(String clientName, String clientIdentifier, Double amount,
                               Double interestRate, Integer termMonths, CreditCategory category, String notes) {
        Credit c = new Credit();
        c.setClientName(clientName);
        c.setClientIdentifier(clientIdentifier);
        c.setAmount(amount);
        c.setInterestRate(interestRate);
        c.setTermMonths(termMonths);
        c.setCategory(category);
        c.setStatus(CreditStatus.PENDING);
        c.setRequestedAt(LocalDateTime.now());
        c.setNotes(notes);
        return creditRepository.save(c);
    }

    public Credit getCreditById(Long id) {
        return creditRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Credit not found"));
    }

    public List<Credit> listAllCredits() {
        return creditRepository.findAll();
    }

    public List<Credit> listByCategory(CreditCategory category) {
        return creditRepository.findByCategory(category);
    }

    public Credit updateStatus(Long id, CreditStatus newStatus, String notes) {
        Credit c = getCreditById(id);
        c.setStatus(newStatus);
        c.setDecisionAt(LocalDateTime.now());
        if (notes != null) c.setNotes(notes);
        return creditRepository.save(c);
    }
}

