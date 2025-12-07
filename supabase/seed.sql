-- =============================================
-- SEED DATA - Colegio San Martín de Porres
-- =============================================

-- Settings
INSERT INTO settings (key, value, description) VALUES
('site_name', 'Colegio Particular San Martín de Porres', 'Nombre oficial del colegio'),
('site_slogan', 'Formando líderes con valores para el futuro', 'Eslogan institucional'),
('phone', '+51 944 123 456', 'Teléfono de contacto'),
('email', 'informes@csmp.edu.pe', 'Email de contacto'),
('address', 'Av. Los Laureles 123, El Porvenir, Trujillo, La Libertad', 'Dirección física'),
('founded_year', '1995', 'Año de fundación'),
('total_students', '850', 'Número total de estudiantes'),
('total_teachers', '45', 'Número de docentes');

-- Programs (Niveles educativos)
INSERT INTO programs (name, slug, description, grade_level, features, schedule, sort_order) VALUES
(
  'Primer Año de Secundaria',
  'primero-secundaria',
  'Iniciamos el camino hacia la excelencia académica. Nuestro programa de primer año consolida las bases del aprendizaje con metodologías activas y acompañamiento personalizado.',
  '1° Secundaria',
  '["Matemática aplicada", "Comunicación integral", "Ciencias naturales", "Inglés intensivo", "Arte y creatividad", "Educación física"]',
  'Lunes a Viernes: 7:30 AM - 2:30 PM',
  1
),
(
  'Segundo Año de Secundaria',
  'segundo-secundaria',
  'Fortalecemos el pensamiento crítico y las habilidades de investigación. Introducimos proyectos interdisciplinarios que conectan el conocimiento con la realidad.',
  '2° Secundaria',
  '["Álgebra y geometría", "Redacción y literatura", "Biología y química", "Inglés intermedio", "Robótica básica", "Deportes"]',
  'Lunes a Viernes: 7:30 AM - 2:30 PM',
  2
),
(
  'Tercer Año de Secundaria',
  'tercero-secundaria',
  'Desarrollamos competencias avanzadas y liderazgo estudiantil. Preparamos a nuestros alumnos para asumir retos académicos de mayor complejidad.',
  '3° Secundaria',
  '["Pre-cálculo", "Análisis literario", "Física experimental", "Inglés avanzado", "Programación", "Oratoria"]',
  'Lunes a Viernes: 7:30 AM - 3:00 PM',
  3
),
(
  'Cuarto Año de Secundaria',
  'cuarto-secundaria',
  'Orientación vocacional y preparación preuniversitaria. Talleres especializados que definen el camino profesional de nuestros estudiantes.',
  '4° Secundaria',
  '["Trigonometría", "Literatura universal", "Química orgánica", "Certificación inglés", "Emprendimiento", "Orientación vocacional"]',
  'Lunes a Viernes: 7:30 AM - 3:30 PM',
  4
),
(
  'Quinto Año de Secundaria',
  'quinto-secundaria',
  'Preparación intensiva para la universidad. Simulacros de admisión, refuerzo en áreas clave y desarrollo del proyecto de vida.',
  '5° Secundaria',
  '["Preparación pre-universitaria", "Razonamiento matemático", "Razonamiento verbal", "Proyecto de investigación", "Simulacros de admisión", "Tutoría personalizada"]',
  'Lunes a Viernes: 7:00 AM - 4:00 PM',
  5
);

-- Testimonials (6 testimonios demo)
INSERT INTO testimonials (name, role, quote, rating, is_featured) VALUES
(
  'María Elena Rodríguez',
  'Madre de familia',
  'Mi hijo ha desarrollado una pasión por el aprendizaje que no tenía antes. Los profesores realmente se preocupan por cada estudiante y el ambiente es increíble.',
  5,
  true
),
(
  'Carlos Mendoza Vega',
  'Padre de familia',
  'La formación en valores que recibe mi hija es excepcional. Además del excelente nivel académico, han cultivado en ella responsabilidad y empatía.',
  5,
  true
),
(
  'Ana Lucía Torres',
  'Egresada 2023',
  'Gracias al colegio ingresé a la universidad en primer puesto. La preparación preuniversitaria y el apoyo de mis profesores fueron fundamentales.',
  5,
  true
),
(
  'Roberto Sánchez',
  'Padre de familia',
  'Buscábamos un colegio que combinara excelencia académica con formación integral. San Martín de Porres superó nuestras expectativas.',
  5,
  false
),
(
  'Luciana Flores',
  'Alumna de 4° año',
  'Me encanta venir al colegio. Las clases son dinámicas, los laboratorios están bien equipados y los profesores siempre nos motivan a dar lo mejor.',
  5,
  false
),
(
  'Pedro Castillo Vargas',
  'Padre de familia',
  'Mis dos hijos estudian aquí y estoy muy satisfecho. La comunicación con los padres es constante y transparente.',
  4,
  false
);

-- Gallery items (8 elementos de galería)
INSERT INTO gallery_items (title, description, image_url, category, sort_order) VALUES
('Aulas Modernas', 'Espacios de aprendizaje equipados con tecnología de punta', 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg', 'Aulas', 1),
('Laboratorio de Ciencias', 'Experimentos prácticos que complementan la teoría', 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg', 'Laboratorios', 2),
('Laboratorio de Cómputo', 'Tecnología actualizada para el aprendizaje digital', 'https://images.pexels.com/photos/1181243/pexels-photo-1181243.jpeg', 'Laboratorios', 3),
('Cancha Deportiva', 'Instalaciones deportivas para el desarrollo físico', 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg', 'Deportes', 4),
('Biblioteca', 'Amplia colección de libros y recursos de estudio', 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg', 'Aulas', 5),
('Ceremonia de Graduación', 'Celebrando los logros de nuestros egresados', 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg', 'Eventos', 6),
('Día del Logro', 'Exposición de proyectos estudiantiles', 'https://images.pexels.com/photos/8923262/pexels-photo-8923262.jpeg', 'Eventos', 7),
('Olimpiadas Deportivas', 'Competencias que fomentan el espíritu deportivo', 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg', 'Deportes', 8);
