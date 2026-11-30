import { cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const phone = '647-513-2058';
const email = 'aestheticsw22@gmail.com';
const address = '7131 Bathurst Street, Thornhill, ON';
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const hours = 'Monday–Friday, 10 am–7 pm<br>Saturday–Sunday, 10 am–4 pm';
const groups = [
  ['Injectables', 'injectables', 'Explore options for expression lines, facial volume and definition.', [
    ['Botox & Dysport', 'botox-dysport', 'Explore neuromodulator treatments for expression lines such as forehead lines, frown lines and crow’s feet.'],
    ['Dermal Fillers', 'dermal-fillers', 'Explore injectable treatments for facial volume and definition, including the lips and cheeks.'],
  ]],
  ['Skin Rejuvenation', 'skin-rejuvenation', 'Find treatments for hydration, tone and texture.', [
    ['Facials & Hydrafacials', 'facials-hydrafacials', 'Explore professional cleansing and hydration tailored to your skin.'],
    ['Chemical Peels', 'chemical-peels', 'Discuss professional exfoliation options for uneven tone and texture.'],
    ['Microneedling', 'microneedling', 'Ask about microneedling for concerns such as uneven texture and the appearance of acne scars.'],
    ['Skin Revitalization', 'skin-revitalization', 'Discuss treatment options for dullness, uneven tone and other changes in skin appearance.'],
  ]],
  ['Laser Treatments', 'laser-treatments', 'Explore options for unwanted hair, laxity and visible veins.', [
    ['Laser Hair Removal', 'laser-hair-removal', 'Explore laser hair reduction options for the face and body.'],
    ['Skin Tightening', 'skin-tightening', 'Ask about non-surgical treatment options for skin laxity.'],
    ['Vein Treatment', 'vein-treatment', 'Discuss treatment options for visible spider veins and small surface vessels.'],
  ]],
  ['Body Contouring', 'body-contouring', 'Explore non-invasive options for shaping and definition.', [
    ['Face & Body Sculpting', 'face-body-sculpting', 'Discuss non-invasive sculpting options for targeted areas of the face and body.'],
  ]],
];

const nav = [['Home','/'],['About','/about'],['Services','/services'],['Contact','/contact']];
const image = (slug, alt = '', eager = false) => `<img src="/images/${slug}.png" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const button = (label, href, secondary = false) => `<a class="button${secondary ? ' secondary' : ''}" href="${href}">${label}</a>`;
const book = button('Book a consultation', '/contact');
const textIntro = (tag, heading, copy) => `<section class="intro wrap"><p class="eyebrow">${tag}</p><h1>${heading}</h1><p class="lead">${copy}</p></section>`;
const cta = `<section class="cta wrap"><div><p class="eyebrow">Complimentary consultation</p><h2>Find the right treatment for you.</h2><p>Tell us what you’d like to address and we’ll talk through your options.</p></div>${book}</section>`;

function shell(title, description, active, body, noindex = false) {
  return `<!doctype html>
<html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Rejuve Aesthetic Clinic</title><meta name="description" content="${description}">${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#f9f6f0"><link rel="stylesheet" href="/styles.css"></head>
<body><a class="skip" href="#main">Skip to content</a><header class="header"><div class="wrap header-inner">
<a class="brand" href="/" aria-label="Rejuve Aesthetic Clinic home">Rejuve<span>Aesthetic Clinic</span></a>
<nav aria-label="Main navigation">${nav.map(([label, href]) => `<a href="${href}"${active === href ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>${book}
</div></header><main id="main">${body}</main>
<footer><div class="wrap footer-grid"><div><a class="brand" href="/">Rejuve<span>Aesthetic Clinic</span></a><p>Personalized aesthetic care in Thornhill.</p></div><div><h2>Visit</h2><a href="${directions}">${address}</a><p>${hours}</p></div><div><h2>Get in touch</h2><a href="tel:+16475132058">${phone}</a><br><a href="mailto:${email}">${email}</a><p><a href="https://www.instagram.com/botoxfillersnmore/">Instagram</a> · <a href="https://www.facebook.com/share/1aUaE28tpz/">Facebook</a></p></div></div></footer></body></html>`;
}

async function page(file, ...parts) {
  const destination = join('dist', file);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, shell(...parts));
}

await cp('public', 'dist', { recursive: true });

await page('index.html', 'Aesthetic Treatments in Thornhill', 'Explore injectables, skin rejuvenation, laser treatments and body contouring at Rejuve in Thornhill.', '/', `
<section class="wrap hero"><div><p class="eyebrow">Aesthetic clinic · Thornhill, Ontario</p><h1>Aesthetic care, tailored to you.</h1><p class="lead">Explore injectables, skin rejuvenation, laser treatments and body contouring. Start with a conversation about what you’d like to address.</p><div class="actions">${book}${button('Explore treatments', '/services', true)}</div></div><div class="hero-photo">${image('hero', '', true)}</div></section>
<section class="wrap section"><p class="eyebrow">Our services</p><h2>Find a treatment</h2><div class="grid">${groups.map(([name, slug, copy, services]) => `<a class="card" href="/services#${slug}">${image(services[0][1])}<div><h3>${name}</h3><p>${copy}</p><span>Explore ${name.toLowerCase()}</span></div></a>`).join('')}</div></section>${cta}`);

await page('services.html', 'Services', 'Browse all ten aesthetic treatments at Rejuve Aesthetic Clinic in Thornhill.', '/services', `
${textIntro('Rejuve Aesthetic Clinic', 'Aesthetic treatments', 'Explore our treatments by category and learn what you can discuss at a complimentary consultation.')}
<nav class="wrap jump" aria-label="Treatment categories">${groups.map(([name, slug]) => `<a href="#${slug}">${name}</a>`).join('')}</nav>
${groups.map(([name, slug, copy, services]) => `<section class="wrap section service-group" id="${slug}"><h2>${name}</h2><p class="lead">${copy}</p><div class="grid">${services.map(([service, treatment, summary]) => `<a class="card" href="/services/${treatment}">${image(treatment)}<div><h3>${service}</h3><p>${summary}</p><span>View treatment</span></div></a>`).join('')}</div></section>`).join('')}${cta}`);

for (const [name, group, , services] of groups) {
  for (const [service, slug, summary] of services) {
    await page(`services/${slug}.html`, `${service} in Thornhill`, summary, '/services', `
<section class="wrap hero detail"><div><a class="back" href="/services#${group}">All ${name.toLowerCase()}</a><p class="eyebrow">${name}</p><h1>${service}</h1><p class="lead">${summary}</p><div class="actions">${book}${button(`Call ${phone}`, 'tel:+16475132058', true)}</div></div><div class="hero-photo">${image(slug, '', true)}</div></section>
<section class="wrap section visit"><div><h2>Your consultation</h2><p>We’ll talk about your goals, review whether ${service} is suitable for you and explain what to expect before and after treatment.</p></div><div><h2>Questions to ask</h2><ul><li>What results can I reasonably expect?</li><li>What are the risks and potential side effects?</li><li>What does recovery or aftercare involve?</li></ul></div></section>${cta}`);
  }
}

await page('about.html', 'About', 'Learn about Rejuve Aesthetic Clinic and its approach to personalized treatment in Thornhill.', '/about', `
<section class="wrap hero"><div><p class="eyebrow">About Rejuve</p><h1>Personalized care in Thornhill.</h1><p class="lead">Rejuve offers aesthetic treatments for the face and body, from injectables to skin rejuvenation. We begin by listening to your goals and talking through which options may suit you.</p><div class="actions">${button('Explore treatments', '/services') }</div></div><div class="hero-photo">${image('clinic', '', true)}</div></section>
<section class="wrap section visit"><div><h2>What to expect</h2><p>During your consultation, you can ask questions about the treatment, timing and aftercare. Together, we’ll discuss a plan that fits your goals and lifestyle.</p></div><div><h2>Visit the clinic</h2><p>${address}</p><p>${hours}</p><a href="${directions}">Get directions</a></div></section>${cta}`);

await page('contact.html', 'Contact & Consultations', 'Call or email Rejuve Aesthetic Clinic to request a complimentary consultation in Thornhill.', '/contact', `
${textIntro('Rejuve Aesthetic Clinic', 'Book a consultation', 'Call or email us to request a complimentary consultation or ask about a treatment.')}
<section class="wrap section visit"><div><h2>Contact the clinic</h2><div class="actions">${button(`Call ${phone}`, 'tel:+16475132058')}${button('Email the clinic', `mailto:${email}?subject=Consultation%20request`, true)}</div><p>${email}</p></div><div><h2>Find us in Thornhill</h2><address>${address}</address><p>${hours}</p><a href="${directions}">Get directions</a></div></section>`);

await page('404.html', 'Page unavailable', 'Find treatments and contact information for Rejuve Aesthetic Clinic.', '', `${textIntro('Rejuve Aesthetic Clinic', 'Page unavailable', 'Browse our treatments or contact the clinic for help.')}<section class="wrap section actions">${button('View treatments', '/services')}${book}</section>`, true);
