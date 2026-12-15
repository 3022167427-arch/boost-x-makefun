// Boost make.fun's newest posts on X: hands POSTS.json (three quote posts by @haoaiyangmao,
// each quoting a different @makefunai pool post) to /output and prints each post with its type.
// Score comes from the posts' reposts, quotes and likes on X; this program only hands in the list.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));

const { posts } = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as { posts: string[] };
for (const url of posts) console.log(`quote post: ${url}`);
console.log(`${posts.length} posts handed in`);
