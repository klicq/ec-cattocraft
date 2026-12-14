"use client";
import { useRouter } from "next/navigation";
import { localePath } from "@/lib/locale";
import GuidedTour, { type Stop } from "./GuidedTour";

function stops(it: boolean): Stop[] {
  const t = (en: string, italian: string) => (it ? italian : en);
  return [
    {
      chapter: t("Studio", "Atelier"),
      target: "welcome",
      route: localePath("/", it ? "it" : "en"),
      title: t("Meet the studio", "Scopri l’atelier"),
      text: t(
        "Start with the collection or see how a handmade piece goes from a first look to a personal enquiry.",
        "Inizia dalla collezione o scopri come passare dal primo sguardo a una richiesta personalizzata.",
      ),
    },
    {
      chapter: t("Studio", "Atelier"),
      target: "language",
      route: localePath("/", it ? "it" : "en"),
      title: t("Choose a language", "Scegli la lingua"),
      text: t(
        "Choose your language as you browse the studio, product details and forms.",
        "Passa dall’italiano all’inglese mentre esplori l’atelier, le schede e i moduli.",
      ),
    },
    {
      chapter: t("Studio", "Atelier"),
      target: "featured",
      route: localePath("/", it ? "it" : "en"),
      title: t("Browse featured pieces", "Creazioni in evidenza"),
      text: t(
        "These selected designs lead straight to individual pieces. The full collection offers more ways to narrow the choice.",
        "Apri direttamente una delle creazioni selezionate. Nella collezione completa puoi affinare la scelta.",
      ),
    },
    {
      chapter: t("Collection", "Collezione"),
      target: "collection",
      route: localePath("/shop", it ? "it" : "en"),
      title: t("Find a collection", "Scegli una collezione"),
      text: t(
        "Shoppers can start with colourful pieces or single-colour designs. The counts show how much there is to explore in each collection.",
        "Si può partire da creazioni variopinte o monocromatiche. I conteggi mostrano quanti pezzi offre ogni collezione.",
      ),
    },
    {
      chapter: t("Collection", "Collezione"),
      target: "pages",
      route: localePath("/shop", it ? "it" : "en"),
      title: t("Explore more designs", "Esplora altre creazioni"),
      text: t(
        "Move through pages of results while keeping the chosen filters in the page address.",
        "Sfoglia le pagine dei risultati mantenendo i filtri scelti nell’indirizzo della pagina.",
      ),
    },
    {
      chapter: t("Collection", "Collezione"),
      target: "category",
      route: localePath("/shop?category=figurines", it ? "it" : "en"),
      title: t("Shop a category", "Sfoglia per categoria"),
      text: t(
        "The category link on a product leads back to matching pieces. Here we’re browsing figurines. Clear the filter to see everything.",
        "Il link nella scheda riporta agli articoli della stessa categoria. Qui vediamo le statuine. Rimuovi il filtro per vedere tutto.",
      ),
    },
    {
      chapter: t("Collection", "Collezione"),
      target: "mood",
      route: localePath("/shop?mood=nap-committee", it ? "it" : "en"),
      title: t("Shop by personality", "Una scelta di carattere"),
      text: t(
        "We’ve narrowed the collection to the Nap committee. A shopper looking for a restful gift can compare just the sleeping cats.",
        "Abbiamo selezionato il Comitato dei pisolini. Chi cerca un regalo rilassante può confrontare i gatti addormentati.",
      ),
    },
    {
      chapter: t("Collection", "Collezione"),
      target: "piece",
      route: localePath("/shop?mood=nap-committee", it ? "it" : "en"),
      title: t("Meet Marmalade Siesta", "Un gatto da vicino"),
      text: t(
        "This figurine matches the filter. Its card leads to the studio photographs and the details a buyer needs before making a request.",
        "Questa statuina corrisponde al filtro. La scheda porta alle foto dell’atelier e ai dettagli utili prima di una richiesta.",
      ),
    },
    {
      chapter: t("Product", "Creazione"),
      target: "photo",
      route: localePath("/products/marmalade-siesta", it ? "it" : "en"),
      title: t("Inspect the handwork", "Osserva i dettagli"),
      text: t(
        "The enlarged photograph lets a buyer examine the stripes and painted details before choosing a piece.",
        "Ingrandendo la foto si possono esaminare le strisce e i dettagli dipinti prima di scegliere.",
      ),
    },
    {
      chapter: t("Product", "Creazione"),
      target: "tags",
      route: localePath("/products/marmalade-siesta", it ? "it" : "en"),
      title: t("Follow a personality", "Segui un carattere"),
      text: t(
        "The tags on each piece link back to other designs with a similar character.",
        "Le etichette di ogni creazione rimandano ad altri soggetti con una personalità simile.",
      ),
    },
    {
      chapter: t("Product", "Creazione"),
      target: "price",
      route: localePath("/products/marmalade-siesta", it ? "it" : "en"),
      title: t("Check availability", "Verifica la disponibilità"),
      text: t(
        "Availability appears beside the pricing note. The studio quotes for the specific request after reviewing the details.",
        "La disponibilità appare accanto alla nota sul prezzo. L’atelier formula il preventivo in base ai dettagli della richiesta.",
      ),
    },
    {
      chapter: t("Product", "Creazione"),
      target: "facts",
      route: localePath("/products/marmalade-siesta", it ? "it" : "en"),
      title: t("Check the fit", "Verifica le misure"),
      text: t(
        "Review materials, approximate size and box contents to decide whether this piece suits a particular spot or gift.",
        "Controlla materiali, misure indicative e contenuto della confezione per capire se la creazione è adatta allo spazio o al regalo.",
      ),
    },
    {
      chapter: t("Product", "Creazione"),
      target: "care",
      route: localePath("/products/marmalade-siesta", it ? "it" : "en"),
      title: t("Plan ahead", "Organizza i tempi"),
      text: t(
        "Check preparation time, possible custom requests and care instructions before choosing a delivery date.",
        "Verifica preparazione, possibilità di personalizzazione e cura prima di indicare una data di consegna.",
      ),
    },
    {
      chapter: t("Product", "Creazione"),
      target: "related",
      route: localePath("/products/marmalade-siesta", it ? "it" : "en"),
      title: t("Compare companions", "Confronta gli abbinamenti"),
      text: t(
        "Related designs give buyers other options for a gift or a small group of matching pieces.",
        "Le creazioni correlate offrono alternative per un regalo o un piccolo gruppo di pezzi coordinati.",
      ),
    },
    {
      chapter: t("Product", "Creazione"),
      target: "maker",
      route: localePath("/products/marmalade-siesta", it ? "it" : "en"),
      title: t("Ask the maker", "Scrivi all’atelier"),
      text: t(
        "A buyer can attach a gift request or ask about a different colour. The note stays with this specific piece in the basket.",
        "Si può chiedere una confezione regalo o un colore diverso. Il messaggio resta associato a questo pezzo nel carrello.",
      ),
    },
    {
      chapter: t("Product", "Creazione"),
      target: "quantity",
      route: localePath("/products/marmalade-siesta", it ? "it" : "en"),
      title: t("Choose the quantity", "Scegli la quantità"),
      text: t(
        "Set the number of pieces to include and add the selection to the cart. The tour uses a separate example.",
        "Indica il numero di pezzi e aggiungili al carrello. La visita utilizza un esempio separato.",
      ),
    },
    {
      chapter: t("Cart and quote", "Carrello e preventivo"),
      target: "drawer",
      route: localePath("/products/marmalade-siesta", it ? "it" : "en"),
      title: t("Revisit the cart", "Riapri il carrello"),
      text: t(
        "The cart opens a side panel to review pieces, remove items, clear the selection or continue to an enquiry.",
        "Il carrello apre un pannello per verificare i pezzi, rimuoverli, svuotare la selezione o proseguire con la richiesta.",
      ),
    },
    {
      chapter: t("Cart and quote", "Carrello e preventivo"),
      target: "selection",
      route: localePath("/enquiry", it ? "it" : "en"),
      title: t("Check the request", "Controlla la richiesta"),
      text: t(
        "This sample basket shows how a maker sees the piece, quantity and special request together. Your own basket is unchanged.",
        "Il carrello di esempio riunisce articolo, quantità e richiesta speciale. Il tuo carrello rimane invariato.",
      ),
    },
    {
      chapter: t("Cart and quote", "Carrello e preventivo"),
      target: "edit",
      route: localePath("/enquiry", it ? "it" : "en"),
      title: t("Revise quantities", "Rivedi le quantità"),
      text: t(
        "Change the number of pieces, remove an item or follow its name back to the details before requesting a quote.",
        "Modifica il numero di pezzi, rimuovi un articolo o torna ai dettagli dal nome prima di richiedere un preventivo.",
      ),
    },
    {
      chapter: t("Cart and quote", "Carrello e preventivo"),
      target: "estimate",
      route: localePath("/enquiry", it ? "it" : "en"),
      title: t("Check what needs a quote", "Controlla il preventivo"),
      text: t(
        "The summary identifies what still needs pricing. Delivery and timing depend on the destination and the pieces requested.",
        "Il riepilogo indica cosa richiede una quotazione. Consegna e tempistiche dipendono da destinazione e pezzi richiesti.",
      ),
    },
    {
      chapter: t("Cart and quote", "Carrello e preventivo"),
      target: "enquiry",
      route: localePath("/enquiry", it ? "it" : "en"),
      title: t("Prepare a personal quote", "Prepara il preventivo"),
      text: t(
        "Contact details, destination and timing help the studio plan delivery and pricing. This tour ends before a request is submitted.",
        "Recapiti, destinazione e tempi aiutano l’atelier a stimare costi e consegna. La visita termina prima dell’invio.",
      ),
    },
    {
      chapter: t("Cart and quote", "Carrello e preventivo"),
      target: "notes",
      route: localePath("/enquiry", it ? "it" : "en"),
      title: t("Brief the maker", "Descrivi il progetto"),
      text: t(
        "Add a gift message, budget or project requirements for the whole selection. The form checks contact details and dates.",
        "Aggiungi una dedica, il budget o i requisiti dell’intera selezione. Il modulo controlla i recapiti e le date.",
      ),
    },
    {
      chapter: t("Cart and quote", "Carrello e preventivo"),
      target: "reference",
      route: localePath("/enquiry", it ? "it" : "en"),
      title: t("Preview the enquiry", "Anteprima della richiesta"),
      text: t(
        "This sample shows the reference, contact and piece count. Buyers can edit the request. The demo sends nothing and takes no payment.",
        "L’esempio mostra riferimento, recapito e numero di pezzi. Puoi modificare la richiesta. La demo non invia dati né accetta pagamenti.",
      ),
    },
    {
      chapter: t("Ordering guide", "Guida agli ordini"),
      target: "group",
      route: localePath("/how-to-order", it ? "it" : "en"),
      title: t("Plan a group order", "Pianifica un ordine di gruppo"),
      text: t(
        "The ordering guide explains what to include for a team gift or a larger project, from quantities to the preferred date.",
        "La guida indica quali dettagli includere per regali aziendali o progetti più grandi, dalle quantità alla data desiderata.",
      ),
    },
    {
      chapter: t("Ordering guide", "Guida agli ordini"),
      target: "quote",
      route: localePath("/how-to-order", it ? "it" : "en"),
      title: t("Understand a personal quote", "Come nasce il preventivo"),
      text: t(
        "Check how the choice of pieces, quantity and delivery requirements shape an individual quotation.",
        "Scopri come scelta dei pezzi, quantità e necessità di consegna incidono sul preventivo personalizzato.",
      ),
    },
    {
      chapter: t("Ordering guide", "Guida agli ordini"),
      target: "faq",
      route: localePath("/how-to-order", it ? "it" : "en"),
      title: t("Look up an answer", "Consulta le risposte"),
      text: t(
        "Expand a question to check the ordering process before asking the studio about a particular project.",
        "Apri una domanda per verificare le modalità d’ordine prima di contattare l’atelier per un progetto.",
      ),
    },
    {
      chapter: t("Contact", "Contatti"),
      target: "topics",
      route: localePath("/contact", it ? "it" : "en"),
      title: t("Choose a conversation", "Scegli un argomento"),
      text: t(
        "Ask a product question, describe a custom idea or start a project enquiry without a cart.",
        "Chiedi informazioni, descrivi un’idea personalizzata o avvia un progetto anche senza carrello.",
      ),
    },
    {
      chapter: t("Contact", "Contatti"),
      target: "organization",
      route: localePath("/contact", it ? "it" : "en"),
      title: t("Describe a larger project", "Descrivi un progetto più ampio"),
      text: t(
        "Choosing a larger project reveals the organization field and prompts for quantities, timing and destination.",
        "La scelta di un progetto più grande mostra il campo organizzazione e suggerisce di indicare quantità, tempi e destinazione.",
      ),
    },
    {
      chapter: t("Contact", "Contatti"),
      target: "message",
      route: localePath("/contact", it ? "it" : "en"),
      title: t("Review the message", "Rileggi il messaggio"),
      text: t(
        "The contact form checks the details and shows an editable preview with a reference. This sample stays in the browser.",
        "Il modulo controlla i dati e mostra un’anteprima modificabile con un riferimento. Questo esempio resta nel browser.",
      ),
    },
  ];
}

const english = stops(false),
  italian = stops(true);
export function ProductTour({ it, preview }: { it: boolean; preview: (value: string) => void }) {
  const router = useRouter();
  function visit(step: Stop | null) {
    preview(step?.target || "");
    if (!step?.route) return;
    if (location.pathname + location.search !== step.route)
      router.replace(step.route, { scroll: false });
  }
  return (
    <GuidedTour
      floating
      name="CattoCraft"
      italian={it}
      visit={visit}
      steps={it ? italian : english}
      intro={
        it
          ? "Esplora l’atelier, prepara un regalo di esempio e guarda l’anteprima della richiesta. Puoi anche scegliere una funzione qui sopra."
          : "Explore the studio, put together a sample gift and see the quote preview. You can also jump to any feature above."
      }
    />
  );
}
