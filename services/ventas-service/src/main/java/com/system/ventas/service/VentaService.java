package com.system.ventas.service;

import com.system.ventas.client.CatalogClient;
import com.system.ventas.client.InventoryClient;
import com.system.ventas.model.Venta;
import com.system.ventas.model.VentaDetalle;
import com.system.ventas.repository.VentaRepository;
import jakarta.annotation.PostConstruct;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class VentaService {

    private final VentaRepository ventaRepository;
    private final CatalogClient catalogClient;
    private final InventoryClient inventoryClient;

    public VentaService(VentaRepository ventaRepository, CatalogClient catalogClient, InventoryClient inventoryClient) {
        this.ventaRepository = ventaRepository;
        this.catalogClient = catalogClient;
        this.inventoryClient = inventoryClient;
    }

    @PostConstruct
    void seedData() {
        if (ventaRepository.count() == 0) {
            Venta venta = new Venta();
            venta.setCliente("Cliente Demo");
            venta.setFecha(LocalDateTime.now());
            venta.addDetalle(new VentaDetalle(1L, 1, 1200.0));
            venta.addDetalle(new VentaDetalle(2L, 2, 25.0));
            venta.setTotal(1250.0);
            ventaRepository.save(venta);
        }
    }

    public List<Venta> findAll() {
        return ventaRepository.findAll();
    }

    public Optional<Venta> findById(Long id) {
        return ventaRepository.findById(id);
    }

    public Optional<Map<String, Object>> getVentaDetalle(Long id) {
        return ventaRepository.findById(id)
                .map(venta -> Map.of(
                        "id", venta.getId(),
                        "cliente", venta.getCliente(),
                        "fecha", venta.getFecha(),
                        "total", venta.getTotal(),
                        "detalles", venta.getDetalles().stream().map(detalle -> Map.of(
                                "producto", catalogClient.getProducto(detalle.getProductoId()),
                                "inventario", inventoryClient.getInventarioDetalle(detalle.getProductoId()),
                                "cantidad", detalle.getCantidad(),
                                "precioUnitario", detalle.getPrecioUnitario()
                        )).collect(Collectors.toList())
                ));
    }

    public Venta create(Venta venta) {
        prepareVenta(venta);
        return ventaRepository.save(venta);
    }

    public Optional<Venta> update(Long id, Venta payload) {
        return ventaRepository.findById(id).map(existing -> {
            existing.setCliente(payload.getCliente());
            existing.setFecha(payload.getFecha() != null ? payload.getFecha() : LocalDateTime.now());
            existing.getDetalles().clear();
            if (payload.getDetalles() != null) {
                payload.getDetalles().forEach(existing::addDetalle);
            }
            existing.setTotal(calculateTotal(existing));
            return ventaRepository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (!ventaRepository.existsById(id)) {
            return false;
        }
        ventaRepository.deleteById(id);
        return true;
    }

    private void prepareVenta(Venta venta) {
        if (venta.getFecha() == null) {
            venta.setFecha(LocalDateTime.now());
        }
        if (venta.getDetalles() != null) {
            var detalles = List.copyOf(venta.getDetalles());
            venta.getDetalles().clear();
            detalles.forEach(venta::addDetalle);
        }
        venta.setTotal(calculateTotal(venta));
    }

    private double calculateTotal(Venta venta) {
        if (venta.getDetalles() == null) {
            return 0.0;
        }
        return venta.getDetalles().stream()
                .mapToDouble(detalle -> {
                    double precio = detalle.getPrecioUnitario() != null ? detalle.getPrecioUnitario() : 0.0;
                    int cantidad = detalle.getCantidad() != null ? detalle.getCantidad() : 0;
                    return precio * cantidad;
                })
                .sum();
    }
}
