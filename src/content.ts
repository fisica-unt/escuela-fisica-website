export const curriculumMap = 'https://cefunt.lat/malla/';
export const curriculum = 'https://cefunt.lat/docs/curriculo/curriculo-fisica-2018.pdf';
export const facultySource = 'https://cefunt.lat/carrera/#investigacion';
export const facultyContact = 'mailto:facfym@unitru.edu.pe';
export const campus = 'https://unitru.edu.pe/campus';
export const admission = 'https://www.admisionunt.info/';
export const transparency = 'https://www.transparencia.gob.pe/enlaces/pte_transparencia_enlaces.aspx?id_entidad=10402';
export const complaints = 'https://reclamos.servicios.gob.pe/?institution_id=247';
const cef = 'https://cefunt.lat/academico/';
const regulations = 'https://resoluciones.unitru.edu.pe/';
const research = 'https://din.unitru.edu.pe/';
const orni = 'https://orni.unitru.edu.pe/';
const revista = 'https://revistas.unitru.edu.pe/index.php/rccff';

export type Entry = {
  id: string;
  title: string;
  text: string;
  url?: string;
  link?: string;
};

type Section = { id: string; title: string; description: string; groups: { title: string; entries: Entry[] }[] };

export const sections: Section[] = [
  {
    id: 'escuela', title: 'La Escuela', description: 'Historia, identidad y estructura de Física en la UNT.',
    groups: [
      { title: 'Identidad', entries: [
        { id: 'historia', title: 'Historia', text: 'Física fue una de las tres especialidades con las que se creó la Facultad en 1961. Los primeros graduados en Física culminaron en 1963 y en 1974 el Departamento se trasladó del Local Central a la Ciudad Universitaria.' },
        { id: 'organigrama', title: 'Organigrama FCFYM', text: 'El Consejo de Facultad encabeza la estructura. Del Decanato dependen la Secretaría Académica, la Secretaría de Facultad, la Biblioteca y las cuatro escuelas y departamentos académicos, cada uno con dirección y secretaría.' },
      ] },
      { title: 'Misión y visión', entries: [
        { id: 'mision', title: 'Misión', text: 'Formar profesionales y académicos capaces de investigar y difundir conocimiento, con responsabilidad ambiental y aportes al desarrollo de la región y el país.' },
        { id: 'vision', title: 'Visión', text: 'Alcanzar reconocimiento nacional e internacional por la formación, la investigación y la innovación en Física, con ética y compromiso social.' },
      ] },
      { title: 'Objetivos', entries: [
        { id: 'objetivos-educativos', title: 'Objetivos educativos', text: 'Formar profesionales con conocimientos y habilidades para participar en investigación básica y aplicada y contribuir a resolver problemas de alcance global.' },
        { id: 'objetivos-academicos', title: 'Objetivos académicos', text: 'El currículo desarrolla competencias para aplicar el método científico, investigar en Física y participar en la enseñanza con fundamentos teóricos y experimentales.' },
      ] },
      { title: 'Perfiles', entries: [
        { id: 'perfil-ingreso', title: 'Perfil de ingreso', text: 'El programa espera bases de matemática y ciencias naturales, comprensión lectora, pensamiento abstracto y disposición para observar, analizar y trabajar en equipo.' },
        { id: 'perfil-egreso', title: 'Perfil de egreso', text: 'La formación teórica y experimental prepara para participar en investigación básica o aplicada, continuar estudios de posgrado y contribuir a la enseñanza de la Física.' },
      ] },
    ],
  },
  {
    id: 'comunidad', title: 'Comunidad', description: 'Autoridades, plana docente, personal y acompañamiento académico.',
    groups: [
      { title: 'Autoridades', entries: [
        { id: 'direccion-escuela', title: 'Dirección de Escuela', text: 'Para confirmar la autoridad vigente o solicitar atención de la Dirección de Escuela, escribe al Decanato.', url: facultyContact, link: 'Consultar al Decanato' },
        { id: 'direccion-departamento', title: 'Dirección de Departamento', text: 'El Departamento Académico de Física reúne al profesorado de la especialidad y presta servicios de enseñanza a las escuelas de la UNT.', url: 'https://www.unitru.edu.pe/autoridad?auti=10', link: 'Ver departamentos académicos' },
      ] },
      { title: 'Personal', entries: [
        { id: 'docentes', title: 'Plana docente', text: 'Directorio de referencia recopilado por el Centro de Estudiantes de Física. Consulta las líneas de trabajo, los perfiles ORCID disponibles y los artículos enlazados.' },
      ] },
      { title: 'Comités y acompañamiento', entries: [
        { id: 'coteccu', title: 'COTECCU', text: 'Consulta las resoluciones de la UNT o solicita a la Facultad la designación vigente del comité.', url: regulations, link: 'Buscar resoluciones' },
        { id: 'tutoria', title: 'Consejería y tutoría', text: 'El currículo describe la tutoría y la consejería académica. La Facultad puede orientar sobre la asignación de tutores del semestre.' },
        { id: 'egresados', title: 'Seguimiento al egresado', text: 'El currículo describe el registro y seguimiento de egresados como parte de la gestión del programa.' },
      ] },
    ],
  },
  {
    id: 'academico', title: 'Académico', description: 'Plan de estudios, laboratorios y recursos del semestre.',
    groups: [
      { title: 'Plan de estudios', entries: [
        { id: 'malla', title: 'Malla curricular', text: 'La malla organiza las asignaturas y sus prerrequisitos en diez ciclos. El detalle de créditos y horas está en el plan de estudios de esta página.', url: curriculumMap, link: 'Explorar la malla por ciclos' },
        { id: 'curriculo', title: 'Plan de estudios', text: 'Currículo del Programa de Estudios de Física, 2018.' },
      ] },
      { title: 'Recursos del semestre', entries: [
        { id: 'laboratorios', title: 'Laboratorios', text: 'La UNT documenta equipamiento de Física General para prácticas de mecánica, electricidad, electrónica y termodinámica.', url: 'https://unitru.edu.pe/noticia_item?IDNoticia=1176', link: 'Fuente del equipamiento' },
        { id: 'biblioteca', title: 'Biblioteca', text: 'Busca libros y material bibliográfico en el catálogo de la Universidad Nacional de Trujillo.', url: 'https://biblioteca.unitru.edu.pe/', link: 'Abrir biblioteca UNT' },
        { id: 'horario', title: 'Horarios de clase por ciclo', text: 'Revisa en esta página los cursos, turnos, docentes y aulas del semestre. Tu horario de matrícula se confirma en el SUV.', url: `${cef}#horarios`, link: 'Ver horarios en CEFUNT' },
        { id: 'encuesta', title: 'Encuesta docente', text: 'Accede al portal de encuestas de la UNT. La disponibilidad depende del periodo académico.', url: 'https://encuestas.unitru.edu.pe/', link: 'Abrir portal de encuestas' },
      ] },
    ],
  },
  {
    id: 'investigacion', title: 'Investigación', description: 'Artículos, revistas, proyectos y tesis vinculados a la Física.',
    groups: [
      { title: 'Producción científica', entries: [
        { id: 'publicaciones', title: 'Publicaciones', text: 'Selección de artículos con autoría contrastada con las revistas y vinculada al directorio de CEFUNT.' },
        { id: 'revistas', title: 'Revistas', text: 'La Revista Científica de Ciencias Físicas publica trabajos de Física teórica, aplicada y enseñanza de la Física.', url: revista, link: 'Abrir revista de Física' },
      ] },
      { title: 'Proyectos', entries: [
        { id: 'proyectos-investigacion', title: 'Proyectos de investigación', text: 'Consulta los proyectos y convocatorias de la Dirección de Investigación, y conoce al Grupo de Investigación en Física Teórica de la UNT.', url: research, link: 'Dirección de Investigación' },
        { id: 'tesis', title: 'Proyectos y tesis', text: 'Busca trabajos de grado y producción científica de la universidad en el Repositorio Institucional.', url: 'https://repositorio.unitru.edu.pe/', link: 'Buscar tesis en el repositorio' },
      ] },
    ],
  },
  {
    id: 'servicios', title: 'Servicios', description: 'Atención administrativa, trámites y movilidad académica.',
    groups: [
      { title: 'Atención', entries: [
        { id: 'horario-atencion', title: 'Horario de atención administrativa', text: 'De lunes a viernes, de 8:00 a. m. a 2:00 p. m.' },
      ] },
      { title: 'Trámites', entries: [
        { id: 'tasas', title: 'Tasas educativas', text: 'Consulta en la tabla los conceptos y montos que figuran en el documento adjunto.' },
        { id: 'fut', title: 'Formato Único de Trámite', text: 'El F-001 permite presentar una solicitud a la Facultad u oficina responsable. El formulario es de distribución gratuita.' },
        { id: 'documentos-uraa', title: 'Carné, certificados y carpeta', text: 'Guías de la Unidad de Registros Académicos para presentar y seguir solicitudes en línea.', url: 'https://tramites-uraa.unitru.edu.pe/sign-in', link: 'Iniciar trámite en la URAA' },
      ] },
      { title: 'Internacionalización', entries: [
        { id: 'movilidad', title: 'Movilidad académica', text: 'La ORNI informa sobre programas de intercambio, requisitos y convocatorias para estudiantes.', url: `${orni}movilidades-estudiantiles/`, link: 'Explorar movilidad estudiantil' },
        { id: 'becas', title: 'Becas y convenios', text: 'Consulta oportunidades de becas y el registro de convenios desde la Oficina de Relaciones Nacionales e Internacionales.', url: orni, link: 'Consultar becas y convenios' },
      ] },
    ],
  },
];

