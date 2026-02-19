const dns = require('dns');

const domain = 'cluster0.8uslw.mongodb.net';

console.log(`Resolving TXT for ${domain}...`);

dns.resolveTxt(domain, (err, records) => {
    if (err) {
        console.error('DNS Resolution Error:', err);
    } else {
        console.log('TXT Records:', records);
    }
});
