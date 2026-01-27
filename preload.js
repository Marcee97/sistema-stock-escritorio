const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld("api", {
    getBicis: () => ipcRenderer.invoke("get-bicis"),
    addBici: (data) => ipcRenderer.invoke("add-bici", data),

    removeBici: (id) => ipcRenderer.invoke("remove-bici", id)
})
