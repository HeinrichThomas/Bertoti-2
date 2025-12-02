package com.example.demo.service;

import com.example.demo.model.Cerveja;

import org.springframework.stereotype.Service;
import com.example.demo.repository.CervejaRepository;

import java.util.List;

@Service
public class CervejaService {

    private CervejaRepository repository;
    public CervejaService(CervejaRepository cervejaRepository) {
        this.repository = cervejaRepository;
    }

    public List<Cerveja> listar() {
        return repository.findAll();
    }

    public Cerveja criar(Cerveja cerveja) {
        return repository.save(cerveja);
    }

    public void remover(Integer id) {
        repository.deleteById(id);
    }


}
