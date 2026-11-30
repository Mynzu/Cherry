/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19  Distrib 10.11.16-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: registro_vacuna
-- ------------------------------------------------------
-- Server version	10.11.16-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `bitacora`
--

DROP TABLE IF EXISTS `bitacora`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `bitacora` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `usuario_id` int(11) DEFAULT NULL,
  `usuario_nombre` varchar(100) DEFAULT NULL,
  `accion` text NOT NULL,
  `fecha` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `usuario_id` (`usuario_id`),
  CONSTRAINT `bitacora_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bitacora`
--

LOCK TABLES `bitacora` WRITE;
/*!40000 ALTER TABLE `bitacora` DISABLE KEYS */;
INSERT INTO `bitacora` VALUES
(1,NULL,'admin','Actualizó usuario \'admin\' (ID 1)','2026-11-29 17:33:25'),
(2,1,'admin','Registró trabajador \'keynner_lopez\' con rol \'centro\' (ID 4)','2026-11-29 18:51:18'),
(3,NULL,'admin','Actualizó usuario \'admin\' (ID 1)','2026-11-29 19:07:55'),
(4,1,'admin','Registró trabajador \'karlys_lopez\' con rol \'centro\' (ID 5)','2026-11-29 19:14:04'),
(5,NULL,'karlys_lopez','Actualizó usuario \'karlys_lopez\' (ID 5)','2026-11-29 19:14:25'),
(6,NULL,'keynner_lopez','Actualizó usuario \'keynner_lopez\' (ID 4)','2026-11-29 20:00:43'),
(7,1,'admin','Registró trabajador \'maria_heredia\' con rol \'subregion\' (ID 6)','2026-11-30 08:02:01'),
(8,NULL,'maria_heredia','Actualizó usuario \'maria_heredia\' (ID 6, cédula: 14881836)','2026-11-30 08:30:14'),
(9,1,'admin','Registró trabajador \'miguel_lopez\' con rol \'centro\' (ID 7)','2026-11-30 10:16:42'),
(10,NULL,'miguel_lopez','Actualizó usuario \'miguel_lopez\' (ID 7, cédula: 14628475)','2026-11-30 10:22:58'),
(11,6,'maria_heredia','Inicio de sesión exitoso (rol: subregion, región: REG-ARAGUA)','2026-11-30 10:49:02'),
(12,4,'keynner_lopez','Inicio de sesión exitoso (rol: centro, centro: HOSP-1)','2026-11-30 10:49:39'),
(13,1,'admin','Inicio de sesión exitoso (rol: master)','2026-11-30 10:51:42');
/*!40000 ALTER TABLE `bitacora` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `centros_salud`
--

DROP TABLE IF EXISTS `centros_salud`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `centros_salud` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_centro` varchar(50) NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `parroquia_id` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_centro` (`id_centro`),
  KEY `parroquia_id` (`parroquia_id`),
  CONSTRAINT `centros_salud_ibfk_1` FOREIGN KEY (`parroquia_id`) REFERENCES `parroquias` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `centros_salud`
--

LOCK TABLES `centros_salud` WRITE;
/*!40000 ALTER TABLE `centros_salud` DISABLE KEYS */;
INSERT INTO `centros_salud` VALUES
(1,'HOSP-1','Ministerio del Poder Popular para la Salud (Sede Central)',1),
(2,'HOSP-2','Hospital Central de Maracay',2),
(3,'HOSP-3','CDI La Aduana',3),
(4,'HOSP-4','Hospital Dr. José María Benítez',4),
(5,'HOSP-5','CDI San José',2),
(6,'HOSP-6','Hospital Dr. José Rangel',6),
(7,'HOSP-7','Hospital Dr. Israel Ranuárez Balza',7),
(8,'HOSP-8','Hospital Dr. Rafael Zamora Arévalo',8),
(9,'HOSP-9','CDI Las Mercedes del Llano',9),
(10,'HOSP-10','CDI El Sombrero',10),
(11,'HOSP-11','Hospital Dr. Francisco Urdaneta Delgado',8),
(12,'HOSP-12','Instituto Autónomo Hospital Universitario de los Andes (IAHULA)',11),
(13,'HOSP-13','Hospital II Sor Juana Inés de la Cruz',11),
(14,'HOSP-14','CDI Los Curos',11),
(15,'HOSP-15','Hospital San José de El Vigía',11),
(16,'HOSP-16','CDI Don Perucho',12),
(17,'HOSP-17','Ciudad Hospitalaria Dr. Enrique Tejera (CHET)',13),
(18,'HOSP-18','Hospital Dr. Adolfo Prince Lara',14),
(19,'HOSP-19','CDI La Isabelica',13),
(20,'HOSP-20','Hospital Maternidad del Sur',13),
(21,'HOSP-21','CDI El Socorro',13),
(22,'HOSP-22','Hospital Dr. Victorino Santaella Ruiz',15),
(23,'HOSP-23','Hospital General de Guatire Dr. Eugenio P. D Bellard',16),
(24,'HOSP-24','CDI Petare',15),
(25,'HOSP-25','CDI El Llanito',15),
(26,'HOSP-26','Hospital Dr. Osío de Cúa',17);
/*!40000 ALTER TABLE `centros_salud` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `certificados_salud`
--

DROP TABLE IF EXISTS `certificados_salud`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `certificados_salud` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `persona_id` int(11) NOT NULL,
  `usuario_emite_id` int(11) NOT NULL,
  `fecha_emision` datetime DEFAULT current_timestamp(),
  `estado_certificado` varchar(50) DEFAULT 'Aprobado',
  PRIMARY KEY (`id`),
  KEY `persona_id` (`persona_id`),
  KEY `usuario_emite_id` (`usuario_emite_id`),
  CONSTRAINT `certificados_salud_ibfk_1` FOREIGN KEY (`persona_id`) REFERENCES `personas` (`id`) ON DELETE CASCADE,
  CONSTRAINT `certificados_salud_ibfk_2` FOREIGN KEY (`usuario_emite_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `certificados_salud`
--

LOCK TABLES `certificados_salud` WRITE;
/*!40000 ALTER TABLE `certificados_salud` DISABLE KEYS */;
/*!40000 ALTER TABLE `certificados_salud` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `dosis_aplicadas`
--

DROP TABLE IF EXISTS `dosis_aplicadas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `dosis_aplicadas` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `persona_id` int(11) NOT NULL,
  `vacuna_id` int(11) NOT NULL,
  `dosis` varchar(50) NOT NULL,
  `fecha` date NOT NULL,
  `lote` varchar(50) DEFAULT NULL,
  `centro_salud_id` int(11) DEFAULT NULL,
  `usuario_registra` int(11) DEFAULT NULL,
  `observaciones` text DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `persona_id` (`persona_id`),
  KEY `vacuna_id` (`vacuna_id`),
  KEY `centro_salud_id` (`centro_salud_id`),
  KEY `usuario_registra` (`usuario_registra`),
  CONSTRAINT `dosis_aplicadas_ibfk_1` FOREIGN KEY (`persona_id`) REFERENCES `personas` (`id`) ON DELETE CASCADE,
  CONSTRAINT `dosis_aplicadas_ibfk_2` FOREIGN KEY (`vacuna_id`) REFERENCES `vacunas` (`id`) ON DELETE CASCADE,
  CONSTRAINT `dosis_aplicadas_ibfk_3` FOREIGN KEY (`centro_salud_id`) REFERENCES `centros_salud` (`id`) ON DELETE SET NULL,
  CONSTRAINT `dosis_aplicadas_ibfk_4` FOREIGN KEY (`usuario_registra`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `dosis_aplicadas`
--

LOCK TABLES `dosis_aplicadas` WRITE;
/*!40000 ALTER TABLE `dosis_aplicadas` DISABLE KEYS */;
INSERT INTO `dosis_aplicadas` VALUES
(1,1,1,'Primera Dosis','2025-11-15','TX-3190',NULL,NULL,'Registro inicial verificable.'),
(2,2,1,'Primer Refuerzo','2026-01-10','TX-9921',NULL,NULL,'Sin reacciones adversas inmediatas.'),
(3,2,2,'Dosis Única','2025-05-18','FA-5512',NULL,NULL,'Paciente inmunizado.'),
(4,3,3,'Primera Dosis','2026-02-20','HB-3163',NULL,NULL,'Esquema en curso.'),
(5,4,4,'Dosis Única','2026-11-04','a-3',1,NULL,'ninguna'),
(6,5,5,'Segundo Refuerzo','2024-11-30','b-15',1,NULL,'ninguna'),
(7,6,6,'Dosis Única','2026-11-03','A-3',1,NULL,'ALERGICA AL PAN'),
(8,6,7,'Refuerzo Anual','2026-10-01','B-4',1,NULL,'NINGUNA'),
(9,7,8,'Segundo Refuerzo','2026-11-21','a-7',1,NULL,'ninguna');
/*!40000 ALTER TABLE `dosis_aplicadas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `estados`
--

DROP TABLE IF EXISTS `estados`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `estados` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `estados`
--

LOCK TABLES `estados` WRITE;
/*!40000 ALTER TABLE `estados` DISABLE KEYS */;
INSERT INTO `estados` VALUES
(1,'Distrito Capital'),
(2,'Aragua'),
(3,'Guárico'),
(4,'Mérida'),
(5,'Carabobo'),
(6,'Miranda');
/*!40000 ALTER TABLE `estados` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `examenes_salud`
--

DROP TABLE IF EXISTS `examenes_salud`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `examenes_salud` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `persona_id` int(11) NOT NULL,
  `tipo_examen` varchar(100) NOT NULL,
  `estatus` enum('apto','no_apto') NOT NULL,
  `especialista` varchar(150) NOT NULL,
  `observaciones` text DEFAULT NULL,
  `usuario_registra` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `persona_id` (`persona_id`),
  KEY `usuario_registra` (`usuario_registra`),
  CONSTRAINT `examenes_salud_ibfk_1` FOREIGN KEY (`persona_id`) REFERENCES `personas` (`id`) ON DELETE CASCADE,
  CONSTRAINT `examenes_salud_ibfk_2` FOREIGN KEY (`usuario_registra`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `examenes_salud`
--

LOCK TABLES `examenes_salud` WRITE;
/*!40000 ALTER TABLE `examenes_salud` DISABLE KEYS */;
INSERT INTO `examenes_salud` VALUES
(1,1,'Laboratorio (VDRL / Heces)','apto','andres perez (Col/Mat: instructor de educacion fisica)','',NULL),
(2,1,'Rayos X de Tórax','apto','luisiano (Col/Mat: torax)','',NULL),
(3,1,'Evaluación Odontológica','apto','nani (Col/Mat: odon)','',NULL),
(4,1,'Examen Físico General','apto','jose (Col/Mat: generañ)','',NULL),
(5,6,'Laboratorio (VDRL / Heces)','apto','andres perez (Col/Mat: laboratorio)','',NULL),
(6,6,'Rayos X de Tórax','apto','christopher mendes (Col/Mat: torax)','',NULL),
(7,6,'Evaluación Odontológica','apto','nani garcia (Col/Mat: odontologo)','',NULL),
(8,6,'Examen Físico General','apto','andrea gutierrez (Col/Mat: medico general)','',NULL),
(9,6,'Laboratorio (VDRL / Heces)','apto','h (Col/Mat: h)','',NULL),
(10,6,'Rayos X de Tórax','apto','h (Col/Mat: h)','',NULL),
(11,6,'Evaluación Odontológica','apto','h (Col/Mat: h)','',NULL),
(12,6,'Examen Físico General','apto','h (Col/Mat: h)','',NULL);
/*!40000 ALTER TABLE `examenes_salud` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `municipios`
--

DROP TABLE IF EXISTS `municipios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `municipios` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `estado_id` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `estado_id` (`estado_id`),
  CONSTRAINT `municipios_ibfk_1` FOREIGN KEY (`estado_id`) REFERENCES `estados` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `municipios`
--

LOCK TABLES `municipios` WRITE;
/*!40000 ALTER TABLE `municipios` DISABLE KEYS */;
INSERT INTO `municipios` VALUES
(1,'Libertador',1),
(2,'Girardot',2),
(3,'José Félix Ribas',2),
(4,'Sucre',2),
(5,'Juan Germán Roscio',3),
(6,'Infante',3),
(7,'Las Mercedes',3),
(8,'Julián Mellado',3),
(9,'Alberto Adriani',4),
(10,'Campo Elías',4),
(11,'Valencia',5),
(12,'Puerto Cabello',5),
(13,'Guaicaipuro',6),
(14,'Zamora',6),
(15,'Urdaneta',6);
/*!40000 ALTER TABLE `municipios` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `parroquias`
--

DROP TABLE IF EXISTS `parroquias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `parroquias` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `municipio_id` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `municipio_id` (`municipio_id`),
  CONSTRAINT `parroquias_ibfk_1` FOREIGN KEY (`municipio_id`) REFERENCES `municipios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `parroquias`
--

LOCK TABLES `parroquias` WRITE;
/*!40000 ALTER TABLE `parroquias` DISABLE KEYS */;
INSERT INTO `parroquias` VALUES
(1,'Catedral (Caracas)',1),
(2,'Las Delicias',2),
(3,'Madre María de San José',2),
(4,'Zuata',3),
(5,'Cagua',3),
(6,'Belesino',4),
(7,'San Juan de los Morros',5),
(8,'El Socorro (Guárico)',6),
(9,'Las Mercedes del Llano',7),
(10,'El Sombrero',8),
(11,'Rómulo Gallegos',9),
(12,'Fernández Peña',10),
(13,'Candelaria (Valencia)',11),
(14,'Koene',12),
(15,'Los Teques',13),
(16,'Guatire',14),
(17,'Cúa',15);
/*!40000 ALTER TABLE `parroquias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `personas`
--

DROP TABLE IF EXISTS `personas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `personas` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `primer_nombre` varchar(50) NOT NULL,
  `segundo_nombre` varchar(50) DEFAULT NULL,
  `primer_apellido` varchar(50) NOT NULL,
  `segundo_apellido` varchar(50) DEFAULT NULL,
  `cedula` varchar(20) NOT NULL,
  `fecha_nacimiento` date NOT NULL,
  `genero` enum('M','F','O') NOT NULL,
  `parroquia_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `cedula` (`cedula`),
  KEY `parroquia_id` (`parroquia_id`),
  CONSTRAINT `personas_ibfk_1` FOREIGN KEY (`parroquia_id`) REFERENCES `parroquias` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `personas`
--

LOCK TABLES `personas` WRITE;
/*!40000 ALTER TABLE `personas` DISABLE KEYS */;
INSERT INTO `personas` VALUES
(1,'Kirayma','Daniela','Lopez','Heredia','V-31903691','2007-04-01','F',NULL),
(2,'Albert','Jose','Blanco','Cordova','V-32128027','2004-05-12','M',NULL),
(3,'Daniel','Alejandro','Franco','Mendoza','V-31635329','2004-08-19','M',NULL),
(4,'Maria','Daniela','Lopez','Heredia','14881836','1981-10-02','F',NULL),
(5,'Maria','Alejandra','Rodriguez','Gomez','26543210','2010-03-10','F',NULL),
(6,'Karlys','Daniela','Rada','Heredia','26866805','1999-12-06','F',NULL),
(7,'Reniel','De La Trinidad','Lara','Mendoza','33300072','2007-11-08','M',NULL);
/*!40000 ALTER TABLE `personas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `revisiones_examenes`
--

DROP TABLE IF EXISTS `revisiones_examenes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `revisiones_examenes` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `examen_id` int(11) NOT NULL,
  `usuario_revisa_id` int(11) NOT NULL,
  `comentario_revision` text DEFAULT NULL,
  `fecha_revision` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `examen_id` (`examen_id`),
  KEY `usuario_revisa_id` (`usuario_revisa_id`),
  CONSTRAINT `revisiones_examenes_ibfk_1` FOREIGN KEY (`examen_id`) REFERENCES `examenes_salud` (`id`) ON DELETE CASCADE,
  CONSTRAINT `revisiones_examenes_ibfk_2` FOREIGN KEY (`usuario_revisa_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `revisiones_examenes`
--

LOCK TABLES `revisiones_examenes` WRITE;
/*!40000 ALTER TABLE `revisiones_examenes` DISABLE KEYS */;
/*!40000 ALTER TABLE `revisiones_examenes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subregiones`
--

DROP TABLE IF EXISTS `subregiones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `subregiones` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `codigo_region` varchar(50) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `estado_id` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `codigo_region` (`codigo_region`),
  KEY `estado_id` (`estado_id`),
  CONSTRAINT `subregiones_ibfk_1` FOREIGN KEY (`estado_id`) REFERENCES `estados` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subregiones`
--

LOCK TABLES `subregiones` WRITE;
/*!40000 ALTER TABLE `subregiones` DISABLE KEYS */;
INSERT INTO `subregiones` VALUES
(1,'REG-CAPITAL','Subregión Eje Capital',1),
(2,'REG-ARAGUA','Subregión Eje Aragua',2),
(3,'REG-GUARICO','Subregión Eje Guárico',3),
(4,'REG-MERIDA','Subregión Eje Andes',4),
(5,'REG-CARABOBO','Subregión Eje Carabobo',5),
(6,'REG-MIRANDA','Subregión Eje Miranda',6);
/*!40000 ALTER TABLE `subregiones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `usuario` varchar(100) NOT NULL,
  `contrasena` varchar(255) NOT NULL,
  `rol` enum('master','subregion','centro') NOT NULL,
  `subregion_id` int(11) DEFAULT NULL,
  `centro_salud_id` int(11) DEFAULT NULL,
  `cedula` varchar(20) DEFAULT NULL,
  `primer_nombre` varchar(60) DEFAULT NULL,
  `segundo_nombre` varchar(60) DEFAULT NULL,
  `primer_apellido` varchar(60) DEFAULT NULL,
  `segundo_apellido` varchar(60) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `usuario` (`usuario`),
  KEY `subregion_id` (`subregion_id`),
  KEY `centro_salud_id` (`centro_salud_id`),
  CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`subregion_id`) REFERENCES `subregiones` (`id`) ON DELETE SET NULL,
  CONSTRAINT `usuarios_ibfk_2` FOREIGN KEY (`centro_salud_id`) REFERENCES `centros_salud` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES
(1,'admin','123456','master',NULL,NULL,'V-31903691','Kirayma','Daniela','Lopez','Heredia'),
(2,'subregion_aragua','123456','subregion',2,NULL,'V-32128027','Albert','Jose','Blanco','Cordova'),
(3,'centro_maracay','123456','centro',NULL,2,'V-31635329','Daniel','Alejandro','Franco','Mendoza'),
(4,'keynner_lopez','111111','centro',NULL,1,'34334929','Keynner','Miguel','lopez','heredia'),
(5,'karlys_lopez','111111','centro',NULL,2,'26866805','Karlys','Daniela','Lopez','Heredia'),
(6,'maria_heredia','222222','subregion',2,NULL,'14881836','Maria','Daniela','Heredia','Torrres'),
(7,'miguel_lopez','111111','subregion',2,NULL,'14628475','miguel','rafael','lopez','heredia');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vacunas`
--

DROP TABLE IF EXISTS `vacunas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `vacunas` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `dosis_requeridas` int(11) DEFAULT 1,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vacunas`
--

LOCK TABLES `vacunas` WRITE;
/*!40000 ALTER TABLE `vacunas` DISABLE KEYS */;
INSERT INTO `vacunas` VALUES
(1,'Toxoide Tetánico-Diftérico (Td)',3),
(2,'Fiebre Amarilla (Antiamarílica)',1),
(3,'Hepatitis B',3),
(4,'BCG (Tuberculosis)',1),
(5,'SRP (Sarampión, Rubeola, Parotiditis)',1),
(6,'Hexavalente',1),
(7,'Sputnik V',1),
(8,'Pentavalente (DPT+HepB+Hib)',1);
/*!40000 ALTER TABLE `vacunas` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-30 10:59:49
