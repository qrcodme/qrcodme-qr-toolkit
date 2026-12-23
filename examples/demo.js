// Lancez : npm run demo
// Chaque ligne affichée est le contenu exact à passer à un générateur QR.
import {
  buildCampaignUrl,
  buildEmail,
  buildGeo,
  buildSms,
  buildVCard,
  buildWifi,
} from "../src/qr-links.js";

const exemples = {
  "Lien de campagne": buildCampaignUrl("example.com/menu", {
    source: "qr",
    medium: "affiche",
    campaign: "ouverture",
  }),
  "Wi-Fi invités": buildWifi({ ssid: "Café invités", password: "bienvenue" }),
  "E-mail": buildEmail({ to: "bonjour@example.com", subject: "Demande de devis" }),
  "SMS": buildSms({ phone: "+33 6 12 34 56 78", message: "Bonjour !" }),
  "Lieu": buildGeo({ latitude: 48.8566, longitude: 2.3522, query: "Paris" }),
};

for (const [nom, contenu] of Object.entries(exemples)) {
  console.log(nom + " : " + contenu);
}

console.log("\nCarte de contact :");
console.log(buildVCard({
  firstName: "Ada",
  lastName: "Lovelace",
  organization: "Exemple",
  email: "ada@example.com",
  url: "example.com",
}));
