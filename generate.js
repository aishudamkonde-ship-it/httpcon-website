const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');

// Extract parts
const head = indexHtml.substring(0, indexHtml.indexOf('<main>'));
const footer = indexHtml.substring(indexHtml.indexOf('<footer class="footer">'));

function extractSection(id) {
    const startStr = `<section id="${id}"`;
    let startIndex = indexHtml.indexOf(startStr);
    if (startIndex === -1) return '';
    
    // Find the end of the section by looking for the next section or </main>
    const nextSectionIndex = indexHtml.indexOf('<section id="', startIndex + 1);
    const mainEndIndex = indexHtml.indexOf('</main>', startIndex);
    
    let endIndex = nextSectionIndex !== -1 && nextSectionIndex < mainEndIndex ? nextSectionIndex : mainEndIndex;
    
    return indexHtml.substring(startIndex, endIndex);
}

const pages = {
    'attend': 'attend',
    'program': 'program',
    'community': 'community',
    'sponsors': 'sponsors',
    'board': 'board',
    'archive': 'archive',
    'about': 'about',
    'contact': 'contact'
};

for (const [page, id] of Object.entries(pages)) {
    const sectionHtml = extractSection(id);
    const pageHtml = `${head}<main class="page-content" style="padding-top: 100px;">\n${sectionHtml}</main>\n${footer}`;
    fs.writeFileSync(`${page}.html`, pageHtml);
}

// CFP Page (doesn't exist in index.html)
const cfpSection = `
        <section id="cfp" class="section bg-white cfp-section reveal">
            <div class="container text-center">
                <h2 class="section-title">Call for Papers</h2>
                <p>Submit your research and ideas for HTTPCON 2025. We are looking for innovative talks on cybersecurity.</p>
                <form class="contact-form" style="max-width: 600px; margin: 2rem auto; text-align: left;">
                    <div class="form-group">
                        <label for="title">Talk Title</label>
                        <input type="text" id="title" required placeholder="Enter talk title">
                    </div>
                    <div class="form-group">
                        <label for="abstract">Abstract</label>
                        <textarea id="abstract" rows="5" required placeholder="Describe your talk"></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Submit Proposal</button>
                </form>
            </div>
        </section>
`;
const cfpHtml = `${head}<main class="page-content" style="padding-top: 100px;">\n${cfpSection}</main>\n${footer}`;
fs.writeFileSync('cfp.html', cfpHtml);

console.log("Pages generated successfully.");
