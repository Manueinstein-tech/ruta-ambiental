
{
/* ===================== CONTENIDO (edítalo aquí) ===================== */
const CAMPOS = [
 {id:"fisc", nombre:"Fiscalización ambiental", corto:"Fiscalización", color:"#0f4c4a", icon:"fisc", x:110, y:0,
  hace:"Supervisa que empresas y proyectos cumplan sus compromisos ambientales y la normativa: visita instalaciones, toma muestras y revisa informes.",
  donde:"OEFA y las áreas de fiscalización de gobiernos regionales y municipalidades.",
  cursos:["Legislación ambiental","Monitoreo ambiental","Gestión ambiental"],
  persona:null, preguntas:["Cómo es una supervisión de campo","Cómo entró al OEFA o a un PEU","Qué cursos usa cada semana"],
  mision:[
   {q:"En una supervisión ves que una planta descarga un efluente turbio al río. ¿Qué haces primero?",
    o:["Registro la evidencia: fotos, coordenadas, muestras con cadena de custodia y un acta","Ordeno cerrar la planta en ese momento","Le pido al gerente que limpie el río","Lo publico en redes para alertar"],c:0,
    e:"La fiscalización se basa en evidencia técnica bien documentada. Las medidas contra la empresa se dictan después, siguiendo el procedimiento."},
   {q:"¿Con qué comparas el resultado del efluente que sale de la planta?",
    o:["Con el color del agua del río","Con los límites máximos permisibles (LMP) de su sector","Con el promedio de otras empresas","Con la opinión de los vecinos"],c:1,
    e:"Los LMP se aplican a lo que sale por la descarga. Los estándares de calidad ambiental (ECA) se aplican al río que la recibe."}]},
 {id:"agua", nombre:"Agua y saneamiento", corto:"Agua", color:"#1d8a82", icon:"agua", x:245, y:0,
  hace:"Controla la calidad del agua potable, opera plantas de tratamiento de agua residual y planifica el uso del agua en la cuenca.",
  donde:"Empresas prestadoras de saneamiento (como SEDAM Huancayo), Sunass, la Autoridad Nacional del Agua y plantas de tratamiento.",
  cursos:["Tratamiento de aguas","Hidrología","Química ambiental"],
  persona:null, preguntas:["Qué controla en una planta de tratamiento","Qué análisis hace a diario","Cómo consiguió su primera práctica"],
  mision:[
   {q:"Un análisis de agua potable detecta coliformes termotolerantes. ¿Qué indica?",
    o:["Exceso de cloro","Agua dura","Posible contaminación fecal: hay que revisar la desinfección","Nada, es normal"],c:2,
    e:"Los coliformes termotolerantes indican contaminación de origen fecal. El agua para consumo no debe tenerlos."},
   {q:"¿Qué entidad regula y supervisa los servicios de agua potable y saneamiento en el Perú?",
    o:["Sunass","SENAMHI","INGEMMET","OEFA"],c:0,
    e:"Sunass es el regulador de los servicios de saneamiento que brindan las empresas prestadoras."}]},
 {id:"mina", nombre:"Minería y energía", corto:"Minería", color:"#7a5a2e", icon:"mina", x:380, y:0,
  hace:"Gestiona los impactos de operaciones mineras y energéticas: monitoreo de agua y aire, manejo de relaves y planes de cierre.",
  donde:"Áreas de medio ambiente de empresas mineras y de energía, y sus contratistas.",
  cursos:["Evaluación de impacto ambiental","Remediación de suelos","Seguridad y salud ocupacional"],
  persona:null, preguntas:["Cómo es un día en una unidad minera","Qué monitorea y cada cuánto","Qué le pide la empresa a un practicante"],
  mision:[
   {q:"El drenaje ácido de mina se reconoce porque…",
    o:["Tiene pH muy alto y nada de metales","Tiene pH bajo y metales disueltos","Es agua destilada","Solo arrastra arena"],c:1,
    e:"Cuando los minerales con sulfuros se oxidan, el agua se vuelve ácida y disuelve metales."},
   {q:"¿Qué es una buena práctica para manejar ese drenaje?",
    o:["Diluirlo en el río","Dejarlo evaporar al aire libre","Captarlo y tratarlo, por ejemplo neutralizándolo, antes de descargar","Taparlo con tierra"],c:2,
    e:"El drenaje se capta y se trata para que la descarga cumpla los límites permitidos."}]},
 {id:"obra", nombre:"Obras y seguridad (SSOMA)", corto:"Obras", color:"#a3622a", icon:"obra", x:515, y:0,
  hace:"Cuida la seguridad, la salud ocupacional y el ambiente en obras y operaciones: identifica peligros, controla residuos y polvo y verifica que se cumplan los planes de manejo.",
  donde:"Contratistas de construcción, obras públicas, plantas de beneficio y empresas de servicios industriales.",
  cursos:["Seguridad y salud ocupacional","Gestión de residuos","Sistemas integrados de gestión"],
  persona:null, preguntas:["Qué revisa al iniciar una jornada","Cómo se maneja un incidente","Qué certificaciones le pidieron"],
  mision:[
   {q:"Al empezar una excavación en la obra, ¿qué documento revisas con la cuadrilla?",
    o:["La planilla de pagos","El IPERC: la identificación de peligros, la evaluación de riesgos y sus controles","El cronograma de compras","El plano de acabados"],c:1,
    e:"El IPERC lista los peligros de cada tarea y los controles que se aplican antes de trabajar. Se revisa con el equipo y se actualiza cuando la tarea cambia."},
   {q:"En la obra se acumulan restos de pintura, aceites y trapos con solvente. ¿Cómo se manejan?",
    o:["Se mezclan con el desmonte","Se queman en la obra","Se separan como residuos peligrosos y se entregan a una empresa operadora autorizada","Se dejan en el contenedor municipal"],c:2,
    e:"Los residuos peligrosos se segregan, se almacenan aparte y los recoge una empresa operadora registrada, que los registra en un manifiesto."}]},
 {id:"eia", nombre:"Consultoría y EIA", corto:"Consultoría", color:"#3c5a8a", icon:"eia", x:650, y:0,
  hace:"Elabora estudios de impacto ambiental e instrumentos de gestión para que un proyecto obtenga su certificación ambiental.",
  donde:"Consultoras ambientales inscritas en el registro del SENACE, y entidades del Estado que evalúan estudios.",
  cursos:["Evaluación de impacto ambiental","Ecología","Sistemas de información geográfica"],
  persona:null, preguntas:["Cómo se arma una línea base","Qué software usa","Cuánto trabajo de campo y de oficina tiene"],
  mision:[
   {q:"¿Cuándo se elabora un estudio de impacto ambiental (EIA)?",
    o:["Antes de ejecutar el proyecto, para obtener la certificación ambiental","Después de construir la obra","Solo si hay denuncias","Nunca es obligatorio"],c:0,
    e:"El EIA se aprueba antes de ejecutar el proyecto: así se previenen impactos en lugar de remediarlos."},
   {q:"La línea base de un EIA describe…",
    o:["El presupuesto del proyecto","El estado del ambiente antes del proyecto: agua, aire, suelo, flora, fauna y población","El diseño de la planta","El plan de ventas"],c:1,
    e:"La línea base es la foto del lugar antes del proyecto. Con ella se miden después los cambios."}]},
 {id:"muni", nombre:"Gestión municipal y residuos", corto:"Residuos", color:"#5b7f2a", icon:"muni", x:785, y:0,
  hace:"Diseña planes de residuos sólidos, programas de segregación y reciclaje, áreas verdes y educación ambiental para la ciudad.",
  donde:"Municipalidades distritales y provinciales, y gobiernos regionales.",
  cursos:["Gestión de residuos sólidos","Educación ambiental","Gestión ambiental"],
  persona:null, preguntas:["Qué problemas resuelve en la ciudad","Cómo trabaja con la población","Qué proyecto le gustó más"],
  mision:[
   {q:"En la jerarquía de manejo de residuos, ¿qué va primero?",
    o:["Llevarlo al relleno sanitario","Quemarlo","Prevenir y reducir lo que se genera","Enterrarlo en un terreno"],c:2,
    e:"Lo mejor es no generar el residuo. Luego vienen reusar, reciclar y valorizar; el relleno es el último paso."},
   {q:"Un mercado genera mucho residuo orgánico. ¿Qué propones?",
    o:["Separarlo en la fuente y compostarlo","Mezclarlo con todo lo demás","Quemarlo cada noche","Echarlo al río"],c:0,
    e:"Separado en la fuente, lo orgánico se convierte en compost y deja de ocupar espacio en el relleno."}]},
 {id:"inv", nombre:"Investigación y laboratorio", corto:"Investigación", color:"#6a3c8a", icon:"inv", x:920, y:0,
  hace:"Analiza muestras y estudia la contaminación con datos, estadística y teledetección. Publica artículos y participa en proyectos.",
  donde:"Universidades, laboratorios acreditados ante INACAL e institutos de investigación como el IGP.",
  cursos:["Estadística","Metodología de la investigación","Teledetección"],
  persona:null, preguntas:["Cómo empezó a investigar","Qué semillero o proyecto lo ayudó","Cómo publicó su primer artículo"],
  mision:[
   {q:"Para estudiar la vegetación con imágenes satelitales, el índice NDVI usa las bandas…",
    o:["Azul y verde","Roja e infrarrojo cercano","Térmica","Solo la pancromática"],c:1,
    e:"La vegetación sana refleja mucho infrarrojo cercano y absorbe el rojo. El NDVI compara ambas bandas."},
   {q:"Tienes 120 mediciones de oxígeno disuelto de dos zonas. Antes de elegir la prueba estadística, ¿qué revisas?",
    o:["El color del gráfico","Nada: uso siempre la t de Student","La normalidad de los datos, por ejemplo con Kolmogorov-Smirnov","Borro los valores raros"],c:2,
    e:"Según la normalidad eliges una prueba paramétrica o no paramétrica. Con más de 50 datos se suele usar Kolmogorov-Smirnov."}]},
 {id:"emp", nombre:"Emprendimiento verde", corto:"Emprendimiento", color:"#b3306d", icon:"emp", x:1070, y:0,
  hace:"Crea negocios de economía circular, reciclaje, energía solar o consultoría propia, que resuelven un problema ambiental y generan ingresos.",
  donde:"Empresa propia, startups, ONG y programas de incubación.",
  cursos:["Formulación de proyectos","Economía ambiental","Innovación"],
  persona:null, preguntas:["De dónde salió su idea","Cómo consiguió financiamiento","Qué le diría a quien quiere emprender"],
  mision:[
   {q:"¿Qué es la simbiosis industrial?",
    o:["Fusionar dos empresas","Que el residuo de una empresa sea materia prima de otra","Compartir oficinas","Vender más barato"],c:1,
    e:"En la simbiosis industrial, lo que una empresa desecha otra lo usa como insumo: menos residuo y menos costo."},
   {q:"¿Qué programa público peruano financia proyectos de ciencia, tecnología e innovación?",
    o:["Prociencia (CONCYTEC)","SUNAT","RENIEC","Indecopi"],c:0,
    e:"Prociencia es el programa de CONCYTEC que lanza concursos para financiar investigación e innovación."}]}
];
/* Para agregar a un egresado real, cambia persona:null por:
   persona:{nombre:"Nombre Apellido", cargo:"Especialista ambiental", lugar:"Institución", promocion:"2019",
            cita:"Frase corta en sus palabras", foto:"fotos/nombre.jpg", video:"https://enlace-al-video"}
   La foto va en la carpeta fotos/ del repositorio. Publícala solo con su consentimiento firmado. */

const OPS = [
 {t:"Extensión universitaria del OEFA", d:"Formación en fiscalización ambiental para estudiantes de últimos ciclos.", et:"final", s:"OEFA", c:"#0f4c4a", url:"https://www.gob.pe/oefa"},
 {t:"Extensión y prácticas en Sunass", d:"Regulación y calidad de los servicios de agua y saneamiento.", et:"final", s:"SUNASS", c:"#1d8a82", url:"https://www.gob.pe/sunass"},
 {t:"Prácticas en la Autoridad Nacional del Agua", d:"Gestión de recursos hídricos y cuencas, como la del Mantaro.", et:"media", s:"ANA", c:"#2a6f9a", url:"https://www.gob.pe/ana"},
 {t:"Convocatorias del Ministerio del Ambiente", d:"Prácticas, voluntariados y concursos ambientales.", et:"todos", s:"MINAM", c:"#5b7f2a", url:"https://www.gob.pe/minam"},
 {t:"Prácticas en el SENACE", d:"Evaluación de estudios de impacto ambiental de grandes proyectos.", et:"final", s:"SENACE", c:"#3c5a8a", url:"https://www.gob.pe/senace"},
 {t:"Concursos de Prociencia", d:"Fondos para tesis, investigación e innovación, ideales para semilleros.", et:"media", s:"PRO", c:"#6a3c8a", url:"https://prociencia.gob.pe"}
];
const ETAPAS=[["todas","Todas"],["escolar","Si eres escolar"],["inicial","1.º a 4.º ciclo"],["media","5.º a 7.º ciclo"],["final","8.º a 10.º ciclo"]];
const BRECHAS=[["Oportunidades profesionales",-0.95],["Investigación e innovación",-0.62],["Acompañamiento",-0.48],["Formación y recursos",-0.40],["Desarrollo de competencias",-0.25]];
const NIVELES=[["Explorador",0],["Aprendiz",80],["Investigador",200],["Profesional",340]];
const INSIGNIAS=[
 {n:"Primer paso", d:"Visita tu primera estación.", c:"#1d8a82", ok:s=>s.vis.length>=1},
 {n:"Cartógrafo", d:"Visita las ocho estaciones.", c:"#3c5a8a", ok:s=>s.vis.length>=CAMPOS.length},
 {n:"Fiscalizador", d:"Misión de fiscalización sin errores.", c:"#0f4c4a", ok:s=>s.mis.fisc===2},
 {n:"Guardián del agua", d:"Misión de agua sin errores.", c:"#2a8f88", ok:s=>s.mis.agua===2},
 {n:"Analista de campo", d:"Completa cinco misiones.", c:"#6a3c8a", ok:s=>Object.keys(s.mis).length>=5},
 {n:"Cazador de oportunidades", d:"Abre tres portales de oportunidades.", c:"#b3306d", ok:s=>s.ops.length>=3},
 {n:"Ruta completa", d:"Las ocho misiones sin errores.", c:"#e7aa22", ok:s=>CAMPOS.every(c=>s.mis[c.id]===2)}
];
/* ===================== fin del contenido ===================== */

document.addEventListener("error",e=>{if(e.target.classList?.contains("foto"))e.target.remove();},true);
document.addEventListener("load",e=>{if(e.target.classList?.contains("foto"))e.target.classList.add("ok");},true);

const ETAPAS_C=[
 ["Bases de la ingeniería","1.º y 2.º ciclo","Matemática, física, química y biología. En Introducción a la Ingeniería Ambiental conoces los problemas ambientales y el rol del ingeniero."],
 ["Ciencias del ambiente","3.º a 5.º ciclo","Ecología, química ambiental, hidrología, microbiología y estadística: entiendes cómo funciona el ambiente y cómo medirlo."],
 ["Especialidad","6.º a 8.º ciclo","Tratamiento de aguas, gestión de residuos, evaluación de impacto ambiental, sistemas de información geográfica y legislación ambiental."],
 ["Práctica e investigación","9.º y 10.º ciclo","Prácticas preprofesionales, programas de extensión (PEU), proyectos y tu tesis o trabajo de investigación para obtener el bachiller y el título."]
];
const CASOS=[
 {n:"Michelle Mollehuara", rol:"Licenciada en Ingeniería Ambiental, Universidad Continental", logro:"Beca completa Erasmus+ de la Comisión Europea para estudiar una maestría en ciencias del suelo (Soil Science) en Europa", c:"#1d8a82",
  fuente:"Gestión, 26 de diciembre de 2023", url:"https://gestion.pe/publirreportaje/universidad-continental-celebra-importantes-reconocimientos-a-sus-estudiantes-noticia/",
  campo:"inv", leccion:"La investigación y un buen rendimiento abren puertas a becas de posgrado en el extranjero."},
 {n:"Maricielo Milagros Rojas Piñas", rol:"Ingeniera Ambiental titulada, Universidad Continental", logro:"Se tituló en 2024 con un trabajo de suficiencia profesional sobre su experiencia como analista de medio ambiente", c:"#3c5a8a",
  fuente:"Repositorio Institucional Continental, 2024", url:"https://repositorio.continental.edu.pe/bitstream/20.500.12394/16242/3/IV_FIN_107_TSP_Rojas_Pi%c3%b1as_2024.pdf",
  campo:"muni", leccion:"La experiencia laboral como analista ambiental también es un camino para obtener el título profesional."},
 {n:"Olga Huari Huamán", rol:"Ingeniera ambiental, Universidad Continental", logro:"Medalla de oro en KIWIE 2026 (Corea del Sur) con un robot autónomo que limpia establos pecuarios, desarrollado con dos ingenieros de Huancayo", c:"#6400c3",
  fuente:"Diario Correo, 7 de septiembre de 2026", url:"https://diariocorreo.pe/edicion/huancayo/robot-creado-en-huancayo-para-limpiar-establos-gana-medalla-de-oro-en-corea-noticia/",
  campo:"emp", leccion:"Un problema del valle, como los residuos orgánicos de los establos, puede convertirse en un invento premiado y en una patente."}
];
const G="https://gestion.pe/economia/management-empleo/ingenieria-ambiental-sectores-que-impulsan-sueldos-de-profesionales-verdes-hasta-s-12500-noticia/";
const R="https://repositorio.continental.edu.pe/";
const PEC="https://ponteencarrera.minedu.gob.pe/pec-portal-web/Inicio/como-va-el-empleo";
const SUELDOS=[
 {n:"Primer empleo",d:"Jóvenes de 18 a 29 años en planilla (Ponte en Carrera, familia Ecología y Medio Ambiente)",min:1000,max:2800,txt:"Promedio S/ 1,840",f:1},
 {n:"Junior o recién egresado",d:"Según el tamaño de la organización",min:2100,max:4500,txt:"S/ 2,100 a 4,500",f:2},
 {n:"Intermedio (3 a 5 años)",d:"Consultoras privadas y laboratorios acreditados",min:3500,max:8000,txt:"S/ 3,500 a 8,000",f:2},
 {n:"Especialista en el Estado",d:"Ej.: Especialista ambiental del OEFA, contrato CAS 2026 (título y colegiatura)",min:8000,max:8000,txt:"S/ 8,000",f:3},
 {n:"Especialista o jefatura",d:"Sectores clave o Estado con alta responsabilidad",min:6500,max:11000,txt:"S/ 6,500 a 11,000",f:2},
 {n:"Senior o gerencia",d:"Minería, energía o banca (gerencias de sostenibilidad)",min:12500,max:null,txt:"Más de S/ 12,500",f:2}
];
const EXTRA={
 fisc:{emp:["OEFA (oficinas desconcentradas en regiones)","Gobierno Regional Junín","Municipalidades"],sueldo:"Especialista ambiental del OEFA (CAS 2026): S/ 8,000 al mes, con título, colegiatura y experiencia. Ejecutivo de supervisión ambiental: S/ 11,500.",src:"Convocatorias CAS del OEFA 2026",url:"https://www.convocatoriasdetrabajo.com/oportunidad-laboral-cas-139-ejecutivo-supervision-ambiental-oefa-lima-636401.html"},
 agua:{emp:["SEDAM Huancayo","Sunass","Autoridad Nacional del Agua","Plantas de tratamiento de agua"],sueldo:null},
 mina:{emp:["Chinalco Perú (Toromocho, Morococha)","Volcan (Yauli)","UM Yauricocha","Contratistas mineros"],tsp:["Anglo American Quellaveco: especialista de cumplimiento ambiental","contratista de residuos industriales para la Compañía Minera Chungar","tratamiento de agua potable en una unidad minera"],sueldo:"Junior al empezar: S/ 2,100 a 4,500. En gerencias ambientales de minería y energía: más de S/ 12,500.",src:"Gestión, 4 de julio de 2026",url:G},
 eia:{emp:["Consultoras inscritas en el SENACE","Laboratorios acreditados","SENACE"],tsp:["una consultora ambiental de Huancayo","Inspectorate Services Perú: auxiliar de campo en monitoreo ambiental","vigilancia de la calidad del agua en Moquegua"],sueldo:"Con 3 a 5 años de experiencia en consultoras privadas y laboratorios: S/ 3,500 a 8,000.",src:"Gestión, 4 de julio de 2026",url:G},
 muni:{emp:["Municipalidad Provincial de Huancayo","Municipalidades distritales (El Tambo, Chilca)","Gobierno Regional Junín"],tsp:["Municipalidad distrital de Velille (Cusco)","Ministerio de Agricultura: gestión de residuos agrarios"],sueldo:null},
 obra:{emp:["Contratistas de construcción","Obras públicas","Plantas de beneficio minero","Empresas de servicios industriales"],tsp:["asistente SSOMA en una obra pública en Huancayo","medio ambiente en obras de construcción civil","SSOMA en una planta de beneficio minero","riesgos y contingencias en Eulen del Perú"],sueldo:null},
 inv:{tsp:["analista de medio ambiente en la Universidad Continental"],emp:["Universidades","Laboratorios acreditados ante INACAL","IGP (Observatorio de Huancayo)","Programas de Prociencia"],sueldo:null},
 emp:{emp:["Tu propia empresa o consultora","Startups de economía circular","ONG ambientales"],sueldo:null}
};
const KEY="ruta-ambiental-v1",$=i=>document.getElementById(i)||document.createElement("div"),reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=t=>String(t??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
let S={perfil:"",ciclo:"",vis:[],mis:{},ops:[],pts:0};
try{const g=JSON.parse(localStorage.getItem(KEY)||"null");if(g)S=Object.assign(S,g);}catch(e){}
const hot=window.claude?.hot;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} hot?.snapshot?.(()=>({S}));};
const nivel=()=>{let n=NIVELES[0];for(const l of NIVELES)if(S.pts>=l[1])n=l;return n;};
const ganadas=()=>INSIGNIAS.filter(b=>b.ok(S)).map(b=>b.n);

