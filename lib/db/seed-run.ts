import { migrate } from "./migrate";
import { seed } from "./seed";

async function run() {
  try {
    await migrate();
    await seed();
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
