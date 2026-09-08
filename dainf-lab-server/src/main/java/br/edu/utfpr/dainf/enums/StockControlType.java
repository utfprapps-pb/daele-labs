package br.edu.utfpr.dainf.enums;

import lombok.Getter;

public enum StockControlType {

    CONTROLLED("Quantidade controlada"),
    UNLIMITED("Quantidade ilimitada");

    @Getter
    private final String description;

    StockControlType(String description) {
        this.description = description;
    }
}