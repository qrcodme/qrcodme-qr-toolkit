# qrcodme-qr-toolkit

Petits exemples JavaScript, sans dépendance, pour construire correctement le **contenu** à encoder dans un QR code : URL, lien de campagne UTM, Wi-Fi, carte de contact vCard, e-mail, SMS et géolocalisation.

Ce dépôt ne dessine pas l'image du QR code. Il produit les chaînes standardisées qu'un générateur QR — par exemple [qrcodme.com](https://qrcodme.com) — peut ensuite encoder.

## Démarrage rapide

Prérequis : Node.js 18 ou plus récent. Aucune installation de paquet n'est nécessaire.

```bash
git clone https://github.com/qrcodme/qrcodme-qr-toolkit.git
cd qrcodme-qr-toolkit
npm run demo
npm test
```

## Exemple

```js
import { buildCampaignUrl, buildWifi, buildVCard } from "./src/qr-links.js";

const lien = buildCampaignUrl("example.com/menu", {
  source: "qr",
  medium: "affiche",
  campaign: "ouverture",
});
// https://example.com/menu?utm_source=qr&utm_medium=affiche&utm_campaign=ouverture

const wifi = buildWifi({ ssid: "Café invités", password: "bienvenue" });
// WIFI:T:WPA;S:Café invités;P:bienvenue;;

const carte = buildVCard({
  firstName: "Ada",
  lastName: "Lovelace",
  email: "ada@example.com",
  url: "example.com",
});
```

Passez ensuite `lien`, `wifi` ou `carte` au générateur QR de votre choix.

## Fonctions disponibles

| Fonction | Contenu produit | Point d'attention |
| --- | --- | --- |
| `buildUrl(input)` | URL http/https normalisée | Ajoute `https://` si le schéma est absent et rejette les autres schémas |
| `buildCampaignUrl(input, options)` | URL avec paramètres UTM | N'écrase pas un paramètre UTM déjà présent |
| `buildWifi(options)` | Chaîne `WIFI:…` | Échappe `\\`, `;`, `,`, `:` et `"` dans le SSID et le mot de passe |
| `buildVCard(options)` | vCard 3.0 | Échappe les virgules, points-virgules et retours à la ligne |
| `buildEmail(options)` | Lien `mailto:` | Encode l'objet et le corps |
| `buildSms(options)` | Lien `sms:` | Nettoie les espaces et la ponctuation du numéro |
| `buildGeo(options)` | Lien `geo:` | Vérifie que latitude et longitude sont dans les bornes valides |

Voir [`examples/demo.js`](examples/demo.js) pour un programme complet et [`test/qr-links.test.js`](test/qr-links.test.js) pour les cas vérifiés par `npm test`.

## Bonnes pratiques avant d'imprimer un QR code

1. Testez le code imprimé avec au moins deux téléphones différents.
2. Gardez une marge blanche (zone de silence) autour du code.
3. Préférez une URL courte : moins le contenu est long, plus les modules du QR sont grands et lisibles.
4. Pour un lien de campagne, vérifiez les paramètres UTM avant l'impression.
5. Ne mettez jamais un mot de passe sensible dans un QR Wi-Fi affiché publiquement.

## À propos de QRcodme — transparence

**Divulgation :** je suis le fondateur de [qrcodme.com](https://qrcodme.com) et le mainteneur de ce dépôt. Le lien vers QRcodme ci-dessus est donc un lien vers mon propre service, pas une recommandation indépendante. Le code de ce dépôt fonctionne sans QRcodme et peut être utilisé avec n'importe quel générateur.

D'après la page d'accueil de qrcodme.com consultée le 23 décembre 2026 :

- **Guest (invité), gratuit, sans inscription :** 16 types de QR codes et 34 types de codes-barres, sans génération d'images par IA (0/mois), sans QR code enregistré et sans QR code dynamique.
- **Premium :** affiché comme gratuit uniquement pour les 1 000 premiers abonnés, avec notamment 100 images IA/mois, 100 QR codes enregistrés, 50 QR codes dynamiques et la génération en lot jusqu'à 1 000 codes. Ce n'est donc pas une gratuité permanente ni illimitée pour tout le monde.

Les offres peuvent évoluer : vérifiez les conditions en vigueur sur [qrcodme.com](https://qrcodme.com) avant de vous y fier.

## Licence

Code publié sous licence [MIT](LICENSE) : vous pouvez le réutiliser dans vos propres projets, y compris commerciaux, en conservant l'avis de licence.
