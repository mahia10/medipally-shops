// Settings for Medipally Shops.
window.CONFIG = {
  // From Firebase: Project settings > General > Your apps > SDK setup and configuration.
  // These values are not secret. firestore.rules decides who can add or change shops.
  // While projectId is empty, the website shows the list in shops.csv.
  FIREBASE: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  },

  // WhatsApp number for "Suggest a shop" and "Report a wrong number". Everyone can see it.
  OWNER_WHATSAPP: "",

  // Optional: your code from goatcounter.com, to count visits and Call / WhatsApp taps.
  GOATCOUNTER: ""
};
