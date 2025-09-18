const http = require('http');
const fs = require('fs');
const url = require('url');
//call back function
serveStatic = function (req, res) {
	let fileName = '.' + url.parse(req.url).pathname; 
	console.log("Request for: " + fileName);

	fs.readFile(fileName, (err, data) => {
		if (err) {
			res.writeHead(404, {'Content-Type': 'text/plain' });
			res.write("404 Not Found\n"); 
			return res.end() 
		} 

		let contentType = 'text/plain';
		if (fileName.endsWith('.jpg')) {
			contentType = 'image/jpg';
		}else if (fileName.endsWith('.html')) {
			contentType = 'text/html';
		}else if (fileName.endsWith('.js')) {
			contentType = 'application/javascript';
		}


	res.writeHead(200, {'Content-Type': contentType });
	res.write(data);
	res.end();
	});
};
 
const myserver = http.createServer(serveStatic); //create a server object
myserver.listen(80, function() {console.log("Listening on port 80" )}); 

