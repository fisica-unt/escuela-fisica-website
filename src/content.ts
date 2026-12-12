export const links = {
  university: 'https://unitru.edu.pe/',
  faculty: 'https://unitru.edu.pe/facultad?id=fym',
  admission: 'https://www.admisionunt.info/',
  guide: 'https://www.admisionunt.info/docs/GUIA2026--I.pdf#page=86',
  virtual: 'https://aulavirtual2.unitru.edu.pe/',
  library: 'https://biblioteca.unitru.edu.pe/',
  research: 'https://din.unitru.edu.pe/',
  campus: 'https://unitru.edu.pe/campus',
  contact: 'mailto:facfym@unitru.edu.pe',
} as const;

export const topics = [
  { name: 'Física teórica', description: 'Usa modelos matemáticos para explicar fenómenos naturales y predecir cómo se comportan los sistemas físicos.', icon: 'wave' },
  { name: 'Física aplicada', description: 'Aplica principios físicos a problemas en campos como la ciencia de materiales y la nanotecnología.', icon: 'grid' },
  { name: 'Experimentación', description: 'Mide, analiza datos y contrasta hipótesis para conectar los modelos con lo que ocurre en el mundo físico.', icon: 'orbit' },
] as const;

export const resources = [
  { title: 'Perfil académico de Física', description: 'Consulta la descripción de la carrera y sus campos de especialización en la guía 2026-I.', href: links.guide },
  { title: 'Biblioteca y repositorio', description: 'Encuentra recursos bibliográficos y producción académica de la universidad.', href: links.library },
  { title: 'Dirección de Investigación', description: 'Explora los servicios, proyectos y convocatorias de investigación de la UNT.', href: links.research },
] as const;
