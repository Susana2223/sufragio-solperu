
DROP DATABASE IF EXISTS solperu;
CREATE DATABASE solperu;
USE solperu;

CREATE TABLE trabajador (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dni CHAR(8) NOT NULL UNIQUE,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    genero CHAR(1) NOT NULL,
    fechanacimiento DATE NOT NULL,
    tipocontrato ENUM('directo','tercero') NOT NULL,
    cargo VARCHAR(100) NOT NULL,
    area VARCHAR(100) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE proceso (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    objetivo TEXT NOT NULL,
    periodo VARCHAR(20) NOT NULL,
    fecha DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin TIME NOT NULL,
    estado ENUM('ACTIVO','INHABILITADO') NOT NULL DEFAULT 'ACTIVO',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE candidato (
    id INT AUTO_INCREMENT PRIMARY KEY,
    proceso_id INT NOT NULL,
    trabajador_id INT NOT NULL,
    cargo_postula VARCHAR(100) NOT NULL,
    slogan VARCHAR(150) NOT NULL,
    UNIQUE (proceso_id, trabajador_id),
    FOREIGN KEY (proceso_id) REFERENCES proceso(id),
    FOREIGN KEY (trabajador_id) REFERENCES trabajador(id)
);

CREATE TABLE propuesta (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidato_id INT NOT NULL,
    descripcion VARCHAR(200) NOT NULL,
    FOREIGN KEY (candidato_id) REFERENCES candidato(id)
);

CREATE TABLE voto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    proceso_id INT NOT NULL,
    trabajador_id INT NOT NULL,
    candidato_id INT NOT NULL,
    UNIQUE (proceso_id, trabajador_id),
    FOREIGN KEY (proceso_id) REFERENCES proceso(id),
    FOREIGN KEY (trabajador_id) REFERENCES trabajador(id),
    FOREIGN KEY (candidato_id) REFERENCES candidato(id)
);

INSERT INTO trabajador (dni, nombres, apellidos, genero, fechanacimiento, tipocontrato, cargo, area) VALUES
('40000001','Juan Carlos','Fernandez Soto','M','1990-03-15','directo','Operario','Produccion'),
('40000002','Luis Alberto','Mamani Quispe','M','1985-07-22','directo','Supervisor','Produccion'),
('40000003','Pedro Pablo','Gomez Rojas','M','1992-11-02','tercero','Analista','Contabilidad'),
('40000004','Rosa Maria','Torres Diaz','F','1988-01-30','directo','Asistente','Administracion'),
('40000005','Ana Patricia','Vargas Leon','F','1995-05-08','directo','Secretaria','Administracion'),
('40000006','Miguel Angel','Castro Flores','M','1983-09-12','tercero','Tecnico','Mantenimiento'),
('40000007','Elena Sofia','Ramirez Perez','F','1991-04-17','directo','Ingeniera','Calidad'),
('40000008','Jose Luis','Huaman Soto','M','1987-12-05','directo','Operario','Produccion'),
('40000009','Carmen Lucia','Mendoza Ruiz','F','1989-06-25','directo','Contadora','Contabilidad'),
('40000010','Ricardo Jose','Salas Torres','M','1984-02-14','directo','Supervisor','Seguridad'),
('40000011','Diana Carolina','Rojas Vega','F','1996-08-19','tercero','Asistente','Recursos Humanos'),
('40000012','Fernando Raul','Quispe Diaz','M','1986-10-03','directo','Tecnico','Mantenimiento'),
('40000013','Gabriela Elena','Flores Castro','F','1993-03-28','directo','Analista','Logistica'),
('40000014','Roberto Carlos','Sanchez Leon','M','1982-07-09','tercero','Operario','Produccion'),
('40000015','Patricia Isabel','Diaz Vargas','F','1990-11-21','directo','Ingeniera','Calidad'),
('40000016','Alberto Manuel','Perez Ramos','M','1994-01-11','directo','Tecnico','Sistemas'),
('40000017','Monica Beatriz','Leon Huaman','F','1997-09-30','tercero','Asistente','Logistica'),
('40000018','Oscar Eduardo','Vega Ramirez','M','1981-05-06','directo','Supervisor','Seguridad'),
('40000019','Silvia Teresa','Castillo Soto','F','1988-12-15','directo','Analista','Recursos Humanos'),
('40000020','Andres Felipe','Ruiz Mendoza','M','1998-02-23','tercero','Operario','Produccion');

INSERT INTO trabajador (dni, nombres, apellidos, genero, fechanacimiento, tipocontrato, cargo, area) VALUES
('70000001','Carlos Alberto','Ramirez Torres','M','1987-04-10','directo','Representante','Seguridad'),
('70000002','Maria Elena','Lopez Vargas','F','1990-08-21','directo','Representante','Seguridad'),
('70000003','Jose Antonio','Perez Castro','M','1984-12-01','directo','Representante','Seguridad'),
('70000004','Ana Lucia','Flores Rojas','F','1992-02-17','directo','Representante','Bienestar'),
('70000005','Pedro Miguel','Quispe Huaman','M','1989-06-30','directo','Representante','Bienestar'),
('70000006','Rosa Isabel','Mendoza Diaz','F','1991-10-09','directo','Representante','Bienestar'),
('70000007','Luis Enrique','Garcia Soto','M','1986-03-25','directo','Representante','Disciplina'),
('70000008','Carmen Rosa','Sanchez Leon','F','1993-07-14','directo','Representante','Disciplina'),
('70000009','Miguel Angel','Torres Ruiz','M','1988-11-27','directo','Representante','Disciplina');

INSERT INTO proceso (nombre, objetivo, periodo, fecha, hora_inicio, hora_fin, estado) VALUES
('Elección Comité de Seguridad','Elección de representantes del Comité de Seguridad y Salud en el Trabajo','2026-II',CURDATE(),'00:00:00','23:59:59','ACTIVO'),
('Elección Comité de Bienestar','Elección de representantes del Comité de Bienestar Laboral','2026-II',CURDATE(),'00:00:00','23:59:59','ACTIVO'),
('Elección Comité de Disciplina','Elección de representantes del Comité de Disciplina','2026-II',CURDATE(),'00:00:00','23:59:59','INHABILITADO');

INSERT INTO candidato (id, proceso_id, trabajador_id, cargo_postula, slogan) VALUES
(1,1,21,'Representante','Trabajo seguro, familia segura'),
(2,1,22,'Representante','Prevenir hoy para cuidar mañana'),
(3,1,23,'Representante','Tu voz, tu seguridad'),
(4,2,24,'Representante','Un equipo unido, un trabajador feliz'),
(5,2,25,'Representante','Más bienestar para todos'),
(6,2,26,'Representante','Cuidamos a quienes cuidan la empresa'),
(7,3,27,'Representante','Respeto y transparencia'),
(8,3,28,'Representante','Convivencia justa para todos'),
(9,3,29,'Representante','Normas claras, trato igual');

INSERT INTO propuesta (candidato_id, descripcion) VALUES
(1,'Implementar capacitaciones permanentes de seguridad laboral.'),
(1,'Promover inspecciones periódicas en todas las áreas.'),
(1,'Mejorar los equipos de protección personal.'),
(2,'Implementar campañas de prevención de accidentes.'),
(2,'Promover ambientes de trabajo saludables.'),
(2,'Realizar evaluaciones periódicas de riesgos.'),
(3,'Fortalecer la comunicación entre trabajadores y comité.'),
(3,'Implementar un programa de prevención laboral.'),
(3,'Gestionar mejoras en las condiciones de trabajo.'),
(4,'Organizar actividades de integración laboral.'),
(4,'Promover campañas de salud y bienestar.'),
(4,'Crear programas de apoyo al trabajador.'),
(5,'Implementar actividades deportivas.'),
(5,'Promover talleres de desarrollo personal.'),
(5,'Mejorar los espacios de descanso.'),
(6,'Organizar eventos de integración familiar.'),
(6,'Gestionar convenios de beneficios laborales.'),
(6,'Promover actividades recreativas.'),
(7,'Promover el cumplimiento del reglamento interno.'),
(7,'Establecer canales de comunicación confidenciales.'),
(7,'Garantizar procedimientos disciplinarios transparentes.'),
(8,'Promover el respeto entre trabajadores.'),
(8,'Implementar campañas de convivencia laboral.'),
(8,'Fortalecer los mecanismos de resolución de conflictos.'),
(9,'Difundir las normas internas de la empresa.'),
(9,'Promover la igualdad de trato.'),
(9,'Mejorar los procedimientos de atención de reclamos.');

SELECT * FROM trabajador;
SELECT * FROM proceso;
SELECT * FROM candidato;
SELECT * FROM propuesta;
SELECT * FROM voto;
