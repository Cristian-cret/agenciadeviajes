package com.agencia.viajes.agenciaDeViajes.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.agencia.viajes.agenciaDeViajes.models.Reserva;

@Repository
public interface ReservaRepository extends JpaRepository<Reserva, Long> {
}
