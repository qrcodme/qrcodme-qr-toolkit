import test from "node:test";
import assert from "node:assert/strict";
import {
  buildCampaignUrl,
  buildEmail,
  buildGeo,
  buildSms,
  buildUrl,
  buildVCard,
  buildWifi,
} from "../src/qr-links.js";

test("buildUrl ajoute https et rejette les schémas dangereux", () => {
  assert.equal(buildUrl("example.com/menu"), "https://example.com/menu");
  assert.throws(() => buildUrl("javascript:alert(1)"), TypeError);
});

test("buildCampaignUrl ajoute les UTM sans les écraser", () => {
  const url = buildCampaignUrl("https://example.com/?utm_source=affichage", {
    source: "qr",
    medium: "print",
    campaign: "ete",
  });
  assert.match(url, /utm_source=affichage/);
  assert.match(url, /utm_medium=print/);
  assert.match(url, /utm_campaign=ete/);
});

test("buildWifi échappe les séparateurs", () => {
  assert.equal(
    buildWifi({ ssid: "Café; invités", password: "a,b:c" }),
    "WIFI:T:WPA;S:Café\\; invités;P:a\\,b\\:c;;",
  );
  assert.equal(buildWifi({ ssid: "Ouvert", security: "nopass" }), "WIFI:T:nopass;S:Ouvert;;");
});

test("buildVCard produit une carte complète", () => {
  const card = buildVCard({
    firstName: "Ada",
    lastName: "Lovelace",
    email: "ada@example.com",
    url: "example.com",
  });
  assert.match(card, /BEGIN:VCARD/);
  assert.match(card, /FN:Ada Lovelace/);
  assert.match(card, /URL:https:\/\/example.com\//);
});

test("e-mail, SMS et géolocalisation", () => {
  assert.equal(
    buildEmail({ to: "bonjour@example.com", subject: "Devis QR" }),
    "mailto:bonjour@example.com?subject=Devis+QR",
  );
  assert.equal(buildSms({ phone: "+33 6 12 34 56 78", message: "Bonjour !" }), "sms:+33612345678?&body=Bonjour%20!");
  assert.equal(buildGeo({ latitude: 48.8566, longitude: 2.3522 }), "geo:48.8566,2.3522");
  assert.throws(() => buildGeo({ latitude: 100, longitude: 0 }), RangeError);
});
