package com.agencia.viajes.agenciaDeViajes.controllers;

import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class AdminController {

    @GetMapping("/admin")
    public String mostrarAdmin(HttpSession session) {
        var usuario = session.getAttribute("usuario");
        if (usuario == null) {
            return "redirect:/login";
        }
        return "admin";
    }
}
