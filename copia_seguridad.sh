#!/bin/bash

cd "$(dirname "$0")" || exit 1

if /usr/local/mysql/bin/mysqldump -u root -p --databases gestor_inmobiliario > copia_temporal.sql; then
    mv copia_temporal.sql gestor_inmobiliario.sql
    echo "Copia de seguridad actualizada correctamente."
else
    rm -f copia_temporal.sql
    echo "Error al realizar la copia de seguridad."
fi