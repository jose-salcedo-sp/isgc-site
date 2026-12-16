import type { ProjectShowcaseData } from "@/components/project-showcase";
import type { Locale } from "@/lib/i18n";

export type Project = ProjectShowcaseData & {
  cover?: { alt: string; src: string };
  githubUrl?: string;
  projectUrl?: string;
  metaDescription: string;
  metaTitle?: string;
  slug: string;
};

/*
 * Each project is written in Spanish, with its English copy under `en`.
 * en-GB and en-US share that copy, so it avoids words spelled differently
 * in each variant. Pages read projects through getProject() and
 * getProjectsByYear(), which return them already in the page's language.
 */
interface ProjectEntry extends Omit<Project, "team"> {
  en: {
    coverAlt?: string;
    description: string;
    metaDescription: string;
    metaTitle?: string;
    result: string;
    title: string;
  };
  team: { name: string; role: string; roleEn: string }[];
}

const projectEntries: ProjectEntry[] = [
  {
    description:
      "Durante el hackathon Latin America vs. Covid-19 del MIT, estudiantes de la UP Guadalajara propusieron Pixan: una plataforma de realidad virtual y gamificación para apoyar la salud mental del personal médico en primera línea. El proyecto ganó en su eje temático y recibió apoyo para validación e implementación. Iván Ferrat representó a ISGC en el equipo de siete integrantes.",
    en: {
      description:
        "During MIT's Latin America vs. Covid-19 hackathon, UP Guadalajara students proposed Pixan, a virtual reality and gamification platform to support the mental health of frontline medical staff. The project won its thematic track and received support for validation and implementation. Iván Ferrat represented ISGC on the seven-member team.",
      metaDescription:
        "Pixan, the ISGC project that won at the MIT Covid-19 Challenge: VR and gamification for the mental health of medical staff, built in a 48-hour hackathon, 2020.",
      result:
        "Winner of its thematic track at the MIT Latin America vs. Covid-19 Challenge; support for validation and implementation.",
      title: "Pixan: wellbeing through virtual reality",
    },
    media: [],
    metaDescription:
      "Pixan, proyecto ISGC ganador en el MIT Covid-19 Challenge: VR y gamificación para la salud mental del personal médico; hackathon de 48 horas, 2020.",
    projectUrl:
      "https://www.informador.mx/tecnologia/UP-triunfa-en-el-MIT-COVID-19-Challenge-20200628-0014.html",
    result:
      "Ganador en su eje temático del MIT Latin America vs. Covid-19 Challenge; apoyo para validación e implementación.",
    slug: "pixan-mit-covid19-vr",
    team: [
      {
        name: "Iván Ferrat",
        role: "Alumno ISGC · UP GDL",
        roleEn: "ISGC student · UP Guadalajara",
      },
    ],
    title: "Pixan — bienestar con realidad virtual",
    year: "2020",
  },
  {
    description:
      "Jonathan Castillo Aguilar desarrolló un motor de ray tracing en Java presentado en la convocatoria estudiantil de ACM SIGGRAPH. La UP Guadalajara fue la única universidad latinoamericana con proyectos seleccionados en esa edición, junto a instituciones como Carnegie Mellon y Texas A&M.",
    en: {
      description:
        "Jonathan Castillo Aguilar built a ray tracing engine in Java and presented it in the ACM SIGGRAPH student call. UP Guadalajara was the only Latin American university with selected projects that year, alongside institutions such as Carnegie Mellon and Texas A&M.",
      metaDescription:
        "ISGC's Java ray tracing engine at the ACM SIGGRAPH 2021 student showcase; UP Guadalajara was the only Latin American university selected.",
      metaTitle: "Java ray tracer at SIGGRAPH",
      result: "Selected for the ACM SIGGRAPH 2021 student showcase.",
      title: "Java ray tracer at the SIGGRAPH student showcase",
    },
    media: [],
    metaDescription:
      "Motor de ray tracing en Java de ISGC en la exhibición estudiantil de ACM SIGGRAPH 2021; UP Guadalajara, única universidad latinoamericana seleccionada.",
    metaTitle: "Ray tracing en Java — SIGGRAPH",
    result:
      "Proyecto seleccionado para la exhibición estudiantil de ACM SIGGRAPH 2021.",
    slug: "siggraph-ray-tracing-java",
    team: [
      {
        name: "Jonathan Castillo Aguilar",
        role: "Creador · ISGC 7.º",
        roleEn: "Creator · ISGC, 7th semester",
      },
      {
        name: "Felipe López Valdez",
        role: "Participante institución",
        roleEn: "UP participant",
      },
      {
        name: "María Fernanda Gallo Cruz",
        role: "Participante institución",
        roleEn: "UP participant",
      },
      {
        name: "Sebastian Woolfolk",
        role: "Participante institución",
        roleEn: "UP participant",
      },
      {
        name: "Saúl Eduardo Zepeda de la Torre",
        role: "Participante institución",
        roleEn: "UP participant",
      },
      {
        name: "Sebastián García Aguirre",
        role: "Participante institución",
        roleEn: "UP participant",
      },
      {
        name: "Benjamín Santana Velázquez",
        role: "Participante institución",
        roleEn: "UP participant",
      },
      {
        name: "Mauricio Castro Torres",
        role: "Participante institución",
        roleEn: "UP participant",
      },
      {
        name: "Guillermo Asael Fernández Villalobos",
        role: "Participante institución",
        roleEn: "UP participant",
      },
      {
        name: "Santiago Juárez Badillo Chávez",
        role: "Participante institución",
        roleEn: "UP participant",
      },
    ],
    title: "Ray tracing en Java — exhibición estudiantil SIGGRAPH",
    year: "2021",
  },
  {
    cover: {
      alt: "Estudiantes de ingeniería en el campus de UP Guadalajara.",
      src: "/proyectos/covers/icpc-testigos-de-german.jpg",
    },
    description:
      "En la etapa nacional de la ICPC celebrada en el ITESO, el equipo Testigos de Germán obtuvo medalla de oro y cuarto lugar nacional, avanzando a la Súper Regional Latinoamericana. El Dr. Miguel Alcaraz, co-coach, vincula el resultado con años de trabajo del Club de Programación en UP Guadalajara.",
    en: {
      coverAlt: "Engineering students on the UP Guadalajara campus.",
      description:
        "At the ICPC national stage held at ITESO, the Testigos de Germán team won a gold medal and fourth place nationally, advancing to the Latin American Super Regional. Dr. Miguel Alcaraz, co-coach, links the result to years of work by the UP Guadalajara Programming Club.",
      metaDescription:
        "Testigos de Germán (ISGC/SC, UP Guadalajara): gold medal and 4th place nationally at ICPC 2025; qualified for the Latin American Super Regional.",
      result:
        "Gold medal and 4th place nationally; qualified for the Latin American Super Regional.",
      title: "Testigos de Germán: ICPC national contest",
    },
    media: [],
    metaDescription:
      "Equipo Testigos de Germán (ISGC/SC UP Guadalajara): medalla de oro y 4.º lugar nacional en ICPC 2025; clasificación a Súper Regional Latinoamericana.",
    projectUrl:
      "https://www.up.edu.mx/escuelas-y-facultades/facultad-de-ingenieria/up-guadalajara-semestre-historico-para-la-facultad-de-ingenieria/",
    result:
      "Medalla de oro y 4.º lugar nacional; clasificación a la Súper Regional Latinoamericana.",
    slug: "icpc-testigos-de-german",
    team: [
      { name: "Álvaro Gallo Cruz", role: "Alumno", roleEn: "Student" },
      { name: "Miguel Rincón Burboa", role: "Alumno", roleEn: "Student" },
      {
        name: "Santiago de la Torre Zamudio",
        role: "Alumno",
        roleEn: "Student",
      },
      { name: "Dr. Miguel Alcaraz", role: "Coach", roleEn: "Coach" },
    ],
    title: "Testigos de Germán — ICPC nacional",
    year: "2025",
  },
  {
    cover: {
      alt: "Estudiantes de ingeniería en el campus de UP Guadalajara.",
      src: "/proyectos/covers/icpc-software-chasers-2022.jpg",
    },
    description:
      "Dos equipos de Ingeniería en Sistemas y Gráficas Computacionales de UP Guadalajara clasificaron a la etapa regional de la ICPC por segundo año consecutivo. Software Chasers integró a Héctor Manuel Eguiarte Carlos, Regina Ochoa Gispert y Eduardo Ulises Martínez Vaca, entrenados por el Dr. Miguel Alcaraz.",
    en: {
      coverAlt: "Engineering students on the UP Guadalajara campus.",
      description:
        "Two ISGC teams from UP Guadalajara qualified for the ICPC regional stage for the second year in a row. Software Chasers brought together Héctor Manuel Eguiarte Carlos, Regina Ochoa Gispert and Eduardo Ulises Martínez Vaca, coached by Dr. Miguel Alcaraz.",
      metaDescription:
        "Software Chasers, an ISGC team from UP Guadalajara that reached the ICPC 2022 regional stage, the international algorithm contest of the Programming Club.",
      result: "Qualified for the ICPC 2022 regional stage.",
      title: "Software Chasers: ICPC regional contest",
    },
    media: [],
    metaDescription:
      "Software Chasers, equipo ISGC UP Guadalajara clasificado a la etapa regional ICPC 2022; competencia algorítmica internacional del Club de Programación.",
    projectUrl:
      "https://www.up.edu.mx/escuelas-y-facultades/facultad-de-ingenieria/up-guadalajara-semestre-historico-para-la-facultad-de-ingenieria/",
    result: "Clasificación a la etapa regional ICPC 2022.",
    slug: "icpc-software-chasers-2022",
    team: [
      {
        name: "Héctor Manuel Eguiarte Carlos",
        role: "Alumno",
        roleEn: "Student",
      },
      { name: "Regina Ochoa Gispert", role: "Alumna", roleEn: "Student" },
      {
        name: "Eduardo Ulises Martínez Vaca",
        role: "Alumno",
        roleEn: "Student",
      },
      { name: "Dr. Miguel Alcaraz", role: "Coach", roleEn: "Coach" },
    ],
    title: "Software Chasers — ICPC regional",
    year: "2022",
  },
  {
    cover: {
      alt: "Estudiantes de ingeniería en el campus de UP Guadalajara.",
      src: "/proyectos/covers/icpc-hololive-2022.jpg",
    },
    description:
      "El equipo Hololive fue el segundo representante de UP Guadalajara en la regional ICPC 2022. Integró a Damián López Virgen, Juan Enrique Luna García y Jonathan Oswualdo Cuevas Jiménez, bajo la dirección del Club de Programación de la Facultad de Ingeniería.",
    en: {
      coverAlt: "Engineering students on the UP Guadalajara campus.",
      description:
        "Hololive was UP Guadalajara's second team at the ICPC 2022 regional. Its members were Damián López Virgen, Juan Enrique Luna García and Jonathan Oswualdo Cuevas Jiménez, under the School of Engineering's Programming Club.",
      metaDescription:
        "Hololive, the second ISGC team from UP Guadalajara at the ICPC 2022 regional; competitive programming and teamwork with the Programming Club.",
      result: "Qualified for the ICPC 2022 regional stage.",
      title: "Hololive: ICPC regional contest",
    },
    media: [],
    metaDescription:
      "Hololive, segundo equipo ISGC UP Guadalajara en la regional ICPC 2022; programación competitiva y trabajo en equipo bajo el Club de Programación.",
    projectUrl:
      "https://www.up.edu.mx/escuelas-y-facultades/facultad-de-ingenieria/up-guadalajara-semestre-historico-para-la-facultad-de-ingenieria/",
    result: "Clasificación a la etapa regional ICPC 2022.",
    slug: "icpc-hololive-2022",
    team: [
      { name: "Damián López Virgen", role: "Alumno", roleEn: "Student" },
      { name: "Juan Enrique Luna García", role: "Alumno", roleEn: "Student" },
      {
        name: "Jonathan Oswualdo Cuevas Jiménez",
        role: "Alumno",
        roleEn: "Student",
      },
      { name: "Dr. Miguel Alcaraz", role: "Coach", roleEn: "Coach" },
    ],
    title: "Hololive — ICPC regional",
    year: "2022",
  },
  {
    description:
      "Panteras Vortex es el grupo estudiantil de la Facultad de Ingenierías de la UP enfocado en videojuegos. Desde 2019 organiza talleres de Blender y Unity, la Game Jam UP y un laboratorio de desarrollo; la comunidad supera 65 miembros de distintas carreras.",
    en: {
      description:
        "Panteras Vortex is the UP School of Engineering student group focused on video games. Since 2019 it has run Blender and Unity workshops, the Game Jam UP and a development lab; the community has more than 65 members from different degrees.",
      metaDescription:
        "Panteras Vortex UP: engineering student group at UP Guadalajara running Unity and Blender workshops, the Game Jam UP and a video game lab since 2019.",
      result:
        "Active since 2019 with workshops, Game Jam UP and a lab; more than 65 members.",
      title: "Panteras Vortex UP: video game lab",
    },
    media: [],
    metaDescription:
      "Panteras Vortex UP: grupo estudiantil de ingeniería en la UP Guadalajara; talleres Unity y Blender, Game Jam UP y laboratorio de videojuegos desde 2019.",
    projectUrl: "https://panteras-vortex-up.itch.io/",
    result:
      "Grupo activo desde 2019 con talleres, Game Jam UP y laboratorio; más de 65 integrantes.",
    slug: "panteras-vortex-up",
    team: [],
    title: "Panteras Vortex UP — laboratorio de videojuegos",
    year: "2019",
  },
  {
    description:
      "Juego de acción HTML5 creado en la Game Jam UP 3, organizada por Panteras Vortex UP en mayo de 2024. La mecánica pide impedir que Terry cruce el puente; fue desarrollado con Unity y publicado en itch.io por el autor «Javi».",
    en: {
      description:
        'HTML5 action game made at Game Jam UP 3, hosted by Panteras Vortex UP in May 2024. The goal is to stop Terry from crossing the bridge; it was built with Unity and published on itch.io by the author "Javi".',
      metaDescription:
        "Jom VS Terry: action game from Game Jam UP 3 (2024) at UP Guadalajara; a Panteras Vortex UP project built with Unity and published on itch.io.",
      result: "Official Game Jam UP 3 entry (May 2024).",
      title: "Jom VS Terry",
    },
    media: [],
    metaDescription:
      "Jom VS Terry: juego de acción de la Game Jam UP 3 (2024) en UP Guadalajara; proyecto de Panteras Vortex UP publicado en itch.io con Unity.",
    projectUrl: "https://ariastroki2.itch.io/jom-vs-terry",
    result: "Entrega oficial de la Game Jam UP 3 (mayo 2024).",
    slug: "jom-vs-terry-game-jam-up-3",
    team: [{ name: "Javi", role: "Autor itch.io", roleEn: "itch.io author" }],
    title: "Jom VS Terry",
    year: "2024",
  },
  {
    description:
      "Visual novel jugable en navegador presentada en la Game Jam UP 3 de Panteras Vortex UP. El proyecto fue enviado por la cuenta itch.io «Sara_pg» dentro del plazo de la jam de mayo de 2024.",
    en: {
      description:
        'Browser-playable visual novel presented at Panteras Vortex UP\'s Game Jam UP 3. The itch.io account "Sara_pg" submitted it within the May 2024 jam deadline.',
      metaDescription:
        "Dive In: visual novel from Game Jam UP 3 (2024) at UP Guadalajara; a Panteras Vortex UP entry on itch.io that you can play in the browser.",
      result: "Official Game Jam UP 3 entry (May 2024).",
      title: "Dive In",
    },
    media: [],
    metaDescription:
      "Dive In: visual novel de la Game Jam UP 3 (2024) en UP Guadalajara; entrega de Panteras Vortex UP en itch.io, jugable en navegador.",
    projectUrl: "https://itch.io/jam/game-jam-up-3",
    result: "Entrega oficial de la Game Jam UP 3 (mayo 2024).",
    slug: "dive-in-game-jam-up-3",
    team: [
      { name: "Sara_pg", role: "Autora itch.io", roleEn: "itch.io author" },
    ],
    title: "Dive In",
    year: "2024",
  },
  {
    description:
      "Tercera entrega registrada en la Game Jam UP 3, publicada por «lolsalas» en itch.io. Forma parte del ciclo semestral de jams del grupo Panteras Vortex en la Facultad de Ingenierías UP.",
    en: {
      description:
        'Third entry registered at Game Jam UP 3, published by "lolsalas" on itch.io. It belongs to the semester jam cycle of the Panteras Vortex group at the UP School of Engineering.',
      metaDescription:
        "BOB: game from Game Jam UP 3 (2024) at Universidad Panamericana Guadalajara; a Panteras Vortex UP student project published on itch.io.",
      result: "Official Game Jam UP 3 entry (May 2024).",
      title: "BOB",
    },
    media: [],
    metaDescription:
      "BOB: juego de la Game Jam UP 3 (2024) en Universidad Panamericana Guadalajara; proyecto estudiantil de Panteras Vortex UP en itch.io.",
    projectUrl: "https://itch.io/jam/game-jam-up-3",
    result: "Entrega oficial de la Game Jam UP 3 (mayo 2024).",
    slug: "bob-game-jam-up-3",
    team: [
      { name: "lolsalas", role: "Autor itch.io", roleEn: "itch.io author" },
    ],
    title: "BOB",
    year: "2024",
  },
  {
    description:
      "Videojuego para Windows de la Game Jam UP 4 (mayo 2025): Jade intenta reconquistar a su ex en una feria mediante un medley de minijuegos. Publicado por «Javi» en itch.io como entrega oficial de la jam.",
    en: {
      description:
        'Windows game from Game Jam UP 4 (May 2025): Jade tries to win back an ex at a fair through a medley of minigames. Published by "Javi" on itch.io as an official jam entry.',
      metaDescription:
        "Fair Game: fairground minigames from Game Jam UP 4 (2025) at UP Guadalajara; a Windows download on itch.io and a Panteras Vortex UP entry.",
      result: "Official Game Jam UP 4 entry (May 2025).",
      title: "Fair Game",
    },
    media: [],
    metaDescription:
      "Fair Game: minijuegos en feria de la Game Jam UP 4 (2025) en UP Guadalajara; descarga Windows en itch.io, entrega de Panteras Vortex UP.",
    projectUrl: "https://ariastroki2.itch.io/fair-game",
    result: "Entrega oficial de la Game Jam UP 4 (mayo 2025).",
    slug: "fair-game-game-jam-up-4",
    team: [{ name: "Javi", role: "Autor itch.io", roleEn: "itch.io author" }],
    title: "Fair Game",
    year: "2025",
  },
  {
    description:
      "FPS ambientado en el Mictlán, entregado en la Game Jam UP 4 por chaiii22. En la ficha de la jam figuran integrantes Gianlucca, Isai y Juan Pablo (primeros nombres sin apellidos en fuente pública).",
    en: {
      description:
        "FPS set in Mictlán, submitted to Game Jam UP 4 by chaiii22. The jam page lists team members Gianlucca, Isai and Juan Pablo (first names only; public sources give no surnames).",
      metaDescription:
        "Retorno del Mictlán: FPS from Game Jam UP 4 (2025) at UP Guadalajara; a Panteras Vortex student project set in Mictlán, published on itch.io.",
      result: "Official Game Jam UP 4 entry (May 2025).",
      title: "Retorno del Mictlán",
    },
    media: [],
    metaDescription:
      "Retorno del Mictlán: FPS de Game Jam UP 4 (2025) en UP Guadalajara; proyecto estudiantil Panteras Vortex con temática de Mictlán en itch.io.",
    projectUrl: "https://itch.io/jam/game-jam-up-4",
    result: "Entrega oficial de la Game Jam UP 4 (mayo 2025).",
    slug: "retorno-del-mictlan-game-jam-up-4",
    team: [
      { name: "chaiii22", role: "Autor itch.io", roleEn: "itch.io author" },
      {
        name: "Gianlucca",
        role: "Integrante (jam)",
        roleEn: "Team member (jam)",
      },
      { name: "Isai", role: "Integrante (jam)", roleEn: "Team member (jam)" },
      {
        name: "Juan Pablo",
        role: "Integrante (jam)",
        roleEn: "Team member (jam)",
      },
    ],
    title: "Retorno del Mictlán",
    year: "2025",
  },
  {
    description:
      "Second_Leaf (visual novel, Santin399) y Larry's Limbo (acción, Narumimin) completaron las cuatro entregas de la Game Jam UP 4 en mayo de 2025, todas bajo el paraguas de Panteras Vortex UP.",
    en: {
      description:
        "Second_Leaf (visual novel, Santin399) and Larry's Limbo (action, Narumimin) completed the four Game Jam UP 4 entries in May 2025, all under the Panteras Vortex UP umbrella.",
      metaDescription:
        "Second_Leaf and Larry's Limbo at Game Jam UP 4 (2025): a visual novel and an action game by UP students, published on itch.io through Panteras Vortex.",
      metaTitle: "Second_Leaf and Larry's Limbo",
      result: "Two official Game Jam UP 4 entries (May 2025).",
      title: "Second_Leaf / Larry's Limbo",
    },
    media: [],
    metaDescription:
      "Second_Leaf y Larry's Limbo en Game Jam UP 4 (2025): visual novel y acción de estudiantes UP en itch.io vía Panteras Vortex.",
    metaTitle: "Second_Leaf y Larry's Limbo",
    projectUrl: "https://itch.io/jam/game-jam-up-4",
    result: "Dos entregas oficiales de la Game Jam UP 4 (mayo 2025).",
    slug: "second-leaf-larrys-limbo-game-jam-up-4",
    team: [
      {
        name: "Santin399",
        role: "Autor Second_Leaf",
        roleEn: "Second_Leaf author",
      },
      {
        name: "Narumimin",
        role: "Autor Larry's Limbo",
        roleEn: "Larry's Limbo author",
      },
    ],
    title: "Second_Leaf / Larry's Limbo",
    year: "2025",
  },
  {
    cover: {
      alt: "Sesión de producción digital con equipo de Halberd Studios y estudiantes UP.",
      src: "/proyectos/covers/halberd-studios-colaboracion-up.jpg",
    },
    description:
      "La UP Guadalajara formalizó colaboración con Halberd Studios para proyectos que integran comunicación, ingeniería, animación y programación. Estudiantes destacados participan en producción digital real; el estudio desarrolla títulos como Nine Years of Shadows y Mariachi Legends.",
    en: {
      coverAlt:
        "Digital production session with the Halberd Studios team and UP students.",
      description:
        "UP Guadalajara signed a formal collaboration with Halberd Studios for projects that combine communication, engineering, animation and programming. Outstanding students take part in real digital production; the studio develops titles such as Nine Years of Shadows and Mariachi Legends.",
      metaDescription:
        "UP Guadalajara and Halberd Studios alliance: engineering students in video games and animation on professional projects such as Mariachi Legends.",
      result:
        "Formal academic collaboration between UP Guadalajara and Halberd Studios.",
      title: "Academic collaboration with Halberd Studios",
    },
    media: [],
    metaDescription:
      "Alianza UP Guadalajara y Halberd Studios: estudiantes de ingeniería en videojuegos y animación con proyectos profesionales como Mariachi Legends.",
    projectUrl:
      "https://www.up.edu.mx/noticias/innovacion-y-emprendimiento/universidad-panamericana-y-halberd-studios-intercambio-de-talento-y-aprendizaje/",
    result:
      "Colaboración académica formalizada entre UP Guadalajara y Halberd Studios.",
    slug: "halberd-studios-colaboracion-up",
    team: [
      {
        name: "Raúl Bonillas",
        role: "Profesor vinculado (UP)",
        roleEn: "UP liaison professor",
      },
    ],
    title: "Colaboración académica con Halberd Studios",
    year: "2026",
  },
];

