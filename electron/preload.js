const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('unis', {
  platform: process.platform,
  versions: process.versions,
});