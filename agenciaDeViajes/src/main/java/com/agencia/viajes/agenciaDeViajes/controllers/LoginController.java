package com.agencia.viajes.agenciaDeViajes.controllers;

import com.agencia.viajes.agenciaDeViajes.models.Usuario;
import com.agencia.viajes.agenciaDeViajes.repositories.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpSession;

@Controller
public class LoginController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @PostMapping("/login")
    public String procesarLogin(@RequestParam String correo,
            @RequestParam String password,
            Model model,
            HttpSession session) {

        var usuarioOpt = usuarioRepository.findByCorreo(correo);

        if (usuarioOpt.isPresent()) {
            Usuario usuario = usuarioOpt.get();

            if (usuario.getPassword().equals(password)) {
                session.setAttribute("usuario", usuario);

                if ("ADMIN".equals(usuario.getRol())) {
                    return "redirect:/ofertas";
                } else {
                    return "redirect:/";
                }
            } else {
                model.addAttribute("error", "Contraseña incorrecta");
                return "login";
            }
        } else {
            model.addAttribute("error", "El correo no está registrado");
            return "login";
        }
    }

    @GetMapping("/logout")
    public String cerrarSesion(HttpSession session) {
        session.invalidate();
        return "redirect:/";
    }

}
