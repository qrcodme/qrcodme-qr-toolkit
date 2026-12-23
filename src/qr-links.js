/**
 * Petits constructeurs de contenus à encoder dans un QR code.
 * Aucune dépendance : ces fonctions produisent des chaînes standard
 * (URL, Wi-Fi, vCard, mailto, sms, geo) qu'un générateur QR peut encoder.
 */

function requireText(value, name) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(name + " doit être une chaîne non vide");
  }
  return value.trim();
}

/** Normalise une URL et ajoute https:// si aucun schéma n'est fourni. */
export function buildUrl(input) {
  const raw = requireText(input, "url");
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : "https://" + raw;
  const url = new URL(withScheme);
  if (!["http:", "https:"].includes(url.protocol)) {
    throw new TypeError("Seules les URL http et https sont acceptées");
  }
  return url.toString();
}

/** Ajoute des paramètres UTM sans écraser ceux déjà présents. */
export function buildCampaignUrl(input, { source, medium, campaign } = {}) {
  const url = new URL(buildUrl(input));
  const params = { utm_source: source, utm_medium: medium, utm_campaign: campaign };
  for (const [key, value] of Object.entries(params)) {
    if (value && !url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.toString();
}

function escapeWifi(value) {
  return String(value).replace(/([\\;,:\"])/g, "\\$1");
}

/** Contenu Wi-Fi reconnu par la plupart des appareils photo. */
export function buildWifi({ ssid, password = "", security = "WPA", hidden = false } = {}) {
  const name = requireText(ssid, "ssid");
  const type = security === "nopass" ? "nopass" : security;
  const parts = ["WIFI:T:" + type, "S:" + escapeWifi(name)];
  if (type !== "nopass") parts.push("P:" + escapeWifi(password));
  if (hidden) parts.push("H:true");
  return parts.join(";") + ";;";
}

function escapeVCard(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

/** Carte de contact vCard 3.0 minimale mais valide. */
export function buildVCard({ firstName = "", lastName = "", organization = "", phone = "", email = "", url = "" } = {}) {
  const fullName = [firstName, lastName].filter(Boolean).join(" ").trim();
  if (!fullName && !organization) throw new TypeError("Un nom ou une organisation est requis");
  const lines = ["BEGIN:VCARD", "VERSION:3.0"];
  lines.push("N:" + escapeVCard(lastName) + ";" + escapeVCard(firstName) + ";;;");
  lines.push("FN:" + escapeVCard(fullName || organization));
  if (organization) lines.push("ORG:" + escapeVCard(organization));
  if (phone) lines.push("TEL;TYPE=CELL:" + escapeVCard(phone));
  if (email) lines.push("EMAIL:" + escapeVCard(email));
  if (url) lines.push("URL:" + buildUrl(url));
  lines.push("END:VCARD");
  return lines.join("\r\n");
}

export function buildEmail({ to, subject = "", body = "" } = {}) {
  const address = requireText(to, "to");
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return "mailto:" + address + (query ? "?" + query : "");
}

export function buildSms({ phone, message = "" } = {}) {
  const number = requireText(phone, "phone").replace(/[\s().-]/g, "");
  return "sms:" + number + (message ? "?&body=" + encodeURIComponent(message) : "");
}

export function buildGeo({ latitude, longitude, query = "" } = {}) {
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    throw new RangeError("latitude doit être comprise entre -90 et 90");
  }
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    throw new RangeError("longitude doit être comprise entre -180 et 180");
  }
  const base = "geo:" + latitude + "," + longitude;
  return query ? base + "?q=" + encodeURIComponent(query) : base;
}
