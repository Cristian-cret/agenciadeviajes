package com.agencia.viajes.agenciaDeViajes.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.agencia.viajes.agenciaDeViajes.models.Usuario;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByCorreo(String correo);
}
