
import axios from 'axios';
import * as cheerio from 'cheerio';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const BASE_URL = 'https://startupeable.com/glosario/';
const OUTPUT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/data');

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

async function scrape() {
    console.log(`Fetching ${BASE_URL}...`);
    try {
        const { data } = await axios.get(BASE_URL, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' }
        });
        const $ = cheerio.load(data);

        let categories = [];

        // Select category cards
        $('.kb-topic').each((i, el) => {
            let link = $(el).attr('href');
            if (!link && $(el).prop('tagName') !== 'A') {
                link = $(el).closest('a').attr('href') || $(el).find('a').attr('href');
            }

            if (link && !link.startsWith('http')) {
                link = 'https://startupeable.com' + link;
            }

            const title = $(el).find('.kb-topic__title').text().trim();
            const count = $(el).find('.kb-topic__box-count').text().trim();
            const iconClass = $(el).find('i').attr('class');

            if (link) {
                categories.push({
                    id: i,
                    title,
                    link,
                    count,
                    iconClass,
                    terms: []
                });
            }
        });

        console.log(`Found ${categories.length} categories.`);

        // 1. Fetch Categories to get Terms list
        for (const cat of categories) {
            console.log(`Fetching category list: ${cat.title}...`);
            try {
                const catRes = await axios.get(cat.link, { headers: { 'User-Agent': 'Mozilla/5.0' } });
                const $$ = cheerio.load(catRes.data);

                let termNodes = $$('.mkb-entry-title a');
                if (termNodes.length === 0) termNodes = $$('h2.entry-title a');

                termNodes.each((j, termEl) => {
                    const termTitle = $$(termEl).text().trim();
                    let termLink = $$(termEl).attr('href');
                    if (termLink && !termLink.startsWith('http')) {
                        termLink = 'https://startupeable.com' + termLink;
                    }

                    // Create a slug
                    let slug = termLink.split('/glosario/')[1];
                    if (slug) slug = slug.replace(/\/$/, '');
                    else slug = termLink.split('/').filter(Boolean).pop();

                    let excerpt = $$(termEl).closest('article').find('.mkb-entry-excerpt').text().trim();
                    if (!excerpt) excerpt = $$(termEl).closest('article').find('.entry-content p').first().text().trim();

                    cat.terms.push({
                        title: termTitle,
                        link: termLink,
                        slug,
                        excerpt,
                        content: null,
                        header: null
                    });
                });
            } catch (err) {
                console.error(`  - Error fetching list ${cat.link}: ${err.message}`);
            }
            await new Promise(r => setTimeout(r, 500));
        }

        // 2. Fetch Full Content
        console.log('Starting full content extraction...');
        for (const cat of categories) {
            console.log(`Processing ${cat.terms.length} terms in ${cat.title}`);
            for (const term of cat.terms) {
                process.stdout.write(`  - ${term.title}: `);
                try {
                    const termRes = await axios.get(term.link, { headers: { 'User-Agent': 'Mozilla/5.0' } });
                    const $$$ = cheerio.load(termRes.data);

                    // Specific selectors for Startupeable
                    const headerHtml = $$$('.mkb-page-header').html();
                    let contentHtml = $$$('.mkb-single-content__text').html();

                    if (contentHtml) {
                        // Clean junk
                        $$$('.mkb-single-content__text').find('.sharedaddy, .jp-relatedposts, .mkb-sidebar').remove();
                        contentHtml = $$$('.mkb-single-content__text').html();

                        term.content = contentHtml;
                        term.header = headerHtml;

                        const featuredImage = $$$('.mkb-single-content__featured img').attr('src');
                        if (featuredImage) term.featuredImage = featuredImage;

                        console.log('OK');
                    } else {
                        // Fallback
                        const fallback = $$$('.entry-content').html();
                        if (fallback) {
                            term.content = fallback;
                            console.log('OK (Fallback)');
                        } else {
                            console.log('NO CONTENT FOUND');
                        }
                    }

                } catch (err) {
                    console.log(`ERROR (${err.message})`);
                }
                // Be gentle
                await new Promise(r => setTimeout(r, 400));
            }
        }

        const outputPath = path.join(OUTPUT_DIR, 'glossary-full.json');
        fs.writeFileSync(outputPath, JSON.stringify(categories, null, 2));
        console.log(`\nSaved full data to ${outputPath}`);

        const simpleOutputPath = path.join(OUTPUT_DIR, 'glossary.json');
        fs.writeFileSync(simpleOutputPath, JSON.stringify(categories, null, 2));

    } catch (error) {
        console.error('Error in main scrape:', error);
    }
}

scrape();
