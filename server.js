import http from 'node:http'

const PORT =  8000
const server = http.createServer(function(req,res){


  res.statusCode = 200
  res.setHeader('Content-Type', 'text/html')
  res.end("<html><h1>The server is working</h2></html>"); 
 
   

}); 

server.listen(PORT, () => console.log(`connected on port ${PORT}`))