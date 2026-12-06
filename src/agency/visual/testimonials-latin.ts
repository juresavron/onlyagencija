import type { TestimonialsCopy } from "./testimonials-types";

export const latinTestimonials = {
  argentina: {
    title: "Testimonios",
    attributionLabel: "Iniciales de la creadora",
    translationNote: "Traducido del inglés.",
    photoNote:
      "Las fotografías no identifican a las autoras de los testimonios.",
    creditLabel: "Créditos fotográficos",
    quotes: {
      ml: "Tenía muchas ideas, pero no un plan claro. Contar con un equipo que me ayudara a organizar mi contenido hizo que todo el proceso me resultara más fácil de manejar.",
      sb: "Lo que más valoré fue poder decir con qué me sentía cómoda. Me sentí escuchada desde la primera conversación.",
      cm: "Las devoluciones fueron concretas y útiles. Me fui sabiendo en qué trabajar después, en lugar de intentar cambiar todo al mismo tiempo.",
      eb: "La comunicación ha sido clara y directa. Sé a quién contactar y puedo hacer preguntas sin sentirme incómoda.",
      am: "Quería apoyo sin perder mi propio estilo. Las sugerencias me parecieron pensadas para mí y seguí sintiéndome parte de cada decisión.",
    },
  },
  spain: {
    title: "Testimonios",
    attributionLabel: "Iniciales de la creadora",
    translationNote: "Traducido del inglés.",
    photoNote:
      "Las fotografías no identifican a las autoras de los testimonios.",
    creditLabel: "Créditos fotográficos",
    quotes: {
      ml: "Tenía muchas ideas, pero no un plan claro. Tener un equipo que me ayudara a organizar mi contenido hizo que todo el proceso me resultara más fácil de gestionar.",
      sb: "Lo que más valoré fue poder decir con qué me sentía cómoda. Me sentí escuchada desde la primera conversación.",
      cm: "Los comentarios fueron concretos y útiles. Me quedó claro en qué trabajar después, en lugar de intentar cambiarlo todo a la vez.",
      eb: "La comunicación ha sido clara y directa. Sé a quién dirigirme y puedo hacer preguntas sin sentirme incómoda.",
      am: "Quería apoyo sin renunciar a mi propio estilo. Las sugerencias me parecieron pensadas para mí y seguí sintiéndome partícipe de cada decisión.",
    },
  },
  romania: {
    title: "Mărturii",
    attributionLabel: "Inițialele creatoarei",
    translationNote: "Tradus din engleză.",
    photoNote: "Fotografiile nu identifică autoarele mărturiilor.",
    creditLabel: "Credite foto",
    quotes: {
      ml: "Aveam multe idei, dar nu aveam un plan clar. Faptul că o echipă m-a ajutat să îmi organizez conținutul a făcut ca întregul proces să mi se pară mai ușor de gestionat.",
      sb: "Cel mai mult am apreciat că am putut spune cu ce mă simțeam confortabil. M-am simțit ascultată de la prima conversație.",
      cm: "Feedbackul a fost concret și util. La final, știam la ce să lucrez în continuare, în loc să încerc să schimb totul deodată.",
      eb: "Comunicarea a fost simplă și clară. Știu pe cine să contactez și pot pune întrebări fără să mă simt stânjenită.",
      am: "Îmi doream sprijin, păstrându-mi în același timp propriul stil. Sugestiile mi s-au părut gândite pentru mine și m-am simțit în continuare implicată în fiecare decizie.",
    },
  },
  portugal: {
    title: "Testemunhos",
    attributionLabel: "Iniciais da criadora",
    translationNote: "Traduzido do inglês.",
    photoNote: "As fotografias não identificam as autoras dos testemunhos.",
    creditLabel: "Créditos fotográficos",
    quotes: {
      ml: "Tinha muitas ideias, mas não tinha um plano claro. Ter uma equipa a ajudar-me a organizar o meu conteúdo fez com que todo o processo me parecesse mais fácil de gerir.",
      sb: "O que mais valorizei foi poder dizer com o que me sentia confortável. Senti-me ouvida desde a primeira conversa.",
      cm: "O feedback foi concreto e útil. Fiquei a saber em que trabalhar a seguir, em vez de tentar mudar tudo de uma vez.",
      eb: "A comunicação tem sido simples e clara. Sei quem contactar e posso fazer perguntas sem me sentir constrangida.",
      am: "Queria ter apoio e manter o meu próprio estilo. As sugestões pareceram-me pensadas para mim e continuei a sentir-me envolvida em cada decisão.",
    },
  },
} satisfies Record<
  "argentina" | "spain" | "romania" | "portugal",
  TestimonialsCopy
>;
