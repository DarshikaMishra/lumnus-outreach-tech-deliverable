import "dotenv/config";
import { db } from "../lib/db";
import { assignExistingCompanies } from "../lib/workspace";

assignExistingCompanies()
  .then(({ companies, drafts }) => console.log(`Assigned ${drafts} open drafts across ${companies} previously unassigned companies.`))
  .catch((error: unknown) => { console.error(error); process.exitCode = 1; })
  .finally(() => db.$disconnect());
