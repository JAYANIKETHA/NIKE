import fs from 'fs';
import path from 'path';
import https from 'https';

const logosDir = './public/logos';
if (!fs.existsSync(logosDir)){
    fs.mkdirSync(logosDir, { recursive: true });
}

// These are the ones we still need or want to make sure are correct
const logosToDownload = [
  {
    filename: 'tcs.svg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg'
  },
  {
    filename: 'capgemini.svg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Capgemini_201x_logo.svg'
  },
  {
    filename: 'freshworks.svg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Freshworks-vector-logo.svg'
  },
  {
    filename: 'twitter.svg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg'
  }
];

const downloadWithUA = (url, dest, filename) => {
  return new Promise((resolve) => {
    const downloadUrl = (currentUrl) => {
      const options = {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) JobConnectAssetFetcher/1.0'
        }
      };

      https.get(currentUrl, options, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302 || response.statusCode === 307 || response.statusCode === 308) {
          if (response.headers.location) {
            let redirectUrl = response.headers.location;
            if (redirectUrl.startsWith('/')) {
              const parsedUrl = new URL(currentUrl);
              redirectUrl = parsedUrl.origin + redirectUrl;
            }
            downloadUrl(redirectUrl);
            return;
          }
        }
        
        if (response.statusCode !== 200) {
          console.error(`Failed to download ${filename} (status: ${response.statusCode}) from ${currentUrl}`);
          resolve(false);
          return;
        }

        const file = fs.createWriteStream(dest);
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`Downloaded ${filename} successfully.`);
          resolve(true);
        });
      }).on('error', (err) => {
        console.error(`Error downloading ${filename}:`, err.message);
        resolve(false);
      });
    };

    downloadUrl(url);
  });
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const run = async () => {
  for (const logo of logosToDownload) {
    const dest = path.join(logosDir, logo.filename);
    console.log(`Starting download for ${logo.filename}...`);
    const success = await downloadWithUA(logo.url, dest, logo.filename);
    if (!success) {
      console.log(`Retry alternative URL for ${logo.filename} if available...`);
      // Alternative for TCS
      if (logo.filename === 'tcs.svg') {
        const altUrl = 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg';
        await downloadWithUA(altUrl, dest, logo.filename);
      }
      // Alternative for Twitter
      if (logo.filename === 'twitter.svg') {
        const altUrl = 'https://upload.wikimedia.org/wikipedia/commons/c/ce/Twitter_Logo_by_Design_Association.svg';
        await downloadWithUA(altUrl, dest, logo.filename);
      }
    }
    // Wait 1.5 seconds between downloads to avoid rate limits
    await delay(1500);
  }
  console.log("All downloads checked.");
};

run();
