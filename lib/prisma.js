// Configuración centralizada de Prisma para Prisma 7
// Este archivo exporta una instancia única del cliente de Prisma

require('dotenv').config();

const { PrismaClient } = require('@prisma/client');

// Crear instancia única de PrismaClient con el adapter
const prisma = new PrismaClient();

module.exports = prisma;
