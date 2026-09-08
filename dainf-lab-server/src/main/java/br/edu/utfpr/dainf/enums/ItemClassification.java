package br.edu.utfpr.dainf.enums;

import lombok.Getter;

public enum ItemClassification {

    EQUIPMENT("Equipamento"),
    BOARD_MODULE("Placa/Módulo"),
    ELECTRONIC_COMPONENT("Componente eletrônico"),
    CABLE_ADAPTER("Cabo/Adaptador"),
    TOOL("Ferramenta"),
    ACCESSORY("Acessório"),
    CONSUMABLE_MATERIAL("Material de consumo"),
    OTHER("Outro");

    @Getter
    private final String description;

    ItemClassification(String description) {
        this.description = description;
    }
}