(function () {
  const STORAGE_KEY = 'typhoon_dcs_kneeboard_state_v1';

  window.notebookAppApi = {
    async getAppState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },

    async setAppState(state) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        // Ignore quota or restricted storage errors
      }
    },

    triggerFileDownload({ content, contentType = 'text/plain', filename = 'download.txt' }) {
      const blob = new Blob([content], { type: `${contentType};charset=utf-8` });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    notifyAppReady() {
      // No-op in standalone browser / GitHub Pages
    }
  };
})();
