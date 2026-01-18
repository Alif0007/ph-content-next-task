const http = require('http');

function testApi() {
    const options = {
        hostname: 'localhost',
        port: 3000,  // Updated to port 3000
        path: '/api/news',
        method: 'GET'
    };

    const req = http.request(options, (res) => {
        let data = '';

        res.on('data', (chunk) => {
            data += chunk;
        });

        res.on('end', () => {
            try {
                const jsonData = JSON.parse(data);
                console.log('Status:', res.statusCode);
                console.log('Number of records:', jsonData.data.length);
                console.log('Sample records:');
                jsonData.data.slice(0, 3).forEach((item, index) => {
                    console.log(`${index + 1}. ${item.title}`);
                });
            } catch (error) {
                console.error('JSON Parse Error:', error);
                console.log('Raw data length:', data.length);
                console.log('First 500 chars:', data.substring(0, 500));
            }
        });
    });

    req.on('error', (error) => {
        console.error('Request Error:', error);
    });

    req.end();
}

testApi();