/* ---------- ilustraciones ---------- */
const ICON={
 obra:`<path d="M300 200 V70 H372 M300 70 L270 70 M340 70 V112" stroke="#2d2a24" stroke-width="8" fill="none"/><path d="M300 92 L322 70 M300 118 L322 92 M300 144 L322 118" stroke="#2d2a24" stroke-width="5"/><rect x="330" y="112" width="22" height="18" fill="#c46f2b"/><path d="M222 186a44 44 0 0 1 88 0z" fill="#e7aa22"/><rect x="212" y="184" width="108" height="12" rx="6" fill="#e7aa22"/><path d="M266 144v40" stroke="#fff" stroke-width="6"/>`,
 fisc:`<rect x="230" y="70" width="96" height="124" rx="10" fill="#fff"/><rect x="258" y="60" width="40" height="18" rx="6" fill="#e7aa22"/><path d="M248 108h60M248 128h60M248 148h40" stroke="#9fb3b0" stroke-width="6" stroke-linecap="round"/><circle cx="318" cy="168" r="30" fill="none" stroke="#10201f" stroke-width="9"/><path d="M340 190l24 24" stroke="#10201f" stroke-width="11" stroke-linecap="round"/>`,
 agua:`<path d="M280 54c34 46 52 74 52 100a52 52 0 0 1-104 0c0-26 18-54 52-100z" fill="#bff0e9"/><path d="M256 156a26 26 0 0 0 26 26" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M190 206c20-10 40 10 60 0s40 10 60 0 40 10 60 0" stroke="#fff" stroke-width="6" fill="none"/>`,
 mina:`<path d="M250 200 L280 70 L310 200 M262 150 h36 M268 120 h24" stroke="#2d2a24" stroke-width="9" fill="none"/><circle cx="280" cy="72" r="14" fill="#e7aa22" stroke="#2d2a24" stroke-width="6"/><rect x="314" y="168" width="64" height="30" rx="5" fill="#c46f2b"/><circle cx="328" cy="204" r="9" fill="#2d2a24"/><circle cx="364" cy="204" r="9" fill="#2d2a24"/><path d="M318 166 l10-14h40l6 14" fill="#7a5a2e"/>`,
 eia:`<path d="M220 80 l50-16 50 16 50-16 v124 l-50 16 -50-16 -50 16z" fill="#fff"/><path d="M270 64v124M320 80v124" stroke="#cfd9e6" stroke-width="5"/><path d="M232 150c30-30 60 20 120-30" stroke="#1d8a82" stroke-width="6" fill="none"/><path d="M300 92c0-16 26-16 26 0 0 14-13 30-13 30s-13-16-13-30z" fill="#b3306d"/><circle cx="313" cy="92" r="5" fill="#fff"/>`,
 muni:`<g><rect x="200" y="100" width="54" height="96" rx="8" fill="#e7aa22"/><rect x="194" y="88" width="66" height="14" rx="5" fill="#b8841a"/></g><g><rect x="264" y="100" width="54" height="96" rx="8" fill="#1d8a82"/><rect x="258" y="88" width="66" height="14" rx="5" fill="#0f4c4a"/></g><g><rect x="328" y="100" width="54" height="96" rx="8" fill="#5b7f2a"/><rect x="322" y="88" width="66" height="14" rx="5" fill="#3e5a1b"/></g><path d="M291 128l10 18h-20zM355 132c8 0 12 10 4 16-6-4-12-6-4-16z" fill="#fff"/>`,
 inv:`<path d="M250 200h96M298 200v-24M264 176h68" stroke="#2b2140" stroke-width="10" stroke-linecap="round"/><path d="M286 176 l-16-70 26-8 20 70z" fill="#fff" stroke="#2b2140" stroke-width="6"/><rect x="262" y="84" width="34" height="20" rx="4" transform="rotate(-16 279 94)" fill="#2b2140"/><g transform="translate(330 60) rotate(20)"><rect x="-12" y="-10" width="24" height="20" rx="3" fill="#e7aa22"/><rect x="-52" y="-8" width="34" height="16" fill="#9ec7ff"/><rect x="18" y="-8" width="34" height="16" fill="#9ec7ff"/></g>`,
 emp:`<g transform="skewX(-18)"><rect x="250" y="110" width="120" height="70" rx="6" fill="#26437a"/><path d="M290 110v70M330 110v70M250 133h120M250 156h120" stroke="#7fa6e8" stroke-width="4"/></g><path d="M262 180v24M330 180v24" stroke="#2d2a24" stroke-width="7"/><circle cx="352" cy="70" r="22" fill="#ffd98a"/><path d="M226 206c0-28 18-40 18-40s18 12 18 40" fill="#5b7f2a"/><path d="M244 206v-34" stroke="#3e5a1b" stroke-width="5"/>`
};
function escena(c,h=230){
  return `<span class="artbox" style="aspect-ratio:400/${h}">${dibujo(c,h)}<img class="foto" src="img/${c.foto||c.id}.jpg" alt="" loading="lazy" decoding="async"></span>`;
}
function dibujo(c,h){
  return `<svg class="art" viewBox="0 0 400 ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
   <rect width="400" height="${h}" fill="${c.color}"/>
   <circle cx="70" cy="56" r="26" fill="#ffffff" opacity=".14"/>
   <path d="M0 160 L70 104 L120 130 L190 76 L250 120 L320 86 L400 132 V${h} H0z" fill="#000" opacity=".14"/>
   <path d="M0 190 C80 160 160 190 240 172 S360 160 400 176 V${h} H0z" fill="#000" opacity=".16"/>
   <g transform="translate(-60 ${(h-230)/2})">${ICON[c.icon]}</g></svg>`;
}

/* ---------- mapa ---------- */
function ubicar(){const p=document.querySelector('#valle path.agua');if(!p)return;const L=p.getTotalLength();CAMPOS.forEach(c=>{let lo=0,hi=L;for(let i=0;i<30;i++){const m=(lo+hi)/2;p.getPointAtLength(m).x<c.x?lo=m:hi=m;}c.y=Math.round(p.getPointAtLength(lo).y)-4;});}
function renderMapa(){if(!CAMPOS[0].y)ubicar();
  $("estaciones").innerHTML=CAMPOS.map((c,k)=>{
    const d=S.vis.includes(c.id),ly=k%2?c.y+62:c.y-58;
    return `<g class="st${d?" done":""}" data-id="${c.id}" tabindex="0" role="button" aria-label="${esc(c.nombre)}${d?", visitada":""}">
     <circle class="pulse" cx="${c.x}" cy="${c.y-22}" r="26"/>
     <g class="pin"><path d="M${c.x} ${c.y+6} l-10 -14 h20z" fill="${d?"#e7aa22":c.color}"/>
     <circle class="disc" cx="${c.x}" cy="${c.y-22}" r="22" fill="${d?"#e7aa22":c.color}" stroke="#fff" stroke-width="4"/>
     <text class="n" x="${c.x}" y="${c.y-16}" text-anchor="middle">${d?"✓":k+1}</text></g>
     <text class="lab" x="${c.x}" y="${ly}" text-anchor="${k===0?"start":k===CAMPOS.length-1?"end":"middle"}" dx="${k===0?-30:k===CAMPOS.length-1?30:0}">${esc(c.corto)}</text></g>`;}).join("");
  $("rail").innerHTML=CAMPOS.map((c,k)=>`<button class="mini" type="button" data-ficha="${c.id}">${escena(c,150)}<span><b>${esc(c.nombre)}</b><small>${esc(c.hace)}</small><em>Ver el campo completo</em></span></button>`).join("");
  $("hint").textContent=S.vis.length?`${S.vis.length} de ${CAMPOS.length} estaciones visitadas`:"Toca una estación";
}

/* ---------- navegación con transiciones ---------- */
const VISTAS=[["mapa","Mapa",'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'],
 ["misiones","Misiones",'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'],
 ["oportunidades","Oportunidades",'<rect x="3" y="7" width="18" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2M3 13h18" fill="none" stroke="currentColor" stroke-width="2"/>'],
 ["libreta","Libreta",'<path d="M5 3h12a2 2 0 0 1 2 2v16l-4-2-4 2-4-2-2 1z M9 8h6M9 12h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'],
 ["porque","Por qué",'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6M12 17h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>']];
const SECC={mapa:"explora",misiones:"explora",libreta:"progreso",oportunidades:"oportunidades",porque:"porque"};
function ir(v){const id=SECC[v]||v,el=document.getElementById(id);if(!el){if(id==="progreso"||id==="explora")location.href="ruta.html#"+id;return;}if(id==="progreso")el.open=true;el.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});}
$("ptsBtn").onclick=()=>ir("libreta");
document.getElementById("masBtn")?.addEventListener("click",e=>{const li=e.currentTarget.parentElement,o=!li.classList.contains("abierto");li.classList.toggle("abierto",o);e.currentTarget.setAttribute("aria-expanded",o);});
document.addEventListener("click",e=>{if(!e.target.closest(".mas"))document.querySelectorAll(".mas.abierto").forEach(x=>{x.classList.remove("abierto");x.querySelector("button").setAttribute("aria-expanded","false");});});
document.querySelectorAll(".menu a").forEach(a=>{if(a.getAttribute("href")===(location.pathname.split("/").pop()||"index.html"))a.setAttribute("aria-current","page");});
$("hamb").onclick=()=>{const m=$("menu"),o=!m.classList.contains("abierto");m.classList.toggle("abierto",o);$("hamb").setAttribute("aria-expanded",o);};
$("menu").addEventListener("click",e=>{if(e.target.closest("a")){$("menu").classList.remove("abierto");$("hamb").setAttribute("aria-expanded","false");}});
document.documentElement.style.scrollPaddingTop="76px";
{let hecho=false;const io=new IntersectionObserver(es=>{if(!hecho&&es.some(x=>x.isIntersecting)){hecho=true;animarCifras();}},{threshold:.3});io.observe($("porque"));}

/* ---------- hoja inferior ---------- */
let ultimoFoco=null;
function abrirHoja(html,onReady){
  ultimoFoco=document.activeElement; const sh=$("sheet"); sh.innerHTML=html;
  $("scrim").classList.add("on"); requestAnimationFrame(()=>{sh.classList.add("on");sh.focus({preventScroll:true});});
  document.body.style.overflow="hidden"; onReady?.(sh);
}
function cerrarHoja(){ $("sheet").classList.remove("on"); $("scrim").classList.remove("on"); document.body.style.overflow=""; ultimoFoco?.focus?.({preventScroll:true}); }
$("scrim").onclick=cerrarHoja;
addEventListener("keydown",e=>{if(e.key==="Escape"&&$("sheet").classList.contains("on"))cerrarHoja();});
/* arrastrar para cerrar (móvil) */
{let y0=null;const sh=$("sheet");
 sh.addEventListener("touchstart",e=>{if(sh.scrollTop<=0)y0=e.touches[0].clientY;},{passive:true});
 sh.addEventListener("touchmove",e=>{if(y0===null)return;const dy=e.touches[0].clientY-y0;if(dy>0){sh.style.transition="none";sh.style.transform=`translate(-50%,${dy}px)`;}},{passive:true});
 sh.addEventListener("touchend",e=>{if(y0===null)return;const dy=e.changedTouches[0].clientY-y0;sh.style.transition="";sh.style.transform="";y0=null;if(dy>120)cerrarHoja();});}

