import { common } from './common.mjs';
import { home } from './home.mjs';
import { pages } from './pages.mjs';
import { admin } from './admin.mjs';

export const messages = { ...common, ...home, ...pages, ...admin };