export const publications = [
  {
    title: 'Campo magnético y nanopartículas de plata y oro por ablación láser',
    authors: 'M. A. Valverde-Alva, J. F. Agreda-Delgado, J. A. Vega-González, J. C. Rodríguez-Soto, J. C. Idrogo-Córdova, L. M. Angelats-Silva y C. W. Aldama-Reyna',
    journal: 'MOMENTO · 2021', url: 'https://doi.org/10.15446/mo.n63.91515',
    pdf: 'https://revistas.unal.edu.co/index.php/momento/article/download/91515/80271',
    faculty: ['miguel-angel-valverde-alva', 'jhenry-fidel-agreda-delgado', 'julio-cesar-idrogo-cordova', 'luis-manuel-angelats-silva'],
  },
  {
    title: 'Producción y modificación de coloides de plata mediante ablación láser',
    authors: 'J. M. Rivera-Esteban, M. A. Valverde-Alva y C. W. Aldama-Reyna',
    journal: 'MOMENTO · 2019', url: 'https://doi.org/10.15446/mo.n59.77043',
    pdf: 'https://revistas.unal.edu.co/index.php/momento/article/download/77043/71447',
    faculty: ['miguel-angel-valverde-alva'],
  },
  {
    title: 'Temperatura de sustrato y propiedades de películas delgadas de nitruro de molibdeno',
    authors: 'J. N. Valdivia Rodas, S. Jáuregui Rosas, P. De La Cruz Rodríguez, M. E. Guevara Vera y A. F. Talledo Coronado',
    journal: 'Revista de la Sociedad Química del Perú · Vol. 85', url: 'https://revistas.sqperu.org.pe/index.php/revistasqperu/article/view/255',
    pdf: 'https://revistas.sqperu.org.pe/index.php/revistasqperu/article/download/255/222',
    faculty: ['pedro-ever-de-la-cruz-rodriguez', 'manuel-enrique-guevara-vera'],
  },
  {
    title: 'Probabilidad de creación de quarks pesados en la aniquilación electrón-positrón',
    authors: 'C. G. Moya Egoavil y A. I. Rivasplata Mendoza',
    journal: 'Ciencia y Tecnología · 2021', url: 'https://revistas.unitru.edu.pe/index.php/PGM/article/view/4077',
    pdf: 'https://revistas.unitru.edu.pe/index.php/PGM/article/download/4077/4585',
    faculty: ['carlos-gabriel-moya-egoavil', 'antonio-isaias-rivasplata-mendoza'],
  },
];