/* ---------- ficha ---------- */
function ficha(id){
  const c=CAMPOS.find(x=>x.id===id); if(!c)return;
  const nuevo=!S.vis.includes(id); if(nuevo){S.vis.push(id);save();}
  const p=c.persona,m=S.mis[id];
  const per=p?`<div class="persona real"><div class="av">${p.foto?`<img src="${esc(p.foto)}" alt="">`:esc((p.nombre||"?")[0])}</div><div><b>${esc(p.nombre)}</b><div>${esc(p.cargo)}, ${esc(p.lugar)}</div><div style="color:var(--soft);font-size:14px">Promoción ${esc(p.promocion)}</div><p style="margin:8px 0 0">“${esc(p.cita)}”</p>${p.video?`<p style="margin:8px 0 0"><a href="${esc(p.video)}" target="_blank" rel="noopener">Ver su video</a></p>`:""}</div></div>`
   :`<div class="persona"><div class="av">?</div><div><b>Testimonio por grabar</b><div style="color:var(--soft);font-size:15px">Aquí aparecerá un egresado o profesional real de este campo, con su foto y un video de 2 a 3 minutos.</div><ul>${c.preguntas.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div>`;
  abrirHoja(`<div style="position:relative">${escena(c,210)}<span class="grab"></span><button class="x" type="button" data-close aria-label="Cerrar">×</button></div>
   <div class="sbody"><h2 id="sheetTitle">${esc(c.nombre)}</h2><p>${esc(c.hace)}</p>
   <div class="facts"><div><b>Dónde se trabaja</b>${esc(c.donde)}${EXTRA[c.id]?`<div class="emp">${EXTRA[c.id].emp.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}${EXTRA[c.id]?.tsp?`<p style="margin:10px 0 0"><b style="display:inline">Egresados de la Continental que trabajaron aquí:</b> ${EXTRA[c.id].tsp.map(esc).join("; ")}. <a href="${R}" target="_blank" rel="noopener">Fuente: Repositorio Institucional Continental</a></p>`:""}</div><div><b>Cuánto se gana</b>${EXTRA[c.id]?.sueldo?`${esc(EXTRA[c.id].sueldo)} <a href="${esc(EXTRA[c.id].url)}" target="_blank" rel="noopener">Fuente: ${esc(EXTRA[c.id].src)}</a>`:"Varía según el empleador. Mira la escala general de la carrera."} <a href="sueldos.html" data-ir-sueldos>Ver escala de sueldos</a></div><div><b>Cursos de la carrera que más usas</b><div class="cursos">${c.cursos.map(x=>`<span>${esc(x)}</span>`).join("")}</div></div></div>
   ${per}<div class="cta"><a class="btn gold" href="https://ucontinental.edu.pe/admision/" target="_blank" rel="noopener">Quiero estudiar esto</a><button class="btn ghost" type="button" data-close>Seguir explorando</button></div></div>`);
  renderAll();
}
document.addEventListener("click",e=>{
  if(e.target.closest("[data-ir-sueldos]")){e.preventDefault();cerrarHoja();location.href="sueldos.html";return;}
  if(e.target.closest("[data-close]")){cerrarHoja();return;}
  const ms=e.target.closest("[data-mision]"); if(ms){mision(ms.dataset.mision);return;}
  const st=e.target.closest(".st,[data-ficha]"); if(st)ficha(st.dataset.id||st.dataset.ficha);
});
$("estaciones").addEventListener("keydown",e=>{const g=e.target.closest(".st");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();ficha(g.dataset.id);}});

$("empezar").onclick=()=>{const sig=CAMPOS.find(c=>!S.vis.includes(c.id))||CAMPOS[0];ficha(sig.id);};

/* ---------- misiones ---------- */
let M=null;
function mision(id){
  const c=CAMPOS.find(x=>x.id===id); M={c,i:0,ok:0};
  if(!$("sheet").classList.contains("on"))abrirHoja("",()=>{}); pintarQ();
}
function pintarQ(){
  const {c,i}=M,q=c.mision[i],L="ABCD";
  $("sheet").innerHTML=`<div class="qtop"><div class="dots">${c.mision.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div><button class="xq" type="button" data-close aria-label="Salir de la misión">×</button></div>
   <div class="qbody"><p style="margin:0;color:var(--soft);font-weight:700">${esc(c.nombre)} · pregunta ${i+1} de ${c.mision.length}</p><h2 id="sheetTitle">${esc(q.q)}</h2>
   <div class="opts" id="opts">${q.o.map((o,k)=>`<button type="button" data-k="${k}" data-l="${L[k]}">${esc(o)}</button>`).join("")}</div><div id="fbx"></div></div>`;
  $("sheet").scrollTop=0;
}
$("sheet").addEventListener("click",e=>{
  const b=e.target.closest("#opts button");
  if(b&&!b.disabled){
    const q=M.c.mision[M.i],k=+b.dataset.k,ok=k===q.c;
    $("opts").querySelectorAll("button").forEach(x=>{x.disabled=true;if(+x.dataset.k===q.c)x.classList.add("ok");});
    if(!ok)b.classList.add("bad"); else {M.ok++;flotar("+20",b);}
    try{navigator.vibrate?.(ok?20:[30,40,30]);}catch(_){}
    $("fbx").innerHTML=`<p class="fb"><b>${ok?"¡Correcto!":"No era esa."}</b> ${esc(q.e)}</p><button class="btn gold" type="button" id="sig">${M.i<M.c.mision.length-1?"Siguiente pregunta":"Ver resultado"}</button>`;
    $("sig").focus({preventScroll:true}); $("sig").scrollIntoView({block:"nearest",behavior:reduce?"auto":"smooth"});
    return;
  }
  if(e.target.closest("#sig")){
    if(M.i<M.c.mision.length-1){M.i++;pintarQ();return;}
    const id=M.c.id,prev=S.mis[id]??-1,antes=ganadas();
    let gan=0; if(M.ok>Math.max(prev,0)){gan=(M.ok-Math.max(prev,0))*20+(M.ok===2?10:0);}
    if(M.ok>prev)S.mis[id]=M.ok; if(gan)sumar(gan,false); save(); revisarInsignias(antes);
    const perfecta=M.ok===2; if(perfecta)confeti();
    $("sheet").innerHTML=`<div style="position:relative">${escena(M.c,170)}<button class="x" type="button" data-close aria-label="Cerrar">×</button></div>
     <div class="result"><b class="big">${M.ok} / 2</b><h2 id="sheetTitle">${perfecta?"Misión perfecta":M.ok?"Buen intento":"Vuelve a intentarlo"}</h2>
     <p style="margin:0 auto;color:var(--soft)">${gan?`Ganaste ${gan} puntos.`:prev>=M.ok?"Ya tenías este puntaje; mejora para sumar más.":""}</p>
     <div class="cta" style="justify-content:center"><button class="btn gold" type="button" data-mision="${id}">Repetir</button><button class="btn ghost" type="button" data-sigcampo="${id}">Siguiente estación</button></div></div>`;
    renderAll();
  }
  const sc=e.target.closest("[data-sigcampo]"); if(sc){const k=CAMPOS.findIndex(c=>c.id===sc.dataset.sigcampo);const n=CAMPOS.slice(k+1).concat(CAMPOS.slice(0,k+1)).find(c=>!S.vis.includes(c.id))||CAMPOS[(k+1)%CAMPOS.length];ficha(n.id);}
});
function renderMisiones(){
  const hechas=Object.keys(S.mis).length;
  $("misResumen").textContent=`${hechas} de ${CAMPOS.length} misiones completadas`;
  $("mgrid").innerHTML=CAMPOS.map(c=>{const m=S.mis[c.id];return `<button class="mcard" type="button" data-mision="${c.id}">${escena(c,170)}
   <span class="body"><h3>${esc(c.nombre)}</h3><span class="meta"><span class="tag${m===2?" done":""}">${m===undefined?"Sin jugar":m===2?"Perfecta":m+" de 2"}</span><span class="stars" aria-label="${m??0} de 2 aciertos"><i class="${m>=1?"on":""}"></i><i class="${m>=2?"on":""}"></i></span></span></span></button>`;}).join("");
}

/* ---------- oportunidades ---------- */
let filtro="todas";
function renderOps(){
  $("filtros").innerHTML=ETAPAS.map(e=>`<button type="button" data-f="${e[0]}" aria-pressed="${e[0]===filtro}">${e[1]}</button>`).join("");
  const vis=OPS.map((o,k)=>[o,k]).filter(([o])=>filtro==="todas"||o.et==="todos"||o.et===filtro||(filtro==="escolar"&&o.et==="todos")||(filtro==="inicial"&&o.et==="todos"));
  $("ops").innerHTML=vis.length?vis.map(([o,k],j)=>`<article class="op" style="animation-delay:${j*50}ms"><div class="ic" style="background:${o.c}">${esc(o.s)}</div><div><h3>${esc(o.t)}</h3><p>${esc(o.d)}</p><a href="${esc(o.url)}" target="_blank" rel="noopener" data-op="${k}" class="${S.ops.includes(k)?"vis":""}">${S.ops.includes(k)?"Portal visitado":"Abrir portal"}</a></div></article>`).join("")
   :`<p style="color:var(--soft)">Para esta etapa aún no hay convocatorias. Empieza por las misiones y por conocer cada campo en el mapa.</p>`;
}
$("filtros").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(b){filtro=b.dataset.f;renderOps();}});
$("ops").addEventListener("click",e=>{const a=e.target.closest("[data-op]");if(a&&!S.ops.includes(+a.dataset.op)){const antes=ganadas();S.ops.push(+a.dataset.op);sumar(5);revisarInsignias(antes);renderOps();}});

/* ---------- libreta ---------- */
const medalla=(c,on)=>`<svg class="medal" viewBox="0 0 52 52" aria-hidden="true"><path d="M16 2h8l4 14h-8zM28 2h8l-4 14h-8z" fill="${on?"#b3306d":"#9aa"}"/><circle cx="26" cy="32" r="18" fill="${on?c:"#ccc"}" stroke="#fff" stroke-width="3"/><path d="M26 22l3 6.4 7 .8-5.2 4.8 1.4 7L26 37.6 19.8 41l1.4-7-5.2-4.8 7-.8z" fill="#fff" opacity=".95"/></svg>`;
function renderLibreta(){
  const n=nivel(),i=NIVELES.indexOf(n),sig=NIVELES[i+1],f=sig?(S.pts-n[1])/(sig[1]-n[1]):1;
  $("bigPts").textContent=S.pts; $("bigArc").style.strokeDashoffset=540.4*(1-f);
  $("levels").innerHTML=NIVELES.map(l=>`<li class="${l===n?"on":""}"><span>${l[0]}</span><span>${l[1]} pts</span></li>`).join("");
  $("sellosTxt").textContent=`${S.vis.length} de ${CAMPOS.length} estaciones visitadas`;
  $("sellos").innerHTML=CAMPOS.map(c=>`<div class="sello${S.vis.includes(c.id)?" on":""}">${esc(c.corto)}</div>`).join("");
  $("badges").innerHTML=INSIGNIAS.map(b=>{const on=b.ok(S);return `<div class="badge${on?"":" off"}">${medalla(b.c,on)}<div><b>${esc(b.n)}</b><span>${esc(b.d)}</span></div></div>`;}).join("");
  $("perfilTxt").textContent=S.perfil==="escolar"?"Perfil: escolar":S.perfil==="estudiante"?`Perfil: estudiante${S.ciclo?" de "+S.ciclo+".º ciclo":""}`:"Perfil opcional: elígelo si quieres que las oportunidades se filtren por tu etapa.";
}

/* ---------- puntos, avisos, confeti ---------- */
function renderHud(){
  const n=nivel(),i=NIVELES.indexOf(n),sig=NIVELES[i+1],f=sig?(S.pts-n[1])/(sig[1]-n[1]):1;
  $("puntos").textContent=S.pts; $("nivel").textContent=n[0]; $("ringArc").style.strokeDashoffset=94.2*(1-f);
}
function sumar(p,guardar=true){const n0=nivel()[0];S.pts+=p;if(guardar)save();renderHud();const n1=nivel()[0];if(n1!==n0){aviso("Subiste de nivel","Ahora eres "+n1+".","#e7aa22");confeti();}}
function revisarInsignias(antes){ganadas().filter(n=>!antes.includes(n)).forEach((n,k)=>setTimeout(()=>{const b=INSIGNIAS.find(x=>x.n===n);aviso("Nueva insignia: "+n,b.d,b.c);confeti();},k*1600));}
let tt;function aviso(t,d,c){const el=$("toast");el.innerHTML=`${medalla(c,true)}<div><b>${esc(t)}</b><span>${esc(d)}</span></div>`;el.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>el.classList.remove("on"),3200);}
function flotar(txt,el){const r=el.getBoundingClientRect(),s=document.createElement("div");s.className="plus";s.textContent=txt;s.style.left=(r.right-70)+"px";s.style.top=(r.top)+"px";document.body.appendChild(s);setTimeout(()=>s.remove(),1200);}
function confeti(){
  if(reduce)return; const cv=$("confeti"),ctx=cv.getContext("2d"),W=cv.width=innerWidth,H=cv.height=innerHeight;
  const cols=["#e7aa22","#1d8a82","#b3306d","#7fd0c8","#ffffff"],P=Array.from({length:120},()=>({x:W/2,y:H*.35,vx:(Math.random()-.5)*14,vy:Math.random()*-12-4,s:Math.random()*6+4,r:Math.random()*6,c:cols[Math.random()*5|0]}));
  let t=0;(function f(){ctx.clearRect(0,0,W,H);for(const p of P){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);ctx.restore();}if(++t<110)requestAnimationFrame(f);else ctx.clearRect(0,0,W,H);})();
}

/* ---------- cifras animadas ---------- */
function animarCifras(){
  document.querySelectorAll(".cifras b").forEach(b=>{const n=+b.dataset.n,d=+b.dataset.d,s=b.dataset.s||"";const t0=performance.now();
    const f=t=>{const k=reduce?1:Math.min(1,(t-t0)/1100),e=1-(1-k)**3;b.textContent=(n*e).toFixed(d).replace("-","−")+s;if(k<1)requestAnimationFrame(f);};requestAnimationFrame(f);});
  $("bars").innerHTML=BRECHAS.map(([t,v])=>`<div class="bar"><span>${esc(t)}</span><span class="t"><i data-w="${Math.abs(v)/1*100}"></i></span><b>${v.toFixed(2).replace("-","−")}</b></div>`).join("");
  requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll(".bar i").forEach(i=>i.style.width=i.dataset.w+"%")));
}

