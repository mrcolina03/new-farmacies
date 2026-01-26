package com.system.inventario.controller;

import com.system.inventario.model.Inventario;
import com.system.inventario.service.InventarioService;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/inventario")
public class InventarioController {

    private final InventarioService inventarioService;

    public InventarioController(InventarioService inventarioService) {
        this.inventarioService = inventarioService;
    }

    @GetMapping
    public List<Inventario> list() {
        return inventarioService.findAll();
    }

    @GetMapping("/{productoId}")
    public ResponseEntity<Inventario> getByProducto(@PathVariable Long productoId) {
        return inventarioService.findByProductoId(productoId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{productoId}/detalle")
    public ResponseEntity<Map<String, Object>> getDetalle(@PathVariable Long productoId) {
        return inventarioService.getDetalle(productoId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
