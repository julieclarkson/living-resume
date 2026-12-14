// Product identity: name, homepage, and the optional credit link on the web page.
// Living Résumé is free. There is no license check, no store, and no account.
import path from 'node:path';
import { PRODUCT, readJSON } from './util.mjs';

// LIVING_RESUME_PRODUCT_CONFIG is for development and tests.
export const productConfig = () => readJSON(process.env.LIVING_RESUME_PRODUCT_CONFIG || path.join(PRODUCT, 'product.config.json'));
