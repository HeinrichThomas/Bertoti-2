package com.example.demo.controller;

import com.example.demo.model.Cerveja;
import org.springframework.web.bind.annotation.*;
import com.example.demo.service.CervejaService;

import java.util.List;

@RestController
@RequestMapping("/api/cervejas")
@CrossOrigin(origins = "*")

public class CervejaController {
    private final CervejaService cervejaService;

    public CervejaController(CervejaService cervejaService) {
        this.cervejaService = cervejaService;
    }
    @GetMapping
    public List<Cerveja> listarCervejas()
    {
        return cervejaService.listar();
    }

    @PostMapping
    public Cerveja criar(@RequestBody Cerveja cerveja){
        return cervejaService.criar(cerveja);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Integer id){
        cervejaService.remover(id);
    }


}
