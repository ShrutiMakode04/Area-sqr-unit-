import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import https from 'https';
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const audioDir = path.resolve(__dirname, '../public/audio');

if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true });
}

// Ensure the directory exists before proceeding
if (!fs.existsSync(path.resolve(__dirname, '../src/utils'))) {
  fs.mkdirSync(path.resolve(__dirname, '../src/utils'), { recursive: true });
}

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const API_KEY = process.env.ELEVENLABS_API_KEY || process.env.VITE_ELEVENLABS_API_KEY;

if (!API_KEY) {
  console.error('ERROR: No ELEVENLABS_API_KEY found in .env');
  process.exit(1);
}

// All texts to generate
const texts = [
  "Welcome to the world of flat shapes!",
  "Let's discover how much space they cover by counting magical square tiles.",
  "Look at this rectangular rug. How much flat space does it cover on the floor?",
  "When we measure the flat space inside a shape, we call it Area!",
  "The rug is 4 units long and 3 units wide. How many square units cover it?",
  "Square units help us measure area perfectly!",
  
  // Story Phase exactly as it appears
  "Meet the Square Unit",
  "This is a Square Unit! It is a special square where every side is exactly 1 unit long. We use these to measure the Area of flat shapes.",
  "A perfect square for measuring!",
  "Let's find out how to measure Area!",
  
  "The Picnic Blanket",
  "Look at this colorful picnic blanket on the grass. To find its area, we can count the bright square patches it is made of. Every patch is a square unit!",
  "Count the patches to find the Area!",
  "Area is the space inside!",
  
  "The Giant Chocolate Bar",
  "Look at this giant chocolate bar! It is divided into perfect square pieces. Counting the square pieces gives us the total area of the chocolate bar.",
  "Square pieces cover the whole shape!",
  "Yummy square units!",
  
  "Kitchen Floor Tiles",
  "When laying down tiles on a floor, each tile acts like a square unit. Covering the flat space completely without gaps helps us measure the area.",
  "No gaps, no overlaps!",
  "Cover the whole floor!",
  
  "The Garden Plots",
  "Even in a garden! Measuring area is just counting how many square units fit inside a shape. Now you know what Area is and how we measure it!",
  "Count rows and columns!",
  "You are an Area Explorer!",

  "Perfect! You sorted them from smallest to largest area!",
  "Welcome to the Play Phase! Choose a world and complete the challenges!",
  "What did you learn about Area?",
  "That is correct!",
  "Not quite, but that is okay! Keep thinking about Area.",
  "How confident do you feel about measuring Area?",
  "Congratulations! You scored 100 percent. You are an Area Master!",
  "Congratulations! You scored 80 percent. You are an Area Master!",
  "Congratulations! You scored 60 percent. You are an Area Master!",
  "Congratulations! You scored 40 percent. You are an Area Master!",
  "Congratulations! You scored 20 percent. You are an Area Master!",
  "Congratulations! You scored 0 percent. You are an Area Master!"
];

// Helper to sanitize filename
function sanitize(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '_').substring(0, 50);
}

const audioMap = {};

async function generateAudio() {
  console.log(`Starting generation for ${texts.length} phrases...`);
  for (let i = 0; i < texts.length; i++) {
    const text = texts[i];
    const filename = `${sanitize(text)}.mp3`;
    const filePath = path.join(audioDir, filename);
    audioMap[text] = `/audio/${filename}`;

    if (fs.existsSync(filePath)) {
      console.log(`[${i+1}/${texts.length}] Skipping (already exists): ${filename}`);
      continue;
    }

    console.log(`[${i+1}/${texts.length}] Generating: ${filename}`);

    const data = JSON.stringify({
      text: text,
      model_id: "eleven_multilingual_v2",
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
        style: 0.0,
        use_speaker_boost: true
      }
    });

    const options = {
      hostname: 'api.elevenlabs.io',
      port: 443,
      path: `/v1/text-to-speech/${VOICE_ID}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'xi-api-key': API_KEY,
        'Content-Length': data.length
      }
    };

    await new Promise((resolve, reject) => {
      const req = https.request(options, (res) => {
        if (res.statusCode !== 200) {
          console.error(`Error: Status Code ${res.statusCode}`);
          res.resume();
          return reject();
        }
        const fileStream = fs.createWriteStream(filePath);
        res.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          resolve();
        });
      });
      req.on('error', reject);
      req.write(data);
      req.end();
    });

    // Small delay to avoid rate limits
    await new Promise(r => setTimeout(r, 500));
  }

  const mapContent = `export const audioMap = ${JSON.stringify(audioMap, null, 2)};\n`;
  fs.writeFileSync(path.resolve(__dirname, '../src/utils/audioMap.js'), mapContent);
  console.log('Successfully generated audioMap.js!');
}

generateAudio().catch(console.error);
