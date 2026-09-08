package br.edu.utfpr.dainf.enums;

import lombok.Getter;

public enum ItemReturnPolicy {

    SAME_DAY("Mesmo dia"),
    CUSTOM_DATE("Data definida"),
    END_OF_SEMESTER("Fim do semestre"),
    NON_RETURNABLE("Não necessita devolução");

    @Getter
    private final String description;

    ItemReturnPolicy(String description) {
        this.description = description;
    }
}