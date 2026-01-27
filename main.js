const { app, BrowserWindow, ipcMain } = require("electron");
const Database = require("better-sqlite3");
const path = require("path");

let db; // 🔥 IMPORTANTE

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1500,
    height: 1300,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const isDev = !app.isPackaged;

  if (isDev) {
    win.loadURL("http://localhost:5173");
  } else {
    const indexPath = path.join(__dirname, "react", "vite-project", "dist", "index.html");
    win.loadFile(indexPath);
  }
};

app.whenReady().then(() => {
  // 📁 Base en carpeta correcta para app instalada
  const userDataPath = app.getPath("userData");
  const dbPath = path.join(userDataPath, "bicis.sqlite");

  db = new Database(dbPath);

  db.prepare(`
    CREATE TABLE IF NOT EXISTS registro (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT,
      apellido TEXT,
      modelo TEXT,
      sena INTEGER
    )
  `).run();

  createWindow();
});

ipcMain.handle("get-bicis", () => {
  return db.prepare("SELECT * FROM registro").all();
});

ipcMain.handle("add-bici", (event, data) => {
  const { nombre, apellido, modelo, sena } = data;

  const stmt = db.prepare(
    "INSERT INTO registro (nombre, apellido, modelo, sena) VALUES (?, ?, ?, ?)"
  );

  const result = stmt.run(nombre, apellido, modelo, sena);

  return {
    success: true,
    id: result.lastInsertRowId,
    nombre,
    apellido,
    modelo,
    sena,
  };
});

ipcMain.handle("remove-bici", (event, id) => {
  db.prepare("DELETE FROM registro WHERE id = ?").run(id);
  return { success: true };
});
