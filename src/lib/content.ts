export type Lang = "en" | "es";

type Item = { title: string; text: string };
type Faq = { q: string; a: string };

export type Content = {
  metaTitle: string;
  metaDescription: string;
  nav: { services: string; process: string; book: string; faq: string };
  callShort: string;
  callCta: string;
  heroBadge: string;
  heroLine1: string;
  heroLine2: string;
  heroText: string;
  heroAlt: string;
  heroSecondary: string;
  servicesLabel: string;
  servicesTitleA: string;
  servicesTitleB: string;
  servicesIntro: string;
  services: Item[];
  processLabel: string;
  processTitleA: string;
  processTitleB: string;
  steps: Item[];
  brakeAlt: string;
  engineAlt: string;
  bandLabel: string;
  bandCta: string;
  bookLabel: string;
  bookTitleA: string;
  bookTitleB: string;
  bookIntro: string;
  bookOr: string;
  form: {
    name: string;
    phone: string;
    vehicle: string;
    vehiclePlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    successTitle: string;
    successText: string;
    again: string;
    error: string;
    invalid: string;
  };
  faqLabel: string;
  faqTitleA: string;
  faqTitleB: string;
  faqIntro: string;
  faqs: Faq[];
  footerLine: string;
  rights: string;
  switchLabel: string;
};

