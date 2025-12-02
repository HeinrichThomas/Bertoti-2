package com.example.demo.model;

import jakarta.persistence.*;

@Entity
public class Cerveja {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    private Integer id;
    @Column(length = 60, nullable = false)
    private String nome;

    // construtor padrão OBRIGATÓRIO para o JPA
    public Cerveja() {
    }

    //construtor
    public Cerveja(String nome) {
        this.nome = nome;
    }

    //getters e setters
    public Integer getId() {return id;}
    public void setId(Integer id) {this.id = id;}
    public String getNome() {return nome;}
    public void setNome(String nome) {this.nome = nome;}



}
