package com.agencia.viajes.agenciaDeViajes.controllers;

import com.agencia.viajes.agenciaDeViajes.models.Usuario;
import com.agencia.viajes.agenciaDeViajes.repositories.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class UsuarioController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @PostMapping("/crear-cuenta")
    public String registrarUsuario(@RequestParam String nombre,
            @RequestParam String correo,
            @RequestParam String password,
            @RequestParam String confirmarPassword,
            Model model) {
        if (!password.equals(confirmarPassword)) {
            model.addAttribute("error", "Las contraseñas no coinciden");
            return "crear-cuenta";
        }

        if (usuarioRepository.findByCorreo(correo).isPresent()) {
            model.addAttribute("error", "El correo ya está registrado");
            return "crear-cuenta";
        }

        Usuario nuevoUsuario = new Usuario(nombre, correo, password, "usuario");
        System.out.println("Guardando usuario: " + nuevoUsuario.getCorreo());
        usuarioRepository.save(nuevoUsuario);

        model.addAttribute("mensaje", "Usuario registrado con éxito");
        return "login";
    }

}
