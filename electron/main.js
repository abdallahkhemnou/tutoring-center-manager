const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const os = require('os');

ipcMain.handle('ping', () => {
  return `Hello from the main process! This PC is called ${os.hostname()}`;
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });
  win.loadURL('http://localhost:5173');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());