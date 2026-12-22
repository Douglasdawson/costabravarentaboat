/**
 * Program "trae a un amigo" and the 10 % early-bird conditions of Escola Nàutica Blanes, in the
 * school's OWN words (es/ca/en).
 *
 * EXACT WORDING BY DECISION OF THE OWNER: the school's web is the main one and this is a copy of it
 * (amigos, faqAmigos and the "hecho" screen of its form), so it is changed THERE first and then here:
 * a published discount cannot be withdrawn, and `gemela.test.ts` fails if the two drift. Only three mechanical changes were made when it was moved:
 *  - the placeholders the school resolves at render time are resolved ("Costa Brava Rent a Boat",
 *    the 30 % ceiling, the link text "six hours in one day" as plain text);
 *  - one em dash became a comma (design-system rule: no em dashes in visible copy);
 *  - the school's mailbox is the placeholder {email}: it is filled in at runtime from
 *    ESCOLA_NAUTICA_DOMAIN (the domain is never written in a file outside the link module).
 * No opening date, no figures and no seats appear in it; "today enrolment is not open and the published
 * prices are the expected ones" is one of the conditions, in the school's own words.
 */
import type { SchoolHubLang } from "./i18n-routes";

export interface SchoolProgramCopy {
  /** Two lines of the headline: "Tu amigo ahorra en el curso." / "Tú, en el barco." */
  titleA: string;
  titleB: string;
  lead: string;
  /** "10 % de descuento si te apuntas antes de abrir." */
  earlyBird: string;
  /** What each of the two people gets. */
  split: Array<{ title: string; desc: string }>;
  howTitle: string;
  how: string[];
  customerTitle: string;
  customer: string[];
  conditionsTitle: string;
  conditions: string[];
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  /** Shown on the success screen with the code the school returns. */
  yourCode: string;
  successEarlyBird: string;
}

