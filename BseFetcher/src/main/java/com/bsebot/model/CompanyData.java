package com.bsebot.model;

import java.util.*;

public record CompanyData(
        String scripCode,
        String companyName,
        String currentPrice,
        String change,
        String percentChange,
        String updateTime,
        Map<String, List<List<String>>> quarterlyResults,
        Map<String, List<List<String>>> profitAndLoss,
        Map<String, List<List<String>>> balanceSheet,
        Map<String, List<List<String>>> shareholdingPattern,
        Map<String, List<List<String>>> cashFlow,
        Map<String, List<List<String>>> ratios) {
}
