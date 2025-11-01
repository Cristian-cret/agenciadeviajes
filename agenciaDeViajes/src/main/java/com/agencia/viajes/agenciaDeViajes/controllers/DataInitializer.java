package com.agencia.viajes.agenciaDeViajes.controllers;

import com.agencia.viajes.agenciaDeViajes.models.Usuario;
import com.agencia.viajes.agenciaDeViajes.repositories.UsuarioRepository;
import com.agencia.viajes.agenciaDeViajes.repositories.ReservaRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;

    public DataInitializer(UsuarioRepository usuarioRepository, ReservaRepository reservaRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public void run(String... args) {

        if (usuarioRepository.findByCorreo("admin@gmail.com").isEmpty()) {
            Usuario admin = new Usuario("Administrador", "admin@gmail.com", "admin123", "ADMIN");
            usuarioRepository.save(admin);
            System.out.println("Cuenta admin creada: admin@gmail.com / admin123");
        } else {
            System.out.println("Cuenta admin ya existe");
        }

    }
}