export const SCHOOL_PROGRAM: Record<SchoolHubLang, SchoolProgramCopy> = {
  es: {
    titleA: "Tu amigo ahorra en el curso.",
    titleB: "Tú, en el\u00a0barco.",
    lead: "Al apuntarte a la lista de espera te damos un código. Quien se apunte con él se lleva un 10\u00a0% cuando haga el curso; tú te llevas el tuyo en el alquiler de Costa Brava Rent a Boat, la empresa hermana del mismo grupo. Son dos monedas distintas a propósito: el curso se hace una vez, y alquilar\u00a0no.",
    earlyBird: "10\u00a0% de descuento si te apuntas antes de abrir.",
    split: [
      {
        title: "Quien viene con tu código",
        desc: "paga un 10\u00a0% menos el día que se matricule. Es el mismo curso de seis horas en un día, sin condiciones añadidas.",
      },
      {
        title: "Tú",
        desc: "te llevas un descuento de por vida en el alquiler, que arranca en el 10\u00a0% por sacarte aquí la licencia y sube con cada amigo que hace el\u00a0curso.",
      },
    ],
    howTitle: "Cómo se reparte",
    how: [
      "El código sale al apuntarte, en la misma pantalla y en el correo que te llega. En tu cuenta tienes un botón que abre WhatsApp con el mensaje ya escrito: lo mandas tú, desde tu teléfono, a quien tú quieras. La escuela no le escribe a\u00a0nadie.",
      "Tu amigo llega a la lista de espera con el código ya puesto y solo tiene que apuntarse. A partir de ahí, en tu cuenta ves cuánta gente se ha apuntado con él y cuánta se ha matriculado, el recuento, nunca sus nombres: eso es cosa\u00a0suya.",
    ],
    customerTitle: "Si ya has alquilado con nosotros",
    customer: [
      "Quien ya ha alquilado alguna vez con Costa Brava Rent a Boat tiene ese mismo 10\u00a0% en el curso sin necesidad de código. Lo comprobamos por el teléfono con el que reservaste, así que basta con que nos des\u00a0ese.",
      "Si reservaste con otro número, o la reserva iba a nombre de otra persona, escríbenos a {email} y lo miramos a\u00a0mano.",
    ],
    conditionsTitle: "Las condiciones",
    conditions: [
      "En el curso los descuentos se suman, hasta un 30 %: el del código de un amigo, el de cliente de Costa Brava Rent a Boat y el de apuntarte antes de que abramos.",
      "Tu descuento en el alquiler tiene techo: el 30 %. A partir del segundo amigo que hace el curso, deja de subir.",
      "Es personal y va atado a tu teléfono. No se traspasa ni se vende, y reenviar tu código no traslada tu descuento a otra persona.",
      "Los descuentos se aplican cuando la escuela abra y haya convocatoria. Hoy no hay matrícula abierta y los precios publicados son los previstos, no los definitivos.",
      "El descuento del alquiler lo aplica Costa Brava Rent a Boat sobre sus barcos con licencia, y va contigo mientras alquiles: no caduca.",
      "Si pides que te borremos de la lista de espera, tu código deja de valer en ese momento. Es tu dato, y borrarlo lo borra entero.",
    ],
    faqTitle: "Preguntas sobre los descuentos",
    faq: [
      {
        q: "¿Cómo consigo mi código?",
        a: "Apuntándote a la lista de espera. El código sale en la misma pantalla al apuntarte y también en el correo que te llega. Si te apuntaste hace tiempo y no lo encuentras, entra en tu cuenta: está ahí, junto al botón para mandarlo por WhatsApp.",
      },
      {
        q: "¿Caduca el código, o tiene un límite de usos?",
        a: "No y no. El código de la lista de espera es multiuso y no caduca: puedes mandárselo a toda la gente que quieras y sigue valiendo. Lo que sí tiene techo es tu descuento en el alquiler, que se queda en el 30 %.",
      },
      {
        q: "¿Se acumulan los descuentos del curso?",
        a: "Sí. En el curso se suman, hasta un 30 %: un 10 % si te apuntas a la lista de espera antes de que abramos, un 10 % si ya has alquilado con Costa Brava Rent a Boat y un 10 % si vienes con el código de un amigo.",
      },
      {
        q: "Ya he alquilado con Costa Brava Rent a Boat. ¿Tengo que hacer algo?",
        a: "Darnos el mismo teléfono con el que reservaste: es por donde lo comprobamos. Si alquilaste con otro número, o a nombre de otra persona, escríbenos a {email} y lo miramos a mano.",
      },
      {
        q: "¿Cuándo se aplican estos descuentos?",
        a: "Cuando la escuela abra y puedas matricularte. Hoy no hay convocatoria y los precios publicados son los previstos: lo que se puede hacer ya es apuntarse y repartir el código, y la cuenta va contando a quién has traído.",
      },
      {
        q: "¿Qué pasa si mi amigo ya estaba apuntado a la lista?",
        a: "Que su alta no se duplica: seguimos teniendo un solo correo suyo. El código cuenta a quien se apunta por primera vez con él, así que si ya estaba dentro no suma.",
      },
      {
        q: "¿Le escribís vosotros a la gente que invito?",
        a: "No. El mensaje sale de tu WhatsApp, con el texto ya escrito, y lo mandas tú. La escuela no escribe a nadie que no lo haya pedido: quien se apunta lo hace él, con su consentimiento.",
      },
    ],
    yourCode:
      "Este es tu código. Quien se apunte con él se lleva un 10\u00a0% en el curso, y tú sumas un 10\u00a0% más en el alquiler de barcos con licencia de Costa Brava Rent a Boat por cada amigo que lo\u00a0haga.",
    successEarlyBird: "Tienes un 10\u00a0% en el curso por apuntarte antes de que abramos.",
  },
  ca: {
    titleA: "El teu amic estalvia al curs.",
    titleB: "Tu, a la\u00a0llanxa.",
    lead: "En apuntar-te a la llista d'espera et donem un codi. Qui s'apunti amb ell s'endú un 10\u00a0% quan faci el curs; tu t'endús el teu en el lloguer de Costa Brava Rent a Boat, l'empresa germana del mateix grup. Són dues monedes diferents a propòsit: el curs es fa una vegada, i llogar\u00a0no.",
    earlyBird: "10\u00a0% de descompte si t'apuntes abans d'obrir.",
    split: [
      {
        title: "Qui ve amb el teu codi",
        desc: "paga un 10\u00a0% menys el dia que es matriculi. És el mateix curs de sis hores en un dia, sense condicions afegides.",
      },
      {
        title: "Tu",
        desc: "t'endús un descompte de per vida en el lloguer, que arrenca en el 10\u00a0% per treure't aquí la llicència i puja amb cada amic que fa el\u00a0curs.",
      },
    ],
    howTitle: "Com es reparteix",
    how: [
      "El codi surt en apuntar-te, a la mateixa pantalla i al correu que t'arriba. Al teu compte tens un botó que obre el WhatsApp amb el missatge ja escrit: l'envies tu, des del teu telèfon, a qui tu vulguis. L'escola no escriu a\u00a0ningú.",
      "El teu amic arriba a la llista d'espera amb el codi ja posat i només s'ha d'apuntar. A partir d'aquí, al teu compte veus quanta gent s'hi ha apuntat amb ell i quanta s'hi ha matriculat, el recompte, mai els seus noms: això és cosa\u00a0seva.",
    ],
    customerTitle: "Si ja has llogat amb nosaltres",
    customer: [
      "Qui ja ha llogat algun cop amb Costa Brava Rent a Boat té aquest mateix 10\u00a0% en el curs sense necessitat de codi. Ho comprovem pel telèfon amb què vas reservar, així que només cal que ens donis\u00a0aquest.",
      "Si vas reservar amb un altre número, o la reserva anava a nom d'una altra persona, escriu-nos a {email} i ho mirem a\u00a0mà.",
    ],
    conditionsTitle: "Les condicions",
    conditions: [
      "Al curs els descomptes se sumen, fins a un 30 %: el del codi d'un amic, el de client de Costa Brava Rent a Boat i el d'apuntar-te abans que obrim.",
      "El teu descompte en el lloguer té sostre: el 30 %. A partir del segon amic que fa el curs, deixa de pujar.",
      "És personal i va lligat al teu telèfon. No es traspassa ni es ven, i reenviar el teu codi no trasllada el teu descompte a una altra persona.",
      "Els descomptes s'apliquen quan l'escola obri i hi hagi convocatòria. Avui no hi ha matrícula oberta i els preus publicats són els previstos, no els definitius.",
      "El descompte del lloguer l'aplica Costa Brava Rent a Boat sobre les seves embarcacions amb llicència, i va amb tu mentre lloguis: no caduca.",
      "Si demanes que t'esborrem de la llista d'espera, el teu codi deixa de valer en aquell moment. És la teva dada, i esborrar-la l'esborra sencera.",
    ],
    faqTitle: "Preguntes sobre els descomptes",
    faq: [
      {
        q: "Com aconsegueixo el meu codi?",
        a: "Apuntant-te a la llista d'espera. El codi surt a la mateixa pantalla en apuntar-te i també al correu que t'arriba. Si t'hi vas apuntar fa temps i no el trobes, entra al teu compte: hi és, al costat del botó per enviar-lo per WhatsApp.",
      },
      {
        q: "El codi caduca, o té un límit d'usos?",
        a: "No i no. El codi de la llista d'espera és multiús i no caduca: pots enviar-lo a tanta gent com vulguis i continua valent. El que sí que té sostre és el teu descompte en el lloguer, que es queda en el 30 %.",
      },
      {
        q: "S'acumulen els descomptes del curs?",
        a: "Sí. Al curs se sumen, fins a un 30 %: un 10 % si t'apuntes a la llista d'espera abans que obrim, un 10 % si ja has llogat amb Costa Brava Rent a Boat i un 10 % si véns amb el codi d'un amic.",
      },
      {
        q: "Ja he llogat amb Costa Brava Rent a Boat. He de fer res?",
        a: "Donar-nos el mateix telèfon amb què vas reservar: és per on ho comprovem. Si vas llogar amb un altre número, o a nom d'una altra persona, escriu-nos a {email} i ho mirem a mà.",
      },
      {
        q: "Quan s'apliquen aquests descomptes?",
        a: "Quan l'escola obri i puguis matricular-t'hi. Avui no hi ha convocatòria i els preus publicats són els previstos: el que ja es pot fer és apuntar-se i repartir el codi, i el compte va comptant qui has portat.",
      },
      {
        q: "Què passa si el meu amic ja estava apuntat a la llista?",
        a: "Que la seva alta no es duplica: continuem tenint un sol correu seu. El codi compta qui s'apunta per primera vegada amb ell, així que si ja hi era no suma.",
      },
      {
        q: "Escriviu vosaltres a la gent que convido?",
        a: "No. El missatge surt del teu WhatsApp, amb el text ja escrit, i l'envies tu. L'escola no escriu a ningú que no ho hagi demanat: qui s'apunta ho fa ell, amb el seu consentiment.",
      },
    ],
    yourCode:
      "Aquest és el teu codi. Qui s'apunti amb ell s'endú un 10\u00a0% en el curs, i tu sumes un 10\u00a0% més en el lloguer d'embarcacions amb llicència de Costa Brava Rent a Boat per cada amic que el\u00a0faci.",
    successEarlyBird: "Tens un 10\u00a0% al curs per apuntar-te abans que obrim.",
  },
  en: {
    titleA: "Your friend saves on the course.",
    titleB: "You, on the\u00a0water.",
    lead: "When you sign up to the waiting list we give you a code. Whoever signs up with it gets 10\u00a0% off when they take the course; you get yours on boat hire at Costa Brava Rent a Boat, the sister company in the same group. Two different currencies on purpose: the course you take once, and hiring a boat you\u00a0don't.",
    earlyBird: "10\u00a0% off if you sign up before we open.",
    split: [
      {
        title: "Whoever comes with your code",
        desc: "pays 10\u00a0% less the day they enrol. It is the same course as ever, six hours in one day, with no extra conditions.",
      },
      {
        title: "You",
        desc: "get a discount on boat hire for life, starting at 10\u00a0% for taking your licence here and going up with every friend who takes the\u00a0course.",
      },
    ],
    howTitle: "How it is shared",
    how: [
      "The code appears when you sign up, on the same screen and in the email you get. In your account there is a button that opens WhatsApp with the message already written: you send it, from your phone, to whoever you like. The school writes to\u00a0nobody.",
      "Your friend arrives at the waiting list with the code already filled in and only has to sign up. From then on, your account shows how many people have signed up with it and how many have enrolled, the count, never their names: that is their\u00a0business.",
    ],
    customerTitle: "If you have already hired with us",
    customer: [
      "Anyone who has ever hired with Costa Brava Rent a Boat gets that same 10\u00a0% off the course with no code needed. We check it against the phone number you booked with, so all you have to do is give us that\u00a0one.",
      "If you booked with a different number, or the booking was in somebody else's name, email us at {email} and we'll look into it by\u00a0hand.",
    ],
    conditionsTitle: "The conditions",
    conditions: [
      "On the course the discounts add up, to a maximum of 30 %: the friend's code, the Costa Brava Rent a Boat customer discount and the one for joining before we open.",
      "Your hire discount has a ceiling: 30 %. From the second friend who takes the course, it stops going up.",
      "It is personal and tied to your phone number. It cannot be transferred or sold, and forwarding your code does not pass your discount to anybody else.",
      "The discounts apply once the school opens and there are course dates. Today enrolment is not open and the published prices are the expected ones, not final.",
      "The hire discount is applied by Costa Brava Rent a Boat on its licence-class boats, and it stays with you as long as you keep hiring: it doesn't expire.",
      "If you ask us to delete you from the waiting list, your code stops working at that moment. It is your data, and deleting it deletes all of it.",
    ],
    faqTitle: "Questions about the discounts",
    faq: [
      {
        q: "How do I get my code?",
        a: "By signing up to the waiting list. The code appears on the same screen when you sign up, and in the email you get. If you signed up a while ago and can't find it, log in to your account: it's there, next to the button that sends it by WhatsApp.",
      },
      {
        q: "Does the code expire, or have a limit on uses?",
        a: "No and no. The waiting-list code is multi-use and doesn't expire: send it to as many people as you like and it still works. What does have a ceiling is your hire discount, which stops at 30 %.",
      },
      {
        q: "Do the course discounts stack?",
        a: "Yes. On the course they add up, to a maximum of 30 %: 10 % for joining the waiting list before we open, 10 % if you have already hired with Costa Brava Rent a Boat and 10 % if you come with a friend's code.",
      },
      {
        q: "I have already hired with Costa Brava Rent a Boat. Do I need to do anything?",
        a: "Give us the same phone number you booked with: that is how we check it. If you hired with a different number, or in somebody else's name, email us at {email} and we'll look into it by hand.",
      },
      {
        q: "When do these discounts apply?",
        a: "Once the school opens and you can enrol. Today there are no course dates and the published prices are the expected ones: what you can do now is sign up and share your code, and your account keeps count of who you have brought in.",
      },
      {
        q: "What if my friend was already on the list?",
        a: "Their sign-up isn't duplicated: we still hold a single email address for them. The code counts whoever signs up with it for the first time, so if they were already on the list it doesn't add up.",
      },
      {
        q: "Do you write to the people I invite?",
        a: "No. The message goes from your WhatsApp, with the text already written, and you are the one who sends it. The school writes to nobody who hasn't asked for it: whoever signs up does it themselves, with their consent.",
      },
    ],
    yourCode:
      "This is your code. Whoever signs up with it gets 10\u00a0% off the course, and you add another 10\u00a0% off hiring licence-class boats at Costa Brava Rent a Boat for every friend who\u00a0does.",
    successEarlyBird: "You have 10\u00a0% off the course for signing up before we open.",
  },
};
