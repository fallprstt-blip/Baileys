import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from "chalk";
console.log(chalk.hex("#00c2ff")(`
  ░██████   ░██    ░██    ░███    
 ░██   ░██   ░██  ░██    ░██░██   
░██     ░██   ░██░██    ░██  ░██  
░██     ░██    ░███    ░█████████ 
░██     ░██   ░██░██   ░██    ░██ 
 ░██   ░██   ░██  ░██  ░██    ░██ 
  ░██████   ░██    ░██ ░██    ░██ 
                                  
  𝗗𝗘𝗩𝗘𝗟𝗢𝗣𝗘𝗥:OxaaNotDev                                 
`));
console.log(chalk.hex("#00c2ff")("./XrZ-pdf — A lightweight Baileys-based WhatsApp Web library for messaging, connection management, and WhatsApp Web integration.\n"));
console.log(chalk.gray("Stay updated with the latest ./XrZ-pdf releases, updates, features, and Baileys developments:"));
console.log(chalk.cyan("https://t.me/xrznullinfo\n"));
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { makeWASocket };
export default makeWASocket;
