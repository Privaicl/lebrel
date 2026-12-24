// Vista previa local del centro de privacidad: node vista-previa.mjs <enlace de vista previa de Privai>
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'

const sitio = path.join(import.meta.dirname, 'sitio')
const origen = await (await fetch(process.argv[2])).text()
const datos = origen.slice(origen.indexOf('<head>') + 6, origen.indexOf('<meta charset'))
const tipos = { '.css': 'text/css', '.avif': 'image/avif', '.png': 'image/png', '.woff2': 'font/woff2' }

http
  .createServer((req, res) => {
    const ruta = new URL(req.url, 'http://x').pathname
    if (ruta === '/') {
      res.setHeader('content-type', 'text/html; charset=utf-8')
      return res.end(fs.readFileSync(path.join(sitio, 'index.html'), 'utf8').replace('<head>', () => `<head>${datos}`))
    }
    const archivo = path.join(sitio, path.normalize(ruta))
    if (!fs.existsSync(archivo) || !fs.statSync(archivo).isFile()) {
      res.statusCode = 404
      return res.end()
    }
    res.setHeader('content-type', tipos[path.extname(archivo)] ?? 'text/plain')
    res.end(fs.readFileSync(archivo))
  })
  .listen(4189, '127.0.0.1', () => console.log('http://localhost:4189'))
