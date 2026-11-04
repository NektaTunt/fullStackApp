import http from 'node:http'
import { serveStatic } from './serveStatic.js';

const PORT =  8000

const __dirname = import.meta.dirname

const server = http.createServer((req,res)=> {

  serveStatic(__dirname)
  console.log(serveStatic(__dirname))

  res.statusCode = 200
  res.setHeader('Content-Type', 'text/html')
  res.end("<html><h1>The server is working</h2></html>"); 
 
   

}); 

server.listen(PORT, () => console.log(`connected on port ${PORT}`))