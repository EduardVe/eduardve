import Navbar from "@/components/Navbar";
import ProjectCard, { type ProjectCardProps } from "@/components/ProjectCarousel";
import { assetPath } from "@/lib/assets";

const TECHNOLOGIES = [
  {
    name: "Javascript",
    icon: "/img_0003.png",
    alt: "Javascript",
    description:
      "Esencial para desarrollo web, usado tanto en el frontend para crear sitios interactivos, como en el backend para construir aplicaciones escalables y eficientes.",
    extraMargin: false,
  },
  {
    name: "Java",
    icon: "/img_0004.svg",
    alt: "Java",
    description:
      "Robusto y versátil utilizado en aplicaciones empresariales, sistemas grandes y plataformas móviles. Ofrece Fiabilidad y escalabilidad, ideal para proyectos que necesitan seguridad y rendimiento.",
    extraMargin: true,
  },
  {
    name: "SQL",
    icon: "/img_0005.png",
    alt: "SQL",
    description:
      "Gestiona bases de datos. Almacenando, organizando y consultando grandes volúmenes de información de manera eficiente, Ayuda a las empresas a tomar decisiones basadas en datos.",
    extraMargin: false,
  },
];

const PROJECTS: ProjectCardProps[] = [
  {
    title: "Landing Page",
    slides: [
      {
        src: "/landingpage1.png",
        alt: "Landing Page - Vista principal",
        maxHeight: "12em",
      },
      {
        src: "/landingpage2.png",
        alt: "Landing Page - Sección de contenido",
        maxHeight: "12em",
      },
    ],
    description:
      "Sitio web capaz de atraer a nuevos clientes y que cuenta con un buen diseño y estilo minimalista.",
    technologies: ["HTML5", "Tailwind CSS", "JavaScript", "Diseño Responsivo"],
  },
  {
    title: "Dynamic Vision",
    slides: [
      {
        src: "/system1.png",
        alt: "Dynamic Vision - Vista 1",
        maxHeight: "12em",
      },
      {
        src: "/system2.png",
        alt: "Dynamic Vision - Vista 2",
        maxHeight: "12em",
      },
      {
        src: "/system3.png",
        alt: "Dynamic Vision - Vista 3",
        maxHeight: "12em",
      },
    ],
    description:
      "Sistema RIS/HIS PACS que permite la gestión de pacientes, citas y agendas médicas, con el fin de optimizar las operaciones diarias de centros medicos",
    technologies: ["Angular", "Java", "Spring Boot", "SQL"],
  },
  {
    title: "Agmen Security Supply Chain",
    slides: [
      { src: "/agmen.webp", alt: "Agmen Security Supply Chain - Vista principal" },
      {
        src: "/Fbw91oEH4cK4r4LN.png",
        alt: "Agmen Security Supply Chain - Estadísticas",
        maxHeight: "12em",
      },
    ],
    description:
      "Sistema de Planificación de Recursos Empresariales (ERP) para empresa de seguridad, construido utilizando Angular y Angular Material. La aplicación fue diseñada para optimizar la gestión de la empresa, abarcando desde la administración de nómina hasta el seguimiento detallado de estadísticas de procesos internos.",
    technologies: ["Angular", "Angular Material", "TypeScript", "SQL"],
  },
  {
    title: "Backoffice Digital",
    slides: [
      {
        src: "/dashboard.webp",
        alt: "Backoffice Digital - Dashboard",
        maxHeight: "12em",
      },
      {
        src: "/backoffice.png",
        alt: "Backoffice Digital - Panel",
        maxHeight: "12em",
      },
    ],
    description:
      "La arquitectura de la aplicación se basó en un frontend ágil y dinámico construido con Angular, que permitió crear una interfaz de usuario intuitiva y de alto rendimiento. Por otro lado, Spring Boot se utilizó para desarrollar un backend seguro y eficiente. El objetivo principal fue optimizar y automatizar los procesos internos de la institución, mejorando la eficiencia operativa y reduciendo los tiempos de respuesta.",
    technologies: ["Angular", "Spring Boot", "Java", "SQL"],
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="bg-stone-50 text-black py-20 mt-10" id="start" tabIndex={0}>
        <div className="container mx-auto text-center mt-8">
          <div className="flex flex-col md:flex-row justify-items-right gap-8 mb-8 text-stone-950">
            <div className="md:w-1/2 justify-items-center">
              <div className="mobile_display md:w-1/2 justify-items-stretch">
                <div className="bg-stone-50 rounded-full shadow-lg overflow-hidden w-60 h-60 mx-auto">
                  <img
                    src={assetPath("/img_0002.png")}
                    alt="Eduard Delgado"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="relative responsive_display sm:w-1 md:w-1/4 md:left-1/3 lg:w-1/12 top-1/4 left-1/4 top-1/7 transform -translate-x-1/1 -translate-y-1/9">
                <img src={assetPath("/img_0001.png")} alt="Decoración de comillas" />
              </div>

              <h1 className="text-4xl font-bold mt-4 mb-4 p-1">
                <span className="text-sky-500">Eduard Delgado</span>
                <br />
                Full Stack Developer
              </h1>
              <p className="text-center max-w-90 p-1">
                Me dedico a crear soluciones que potencien el crecimiento y la eficiencia de mis clientes. Busco superar expectativas a través de la innovación y mi compromiso personal, entregando código limpio y escalable que impulsa el éxito.
              </p>

              <a
                href="https://github.com/EduardVe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-stone-50 text-blue-700 font-bold py-3 px-6 rounded-full hover:bg-sky-50 cursor-pointer"
                aria-label="Perfil de GitHub de Eduard Delgado"
              >
                <img width={60} src={assetPath("/github.svg")} alt="GitHub" />
              </a>
            </div>

            <div className="responsive_display md:w-1/2 justify-items-stretch">
              <div className="bg-stone-50 rounded-full shadow-lg overflow-hidden w-96 h-96 mx-auto">
                <img
                  src={assetPath("/img_0002.png")}
                  alt="Eduard Delgado"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bottom-0 md:-bottom-50 w-full responsive_curve">
          <svg className="w-full h-full" viewBox="0 0 1440 320">
            <path
              fill="#162556"
              d="M0,256L80,245.3C160,235,320,213,480,208C640,203,800,213,960,213.3C1120,213,1280,203,1360,197.3L1440,192V320H0Z"
            />
          </svg>
        </div>
      </section>

      <section className="bg-blue-950">
        <div className="container mx-auto text-left -mt-24 p-2">
          <h2 className="text-3xl font-bold mt-4 ml-4 mb-8 p-1">
            <span className="text-white">Tecnologías</span>
          </h2>
          <div className="flex flex-col md:flex-row justify-items-right gap-8 text-stone-950 mb-10">
            {TECHNOLOGIES.map((tech) => (
              <div
                key={tech.name}
                className={`md:w-1/2 justify-items-left m-4 ${tech.extraMargin ? "mt-1/12" : ""}`}
              >
                <div className="w-10 h-10 flex items-center justify-start">
                  <img
                    className="img_resource_size"
                    src={assetPath(tech.icon)}
                    alt={tech.alt}
                  />
                </div>
                <h3 className="text-4xl font-bold mt-4 mb-4">
                  <span className="text-sky-500">{tech.name}</span>
                </h3>
                <p className="text-left max-w-90 text-white p-1">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bottom-0 md:-bottom-50 w-full responsive_curve">
          <svg className="w-full h-full" viewBox="0 0 1440 320">
            <path
              fill="#fafaf9"
              d="M0,256L80,245.3C160,235,320,213,480,208C640,203,800,213,960,213.3C1120,213,1280,203,1360,197.3L1440,192V320H0Z"
            />
          </svg>
        </div>
      </section>

      <section
        id="projects"
        className="container bg-stone-50 -mt-3 mx-auto py-12 px-4"
        tabIndex={0}
      >
        <h2 className="text-3xl font-bold mt-4 ml-4 mb-8 p-1 text-center">
          <span className="text-sky-500">Proyectos</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
    </>
  );
}
