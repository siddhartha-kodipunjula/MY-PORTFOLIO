const fs = require('fs');
const https = require('https');

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      // Follow redirects
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
};

const dirs = [
  'public/images/avatars',
  'public/certificates'
];

dirs.forEach(d => fs.mkdirSync(d, { recursive: true }));

const profilePath = 'public/images/avatars/profile.jpg';
download('https://placehold.co/400x500/png?text=Profile', profilePath).then(() => console.log('Profile downloaded'));

const certs = [
  'ai-tools-be10x.jpg',
  'python-infosys.jpg',
  'c-programming-infosys.jpg',
  'cybersecurity-forage.jpg',
  'pandas-infosys.jpg',
  'data-analytics-nptel.jpg',
  'data-science-hp.jpg',
  'ai-ml-nielit.jpg',
  'oracle-vce.jpg',
  'powerbi-forage.jpg',
  'powerbi-techtip24.jpg',
  'java-nptel.jpg'
];

certs.forEach(c => {
  download('https://placehold.co/600x400/png?text=Certificate', 'public/certificates/' + c).then(() => console.log('Downloaded ' + c));
});
