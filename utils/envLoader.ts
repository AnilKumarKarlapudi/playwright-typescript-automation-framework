import fs from 'fs';
import path from 'path';

const env = process.env.TEST_ENV || 'dev';

const configPath = path.resolve(`config/${env}.json`);

const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

export default config;