const inLocale = (entry: ProjectEntry, locale: Locale): Project => {
  const project: Project = {
    cover: entry.cover,
    description: entry.description,
    githubUrl: entry.githubUrl,
    media: entry.media,
    metaDescription: entry.metaDescription,
    metaTitle: entry.metaTitle,
    projectUrl: entry.projectUrl,
    result: entry.result,
    slug: entry.slug,
    team: entry.team.map((person) => ({
      name: person.name,
      role: person.role,
    })),
    title: entry.title,
    year: entry.year,
  };
  if (locale === "es") {
    return project;
  }
  return {
    ...project,
    cover: entry.cover && {
      alt: entry.en.coverAlt ?? entry.cover.alt,
      src: entry.cover.src,
    },
    description: entry.en.description,
    metaDescription: entry.en.metaDescription,
    metaTitle: entry.en.metaTitle,
    result: entry.en.result,
    team: entry.team.map((person) => ({
      name: person.name,
      role: person.roleEn,
    })),
    title: entry.en.title,
  };
};

export const projectSlugs = projectEntries.map((entry) => entry.slug);

export const getProject = (
  slug: string,
  locale: Locale
): Project | undefined => {
  const entry = projectEntries.find((item) => item.slug === slug);
  return entry ? inLocale(entry, locale) : undefined;
};

export const getProjectsByYear = (locale: Locale): Project[] =>
  projectEntries
    .map((entry) => inLocale(entry, locale))
    .toSorted((left, right) => Number(right.year) - Number(left.year));
