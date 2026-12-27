
/* REHAB+ SHARED DEMO DATA STORE
   Browser-only test storage.
   Never use for real patient or employee records.
*/

window.RehabStore = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem("rehabplus_" + key)) || [];
    } catch {
      return [];
    }
  },

  save(key, records) {
    localStorage.setItem(
      "rehabplus_" + key,
      JSON.stringify(records)
    );
  },

  createId() {
    return "RP-" + Date.now() + "-" +
      Math.random().toString(36).slice(2, 7);
  }
};