export const CONTENT: Record<Lang, Content> = {
  en: {
    metaTitle: "Monty Auto Repair Inc — Auto Repair in New York City",
    metaDescription:
      "Monty Auto Repair Inc is an auto repair shop in New York City. Brakes, engine diagnostics, oil changes, suspension and more. Call (718) 658-0600 or request a visit online.",
    nav: { services: "Services", process: "How it works", book: "Book a visit", faq: "FAQ" },
    callShort: "Call",
    callCta: "Call",
    heroBadge: "Auto repair · New York City",
    heroLine1: "Fixed right.",
    heroLine2: "Back on the road.",
    heroText:
      "Monty Auto Repair Inc keeps New York drivers moving: brakes, engines, electrical and everyday maintenance, explained in plain words before any work starts.",
    heroAlt: "Mechanic working under a car on a lift inside a New York City repair garage",
    heroSecondary: "Request a visit",
    servicesLabel: "Services",
    servicesTitleA: "Whatever it’s doing,",
    servicesTitleB: "we’ve seen it.",
    servicesIntro:
      "From a warning light on the dash to a full brake job. Don’t see your problem on the list? Call and ask.",
    services: [
      {
        title: "Engine diagnostics",
        text: "Check-engine light, rough idle, stalling. We find the cause before anything gets replaced.",
      },
      {
        title: "Brakes",
        text: "Pads, rotors, calipers and brake fluid, so the car stops the way it should in city traffic.",
      },
      {
        title: "Oil & fluids",
        text: "Oil and filter changes, coolant, transmission and power-steering fluid service.",
      },
      {
        title: "Suspension & steering",
        text: "Shocks, struts, ball joints and tie rods worn down by potholes and rough streets.",
      },
      {
        title: "Battery & electrical",
        text: "No-start problems, batteries, alternators, starters and wiring faults.",
      },
      {
        title: "A/C & heating",
        text: "Weak airflow, warm A/C or no heat. Leak checks, recharges and component repair.",
      },
      {
        title: "Tune-ups & maintenance",
        text: "Spark plugs, belts, hoses and filters, done on schedule to avoid bigger repairs.",
      },
      {
        title: "Pre-purchase checks",
        text: "Buying a used car? Have it looked over before you hand over the money.",
      },
    ],
    processLabel: "How it works",
    processTitleA: "Three steps.",
    processTitleB: "No surprises.",
    steps: [
      {
        title: "Call or send a request",
        text: "Tell us the make, model and what the car is doing. Noises, lights, smells: every detail helps.",
      },
      {
        title: "We inspect it",
        text: "We look the car over and explain in plain words what is wrong and what it needs.",
      },
      {
        title: "You decide, we fix",
        text: "Nothing gets done without your go-ahead. Then we repair it and get you back on the road.",
      },
    ],
    brakeAlt: "Mechanic tightening a brake caliper with a ratchet",
    engineAlt: "Open engine bay with a diagnostic scanner resting on the fender",
    bandLabel: "Car trouble right now?",
    bandCta: "Tap to call",
    bookLabel: "Book a visit",
    bookTitleA: "Tell us what’s wrong.",
    bookTitleB: "We’ll call you back.",
    bookIntro:
      "Leave your number and a few words about the car. We’ll call you to set up a time that works.",
    bookOr: "In a hurry? Calling is the fastest way to reach us:",
    form: {
      name: "Your name",
      phone: "Phone number",
      vehicle: "Vehicle",
      vehiclePlaceholder: "Year, make and model",
      message: "What’s the problem?",
      messagePlaceholder: "Describe what the car is doing",
      submit: "Send request",
      sending: "Sending…",
      successTitle: "Request received",
      successText: "Thanks! We’ll call you back at the number you left.",
      again: "Send another request",
      error: "We couldn’t send your request. Please try again or call us.",
      invalid: "Please enter your name and a valid phone number.",
    },
    faqLabel: "FAQ",
    faqTitleA: "Quick",
    faqTitleB: "answers",
    faqIntro: "Still not sure? One phone call usually settles it.",
    faqs: [
      {
        q: "Do I need an appointment?",
        a: "The fastest way to find out when we can take your car is to call us or send a request. Tell us what is going on and we will give you the earliest time.",
      },
      {
        q: "Do you work on my make and model?",
        a: "Call with the year, make and model and we will tell you right away whether we can take it on.",
      },
      {
        q: "How much will my repair cost?",
        a: "It depends on the car and the problem. Describe the issue and we will talk you through what to expect before any work begins.",
      },
      {
        q: "My car won’t start. What should I do?",
        a: "Call us and describe what happens when you turn the key. We will tell you the best next step.",
      },
    ],
    footerLine: "Auto Repair · New York City",
    rights: "All rights reserved.",
    switchLabel: "Language",
  },
  es: {
    metaTitle: "Monty Auto Repair Inc — Taller mecánico en Nueva York",
    metaDescription:
      "Monty Auto Repair Inc es un taller mecánico en la ciudad de Nueva York. Frenos, diagnóstico de motor, cambios de aceite, suspensión y más. Llame al (718) 658-0600 o pida una cita en línea.",
    nav: { services: "Servicios", process: "Cómo funciona", book: "Pedir cita", faq: "Preguntas" },
    callShort: "Llamar",
    callCta: "Llame al",
    heroBadge: "Taller mecánico · Nueva York",
    heroLine1: "Bien reparado.",
    heroLine2: "De vuelta al camino.",
    heroText:
      "Monty Auto Repair Inc mantiene en marcha a los conductores de Nueva York: frenos, motor, sistema eléctrico y mantenimiento, explicado con palabras claras antes de empezar cualquier trabajo.",
    heroAlt: "Mecánico trabajando bajo un auto elevado en un taller de la ciudad de Nueva York",
    heroSecondary: "Pedir una cita",
    servicesLabel: "Servicios",
    servicesTitleA: "Sea lo que sea,",
    servicesTitleB: "ya lo hemos visto.",
    servicesIntro:
      "Desde una luz de advertencia en el tablero hasta un trabajo completo de frenos. ¿No ve su problema en la lista? Llame y pregunte.",
    services: [
      {
        title: "Diagnóstico de motor",
        text: "Luz de check engine, marcha inestable, el motor se apaga. Encontramos la causa antes de cambiar piezas.",
      },
      {
        title: "Frenos",
        text: "Pastillas, discos, cálipers y líquido de frenos, para que el auto frene como debe en el tráfico de la ciudad.",
      },
      {
        title: "Aceite y fluidos",
        text: "Cambio de aceite y filtro, refrigerante, líquido de transmisión y de dirección.",
      },
      {
        title: "Suspensión y dirección",
        text: "Amortiguadores, struts, rótulas y terminales desgastados por baches y calles en mal estado.",
      },
      {
        title: "Batería y electricidad",
        text: "Problemas de arranque, baterías, alternadores, motores de arranque y fallas de cableado.",
      },
      {
        title: "Aire y calefacción",
        text: "Poco flujo de aire, aire que no enfría o sin calefacción. Revisión de fugas, recarga y reparación.",
      },
      {
        title: "Afinación y mantenimiento",
        text: "Bujías, correas, mangueras y filtros, a tiempo para evitar reparaciones mayores.",
      },
      {
        title: "Revisión antes de comprar",
        text: "¿Va a comprar un auto usado? Hágalo revisar antes de pagar.",
      },
    ],
    processLabel: "Cómo funciona",
    processTitleA: "Tres pasos.",
    processTitleB: "Sin sorpresas.",
    steps: [
      {
        title: "Llame o envíe una solicitud",
        text: "Díganos la marca, el modelo y qué le pasa al auto. Ruidos, luces, olores: cada detalle ayuda.",
      },
      {
        title: "Lo revisamos",
        text: "Revisamos el auto y le explicamos con palabras claras qué tiene y qué necesita.",
      },
      {
        title: "Usted decide, nosotros reparamos",
        text: "No se hace nada sin su aprobación. Luego lo reparamos y vuelve al camino.",
      },
    ],
    brakeAlt: "Mecánico apretando un cáliper de freno con una llave de trinquete",
    engineAlt: "Motor abierto con un escáner de diagnóstico apoyado en el guardabarros",
    bandLabel: "¿Problemas con el auto ahora mismo?",
    bandCta: "Toque para llamar",
    bookLabel: "Pedir cita",
    bookTitleA: "Cuéntenos qué pasa.",
    bookTitleB: "Le devolvemos la llamada.",
    bookIntro:
      "Deje su número y unas palabras sobre el auto. Le llamaremos para acordar un horario que le convenga.",
    bookOr: "¿Tiene prisa? Llamar es la forma más rápida de contactarnos:",
    form: {
      name: "Su nombre",
      phone: "Número de teléfono",
      vehicle: "Vehículo",
      vehiclePlaceholder: "Año, marca y modelo",
      message: "¿Cuál es el problema?",
      messagePlaceholder: "Describa qué le pasa al auto",
      submit: "Enviar solicitud",
      sending: "Enviando…",
      successTitle: "Solicitud recibida",
      successText: "¡Gracias! Le llamaremos al número que dejó.",
      again: "Enviar otra solicitud",
      error: "No pudimos enviar su solicitud. Inténtelo de nuevo o llámenos.",
      invalid: "Escriba su nombre y un número de teléfono válido.",
    },
    faqLabel: "Preguntas",
    faqTitleA: "Respuestas",
    faqTitleB: "rápidas",
    faqIntro: "¿Aún tiene dudas? Una llamada suele resolverlo.",
    faqs: [
      {
        q: "¿Necesito cita?",
        a: "La forma más rápida de saber cuándo podemos recibir su auto es llamarnos o enviar una solicitud. Cuéntenos qué pasa y le daremos el primer horario disponible.",
      },
      {
        q: "¿Trabajan con mi marca y modelo?",
        a: "Llame con el año, la marca y el modelo y le diremos enseguida si podemos atenderlo.",
      },
      {
        q: "¿Cuánto costará la reparación?",
        a: "Depende del auto y del problema. Describa la falla y le explicaremos qué esperar antes de empezar cualquier trabajo.",
      },
      {
        q: "Mi auto no arranca. ¿Qué hago?",
        a: "Llámenos y describa qué pasa al girar la llave. Le diremos cuál es el mejor siguiente paso.",
      },
    ],
    footerLine: "Taller mecánico · Nueva York",
    rights: "Todos los derechos reservados.",
    switchLabel: "Idioma",
  },
};

export function homeHead(lang: Lang) {
  const c = CONTENT[lang];
  return {
    meta: [
      { title: c.metaTitle },
      { name: "description", content: c.metaDescription },
      { property: "og:title", content: c.metaTitle },
      { property: "og:description", content: c.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: lang === "es" ? "es_US" : "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
