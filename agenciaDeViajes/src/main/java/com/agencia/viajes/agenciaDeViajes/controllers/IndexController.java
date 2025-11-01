package com.agencia.viajes.agenciaDeViajes.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.ui.Model;
import jakarta.servlet.http.HttpSession;

import com.agencia.viajes.agenciaDeViajes.models.Reserva;
import com.agencia.viajes.agenciaDeViajes.repositories.ReservaRepository;

@Controller
public class IndexController {

    @Autowired
    private ReservaRepository reservaRepository;

    @GetMapping("/") // http://localhost:8080/
    public String mostrarIndex() {
        return "index";
    }

    @GetMapping("/contacto")
    public String mostrarContacto() {
        return "contacto";
    }

    @GetMapping("/crear-cuenta")
    public String mostrarCrearCuenta() {
        return "crear-cuenta";
    }

    @GetMapping("/destino")
    public String mostrarDestino() {
        return "destino";
    }

    @GetMapping("/login")
    public String mostrarLogin() {
        return "login";
    }

    @GetMapping("/ofertas")
    public String mostrarOfertas() {
        return "ofertas";
    }

    @GetMapping("/reserva")
    public String mostrarReserva(Model model, HttpSession session) {
        model.addAttribute("vuelos", reservaRepository.findAll());
        model.addAttribute("usuario", session.getAttribute("usuario"));
        return "reserva";
    }

    @PostMapping("/admin/vuelo/guardar")
    public String guardarVuelo(
            @RequestParam(required = false) Long id,
            @RequestParam String aerolinea,
            @RequestParam String codVuelo,
            @RequestParam String origen,
            @RequestParam String destino,
            @RequestParam String fecha,
            @RequestParam String hora,
            @RequestParam double precio) {

        Reserva vuelo;
        if (id != null) {
            vuelo = reservaRepository.findById(id).orElse(new Reserva());
        } else {
            vuelo = new Reserva();
        }

        vuelo.setAerolinea(aerolinea);
        vuelo.setCodVuelo(codVuelo);
        vuelo.setOrigen(origen);
        vuelo.setDestino(destino);
        vuelo.setFecha(LocalDate.parse(fecha));
        vuelo.setHora(hora);
        vuelo.setPrecio(precio);
        reservaRepository.save(vuelo);
        return "redirect:/reserva";
    }

    @GetMapping("/admin/vuelo/eliminar/{id}")
    public String eliminarVuelo(@PathVariable Long id) {
        reservaRepository.deleteById(id);
        return "redirect:/reserva";
    }

    @GetMapping("/api/vuelos")
    @ResponseBody
    public List<Reserva> listarVuelos() {
        return reservaRepository.findAll();
    }

}