/* ---------- bienvenida ---------- */
function bienvenida(){
  abrirHoja(`<div style="position:relative">${escena(Object.assign({},CAMPOS[1],{foto:"bienvenida"}),180)}<span class="grab"></span></div><div class="sbody">
   <h2 id="sheetTitle">Bienvenido a la ruta</h2><p>Cuéntanos quién eres para mostrarte las oportunidades que te corresponden.</p>
   <div class="who"><button type="button" data-perfil="escolar"><b>Soy escolar</b><span style="color:var(--soft)">Quiero saber qué hace un ingeniero ambiental antes de elegir carrera.</span></button>
   <button type="button" data-perfil="estudiante"><b>Soy estudiante</b><span style="color:var(--soft)">Ya estudio Ingeniería Ambiental y quiero ver mi camino al egresar.</span></button></div>
   <div id="ciclosBox" hidden><p style="margin:0;font-weight:700">¿En qué ciclo estás?</p><div class="ciclos">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button type="button" data-ciclo="${n}" aria-pressed="${String(S.ciclo)===String(n)}">${n}</button>`).join("")}</div></div></div>`);
}
$("sheet").addEventListener("click",e=>{
  const p=e.target.closest("[data-perfil]"); if(p){S.perfil=p.dataset.perfil;save();if(S.perfil==="estudiante"){$("ciclosBox").hidden=false;}else{filtro="escolar";cerrarHoja();renderAll();aviso("Listo","Toca una estación del río para empezar.","#1d8a82");}}
  const c=e.target.closest("[data-ciclo]"); if(c){S.ciclo=c.dataset.ciclo;const n=+S.ciclo;filtro=n<=4?"inicial":n<=7?"media":"final";save();cerrarHoja();renderAll();aviso("Listo",`Ciclo ${n}: tus oportunidades ya están filtradas.`,"#1d8a82");}
});
$("cambiarPerfil").onclick=bienvenida;
$("reiniciar").onclick=()=>{S={perfil:"",ciclo:"",vis:[],mis:{},ops:[],pts:0};save();renderAll();renderOps();bienvenida();};



function renderSueldos(){
  const M=14000,p=v=>Math.min(100,v/M*100);
  $("escala").innerHTML=SUELDOS.map(x=>{const a=p(x.min),b=x.max?p(x.max):100,w=Math.max(b-a,1.6),lab=a>55?`right:${100-a+1.5}%`:`left:${Math.min(b,100)+1.5}%`;
   const labPos=lab;
   return `<div class="nivel"><div><b>${esc(x.n)}</b><small>${esc(x.d)}</small></div><div class="barra" role="img" aria-label="${esc(x.n)}: ${esc(x.txt)}"><i class="${x.max===null?"abierto":""}" style="left:${a}%;width:${w}%"></i><em style="${labPos}">${esc(x.txt)}</em></div></div>`;}).join("");
  $("escalaFuentes").innerHTML=`Montos referenciales. Fuentes: <a href="${PEC}" target="_blank" rel="noopener">Ponte en Carrera</a>, <a href="${G}" target="_blank" rel="noopener">Gestión (2026)</a> y <a href="${EXTRA.fisc.url}" target="_blank" rel="noopener">OEFA</a>.`;
}
function renderInfo(){renderSueldos();
  $("etapas").innerHTML=ETAPAS_C.map((e,k)=>`<div class="etapa${k===0?" open":""}"><button type="button" aria-expanded="${k===0}"><span class="num">${k+1}</span><span class="tt"><b>${esc(e[0])}</b><span>${esc(e[1])}</span></span><span class="chev" aria-hidden="true">›</span></button><div class="det"><div><p style="margin:0">${esc(e[2])}</p></div></div></div>`).join("");
  $("cgrid").innerHTML=CASOS.map((c,k)=>`<button class="caso" type="button" data-caso="${k}"><span class="top"><span class="ini" style="background:${c.c}">${esc(c.n.split(" ").map(w=>w[0]).slice(0,2).join(""))}</span><span><h3>${esc(c.n)}</h3><span class="rol">${esc(c.rol)}</span></span></span><span class="logro">${esc(c.logro)}</span><span class="src">Fuente: ${esc(c.fuente)}</span></button>`).join("")
   +`<div class="caso invita"><span class="top"><span class="ini" style="background:var(--line);color:var(--ink)">+</span><span><h3>Tu historia puede estar aquí</h3><span class="rol">Egresado de Ingeniería Ambiental</span></span></span><span style="color:var(--soft)">Si egresaste y trabajas en alguno de los ocho campos, escribe a la coordinación de la carrera para grabar tu testimonio y aparecer en esta página.</span></div>`;
}
$("etapas")?.addEventListener("click",e=>{const b=e.target.closest(".etapa button");if(!b)return;const et=b.parentElement,o=!et.classList.contains("open");et.classList.toggle("open",o);b.setAttribute("aria-expanded",o);});
document.addEventListener("click",e=>{const c=e.target.closest("[data-caso]");if(!c)return;const k=CASOS[+c.dataset.caso],camp=CAMPOS.find(x=>x.id===k.campo);
  abrirHoja(`<div style="position:relative">${escena(camp,170)}<button class="x" type="button" data-close aria-label="Cerrar">×</button></div><div class="sbody"><p style="margin:0;color:var(--soft);font-weight:700">Caso de éxito</p><h2 id="sheetTitle">${esc(k.n)}</h2><p style="margin:0 0 10px;color:var(--soft)">${esc(k.rol)}</p>
   <div class="facts"><div><b>Logro</b>${esc(k.logro)}</div><div><b>Qué nos enseña</b>${esc(k.leccion)}</div><div><b>Fuente</b><a href="${esc(k.url)}" target="_blank" rel="noopener">${esc(k.fuente)}</a></div></div>
   <div class="cta"><button class="btn gold" type="button" data-ficha="${camp.id}">Ver el campo: ${esc(camp.corto)}</button><button class="btn ghost" type="button" data-close>Cerrar</button></div></div>`);});
function renderAll(){renderHud();renderMapa();renderMisiones();renderLibreta();}
if(S.perfil==="estudiante"&&S.ciclo){const n=+S.ciclo;filtro=n<=4?"inicial":n<=7?"media":"final";}else if(S.perfil==="escolar")filtro="escolar";
const arrancar=d=>{if(d?.S)S=Object.assign(S,d.S);renderAll();renderOps();renderInfo();const h=location.hash.slice(1);if(h)setTimeout(()=>$(SECC[h]||h)?.scrollIntoView(),200);};
hot?.ready?hot.ready(arrancar):arrancar(hot?.data??{});

/* ---------- test vocacional ---------- */
const PREG=[
 ["¿Dónde te imaginas trabajando?",[["Al aire libre, en el campo",["fisc","mina","eia"]],["En un laboratorio",["inv","agua"]],["Planificando en una oficina",["eia","muni"]],["Dirigiendo mi propia empresa",["emp"]]]],
 ["¿Qué problema te gustaría resolver?",[["Ríos y agua contaminada",["agua","fisc"]],["La basura de la ciudad",["muni","emp"]],["El impacto de minas y obras",["mina","obra"]],["El cambio climático",["inv","emp","eia"]]]],
 ["¿Qué disfrutas más?",[["Que se cumplan las reglas",["fisc","obra"]],["Experimentar y analizar datos",["inv","agua"]],["Organizar proyectos con personas",["muni","eia"]],["Inventar y vender ideas",["emp"]]]],
 ["¿Cómo te ves en diez años?",[["Supervisor en una mina o una obra",["mina","obra"]],["Especialista en una entidad del Estado",["fisc","agua","muni"]],["Investigador o docente",["inv"]],["Dueño de una consultora o startup",["eia","emp"]]]],
 ["¿Qué cursos del colegio te gustan más?",[["Química y biología",["agua","inv"]],["Matemática y física",["mina","obra"]],["Ciencias sociales y comunicación",["muni","eia","fisc"]],["Arte, tecnología y emprendimiento",["emp"]]]]
];
function iniciarTest(){
  const box=document.getElementById("testCuerpo"); if(!box)return;
  let i=0,pts={};
  const dibujar=()=>{
    if(i<PREG.length){const [q,ops]=PREG[i];
      box.innerHTML=`<div class="barrita"><i style="width:${i/PREG.length*100}%"></i></div><div class="paso-in"><span class="num">Pregunta ${i+1} de ${PREG.length}</span><h3>${esc(q)}</h3><div class="opc">${ops.map((o,k)=>`<button type="button" data-k="${k}">${esc(o[0])}</button>`).join("")}</div></div>`;
      return;}
    const top=Object.entries(pts).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>CAMPOS.find(c=>c.id===x[0])).filter(Boolean);
    box.innerHTML=`<div class="barrita"><i style="width:100%"></i></div><div class="paso-in"><span class="num">Tu resultado</span><h3>Estos campos van contigo</h3>
     ${top.map(c=>`<div class="res"><img src="img/${c.foto||c.id}.jpg" alt="" onerror="this.style.visibility='hidden'"><div><b>${esc(c.nombre)}</b><span>${esc(c.hace)}</span></div></div>`).join("")}
     <div class="acc"><button class="btn" type="button" data-ficha="${top[0]?.id}">Ver ${esc(top[0]?.corto||"el campo")}</button><a class="btn ghost" href="https://ucontinental.edu.pe/admision/" target="_blank" rel="noopener">Quiero postular</a><button class="btn ghost" type="button" id="testOtra">Repetir el test</button></div></div>`;
    document.getElementById("testOtra").onclick=()=>{i=0;pts={};dibujar();};
  };
  box.addEventListener("click",e=>{const b=e.target.closest(".opc button");if(!b)return;PREG[i][1][+b.dataset.k][1].forEach(id=>pts[id]=(pts[id]||0)+1);i++;dibujar();});
  dibujar();
}
iniciarTest();

/* ---------- simulador de sueldo ---------- */
{const r=document.getElementById("simuRango");
 if(r){const NIV=[0,1,2,4,5];
  const pintar=()=>{const x=SUELDOS[NIV[+r.value]];
    document.getElementById("simuMonto").textContent=x.txt.replace("Promedio ","");
    document.getElementById("simuNivel").textContent=x.n;
    document.getElementById("simuDesc").textContent=x.d;
    document.querySelectorAll("#escala .nivel").forEach((el,k)=>el.classList.toggle("activo",k===NIV[+r.value]));};
  r.addEventListener("input",pintar);setTimeout(pintar,50);}}

/* ---------- plan marcable ---------- */
{const pasos=document.querySelectorAll(".paso li");
 if(pasos.length){let plan={};try{plan=JSON.parse(localStorage.getItem("ra-plan")||"{}");}catch(e){}
  pasos.forEach((li,k)=>{const t=li.textContent;li.innerHTML=`<label><input type="checkbox" data-k="${k}"${plan[k]?" checked":""}><span>${esc(t)}</span></label>`;});
  const total=pasos.length,act=()=>{const n=document.querySelectorAll(".paso input:checked").length;const b=document.getElementById("planB");if(b){b.textContent=`${n} de ${total}`;document.getElementById("planI").style.width=(n/total*100)+"%";}};
  document.addEventListener("change",e=>{const c=e.target.closest(".paso input");if(!c)return;plan[c.dataset.k]=c.checked;try{localStorage.setItem("ra-plan",JSON.stringify(plan));}catch(_){}act();});
  act();}}

/* ---------- filtro de certificaciones ---------- */
{const sel=document.getElementById("certSel");
 if(sel){const cards=[...document.querySelectorAll(".certs .cert")];
  sel.innerHTML=`<button type="button" data-c="-1" aria-pressed="true">Todas</button>`+cards.map((c,k)=>`<button type="button" data-c="${k}" aria-pressed="false">${esc(c.querySelector("h3").textContent)}</button>`).join("");
  sel.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const k=+b.dataset.c;sel.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));cards.forEach((c,j)=>c.classList.toggle("oculto",k>=0&&j!==k));});}}

/* ---------- cifras animadas y aparición al hacer scroll ---------- */
{const reducir=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const contar=el=>{const fin=parseInt(el.textContent.replace(/\D/g,""),10);if(!fin||reducir)return;const t0=performance.now();
   const f=t=>{const k=Math.min(1,(t-t0)/1200),e=1-(1-k)**3;el.textContent=Math.round(fin*e).toLocaleString("es-PE");if(k<1)requestAnimationFrame(f);};requestAnimationFrame(f);};
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("vis");x.target.querySelectorAll(".logros .logro b").forEach(contar);if(x.target.matches(".logros"))x.target.querySelectorAll(".logro b").forEach(contar);io.unobserve(x.target);}}),{threshold:.15});
 document.querySelectorAll(".cab,.fotocards,.campos,.historia,.logros,.hitos,.vol,.linea,.certs,.revisa,.ideas,.escala,.test,.simu,.datos,.porque-box").forEach(el=>{el.classList.add("rev");io.observe(el);});}

/* ---------- juegos de la feria (v2: lenguaje simple, fotos, planta animada) ---------- */
{const zona=document.getElementById("juegos"); if(zona){
const ESC=document.getElementById("escena"),CAJA=document.getElementById("escenaCaja");
const FERIA=new URLSearchParams(location.search).has("feria");
const NOM={inv:"Investiga",agua:"Agua limpia",memo:"Memoria",tri:"Adivina"};
let ses={};try{ses=JSON.parse(sessionStorage.getItem("ra-ses")||"{}");}catch(e){}
const leerRank=()=>{try{return JSON.parse(localStorage.getItem("ra-rank")||"[]");}catch(e){return [];}};
const total=()=>Object.values(ses).reduce((a,b)=>a+b,0);
const guardarSes=()=>{try{sessionStorage.setItem("ra-ses",JSON.stringify(ses));}catch(e){}};
function pintarMarcador(){
  const t=total();$("totPts").textContent=t;$("totBar").style.width=(t/400*100)+"%";
  $("insig").innerHTML=Object.keys(NOM).map(k=>`<span class="${ses[k]!=null?"jok":""}">${ses[k]!=null?"✓ ":""}${NOM[k]}${ses[k]!=null?": "+ses[k]:""}</span>`).join("");
  document.querySelectorAll(".juego").forEach(b=>{const k=b.dataset.j,h=b.querySelector(".hecho");if(ses[k]!=null){if(!h)b.insertAdjacentHTML("beforeend",`<span class="hecho">${ses[k]} pts</span>`);else h.textContent=ses[k]+" pts";}else if(h)h.remove();});
  $("guardarBox").hidden=!Object.keys(ses).length;
  const r=leerRank();$("rankLista").innerHTML=r.length?r.slice(0,10).map(x=>`<li><span>${esc(x.n)}</span><b>${x.p}</b></li>`).join(""):`<li class="vacio">Aún no hay puntajes. ¡Sé el primero!</li>`;
}
function confeti(){const c=document.createElement("div");c.className="confeti";const col=["#6400c3","#f4c430","#1b8a3a","#ffffff","#c62828"];
  for(let i=0;i<60;i++){const e=document.createElement("i");e.style.left=Math.random()*100+"vw";e.style.background=col[i%col.length];e.style.animationDelay=Math.random()*.5+"s";c.appendChild(e);}
  document.body.appendChild(c);setTimeout(()=>c.remove(),2400);}
let parar=()=>{};
function abrir(){ESC.classList.add("abierta");document.body.style.overflow="hidden";}
function cerrar(){parar();parar=()=>{};ESC.classList.remove("abierta");document.body.style.overflow="";}
ESC.addEventListener("click",e=>{if(e.target===ESC||e.target.closest(".cerrar"))cerrar();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&ESC.classList.contains("abierta"))cerrar();});
const barajar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const marco=(t,sub,cuerpo)=>{CAJA.innerHTML=`<button class="cerrar" type="button" aria-label="Cerrar">×</button><h2>${t}</h2>${sub?`<p class="sub">${sub}</p>`:""}${cuerpo}`;CAJA.scrollTop=0;};
const intro=(t,foto,pie,pasos,jugar)=>{parar();marco(t,"",`<div class="zona"><div class="jintro"><figure><img src="img/${foto}.jpg" alt=""><figcaption>${pie}</figcaption></figure><div><b>¿Cómo se juega?</b><ol>${pasos.map(p=>`<li>${p}</li>`).join("")}</ol><button class="btn grande" type="button" id="jEmpezar">¡Empezar!</button></div></div></div>`);abrir();$("jEmpezar").onclick=jugar;$("jEmpezar").focus();};
function terminar(k,pts,titulo,txt){
  pts=Math.max(0,Math.min(100,Math.round(pts)));const antes=ses[k];if(antes==null||pts>antes)ses[k]=pts;guardarSes();pintarMarcador();
  if(pts>=70)confeti();
  CAJA.querySelector(".zona").innerHTML=`<div class="jfin"><div class="jpts">${pts}<small> puntos</small></div><h3>${esc(titulo)}</h3><p>${esc(txt)}</p>
   <div class="jacc"><button class="btn" type="button" data-otra="${k}">Jugar de nuevo</button><button class="btn ghost" type="button" data-cerrar>Elegir otro juego</button><a class="btn ghost" href="https://ucontinental.edu.pe/admision/" target="_blank" rel="noopener">Quiero postular</a></div></div>`;
}
CAJA.addEventListener("click",e=>{const b=e.target.closest("[data-otra]");if(b)JUGAR[b.dataset.otra]();if(e.target.closest("[data-cerrar]"))cerrar();});
const reloj=(seg,alTick,alFin)=>{let t=seg;alTick(t);const id=setInterval(()=>{t--;alTick(t);if(t<=0){clearInterval(id);alFin();}},1000);parar=()=>clearInterval(id);return ()=>clearInterval(id);};
const plural=(n,a,b)=>n+" "+(n===1?a:b);

/* 1. Investiga el río: método científico con herramientas de laboratorio */
const HERR=[["ph","🧻","Tira de pH","Mide si el agua es ácida, como el jugo de limón."],["luz","🔦","Linterna","Ilumina el vaso para ver si el agua está turbia."],["mic","🔬","Microscopio","Muestra cosas tan pequeñas que no se ven a simple vista."]];
const MUES=[
 {id:"A",ico:"🏔️",t:"Arriba, cerca del nevado",ph:["Normal","#3aa655"],luz:["Transparente","#cfeaf5"],mic:["Casi nada",3]},
 {id:"B",ico:"🌾",t:"Antes de la fábrica",ph:["Normal","#3aa655"],luz:["Transparente","#cfeaf5"],mic:["Muy poquita suciedad",6]},
 {id:"C",ico:"🏭",t:"Justo después de la fábrica",ph:["Muy ácida","#d9402b"],luz:["Muy turbia","#8b6a3f"],mic:["Mucha suciedad",34]},
 {id:"D",ico:"🏘️",t:"Más abajo, cerca del pueblo",ph:["Un poco ácida","#e0b023"],luz:["Algo turbia","#b9a47c"],mic:["Bastante suciedad",18]}];
const NEC=8;
function jInv(){intro("Investiga el río","inv","Investigar es hacer preguntas y medir para encontrar respuestas.",["Los peces del río se están muriendo. Llegaron 4 muestras de agua al laboratorio.","Elige una herramienta y tócala sobre cada muestra para medir. Los resultados se anotan solos.","Compara los resultados y descubre de dónde viene la contaminación."],invJugar);}
function invJugar(){
  marco("Investiga el río","",`<div class="hud"><span id="hM">Mediciones: 0 de 12</span><span id="hT">0 s</span></div>
  <div class="zona"><p class="historia-inv">🐟 Los vecinos avisaron que los peces del río se están muriendo. ¿Qué está pasando?</p>
   <div class="rio"><span>🏔️</span><i></i><b>A</b><i></i><b>B</b><i></i><span title="Fábrica">🏭</span><i></i><b>C</b><i></i><b>D</b><i></i><span>🏘️</span></div>
   <p class="pide">1. Elige una herramienta</p>
   <div class="herrs">${HERR.map(h=>`<button type="button" class="herr" data-h="${h[0]}"><span class="ico">${h[1]}</span><b>${h[2]}</b><small>${h[3]}</small></button>`).join("")}</div>
   <p class="pide">2. Tócala sobre cada muestra</p>
   <div class="mues">${MUES.map((m,k)=>`<button type="button" class="mu" data-k="${k}"><span class="mu-l">${m.id}</span><span class="vaso"><span class="liq"></span><span class="tira"></span><span class="haz"></span></span><b>${m.ico} ${m.t}</b><span class="jres">${HERR.map(h=>`<span data-r="${h[0]}"><em>${h[1]}</em><span>?</span></span>`).join("")}</span><span class="lente"></span></button>`).join("")}</div>
   <div id="invFin"><button type="button" class="btn grande" id="invConc" disabled>Haz al menos ${NEC} mediciones</button></div></div>`);
  let herr=null,hechas={},n=0,seg=0;const id=setInterval(()=>{seg++;const e=$("hT");if(e)e.textContent=seg+" s";},1000);parar=()=>clearInterval(id);
  CAJA.querySelector(".herrs").onclick=e=>{const b=e.target.closest(".herr");if(!b)return;herr=b.dataset.h;CAJA.querySelectorAll(".herr").forEach(x=>x.classList.toggle("sel",x===b));CAJA.querySelector(".mues").classList.add("listo");};
  CAJA.querySelector(".mues").onclick=e=>{const b=e.target.closest(".mu");if(!b)return;
    if(!herr){CAJA.querySelector(".herrs").classList.remove("pulso");void b.offsetWidth;CAJA.querySelector(".herrs").classList.add("pulso");return;}
    const k=+b.dataset.k,m=MUES[k],key=k+herr,slot=b.querySelector(`[data-r="${herr}"] span`);
    if(herr==="ph"){const t=b.querySelector(".tira");t.style.background=m.ph[1];t.classList.add("on");slot.textContent=m.ph[0];slot.style.color=m.ph[1];}
    if(herr==="luz"){b.querySelector(".liq").style.background=m.luz[1];const hz=b.querySelector(".haz");hz.classList.remove("on");void hz.offsetWidth;hz.classList.add("on");slot.textContent=m.luz[0];}
    if(herr==="mic"){const l=b.querySelector(".lente");l.innerHTML=Array.from({length:m.mic[1]},()=>`<i style="left:${10+Math.random()*80}%;top:${10+Math.random()*80}%"></i>`).join("");l.classList.remove("on");void l.offsetWidth;l.classList.add("on");setTimeout(()=>l.classList.remove("on"),1500);slot.textContent=m.mic[0];}
    b.querySelector(`[data-r="${herr}"]`).classList.add("ok");
    if(!hechas[key]){hechas[key]=1;n++;$("hM").textContent=`Mediciones: ${n} de 12`;}
    const c=$("invConc");if(n>=NEC){c.disabled=false;c.textContent="🧠 Ya tengo pistas: dar mi conclusión";}else c.textContent=`Haz al menos ${NEC} mediciones (${n} de ${NEC})`;};
  $("invFin").onclick=e=>{if(!e.target.closest("#invConc"))return;clearInterval(id);
    let pts=n*3;
    const P1=[["El nevado",0],["La fábrica",1],["El pueblo",0],["Los peces están enfermos solos",0]];
    const P2=[["Avisar a la autoridad y pedir que la fábrica limpie su agua antes de botarla al río",1],["Echar cloro a todo el río",0],["Sacar a los peces del río",0]];
    const pregunta=(txt,ops,alResp)=>{$("invFin").innerHTML=`<div class="concl"><p class="preg">${txt}</p><div class="resps largo">${barajar(ops).map(o=>`<button type="button" data-ok="${o[1]}">${esc(o[0])}</button>`).join("")}</div><div class="jdato" id="invD"></div></div>`;
      $("invFin").querySelector(".concl").scrollIntoView({behavior:"smooth",block:"nearest"});
      $("invFin").querySelector(".resps").onclick=ev=>{const b=ev.target.closest("button");if(!b)return;const ok=b.dataset.ok==="1";
        $("invFin").querySelectorAll(".resps button").forEach(x=>{x.disabled=true;if(x.dataset.ok==="1")x.classList.add("bien");else if(x===b)x.classList.add("mal");});alResp(ok);};};
    pregunta("¿De dónde viene la contaminación que mata a los peces?",P1,ok=>{if(ok)pts+=40;
      $("invD").textContent=(ok?"✓ ¡Bien deducido! ":"✗ Mira otra vez tus resultados. ")+"Antes de la fábrica (B) el agua estaba bien, y justo después (C) se volvió ácida y turbia. Más abajo (D) sigue mal porque el río arrastra la contaminación.";
      setTimeout(()=>pregunta("Y ahora, ¿qué harías como ingeniero ambiental?",P2,ok2=>{if(ok2)pts+=24;
        $("invD").textContent=(ok2?"✓ ¡Exacto! ":"✗ Eso no resuelve el problema. ")+"Lo correcto es avisar a la autoridad, que puede exigir a la fábrica que trate su agua.";
        setTimeout(()=>terminar("inv",pts,pts>=90?"¡Eres un gran investigador!":"¡Buena investigación!",`Hiciste ${n} mediciones en ${plural(seg,"segundo","segundos")}. Así trabaja un investigador ambiental: pregunta, mide, compara y concluye. En la universidad puedes investigar desde los primeros ciclos y presentar tus resultados en la Feria de Proyectos.`),3200);}),4200);});};
}

/* 2. Limpia el agua del río: planta animada */
const ETAPAS=[
 {ico:"🏞️",t:"Traer el agua del río",d:"Una bomba lleva el agua del río a la planta.",pista:"primero necesitas tener agua en la planta.",acc:"Bombear agua",n:3,hecho:"¡Ya hay agua! Pero está sucia: tiene tierra y microbios."},
 {ico:"🧪",t:"Echar coagulante",d:"Un producto que hace que la suciedad se pegue.",pista:"antes de mezclar, echa algo que haga que la suciedad se pegue.",acc:"Echar gotas",n:3,hecho:"La suciedad empieza a pegarse entre sí."},
 {ico:"🌀",t:"Mezclar despacio",d:"Al mezclar, la suciedad se junta en grumos.",pista:"ahora mezcla para que se formen grumos.",acc:"Mezclar",n:5,hecho:"¡Se formaron grumos grandes de suciedad!"},
 {ico:"⏳",t:"Dejar reposar",d:"Los grumos pesan y se van al fondo.",pista:"los grumos ya están listos: déjalos caer.",acc:"Esperar",n:1,hecho:"Los grumos cayeron al fondo. El agua ya está más clara."},
 {ico:"🪨",t:"Colar con arena y piedras",d:"La arena atrapa la suciedad que quedó.",pista:"todavía queda suciedad pequeña: hay que colar el agua.",acc:"Colar el agua",n:1,hecho:"El agua se ve limpia… pero aún tiene microbios que no se ven a simple vista."},
 {ico:"💧",t:"Echar cloro",d:"El cloro mata los microbios que enferman.",pista:"el agua parece limpia, pero falta eliminar los microbios.",acc:"Echar cloro",n:3,hecho:"¡Microbios eliminados! Esta agua ya se puede tomar."}];
function jAgua(){intro("Limpia el agua del río","agua","En una planta como esta, el agua del río se vuelve agua para tomar.",["El agua del río llega sucia. Tú eres el ingeniero de la planta.","Elige qué hacer en cada paso. Si te equivocas, te damos una pista.","Luego hazlo tú: bombea, echa gotas, mezcla… y mira cómo cambia el agua."],aguaJugar);}
function aguaJugar(){
  marco("Limpia el agua del río","",`<div class="hud"><span id="hN">Paso 1 de 6</span><span id="hT">0 s</span><span id="hE">Errores: 0</span></div>
  <div class="zona"><div class="planta">
   <div class="tubos">${ETAPAS.map((e,k)=>`<span class="pt" data-k="${k}" title="${e.t}">${e.ico}</span>`).join("<i></i>")}<i></i><span class="casa" id="tqCasa">🏠</span></div>
   <div><div class="tanque" id="tq"><div class="agua" id="tqA"></div><div class="capas" id="tqC"><i></i><i></i></div><div id="tqP"></div><span class="mez" id="tqM">🌀</span><span class="lupa" id="tqL">🔍 microbios</span></div>
   <p class="estado" id="tqE">El agua del río está sucia. ¿Qué haces primero?</p></div>
   <div id="tqZ"></div>
  </div></div>`);
  let sig=0,err=0,seg=0,cnt=0,ocup=false,orden=barajar(ETAPAS.map((e,k)=>k));
  const id=setInterval(()=>{seg++;const e=$("hT");if(e)e.textContent=seg+" s";},1000);parar=()=>clearInterval(id);
  const A=$("tqA"),P=$("tqP"),E=$("tqE");
  const color=c=>A.style.backgroundColor=c;
  const gota=(emo)=>{const g=document.createElement("span");g.className="gota";g.textContent=emo;g.style.left=(30+Math.random()*40)+"%";$("tq").appendChild(g);setTimeout(()=>g.remove(),900);};
  const elegir=()=>{$("hN").textContent=`Paso ${sig+1} de 6`;
    $("tqZ").innerHTML=`<p class="pide">¿Qué sigue?</p><div class="jetapas">${orden.filter(k=>k>=sig).map(k=>`<button type="button" class="jetapa" data-k="${k}"><span class="ico">${ETAPAS[k].ico}</span><span><b>${ETAPAS[k].t}</b><small>${ETAPAS[k].d}</small></span></button>`).join("")}</div>`;};
  const accion=()=>{const e=ETAPAS[sig];cnt=0;
    $("tqZ").innerHTML=`<p class="pide">¡Correcto! Ahora hazlo tú:</p><button type="button" class="accion" id="tqB">${e.ico} ${e.acc}<small id="tqBn">${e.n>1?`Toca ${e.n} veces`:"Toca una vez"}</small></button>`;
    $("tqB").onclick=hacer;};
  const hacer=()=>{if(ocup)return;const k=sig;cnt++;const e=ETAPAS[k];
    if(e.n>1)$("tqBn").textContent=`${cnt} de ${e.n}`;
    if(k===0){A.style.height=(cnt*30)+"%";color("#8b6a3f");
      if(cnt===3){for(let j=0;j<28;j++){const s=document.createElement("span");s.className="p";s.style.left=(6+Math.random()*88)+"%";s.style.top=(18+Math.random()*74)+"%";P.appendChild(s);}
        for(let j=0;j<6;j++){const s=document.createElement("span");s.className="mic";s.textContent="🦠";s.style.left=(8+Math.random()*80)+"%";s.style.top=(22+Math.random()*60)+"%";P.appendChild(s);}}}
    if(k===1){gota("🧪");P.querySelectorAll(".p").forEach(s=>s.classList.add("fino"));color(["#8b6a3f","#8f6f45","#94754b"][cnt-1]);}
    if(k===2){const m=$("tqM");m.classList.add("on");m.classList.remove("gira");void m.offsetWidth;m.classList.add("gira");
      const ps=[...P.querySelectorAll(".p")],cx=[15,32,50,68,85,40],cy=[40,60,35,55,42,75],f=cnt/5;
      ps.forEach((s,j)=>{if(!s.dataset.x){s.dataset.x=s.style.left;s.dataset.y=s.style.top;}const c=j%6,x0=parseFloat(s.dataset.x),y0=parseFloat(s.dataset.y);
        s.style.left=(x0+(cx[c]+(Math.random()*6-3)-x0)*f)+"%";s.style.top=(y0+(cy[c]+(Math.random()*6-3)-y0)*f)+"%";if(cnt>=3)s.classList.add("grumo");});}
    if(k===3){$("tqM").classList.remove("on");ocup=true;P.querySelectorAll(".p").forEach(s=>s.style.top=(86+Math.random()*8)+"%");color("#b9a47c");}
    if(k===4){ocup=true;$("tqC").classList.add("on");P.querySelectorAll(".p").forEach(s=>s.classList.add("fuera"));color("#cfe3e6");setTimeout(()=>$("tqL").classList.add("on"),900);}
    if(k===5){gota("💧");const ms=[...P.querySelectorAll(".mic:not(.muere)")];ms.slice(0,2).forEach(m=>m.classList.add("muere"));if(cnt===3){color("#7fcdf0");$("tqL").classList.remove("on");}}
    if(cnt>=e.n){ocup=true;$("tqB").disabled=true;
      setTimeout(()=>{E.textContent=e.hecho;CAJA.querySelector(`.pt[data-k="${k}"]`).classList.add("on");const tubos=CAJA.querySelectorAll(".tubos i");if(tubos[k])tubos[k].classList.add("on");
        sig++;ocup=false;
        if(sig<ETAPAS.length)setTimeout(elegir,900);
        else{clearInterval(id);if(tubos[6])tubos[6].classList.add("on");$("tqCasa").classList.add("on");
          $("tqZ").innerHTML=`<div class="llega"><span>🏠🚰</span><b>¡El agua limpia llegó a las casas!</b></div>`;
          setTimeout(()=>terminar("agua",100-err*10-Math.max(0,Math.floor((seg-50)/3)),err===0?"¡Planta perfecta, ingeniero!":"¡Lo lograste: agua limpia para la ciudad!",`Lo hiciste en ${plural(seg,"segundo","segundos")} con ${plural(err,"error","errores")}. Diseñar y cuidar plantas de agua como esta es uno de los trabajos de un ingeniero ambiental.`),2600);}
      },k>=3?1700:500);}
  };
  $("tqZ").addEventListener("click",ev=>{const b=ev.target.closest(".jetapa");if(!b)return;const k=+b.dataset.k;
    if(k===sig){accion();}else{err++;$("hE").textContent="Errores: "+err;b.classList.remove("mal");void b.offsetWidth;b.classList.add("mal");E.textContent="Todavía no. Pista: "+ETAPAS[sig].pista;}});
  elegir();
}

/* 3. Une el problema con su solución (con fotos) */
const PARES=[["🚽","Agua sucia del desagüe","agua","Una planta que limpia el agua"],["🗑️","Basura mezclada en la calle","muni","Separar y reciclar"],["🥕","Restos de comida del mercado","compost","Convertirlos en abono"],["🏭","Un río que podría estar contaminado","fisc","Sacar muestras del agua"],["🛣️","Van a construir una carretera","eia","Estudiar el lugar antes de construir"],["🔌","Mucha contaminación por producir electricidad","emp","Paneles solares"]];
function jMemo(){intro("Une el problema con su solución","compost","Hacer abono con restos de comida es una solución ambiental.",["Hay 12 cartas boca abajo: 6 problemas y 6 soluciones con foto.","Voltea dos cartas. Si el problema va con su solución, se quedan abiertas.","Mientras menos intentos uses, más puntos ganas."],memoJugar);}
function memoJugar(){
  const cartas=barajar(PARES.flatMap((p,k)=>[{k,s:0,a:p[0],t:p[1]},{k,s:1,a:p[2],t:p[3]}]));
  marco("Une el problema con su solución","",`<div class="hud"><span id="hI">Intentos: 0</span><span id="hPa">Pares: 0 de ${PARES.length}</span></div><div class="zona"><div class="memo">${cartas.map((c,i)=>`<button type="button" class="carta${c.s?" sol":""}" data-i="${i}" aria-label="Carta ${i+1}"><span class="cara"><span class="f">?</span>${c.s?`<span class="d dfoto"><img src="img/${c.a}.jpg" alt=""><em>✅ ${esc(c.t)}</em></span>`:`<span class="d"><i>${c.a}</i><em class="prob">Problema</em>${esc(c.t)}</span>`}</span></button>`).join("")}</div></div>`);
  let abiertas=[],intentos=0,pares=0,bloq=false;
  CAJA.querySelector(".memo").addEventListener("click",e=>{const b=e.target.closest(".carta");if(!b||bloq||b.classList.contains("vuelta")||b.classList.contains("par"))return;
    b.classList.add("vuelta");abiertas.push(b);if(abiertas.length<2)return;
    intentos++;$("hI").textContent="Intentos: "+intentos;const [x,y]=abiertas.map(c=>cartas[+c.dataset.i]);
    if(x.k===y.k){abiertas.forEach(c=>{c.classList.remove("vuelta");c.classList.add("par");});abiertas=[];pares++;$("hPa").textContent=`Pares: ${pares} de ${PARES.length}`;
      if(pares===PARES.length)setTimeout(()=>terminar("memo",100-(intentos-PARES.length)*6,"¡Tienes memoria de ingeniero!",`Lo resolviste en ${plural(intentos,"intento","intentos")}. Pensar una solución para cada problema es el trabajo diario de un ingeniero ambiental.`),800);}
    else{bloq=true;setTimeout(()=>{abiertas.forEach(c=>c.classList.remove("vuelta"));abiertas=[];bloq=false;},1100);}});
}

/* 4. Adivina el trabajo (con fotos) */
const TRAB=[["fisc","Saca una muestra del agua para saber si una fábrica contamina el río","Fiscalización ambiental: revisar que las empresas no contaminen."],
 ["muni","Enseña a separar la basura en tachos de colores","Gestión municipal: organizar la basura de la ciudad."],
 ["compost","Mide la temperatura del compost para que se convierta en abono","Residuos orgánicos: convertir restos de comida en abono."],
 ["guardaparque","Cuida un área natural y observa a los animales","Áreas naturales: proteger lagunas, plantas y animales."],
 ["emp","Instala paneles solares para producir energía limpia","Energía limpia: producir electricidad sin contaminar."],
 ["obra","Revisa que una construcción cumpla las reglas de seguridad y cuidado del ambiente","Seguridad y ambiente en obras."],
 ["startup","Prueba un sensor que mide si el agua está limpia","Emprendimiento: crear inventos que ayudan al ambiente."],
 ["mina","Revisa el agua cerca de una mina","Minería: cuidar el agua y el suelo cerca de las minas."],
 ["becas","Analiza muestras de tierra en un laboratorio","Investigación: estudiar el suelo, el agua y el aire."]];
function jTri(){intro("Adivina el trabajo","obra","Los ingenieros ambientales trabajan en muchos lugares distintos.",["Verás una foto de un ingeniero ambiental trabajando.","Elige qué está haciendo. Son 5 fotos.","Tienes 15 segundos por foto. Si respondes rápido, ganas puntos extra."],triJugar);}
function triJugar(){
  const qs=barajar(TRAB).slice(0,5);let i=0,pts=0,bien=0,corte=()=>{};
  marco("Adivina el trabajo","",`<div class="hud"><span class="tiempo" id="hT">15 s</span><span id="hN">Foto 1 de 5</span><span id="hP">0 pts</span></div><div class="zona"></div>`);
  const ver=()=>{if(i>=qs.length){terminar("tri",pts,bien===5?"¡Adivinaste todos!":"¡Buen trabajo!",`Acertaste ${bien} de 5. Un ingeniero ambiental puede trabajar en ríos, ciudades, minas, laboratorios, obras o en su propia empresa.`);return;}
    const q=qs[i],ops=barajar([q[1],...barajar(TRAB.filter(x=>x!==q)).slice(0,2).map(x=>x[1])]);let t0=Date.now(),hecho=false;
    $("hN").textContent=`Foto ${i+1} de 5`;
    CAJA.querySelector(".zona").innerHTML=`<div class="adiv"><img src="img/${q[0]}.jpg" alt=""></div><p class="preg">¿Qué está haciendo?</p><div class="resps largo">${ops.map(o=>`<button type="button">${esc(o)}</button>`).join("")}</div><div class="jdato" id="dato"></div>`;
    const resolver=b=>{if(hecho)return;hecho=true;corte();const ok=b&&b.textContent===q[1];
      CAJA.querySelectorAll(".resps button").forEach(x=>{if(x.textContent===q[1])x.classList.add("bien");else if(x===b)x.classList.add("mal");x.disabled=true;});
      if(ok){bien++;pts+=14+Math.max(0,6-Math.floor((Date.now()-t0)/2500));}$("hP").textContent=pts+" pts";
      $("dato").textContent=(ok?"✓ ¡Correcto! ":b?"✗ Casi. ":"⏱ Se acabó el tiempo. ")+q[2];setTimeout(()=>{i++;ver();},2600);};
    CAJA.querySelector(".resps").onclick=e=>{const b=e.target.closest("button");if(b)resolver(b);};
    corte=reloj(15,t=>{const e=$("hT");if(e){e.textContent=t+" s";e.classList.toggle("poco",t<=5);}},()=>resolver(null));};
  ver();
}
const JUEGO={inv:jInv,agua:jAgua,memo:jMemo,tri:jTri},JUGAR={inv:invJugar,agua:aguaJugar,memo:memoJugar,tri:triJugar};
zona.addEventListener("click",e=>{const b=e.target.closest(".juego");if(b)JUEGO[b.dataset.j]();});
$("guardarBtn").onclick=()=>{const n=($("guardarNom").value||"").trim().slice(0,18);if(!n){$("guardarNom").focus();return;}
  const r=leerRank();r.push({n,p:total(),f:Date.now()});r.sort((a,b)=>b.p-a.p||a.f-b.f);try{localStorage.setItem("ra-rank",JSON.stringify(r.slice(0,50)));}catch(e){}
  $("guardarNom").value="";pintarMarcador();$("guardarMsg").textContent=`¡Listo, ${n}! Ya estás en el ranking.`;};
$("nuevoBtn").onclick=()=>{ses={};guardarSes();$("guardarMsg").textContent="";pintarMarcador();scrollTo({top:0,behavior:"smooth"});};
if(FERIA){let ocio;const re=()=>{clearTimeout(ocio);ocio=setTimeout(()=>{cerrar();ses={};guardarSes();pintarMarcador();scrollTo({top:0});},90000);};["click","keydown","touchstart"].forEach(ev=>document.addEventListener(ev,re,{passive:true}));re();}
pintarMarcador();
}}

/* ---------- aventura pixelada: Tu ruta en la carrera ---------- */
{const AV=document.getElementById("aventura");if(AV){
const W=320,H=180,WW=1340,SX=i=>80+i*124,py=x=>120+Math.round(7*Math.sin(x/70));
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
const R=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
const AVAS=[{hair:"#2b1a12",skin:"#e8b48a",shirt:"#2a9d8f",largo:0},{hair:"#3a2416",skin:"#f2c09a",shirt:"#e76f51",largo:1},{hair:"#111111",skin:"#c98e62",shirt:"#f4a261",largo:0},{hair:"#6b3e26",skin:"#d9a176",shirt:"#7b2cbf",largo:1}];
const CORTO=["...kkkkkk...","..khhhhhhk..",".khhhhhhhhk.",".khhsssshhk.",".kssssssssk.",".kskssssksk.",".kssssssssk.","..kssssssk..","...kkkkkk...","..kcccccck..",".kcccccccck.",".ksccccccsk.","..kcccccck..","..kppppppk.."];
const LARGO=["...kkkkkk...","..khhhhhhk..",".khhhhhhhhk.",".khhsssshhk.",".khsssssshk.",".khksssskhk.",".khsssssshk.",".khhsssshhk.",".khkkkkkkhk.","..kcccccck..",".kcccccccck.",".ksccccccsk.","..kcccccck..","..kppppppk.."];
const PIES=[["..kpk..kpk..","..kbk..kbk.."],["...kpkkpk...","...kbkkbk..."]];
const BIRRETE=["kkkkkkkkkkkk","..kkkkkkkk..","...kk..y...."];
function sprite(c,x,y,a,f,s=1,gorro=false){const P={k:"#1b1b2f",h:a.hair,s:a.skin,c:a.shirt,p:"#2d3a6b",b:"#3b2b20",y:"#f4c430"};
  const filas=(a.largo?LARGO:CORTO).concat(PIES[f%2]);
  filas.forEach((r,j)=>{for(let i=0;i<12;i++){const ch=r[i];if(ch!=="."&&P[ch])R(c,x+i*s,y+j*s,s,s,P[ch]);}});
  if(gorro)BIRRETE.forEach((r,j)=>{for(let i=0;i<12;i++){const ch=r[i];if(ch!=="."&&P[ch])R(c,x+i*s,y+(j-2)*s,s,s,P[ch]);}});}
/* mundo */
const mundo=document.createElement("canvas");mundo.width=WW;mundo.height=H;const w=mundo.getContext("2d");
function edif(x,y,ww,hh,pared,techo){R(w,x,y,ww,hh,pared);R(w,x-2,y-5,ww+4,5,techo);R(w,x-2,y-6,ww+4,1,"#1b1b2f");R(w,x,y+hh,ww,1,"#1b1b2f");
  for(let i=x+4;i<x+ww-6;i+=9)for(let j=y+4;j<y+hh-11;j+=9){R(w,i,j,5,5,"#8fd3f4");R(w,i,j,5,1,"#5ba8cf");}R(w,x+ww/2-3,y+hh-9,6,9,"#7a4a24");}
function arbol(x,y){R(w,x+3,y+8,2,6,"#7a4a24");R(w,x,y,8,8,"#2f8f46");R(w,x+1,y-2,6,2,"#2f8f46");R(w,x+1,y+1,2,2,"#45a85a");}
function ovalo(x,y,rx,ry,col,borde){for(let j=0;j<ry*2;j++){const t=(j-ry+.5)/ry,half=Math.round(rx*Math.sqrt(Math.max(0,1-t*t)));R(w,x-half,y-ry+j,half*2,1,j<2&&borde?borde:col);}}
function carpa(x,y,col){for(let j=0;j<12;j++)for(let k=0;k<(j+1)*2;k++)R(w,x+12-j-1+k,y+j,1,1,Math.floor(k/3)%2?col:"#fff");R(w,x+1,y+12,22,10,col);R(w,x+8,y+14,8,8,"#fff3d6");}
function pintarMundo(){
  ["#8fd3f4","#9bd8f5","#a8ddf6","#b6e3f7","#c4e9f8"].forEach((col,i)=>R(w,0,i*10,WW,10,col));
  for(let i=0;i<16;i++){const x=rnd()*WW,y=6+rnd()*16;R(w,x,y,18,4,"#fff");R(w,x+4,y-3,10,3,"#fff");}
  for(let x=0;x<WW;x++){const m=Math.round(34+10*Math.sin(x/47)+6*Math.sin(x/19+1));R(w,x,m,1,62-m,"#9b8fb3");if(m<31)R(w,x,m,1,31-m+1,"#ffffff");}
  for(let x=0;x<WW;x++){const m=Math.round(52+4*Math.sin(x/31+2));R(w,x,m,1,64-m,"#6aa85a");}
  R(w,0,62,WW,H-62,"#7cc26a");
  for(let i=0;i<1000;i++){const x=rnd()*WW,y=64+rnd()*116;R(w,x,y,2,1,"#69b15a");R(w,x+1,y-1,1,1,"#69b15a");}
  for(let i=0;i<140;i++)R(w,rnd()*WW,132+rnd()*46,1,1,["#f4e04d","#ffffff","#e76f51"][i%3]);
  /* 0 campus */ let x=SX(0)-40;edif(x,70,58,32,"#f1ecf8","#6400c3");R(w,x+62,56,1,46,"#555");R(w,x+63,56,10,6,"#6400c3");arbol(x-14,86);
  /* 1 río */ const xr=SX(1)-22;for(let y=62;y<H;y++){const ox=Math.round(3*Math.sin(y/9));R(w,xr+ox,y,16,1,"#4aa3df");if(rnd()<.35)R(w,xr+ox+3+rnd()*9,y,3,1,"#8fd3f4");}arbol(xr-20,76);arbol(xr+26,70);
  /* 2 laguna */ x=SX(2)-30;ovalo(x,86,26,9,"#4aa3df","#8fd3f4");arbol(x+30,78);arbol(x+40,86);for(const px of [x-34,x-26]){R(w,px,84,2,20,"#c9b458");R(w,px-2,100,6,4,"#5f9e3a");}
  /* 3 feria */ x=SX(3)-50;carpa(x,80,"#e63946");carpa(x+28,76,"#f4a261");carpa(x+56,80,"#7b2cbf");for(let i=0;i<84;i+=6)R(w,x+i,72+(i%12?1:0),3,3,["#e63946","#f4c430","#2a9d8f"][i/6%3]);
  /* 4 laboratorio */ x=SX(4)-38;edif(x,72,50,30,"#e9eef2","#2a9d8f");R(w,x+22,50,6,8,"#dff3ff");for(let j=0;j<10;j++)R(w,x+25-2-j,58+j,4+j*2,1,j>4?"#52d17a":"#dff3ff");
  /* 5 certificación */ x=SX(5)-36;edif(x,74,44,28,"#fff3d6","#e9c46a");R(w,x+50,70,3,10,"#e63946");R(w,x+55,70,3,10,"#e63946");ovalo(x+54,66,6,6,"#f4c430");R(w,x+52,64,4,4,"#fff3a0");
  /* 6 prácticas */ x=SX(6)-46;for(const tx of [x,x+22]){R(w,tx,80,18,22,"#9aa3ad");R(w,tx,78,18,3,"#c0c7cd");R(w,tx+2,86,14,1,"#7d848a");}R(w,x+44,72,24,30,"#b0b7bd");R(w,x+58,54,5,18,"#7d848a");R(w,x+56,48,8,4,"#e1e4e8");R(w,x+62,42,8,4,"#eef0f2");R(w,x+48,80,5,5,"#8fd3f4");
  /* 7 tubo */ x=SX(7)-48;R(w,x,94,32,6,"#6c757d");R(w,x,94,32,1,"#adb5bd");R(w,x+10,93,3,8,"#495057");R(w,x+30,92,4,10,"#495057");ovalo(x+42,104,14,4,"#8b6a3f");R(w,x+34,97,2,6,"#8b6a3f");R(w,x+10,80,2,13,"#7a4a24");R(w,x+5,71,12,10,"#e63946");R(w,x+10,72,2,5,"#fff");R(w,x+10,78,2,1,"#fff");
  /* 8 biblioteca */ x=SX(8)-40;for(let j=0;j<9;j++)R(w,x+27-j*3,64+j,j*6,1,"#d9c49a");R(w,x,73,54,29,"#efe2c4");for(let i=0;i<5;i++)R(w,x+5+i*11,76,4,24,"#ffffff");R(w,x-2,102,58,2,"#cbb88f");
  /* 9 graduación */ x=SX(9)-48;R(w,x,92,72,10,"#6400c3");R(w,x,90,72,2,"#8b3df0");R(w,x+4,60,4,32,"#f4c430");R(w,x+64,60,4,32,"#f4c430");R(w,x+4,58,64,4,"#f4c430");R(w,x+14,64,44,8,"#ffffff");R(w,x+31,52,10,2,"#111");R(w,x+33,54,6,2,"#111");for(let i=0;i<40;i++)R(w,x+rnd()*72,46+rnd()*40,1,2,["#e63946","#f4c430","#2a9d8f","#fff"][i%4]);
  for(let i=0;i<10;i++)arbol(SX(i)+48,68+(i%2)*8);
  for(let x=0;x<WW;x++){const y=py(x);R(w,x,y-7,1,14,"#e3c48a");R(w,x,y-8,1,1,"#c9a96a");R(w,x,y+7,1,1,"#c9a96a");if(rnd()<.08)R(w,x,y-4+rnd()*8,1,1,"#cfae72");}
  for(let i=-4;i<24;i+=3){const bx=xr+i;R(w,bx,py(bx)-9,2,18,"#a0703c");R(w,bx+2,py(bx)-9,1,18,"#7a4a24");}
}
pintarMundo();
/* historia */
const SC=[
 {ano:"AÑO 1 · CICLO 1",uc:"Desde el primer ciclo tendrías docentes que te guiarían paso a paso en cada proyecto.",npc:"PROFE ROSA",look:{hair:"#bdbdbd",skin:"#e8b48a",shirt:"#6400c3",largo:1},
  lines:["¡Hola, {N}! Imagina que hoy empiezas Ingeniería Ambiental en la Universidad Continental.","Aquí aprenderías a cuidar el agua, el aire y el suelo… y a ganarte la vida haciéndolo.","Tu ruta empezaría hoy. Cada decisión que tomes te llevaría a un lugar distinto."],
  q:"Para empezar, ¿qué te emocionaría más?",ops:[
  {t:"💧 Los ríos y las lagunas",p:{agua:2,conservacion:1},m:"¡El agua es vida! En Junín tendrías cientos de lagunas que cuidar."},
  {t:"🏙️ Una ciudad limpia y sin basura",p:{residuos:2,consultoria:1},m:"Las ciudades te necesitarían para organizar la basura y el reciclaje."},
  {t:"🔬 Hacer experimentos",p:{investigacion:2,agua:1},m:"¡Tienes alma de científic{o}! En los laboratorios lo pasarías genial."},
  {t:"💡 Inventar cosas nuevas",p:{emprendimiento:2,energia:1},m:"Tus inventos verdes podrían convertirse en empresas. ¡Ya verás!"}]},
 {ano:"AÑO 1 · CICLO 2",uc:"Para tus proyectos usarías los laboratorios y los equipos de medición de la universidad.",npc:"PROFE CARLOS",look:{hair:"#3b2b20",skin:"#c98e62",shirt:"#2a9d8f",largo:0},
  lines:["Este es el río Mantaro. Aquí empezaría tu primer proyecto del curso.","Tendrías que elegir un tema y presentarlo a fin de ciclo."],
  q:"¿Qué proyecto elegirías?",ops:[
  {t:"🧪 Medir qué tan limpia está el agua del río",p:{agua:2,investigacion:1},m:"Sacarías muestras y encontrarías las partes más contaminadas del río. ¡Gran inicio!"},
  {t:"♻️ Un plan de reciclaje para tu barrio",p:{residuos:2},m:"Tus vecinos empezarían a separar la basura. ¡Lograrías un cambio real!"},
  {t:"🔧 Un filtro de agua con botellas recicladas",p:{emprendimiento:2,agua:1},m:"Tu filtro funcionaría y tus compañeros querrían uno. ¿Sería un negocio?"}]},
 {ano:"AÑO 2 · CICLO 3",uc:"La universidad te conectaría con voluntariados y actividades que hacen brillar tu perfil.",npc:"COORDINADORA DE VOLUNTARIADO",look:{hair:"#111111",skin:"#d9a176",shirt:"#e9c46a",largo:1},
  lines:["¡Hola, {N}! Un voluntariado te daría experiencia y amigos para toda la vida.","Además, se vería genial en tu currículum."],
  q:"¿Dónde harías tu voluntariado?",ops:[
  {t:"🦙 De guardaparque en un área natural protegida",p:{conservacion:3},m:"Verías vicuñas, cóndores y puyas, y querrías proteger estos lugares."},
  {t:"🧹 Limpiando la ciudad con la municipalidad",p:{residuos:2,fiscal:1},m:"Recogerían toneladas de basura y aprenderías cómo funciona una ciudad."},
  {t:"🚰 Llevando agua segura a una comunidad",p:{agua:3},m:"Las familias tendrían agua limpia. ¡Nunca olvidarías sus sonrisas!"}]},
 {ano:"AÑO 2 · CICLO 4",uc:"Estudiantes de la Continental ya ganaron medallas en concursos internacionales de inventos, como KIWIE. ¡Tú podrías ser el siguiente!",npc:"JURADO DE LA FERIA",look:{hair:"#6b3e26",skin:"#e8b48a",shirt:"#e63946",largo:0},
  lines:["¡Bienvenid{o} a la Feria de Proyectos de Ingeniería!","Aquí presentarías tu invento, como estudiantes de todos los ciclos. ¡Algunos ganan premios!"],
  q:"¿Qué proyecto presentaría tu equipo?",ops:[
  {t:"📡 Un sensor que avisa si el agua está contaminada",p:{emprendimiento:2,investigacion:1},m:"¡Podrías ganar el primer lugar! Una empresa querría conocer tu sensor."},
  {t:"🛰️ Un mapa de bosques hecho con drones",p:{consultoria:2,conservacion:1},m:"El jurado quedaría impresionado con tus mapas. ¡Mención honrosa!"},
  {t:"🌱 Abono para el comedor de la universidad",p:{residuos:2,investigacion:1},m:"El comedor convertiría sus restos de comida en abono para los jardines."},
  {t:"☀️ Una cocina que funciona con el sol",p:{energia:3},m:"¡Cocinarías huevos solo con energía solar! Todos querrían probar."}]},
 {ano:"AÑO 3 · CICLO 5",uc:"Aprenderías con casos reales de Junín y del Perú, de la mano de docentes con experiencia en el campo.",npc:"PROFE ANA",look:{hair:"#3a2416",skin:"#f2c09a",shirt:"#2a9d8f",largo:1},
  lines:["Ya estarías en la mitad de la carrera, {N}. ¡Irías muy bien!","Ahora llegarían los cursos de especialidad."],
  q:"¿Cuál sería tu curso favorito?",ops:[
  {t:"💧 Tratamiento de aguas",p:{agua:2},m:"Aprenderías a diseñar plantas que limpian el agua de ciudades enteras."},
  {t:"📋 Estudios de impacto ambiental",p:{consultoria:2},m:"Sabrías estudiar un lugar antes de que se construya una carretera o una mina."},
  {t:"⚖️ Leyes y fiscalización ambiental",p:{fiscal:2},m:"Conocerías las reglas que las empresas deben cumplir para no contaminar."},
  {t:"☀️ Energías renovables",p:{energia:2},m:"Sol, viento y agua: aprenderías a producir energía sin contaminar."}]},
 {ano:"AÑO 3 · CICLO 6",npc:"ASESOR DE CARRERA",look:{hair:"#111111",skin:"#c98e62",shirt:"#264653",largo:0},
  lines:["Las certificaciones son cursos cortos que harían brillar tu perfil.","Las empresas las buscan cuando eligen a quién contratar."],
  q:"¿Qué certificación sacarías?",ops:[
  {t:"🗺️ Mapas con satélites y GIS",p:{consultoria:1,conservacion:1,investigacion:1},m:"Harías mapas profesionales. ¡Muy pocos saben hacerlo!"},
  {t:"🏅 ISO 14001: gestión ambiental en empresas",p:{fiscal:2,consultoria:1},m:"Podrías ayudar a cualquier empresa a ordenar su gestión ambiental."},
  {t:"🦺 Seguridad y salud en el trabajo",p:{fiscal:2},m:"Sabrías cuidar a los trabajadores y al ambiente al mismo tiempo."},
  {t:"🚀 Emprendimiento e innovación",p:{emprendimiento:2},m:"Aprenderías a convertir una idea en un negocio que ayuda al planeta."}]},
 {ano:"AÑO 4 · CICLO 7",uc:"La universidad te acompañaría en la búsqueda de tus prácticas y de tu primer empleo.",npc:"JEFA DE PRÁCTICAS",look:{hair:"#2b1a12",skin:"#d9a176",shirt:"#f4a261",largo:1},
  lines:["¡Llegaría el momento de tus prácticas, {N}!","Trabajarías en una empresa de verdad: tu primer paso al mundo laboral."],
  q:"¿Dónde harías tus prácticas?",ops:[
  {t:"⛏️ En el área ambiental de una minera",p:{fiscal:3},m:"Revisarías el agua y el aire de la mina todos los días. ¡Aprenderías muchísimo!"},
  {t:"🚰 En la empresa de agua potable",p:{agua:3},m:"Ayudarías a operar la planta que da agua limpia a miles de familias."},
  {t:"📋 En una consultora ambiental",p:{consultoria:3},m:"Participarías en un estudio de impacto ambiental real. ¡Qué experiencia!"},
  {t:"🏛️ En la municipalidad",p:{residuos:3},m:"Ayudarías a mejorar el recojo de basura de todo el distrito."}]},
 {ano:"AÑO 4 · CICLO 8",npc:"ING. SUPERVISOR",look:{hair:"#bdbdbd",skin:"#c98e62",shirt:"#e9c46a",largo:0},
  lines:["Imagina, {N}: en tus prácticas ves que un tubo bota agua sucia al río.","Un ingeniero ambiental tiene que saber qué hacer en estos casos."],
  q:"¿Qué harías?",ops:[
  {t:"📢 Lo reportaría y propondría una solución",p:{fiscal:2,consultoria:1},m:"¡Excelente! Tu reporte y tu solución evitarían que el río se contamine."},
  {t:"🧪 Sacaría muestras para analizarlas",p:{investigacion:2,agua:1},m:"Tus análisis probarían la contaminación. ¡Con datos nadie podría negarlo!"},
  {t:"🙈 Haría como que no vi nada",p:{},m:"Mmm… un ingeniero ambiental nunca mira para otro lado. ¡Piénsalo otra vez!",otra:1}]},
 {ano:"AÑO 5 · CICLO 9",uc:"Tendrías un asesor que te acompañaría hasta sustentar tu tesis, y podrías presentarla en congresos.",npc:"ASESORA DE TESIS",look:{hair:"#6b3e26",skin:"#e8b48a",shirt:"#7b2cbf",largo:1},
  lines:["¡Último año, {N}! Sería la hora de tu tesis.","Elegirías un tema que te apasione: podría ser el inicio de tu futuro."],
  q:"¿De qué sería tu tesis?",ops:[
  {t:"🌿 Limpiar agua con plantas y bacterias",p:{agua:3,investigacion:2},m:"Tu sistema limpiaría el agua de una quebrada. ¡Hasta podrían publicarlo en una revista!"},
  {t:"♻️ Convertir basura en abono o energía",p:{residuos:3,energia:2},m:"Demostrarías que la basura puede ser un recurso valioso."},
  {t:"🛰️ Medir la contaminación con satélites",p:{consultoria:2,conservacion:2,investigacion:1},m:"Tus mapas mostrarían qué zonas necesitan protección."},
  {t:"🚀 Convertir mi invento en una empresa",p:{emprendimiento:4},m:"Tu tesis sería el plan de negocio de tu propia empresa. ¡Tendrías tus primeros clientes!"}]},
 {ano:"AÑO 5 · CICLO 10",uc:"Y todo esto empezaría con un solo paso: postular. ¿Te animas?",npc:"DIRECTORA DE CARRERA",look:{hair:"#111111",skin:"#f2c09a",shirt:"#6400c3",largo:1},
  lines:["{N}… ¡lo lograrías! Este sería el día de tu graduación en Ingeniería Ambiental.","Tu familia estaría en el público. ¡Qué orgullo!"],
  q:"Antes de recibir tu diploma, ¿cuál sería tu gran sueño?",ops:[
  {t:"🏔️ Cuidar mi región, Junín",p:{conservacion:1,agua:1,residuos:1},m:"Tu región necesitaría gente como tú. ¡Harías la diferencia!"},
  {t:"🌎 Estudiar una maestría en otro país",p:{investigacion:2},m:"Con buenas notas e investigación, una beca podría llevarte lejos."},
  {t:"💼 Tener mi propia empresa",p:{emprendimiento:2},m:"Cada gran empresa empezó con un sueño como el tuyo."},
  {t:"⚡ Llevar energía limpia a todos",p:{energia:2},m:"El futuro es renovable, y tú serías parte de él."}]}];
const FIN={
 agua:{n:"Agua",ico:"💧",en:"en la planta de agua potable de tu ciudad",que:"Diseñarás y cuidarás la planta que da agua limpia a miles de familias."},
 residuos:{n:"Residuos",ico:"♻️",en:"en la municipalidad, a cargo del reciclaje de toda la ciudad",que:"Organizarás el recojo de basura y convertirás los residuos en recursos."},
 fiscal:{n:"Minería y control",ico:"⛏️",en:"en una empresa minera, cuidando que no contamine ríos ni suelos",que:"Revisarás el agua, el aire y el suelo para que la mina cumpla las reglas."},
 consultoria:{n:"Consultoría",ico:"📋",en:"en una consultora, haciendo estudios de impacto ambiental",que:"Estudiarás cada lugar antes de que se construya una carretera, una mina o una represa."},
 conservacion:{n:"Conservación",ico:"🦙",en:"en un área natural protegida, cuidando lagunas, bosques y animales",que:"Protegerás la naturaleza y enseñarás a los visitantes a cuidarla."},
 investigacion:{n:"Investigación",ico:"🔬",en:"en un laboratorio de investigación",que:"Descubrirás nuevas formas de limpiar el agua, el aire y el suelo."},
 emprendimiento:{n:"Emprendimiento",ico:"🚀",en:"en tu propia empresa ambiental",que:"Tu invento ayudará al planeta y dará trabajo a otras personas."},
 energia:{n:"Energía limpia",ico:"☀️",en:"en una empresa de energía solar",que:"Llevarás electricidad limpia a comunidades que antes no tenían luz."}};
/* estado y dibujo */
const cv=$("avCv"),cx=cv.getContext("2d");
let NOM="",G="o",ava=0,px=12,target=12,walking=false,onArrive=null,frame=0,tick=0,npcIdx=0,hablando=false,looping=false,tok=0,pts={},elegidas=[];
function dibujar(c,cam){c.drawImage(mundo,cam,0,W,H,0,0,W,H);
  SC.forEach((s,i)=>{const nx=SX(i)+16;if(nx-cam>-20&&nx-cam<W+20)sprite(c,nx-cam-6,py(nx)-14,s.look,0);});}
function draw(){const cam=Math.max(0,Math.min(WW-W,Math.round(px-110)));dibujar(cx,cam);
  if(hablando){const nx=SX(npcIdx)+16-cam,ny=py(SX(npcIdx)+16)-26;R(cx,nx-4,ny,9,9,"#ffffff");R(cx,nx-4,ny,9,1,"#1b1b2f");R(cx,nx-4,ny+8,9,1,"#1b1b2f");R(cx,nx-5,ny+1,1,7,"#1b1b2f");R(cx,nx+5,ny+1,1,7,"#1b1b2f");R(cx,nx,ny+2,1,3,"#e63946");R(cx,nx,ny+6,1,1,"#e63946");}
  const bob=walking&&frame%2?1:0;sprite(cx,Math.round(px-cam)-6,py(Math.round(px))-14-bob,AVAS[ava],walking?frame:0);}
function loop(){tick++;if(walking){const d=target-px;if(Math.abs(d)<=1.4){px=target;walking=false;const f=onArrive;onArrive=null;f&&f();}else{px+=Math.sign(d)*1.4;if(tick%7===0)frame++;}}
  draw();if(AV.classList.contains("abierta")&&!$("avJuego").hidden)requestAnimationFrame(loop);else looping=false;}
const arrancar=()=>{if(!looping){looping=true;requestAnimationFrame(loop);}};
/* diálogos */
const DLG=$("avDlg"),TXT=$("avTxt"),QUIEN=$("avQuien"),OPS=$("avOps");
let avanzar=null,typing=null,tecla=null;
const fmt=s=>s.split("{N}").join(NOM).split("{o}").join(G);
function decir(quien,texto,t){return new Promise(res=>{QUIEN.textContent=quien;OPS.innerHTML="";DLG.classList.remove("espera");const full=fmt(texto);let i=0;TXT.textContent="";clearInterval(typing);
  typing=setInterval(()=>{i++;TXT.textContent=full.slice(0,i);if(i>=full.length){clearInterval(typing);typing=null;DLG.classList.add("espera");}},20);
  avanzar=()=>{if(typing){clearInterval(typing);typing=null;TXT.textContent=full;DLG.classList.add("espera");return;}avanzar=null;if(t===tok)res();};});}
function elegir(q,ops,t){return new Promise(res=>{QUIEN.textContent=NOM.toUpperCase();TXT.textContent=fmt(q);DLG.classList.remove("espera");avanzar=null;let sel=0;
  OPS.innerHTML=ops.map((o,i)=>`<button type="button" data-i="${i}">${esc(fmt(o.t))}</button>`).join("");
  const pintar=()=>OPS.querySelectorAll("button").forEach((b,i)=>b.classList.toggle("sel",i===sel));pintar();
  const fin=i=>{tecla=null;OPS.onclick=OPS.onmouseover=null;OPS.innerHTML="";if(t===tok)res(ops[i]);};
  tecla=k=>{if(k==="ArrowDown"){sel=(sel+1)%ops.length;pintar();}else if(k==="ArrowUp"){sel=(sel+ops.length-1)%ops.length;pintar();}else if(k==="Enter"||k===" ")fin(sel);};
  OPS.onclick=e=>{const b=e.target.closest("button");if(b)fin(+b.dataset.i);};
  OPS.onmouseover=e=>{const b=e.target.closest("button");if(b){sel=+b.dataset.i;pintar();}};});}
const caminar=(x,t)=>new Promise(res=>{target=x;walking=true;onArrive=()=>{if(t===tok)res();};});
DLG.addEventListener("click",e=>{if(!e.target.closest("#avOps button")&&avanzar)avanzar();});
cv.addEventListener("click",()=>avanzar&&avanzar());
document.addEventListener("keydown",e=>{if(!AV.classList.contains("abierta"))return;if(e.key==="Escape"){cerrarAv();return;}
  if($("avJuego").hidden)return;if(tecla&&["ArrowDown","ArrowUp","Enter"," "].includes(e.key)){e.preventDefault();tecla(e.key);}else if((e.key==="Enter"||e.key===" ")&&avanzar){e.preventDefault();avanzar();}});
function pintarMed(){$("avMed").innerHTML=elegidas.map(o=>`<span title="${esc(fmt(o.t))}">${o.t.split(" ")[0]}</span>`).join("")+Array.from({length:SC.length-elegidas.length},()=>"<i></i>").join("");}
async function jugar(){const t=++tok;pts={};elegidas=[];px=12;target=12;walking=false;pintarMed();
  for(let i=0;i<SC.length;i++){const s=SC[i];$("avAno").textContent=s.ano;npcIdx=i;hablando=false;QUIEN.textContent="";TXT.textContent="Caminando…";OPS.innerHTML="";DLG.classList.remove("espera");
    await caminar(SX(i)-6,t);hablando=true;
    for(const l of s.lines)await decir(s.npc,l,t);
    let op;do{op=await elegir(s.q,s.ops,t);await decir(s.npc,op.m,t);}while(op.otra);
    if(s.uc)await decir("💜 EN LA CONTINENTAL",s.uc,t);
    Object.entries(op.p).forEach(([k,v])=>pts[k]=(pts[k]||0)+v);elegidas.push(op);pintarMed();}
  await decir("DIRECTORA DE CARRERA","Así recibirías tu diploma, ingenier{o} {N}. ¡Felicidades!",t);
  await decir("✨ TU FUTURO","Ahora imagina cómo sería tu vida dentro de cinco años…",t);
  if(t===tok)final();}
/* final y diploma */
function mejor(){const tarde={};elegidas.slice(6).forEach(o=>Object.entries(o.p).forEach(([k,v])=>tarde[k]=(tarde[k]||0)+v));
  return Object.keys(FIN).sort((a,b)=>(pts[b]||0)-(pts[a]||0)||(tarde[b]||0)-(tarde[a]||0))[0];}
function partir(g,txt,max){const ps=txt.split(" "),ls=[];let l="";ps.forEach(p=>{const t=l?l+" "+p:p;if(g.measureText(t).width>max&&l){ls.push(l);l=p;}else l=t;});if(l)ls.push(l);return ls;}
async function diploma(k){const d=$("avDip"),g=d.getContext("2d"),f=FIN[k];g.imageSmoothingEnabled=false;
  try{await Promise.all([document.fonts.load('20px "Press Start 2P"'),document.fonts.load('30px VT323')]);}catch(e){}
  R(g,0,0,640,440,"#6400c3");R(g,10,10,620,420,"#f4c430");R(g,16,16,608,408,"#fff8e7");
  for(const [a,b] of [[16,16],[608,16],[16,408],[608,408]])R(g,a,b,16,16,"#6400c3");
  g.textAlign="center";g.fillStyle="#6400c3";g.font='18px "Press Start 2P", monospace';g.fillText("DIPLOMA",320,62);
  g.fillStyle="#1b1b2f";g.font='14px "Press Start 2P", monospace';g.fillText("¡FELICIDADES,",320,104);
  g.fillStyle="#6400c3";let tam=26;g.font=`${tam}px "Press Start 2P", monospace`;while(g.measureText(NOM.toUpperCase()+"!").width>560&&tam>12){tam-=2;g.font=`${tam}px "Press Start 2P", monospace`;}
  g.fillText(NOM.toUpperCase()+"!",320,146);
  g.fillStyle="#1b1b2f";let fs=30,ls;do{g.font=`${fs}px VT323, monospace`;ls=partir(g,`Serás ingenier${G} ambiental trabajando ${f.en}.`,320);fs-=2;}while(ls.length>4&&fs>16);
  ls.forEach((l,i)=>g.fillText(l,340,196+i*(fs+4)));
  sprite(g,60,214,AVAS[ava],0,8,true);
  g.font='64px serif';g.fillText(f.ico,560,300);
  g.fillStyle="#6400c3";g.font='12px "Press Start 2P", monospace';g.fillText("PROMOCIÓN "+(new Date().getFullYear()+5),320,362);
  g.fillStyle="#555";g.font='20px VT323, monospace';g.fillText("Ingeniería Ambiental · Universidad Continental",320,398);}
function final(){const k=mejor(),f=FIN[k];$("avJuego").hidden=true;$("avFin").hidden=false;AV.scrollTop=0;
  $("avFinTit").textContent=`¡FELICIDADES, ${NOM.toUpperCase()}!`;
  $("avFinTxt").textContent=`En ${new Date().getFullYear()+5} serás ingenier${G} ambiental trabajando ${f.en}.`;$("avConecta").href="conecta.html?sector="+k;$("avFinQue").textContent=f.que;
  const top=Object.keys(FIN).filter(x=>pts[x]).sort((a,b)=>pts[b]-pts[a]).slice(0,3),max=pts[top[0]]||1;
  $("avBarras").innerHTML=top.map(x=>`<div><span>${FIN[x].ico} ${FIN[x].n}</span><i style="width:${Math.round(pts[x]/max*100)}%"></i></div>`).join("");
  $("avRecorrido").innerHTML=elegidas.map((o,i)=>`<li><b>${SC[i].ano}</b>${esc(fmt(o.t))}</li>`).join("");
  diploma(k);if(typeof confetiAv==="function")confetiAv();}
function confetiAv(){const c=document.createElement("div");c.className="confeti";const col=["#6400c3","#f4c430","#1b8a3a","#ffffff","#e63946"];
  for(let i=0;i<70;i++){const e=document.createElement("i");e.style.left=Math.random()*100+"vw";e.style.background=col[i%col.length];e.style.animationDelay=Math.random()*.6+"s";c.appendChild(e);}document.body.appendChild(c);setTimeout(()=>c.remove(),2600);}
$("avDesc").onclick=()=>{$("avDip").toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="diploma-"+(NOM.normalize("NFD").replace(/[^\w]+/g,"-").toLowerCase()||"ruta")+".png";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);});};
/* inicio */
const avaBox=$("avAvas");
avaBox.innerHTML=AVAS.map((a,i)=>`<button type="button" class="av-ava${i===0?" sel":""}" data-i="${i}" aria-label="Personaje ${i+1}"><canvas width="12" height="16"></canvas></button>`).join("");
avaBox.querySelectorAll("canvas").forEach((c,i)=>sprite(c.getContext("2d"),0,0,AVAS[i],0));
avaBox.onclick=e=>{const b=e.target.closest(".av-ava");if(!b)return;ava=+b.dataset.i;avaBox.querySelectorAll(".av-ava").forEach(x=>x.classList.toggle("sel",x===b));};
$("avGen").onclick=e=>{const b=e.target.closest("button");if(!b)return;G=b.dataset.g;$("avGen").querySelectorAll("button").forEach(x=>x.classList.toggle("sel",x===b));};
const inp=$("avNombre"),bIr=$("avIr");inp.oninput=()=>{bIr.disabled=!inp.value.trim();};
inp.onkeydown=e=>{if(e.key==="Enter"&&inp.value.trim()){e.preventDefault();bIr.click();}};
bIr.onclick=()=>{NOM=inp.value.trim().replace(/\s+/g," ").slice(0,14);if(!NOM)return;$("avInicio").hidden=true;$("avFin").hidden=true;$("avJuego").hidden=false;arrancar();jugar();};
const portada=$("avPortada").getContext("2d");dibujar(portada,0);sprite(portada,40,py(46)-14,AVAS[0],0);
const promo=document.getElementById("avPromo");if(promo){const pc=promo.getContext("2d");dibujar(pc,SX(2)-60);sprite(pc,52,py(SX(2)-8)-14,AVAS[1],0);}
function abrirAv(){AV.classList.add("abierta");document.body.style.overflow="hidden";$("avInicio").hidden=false;$("avJuego").hidden=true;$("avFin").hidden=true;inp.value=NOM;bIr.disabled=!NOM;setTimeout(()=>inp.focus(),50);}
function cerrarAv(){tok++;clearInterval(typing);typing=null;avanzar=null;tecla=null;AV.classList.remove("abierta");document.body.style.overflow="";}
document.querySelectorAll("[data-aventura]").forEach(b=>b.addEventListener("click",abrirAv));
AV.querySelector(".av-x").onclick=cerrarAv;
$("avOtra").onclick=()=>{$("avFin").hidden=true;$("avInicio").hidden=false;inp.value=NOM;bIr.disabled=false;};
if(new URLSearchParams(location.search).has("feria")){let o;const re=()=>{clearTimeout(o);o=setTimeout(()=>{if(AV.classList.contains("abierta"))cerrarAv();NOM="";},120000);};["click","keydown","touchstart"].forEach(ev=>document.addEventListener(ev,re,{passive:true}));re();}
if(location.hash==="#aventura")abrirAv();
}}


/* ---------- conecta con egresados ---------- */
{const sc=document.getElementById("sectChips");if(sc){const ps=[...document.querySelectorAll(".sect")];
 const ver=(k,mover)=>{if(!ps.some(p=>p.id==="s-"+k))k=ps[0].id.slice(2);ps.forEach(p=>p.hidden=p.id!=="s-"+k);
  sc.querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.s===k)));
  try{history.replaceState(null,"","?sector="+k);}catch(e){}
  if(mover){const p=document.getElementById("s-"+k);if(p&&p.getBoundingClientRect().top<0)p.scrollIntoView({behavior:"smooth",block:"start"});}};
 sc.addEventListener("click",e=>{const b=e.target.closest("button");if(b)ver(b.dataset.s,true);});
 document.addEventListener("click",e=>{const b=e.target.closest("[data-ver]");if(!b)return;ver(b.dataset.ver,false);const c=document.getElementById("consejos");if(c)c.scrollIntoView({behavior:"smooth",block:"start"});});
 ver(new URLSearchParams(location.search).get("sector")||"agua",false);}}

{const T=["...kkkkkk...","..khhhhhhk..",".khhhhhhhhk.",".khhsssshhk.",".kssssssssk.",".kskssssksk.",".kssssssssk.","..kssssssk..","...kkkkkk...","..kcccccck..",".kcccccccck.",".ksccccccsk.","..kcccccck.."],L=["...kkkkkk...","..khhhhhhk..",".khhhhhhhhk.",".khhsssshhk.",".khsssssshk.",".khksssskhk.",".khsssssshk.",".khhsssshhk.",".khkkkkkkhk.","..kcccccck..",".kcccccccck.",".ksccccccsk.","..kcccccck.."];
 document.querySelectorAll("canvas[data-px]").forEach(cv=>{let a;try{a=JSON.parse(cv.dataset.px);}catch(e){return;}const g=cv.getContext("2d"),P={k:"#1b1b2f",h:a.hair,s:a.skin,c:a.shirt};
  (a.largo?L:T).forEach((r,j)=>{for(let i=0;i<12;i++){const ch=r[i];if(P[ch]){g.fillStyle=P[ch];g.fillRect(i,j,1,1);}}});
  if(a.extra==="casco"){g.fillStyle="#f4c430";g.fillRect(2,0,8,2);g.fillRect(1,2,10,1);}
  if(a.extra==="sombrero"){g.fillStyle="#8a6a3e";g.fillRect(3,0,6,2);g.fillRect(0,2,12,1);}
  if(a.extra==="lentes"){g.fillStyle="#1b1b2f";g.fillRect(2,5,3,1);g.fillRect(7,5,3,1);g.fillRect(5,5,2,1);}});}


/* ---------- filtro de becas ---------- */
{const bc=document.getElementById("becaChips");if(bc){const cards=[...document.querySelectorAll(".beca")];
 bc.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const k=b.dataset.et;
  bc.querySelectorAll("button").forEach(x=>x.setAttribute("aria-selected",String(x===b)));
  cards.forEach(c=>c.hidden=!(k==="todas"||c.dataset.et===k));});}}


/* ---------- Oportunidades activo en sus subpáginas ---------- */
{const pg=location.pathname.split("/").pop();if(pg==="becas.html"||pg==="concursos.html"){const a=document.querySelector('.menu a[href="oportunidades.html"]');if(a)a.setAttribute("aria-current","page");}
 const sn=document.querySelector(".subnav .wrap"),ac=sn&&sn.querySelector("a[aria-current]");if(ac)sn.scrollLeft=ac.offsetLeft-16;}


document.querySelectorAll(".drop-btn").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();const li=b.parentElement,o=!li.classList.contains("abierto");li.classList.toggle("abierto",o);b.setAttribute("aria-expanded",o);}));
document.addEventListener("click",e=>{if(!e.target.closest(".drop")&&innerWidth>1140)document.querySelectorAll(".drop.abierto").forEach(x=>{x.classList.remove("abierto");x.querySelector(".drop-btn").setAttribute("aria-expanded","false");});});
{const pg=location.pathname.split("/").pop()||"index.html";document.querySelectorAll(".menu .drop").forEach(li=>{if([...li.querySelectorAll(".sub a")].some(a=>a.getAttribute("href")===pg)){li.querySelector(":scope>a").setAttribute("aria-current","page");if(innerWidth<=1140){li.classList.add("abierto");li.querySelector(".drop-btn").setAttribute("aria-expanded","true");}}});}


/* ---------- filtro de noticias ---------- */
{const nc=document.getElementById("nwCats"),lista=document.getElementById("nwLista");
 if(nc&&lista){let act=null;const filas=[...lista.querySelectorAll(".nw-fila")],vac=document.getElementById("nwVacio");
  const ap=()=>{let n=0;filas.forEach(f=>{const s=!act||f.dataset.cat===act;f.hidden=!s;if(s)n++;});if(vac)vac.hidden=n>0;nc.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.cat===act));};
  nc.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;act=act===b.dataset.cat?null:b.dataset.cat;ap();});
  document.getElementById("nwTodas")?.addEventListener("click",()=>{act=null;ap();});}
 if(/^noticia-/.test(location.pathname.split("/").pop())){const r=document.querySelector('.menu .drop>a[href="repositorio.html"]');if(r)r.setAttribute("aria-current","page");}
 if(nc&&!lista){nc.addEventListener("click",e=>{const b=e.target.closest("button");if(b)location.href="noticias.html";});}}

}
