// Every published page, in navigation order. Each entry renders itself in 'en' and 'fr'.
import { home } from './home.mjs';
import { SOLUTION_PAGES } from './solutions.mjs';
import { SERVICE_PAGES } from './services.mjs';
import { AI_PAGES } from './ai.mjs';
import { PRODUCT_PAGES } from './products.mjs';
import { INSIGHT_PAGES } from './insights.mjs';
import { WORK_PAGES } from './work.mjs';
import { COMPANY_PAGES } from './company.mjs';
import { LEGAL_PAGES } from './legal.mjs';

export const PAGES = [home, ...SOLUTION_PAGES, ...SERVICE_PAGES, ...AI_PAGES, ...PRODUCT_PAGES, ...INSIGHT_PAGES, ...WORK_PAGES, ...COMPANY_PAGES, ...LEGAL_PAGES];
