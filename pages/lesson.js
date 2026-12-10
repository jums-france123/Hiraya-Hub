import { lessons } from "../data/lessons.js";
import { lessonContent, lessonSources } from "../data/lesson-content.js";
import { lessonIllustrations } from "../data/lesson-illustrations.js";

const wrapDiagramLabel = (value, maxChars = 14) => {
    const words = String(value).trim().split(/\s+/).filter(Boolean);
    const lines = [];
    let line = "";

    for (const originalWord of words) {
        // Split unusually long words so they cannot spill into a neighboring card.
        const chunks = originalWord.match(new RegExp(`.{1,${maxChars}}`, "g")) || [originalWord];
        for (const word of chunks) {
            const candidate = line ? `${line} ${word}` : word;
            if (candidate.length > maxChars && line) {
                lines.push(line);
                line = word;
            } else {
                line = candidate;
            }
        }
    }

    if (line) lines.push(line);
    return lines;
};

const renderFlowDiagram = (steps, variant = "main") => {
    const items = steps || [];
    if (!items.length) return "";

    const count = items.length;
    const cardWidth = count > 5 ? 132 : count > 4 ? 150 : 174;
    const gap = count > 5 ? 24 : 34;
    const total = count * cardWidth + (count - 1) * gap;
    const start = (960 - total) / 2;
    const y = variant === "zoom" ? 38 : 48;
    const height = variant === "zoom" ? 126 : 132;
    const maxChars = cardWidth <= 132 ? 12 : cardWidth <= 150 ? 14 : 17;
    const fontSize = cardWidth <= 132 ? 14 : cardWidth <= 150 ? 15 : 16;

    const nodes = items.map((label, i) => {
        const x = start + i * (cardWidth + gap);
        const lines = wrapDiagramLabel(label, maxChars);
        const lineHeight = 18;
        const textHeight = Math.max(0, lines.length - 1) * lineHeight;
        const firstLineY = y + height / 2 - textHeight / 2 + 5;
        const text = lines.map((line, lineIndex) =>
            `<tspan x="${x + cardWidth / 2}" dy="${lineIndex === 0 ? 0 : lineHeight}">${escapeHTML(line)}</tspan>`
        ).join("");
        const arrow = i < count - 1
            ? `<path class="lesson-diagram-arrow" d="M ${x + cardWidth + 4} ${y + height / 2} h ${gap - 12} m -7 -6 l 7 6 -7 6" />`
            : "";

        return `<g class="lesson-diagram-node">
            <rect x="${x}" y="${y}" width="${cardWidth}" height="${height}" rx="16" />
            <circle cx="${x + 20}" cy="${y + 20}" r="11" />
            <text class="lesson-diagram-number" x="${x + 20}" y="${y + 24}">${i + 1}</text>
            <text class="lesson-diagram-label" x="${x + cardWidth / 2}" y="${firstLineY}" text-anchor="middle" style="font-size:${fontSize}px">${text}</text>
        </g>${arrow}`;
    }).join("");

    const svgHeight = variant === "zoom" ? 204 : 220;
    return `<svg class="lesson-diagram-svg lesson-diagram-svg--${variant}" viewBox="0 0 960 ${svgHeight}" role="img" aria-label="${escapeHTML(items.join(" then "))}">
        <line class="lesson-diagram-baseline" x1="30" y1="${svgHeight - 16}" x2="930" y2="${svgHeight - 16}" />
        ${nodes}
    </svg>`;
};

const renderLessonIllustration = (visual, variant = "main") => {
    if (!visual) return "";
    const heading = variant === "zoom" ? visual.zoomTitle : visual.title;
    const steps = variant === "zoom" ? visual.zoom : visual.steps;
    const caption = variant === "zoom" ? "Follow each stage to see how the idea works." : visual.caption;
    return `<figure class="lesson-visual lesson-visual--${variant}">
        <figcaption><span class="lesson-visual-eyebrow">${variant === "zoom" ? "CONCEPT BREAKDOWN" : "VISUAL GUIDE"}</span>
            <h3>${escapeHTML(heading)}</h3><p>${escapeHTML(caption)}</p></figcaption>
        ${variant === "main" ? `<div class="lesson-photo-panel" data-topic-photo>
            <div class="lesson-photo-frame">
                <img data-topic-image="${escapeHTML(heading)}" alt="${escapeHTML(heading)}" loading="lazy" decoding="async">
            </div>
            <div class="lesson-photo-credit"><span>TOPIC IMAGE</span><a data-topic-image-source target="_blank" rel="noopener noreferrer">View image source</a></div>
        </div>` : ""}
        <div class="lesson-diagram-scroll">${renderFlowDiagram(steps, variant)}</div>
        <p class="lesson-visual-hint">Use the image to recognize the topic, then follow the diagram to understand how its parts or stages connect.</p>
    </figure>`;
};


const subjectKeys = { "earth-science": "earthScience", earthScience: "earthScience" };
const subjectSlugs = { earthScience: "earth-science" };
const subjectAccents = {
    biology: "#236d52", earthScience: "#315f79", astronomy: "#713d78",
    algebra: "#146c72", geometry: "#98752c", statistics: "#4b4b83",
    html: "#b9542c", css: "#315fc3", javascript: "#8b7410"
};

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

// Build original, topic-specific SVG illustrations for Core Concepts.
// These are drawn locally from the concept title, explanation, and subject:
// no generic article thumbnails or book-cover search results are used.
const conceptIllustrationMarkup = {
    cell: `<ellipse class="ci-soft" cx="260" cy="116" rx="174" ry="88"/><ellipse class="ci-outline" cx="260" cy="116" rx="174" ry="88"/><circle class="ci-accent" cx="254" cy="112" r="39"/><circle class="ci-outline" cx="254" cy="112" r="39"/><circle class="ci-soft" cx="266" cy="101" r="12"/><ellipse class="ci-outline" cx="148" cy="88" rx="30" ry="13" transform="rotate(-24 148 88)"/><path class="ci-line" d="M126 91q20-18 43-4M342 149q25-21 47-3q-8 24-33 20q-14-3-14-17Z"/><path class="ci-line" d="M353 147q12 13 25 12"/><circle class="ci-dot" cx="197" cy="158" r="8"/><circle class="ci-dot" cx="306" cy="66" r="7"/><circle class="ci-dot" cx="316" cy="169" r="6"/><circle class="ci-dot" cx="190" cy="65" r="5"/>`,
    dna: `<path class="ci-line ci-heavy" d="M176 24C400 70 120 160 344 206"/><path class="ci-line ci-heavy" d="M344 24C120 70 400 160 176 206"/><path class="ci-line" d="M213 35l94 0M188 58l144 0M177 83l166 0M178 109l164 0M188 135l144 0M213 161l94 0M245 187l30 0"/><circle class="ci-dot" cx="176" cy="24" r="7"/><circle class="ci-dot" cx="344" cy="24" r="7"/><circle class="ci-soft" cx="260" cy="116" r="103"/>`,
    plant: `<circle class="ci-soft" cx="390" cy="57" r="34"/><circle class="ci-accent" cx="390" cy="57" r="19"/><path class="ci-line ci-heavy" d="M255 200V79"/><path class="ci-accent-fill" d="M255 130q-83-70-112-15q33 58 112 15Z"/><path class="ci-accent-fill" d="M255 104q72-83 105-31q-28 57-105 31Z"/><path class="ci-line" d="M255 130q-57-27-91-20M255 104q50-33 82-31"/><path class="ci-line" d="M102 205h306"/><path class="ci-arrow" d="M120 72h76m-12-9 12 9-12 9M322 187h76m-12-9 12 9-12 9"/><text class="ci-label" x="112" y="57">CO₂</text><text class="ci-label" x="360" y="216">O₂</text><path class="ci-line" d="M222 200q-24 15-42 0m75 0q-7 22-17 22m18-22q10 22 20 22"/>`,
    foodweb: `<path class="ci-line" d="M128 80L250 45L384 80M128 80L250 175L384 80M250 45V175"/><circle class="ci-soft" cx="128" cy="80" r="39"/><circle class="ci-soft" cx="250" cy="45" r="35"/><circle class="ci-soft" cx="384" cy="80" r="39"/><circle class="ci-soft" cx="250" cy="175" r="39"/><path class="ci-line ci-heavy" d="M111 92q16-29 33 0M115 91l-4 13m37-13 4 13M231 57q19-25 38 0M235 56l-4 9m38-9 4 9M365 90q18-27 38 0M369 89l-4 11m38-11 4 11"/><path class="ci-accent-fill" d="M235 181l15-26 15 26Z"/><path class="ci-line" d="M250 181v15"/><path class="ci-arrow" d="M174 75l34-22m-13 0 13 0-5 12M292 52l52 20m-13-1 13 1-6-12M250 85v47m-7-10 7 10 7-10"/>`,
    body: `<path class="ci-soft" d="M224 27q36-19 72 0l19 39q-2 33-22 49l16 88H211l16-88q-20-16-22-49Z"/><path class="ci-outline" d="M224 27q36-19 72 0l19 39q-2 33-22 49l16 88H211l16-88q-20-16-22-49Z"/><path class="ci-line ci-heavy" d="M260 54v42"/><path class="ci-accent-fill" d="M252 67q-39-27-42 15q2 29 42 35q-6-27 0-50ZM268 67q39-27 42 15q-2 29-42 35q6-27 0-50Z"/><path class="ci-line" d="M260 103q-19 8-7 24q12 10 21-5q8-14-14-19Z"/><path class="ci-line" d="M260 45V19m-8 9 8-9 8 9M260 140v46m-8-9 8 9 8-9"/><circle class="ci-dot" cx="260" cy="111" r="6"/>`,
    classify: `<path class="ci-line ci-heavy" d="M260 42v36M260 78H150v35M260 78h110v35M150 113v26m-30 0h60m180-26v26m-30 0h60"/><rect class="ci-soft" x="205" y="18" width="110" height="42" rx="13"/><rect class="ci-soft" x="92" y="113" width="116" height="42" rx="13"/><rect class="ci-soft" x="312" y="113" width="116" height="42" rx="13"/><circle class="ci-accent" cx="150" cy="190" r="22"/><circle class="ci-accent" cx="370" cy="190" r="22"/><path class="ci-line" d="M150 168v-13m220 13v-13"/>`,
    earth: `<circle class="ci-soft" cx="260" cy="116" r="102"/><circle class="ci-outline" cx="260" cy="116" r="102"/><circle class="ci-accent-fill" cx="260" cy="116" r="77"/><circle class="ci-outline" cx="260" cy="116" r="77"/><circle class="ci-soft" cx="260" cy="116" r="43"/><circle class="ci-accent" cx="260" cy="116" r="20"/><path class="ci-line" d="M260 14v30m0 144v30M158 116h40m124 0h40"/><path class="ci-arrow" d="M366 51l37-27m-14 0 14 0-3 13"/><text class="ci-label" x="412" y="24">Layers</text>`,
    tectonics: `<path class="ci-soft" d="M48 122l174-42 74 36-15 38H48Z"/><path class="ci-accent-fill" d="M296 116l66-38 112 43v33H281Z"/><path class="ci-line ci-heavy" d="M52 159h420"/><path class="ci-line" d="M48 122l174-42 74 36M296 116l66-38 112 43"/><path class="ci-arrow" d="M135 55h74m-12-9 12 9-12 9M385 55h-74m12-9-12 9 12 9"/><path class="ci-line" d="M274 111q-20-22-5-47q17 25 5 47Z"/><path class="ci-accent" d="M266 60l8-20 8 20Z"/><path class="ci-line" d="M85 178q40-15 80 0t80 0t80 0t80 0t80 0"/>`,
    climate: `<circle class="ci-accent-fill" cx="125" cy="77" r="33"/><path class="ci-line" d="M125 26V12m0 130v-14M74 77H60m130 0h-14M89 41l-10-10m92 92-10-10m0-72 10-10m-92 92-10-10"/><path class="ci-soft" d="M247 95q0-31 32-31q17-37 57-18q22 11 20 36q35 2 35 31q0 26-31 26H276q-29 0-29-26Z"/><path class="ci-line" d="M272 151l-10 25m45-25-10 25m45-25-10 25"/><path class="ci-arrow" d="M222 50q45-42 93-15m-13-2 13 2-7 11M355 190q-51 31-102 3m13 0-13-3 7-10"/><path class="ci-line" d="M80 205h360"/>`,
    rock: `<path class="ci-soft" d="M72 166q65-36 125-10t117-4t134 4v45H72Z"/><path class="ci-accent-fill" d="M72 139q65-36 125-10t117-4t134 4v37q-67-14-134-4t-117 4q-60-26-125 10Z"/><path class="ci-line" d="M72 139q65-36 125-10t117-4t134 4M72 166q65-36 125-10t117-4t134 4"/><path class="ci-outline" d="M200 118l24-55 29 55 28-42 22 44"/><path class="ci-line" d="M224 63l-8-17m37 72 10-21m10 21 15-23"/><circle class="ci-dot" cx="128" cy="97" r="7"/><circle class="ci-dot" cx="358" cy="109" r="8"/>`,
    ocean: `<path class="ci-soft" d="M54 68q38-23 76 0t76 0t76 0t76 0t76 0t76 0v140H54Z"/><path class="ci-line" d="M54 68q38-23 76 0t76 0t76 0t76 0t76 0t76 0M54 112h412M54 158h412"/><path class="ci-accent-fill" d="M54 158h412v50H54Z"/><path class="ci-line ci-heavy" d="M185 94q26-23 52 0m-8-7 8 7-8 7M300 135q26-23 52 0m-8-7 8 7-8 7"/><path class="ci-line" d="M125 190q15-18 30 0q15 18 30 0m104-52q15-18 30 0q15 18 30 0"/>`,
    solar: `<circle class="ci-accent" cx="260" cy="116" r="35"/><ellipse class="ci-outline" cx="260" cy="116" rx="105" ry="50"/><ellipse class="ci-line" cx="260" cy="116" rx="174" ry="86"/><ellipse class="ci-line" cx="260" cy="116" rx="224" ry="104"/><circle class="ci-soft" cx="365" cy="116" r="17"/><circle class="ci-accent-fill" cx="83" cy="116" r="12"/><circle class="ci-soft" cx="440" cy="116" r="23"/><circle class="ci-outline" cx="155" cy="66" r="7"/><circle class="ci-dot" cx="332" cy="38" r="5"/>`,
    moon: `<circle class="ci-soft" cx="100" cy="116" r="43"/><path class="ci-accent" d="M100 73a43 43 0 0 0 0 86a24 43 0 0 1 0-86Z"/><circle class="ci-soft" cx="260" cy="116" r="43"/><path class="ci-accent" d="M260 73a43 43 0 0 1 0 86a24 43 0 0 0 0-86Z"/><circle class="ci-accent" cx="420" cy="116" r="43"/><path class="ci-line" d="M149 116h63m-10-8 10 8-10 8M309 116h63m-10-8 10 8-10 8"/><circle class="ci-outline" cx="100" cy="116" r="43"/><circle class="ci-outline" cx="260" cy="116" r="43"/><circle class="ci-outline" cx="420" cy="116" r="43"/>`,
    galaxy: `<ellipse class="ci-outline" cx="260" cy="116" rx="190" ry="61" transform="rotate(-22 260 116)"/><ellipse class="ci-line" cx="260" cy="116" rx="148" ry="42" transform="rotate(32 260 116)"/><path class="ci-accent-fill" d="M260 103q28-20 42 6q10 25-24 29q-40 4-42-29q0-30 39-44q48-18 87 18"/><circle class="ci-accent" cx="260" cy="116" r="13"/><circle class="ci-dot" cx="80" cy="45" r="4"/><circle class="ci-dot" cx="420" cy="48" r="5"/><circle class="ci-dot" cx="428" cy="180" r="4"/><circle class="ci-dot" cx="100" cy="190" r="5"/>`,
    star: `<path class="ci-accent-fill" d="M260 24l22 66 70 0-56 41 21 67-57-41-57 41 21-67-56-41h70Z"/><circle class="ci-outline" cx="260" cy="116" r="96"/><path class="ci-line" d="M90 56q42-34 82 0t82 0m104 120q42-34 82 0t82 0"/><circle class="ci-dot" cx="110" cy="175" r="6"/><circle class="ci-dot" cx="390" cy="49" r="5"/>`,
    scale: `<path class="ci-line ci-heavy" d="M260 47v131m-95 0h190m-95-131-116 28m116-28 116 28"/><path class="ci-line" d="M144 75l-25 64h50Zm232 0-25 64h50Z"/><path class="ci-soft" d="M106 139h76q-8 35-38 35t-38-35Zm196 0h76q-8 35-38 35t-38-35Z"/><path class="ci-accent" d="M229 47h62v12h-62Z"/><circle class="ci-dot" cx="260" cy="41" r="9"/>`,
    graph: `<path class="ci-line ci-heavy" d="M88 24v176h350"/><path class="ci-line" d="M88 160h350M88 112h350M88 64h350M160 24v176m80-176v176m80-176v176m80-176v176"/><path class="ci-accent-line" d="M106 166q48-14 78-63t66 5t68-43t102-40"/><circle class="ci-accent" cx="184" cy="103" r="7"/><circle class="ci-accent" cx="250" cy="108" r="7"/><circle class="ci-accent" cx="318" cy="65" r="7"/><circle class="ci-accent" cx="420" cy="25" r="7"/>`,
    geometry: `<path class="ci-soft" d="M90 184L208 40l117 144Z"/><path class="ci-outline" d="M90 184L208 40l117 144Z"/><path class="ci-line" d="M208 40v144m-15-15q15-7 30 0"/><circle class="ci-accent" cx="208" cy="40" r="7"/><circle class="ci-accent" cx="90" cy="184" r="7"/><circle class="ci-accent" cx="325" cy="184" r="7"/><rect class="ci-soft" x="360" y="58" width="92" height="92" rx="8"/><circle class="ci-outline" cx="406" cy="104" r="34"/><path class="ci-line" d="M406 104h34"/>`,
    solids: `<path class="ci-soft" d="M120 82l86-46 86 46v103l-86 46-86-46Z"/><path class="ci-outline" d="M120 82l86-46 86 46v103l-86 46-86-46Z"/><path class="ci-line" d="M206 36v103m86-57-86 57-86-57"/><path class="ci-accent-fill" d="M338 91l52-30 52 30v62l-52 30-52-30Z"/><path class="ci-line" d="M390 61v60m52-30-52 30-52-30"/>`,
    chart: `<path class="ci-line ci-heavy" d="M86 30v169h356"/><rect class="ci-soft" x="122" y="118" width="48" height="81" rx="7"/><rect class="ci-accent-fill" x="202" y="83" width="48" height="116" rx="7"/><rect class="ci-soft" x="282" y="48" width="48" height="151" rx="7"/><rect class="ci-accent-fill" x="362" y="100" width="48" height="99" rx="7"/><path class="ci-line" d="M122 105h288"/>`,
    html: `<rect class="ci-soft" x="182" y="20" width="156" height="42" rx="10"/><path class="ci-line ci-heavy" d="M260 62v30M260 92H145v31m115-31h115v31"/><rect class="ci-soft" x="88" y="123" width="114" height="42" rx="10"/><rect class="ci-soft" x="318" y="123" width="114" height="42" rx="10"/><path class="ci-line" d="M145 165v19m-32 0h64m141-19v19m-32 0h64"/><rect class="ci-accent-fill" x="92" y="188" width="106" height="24" rx="7"/><rect class="ci-accent-fill" x="322" y="188" width="106" height="24" rx="7"/>`,
    css: `<rect class="ci-outline" x="92" y="30" width="336" height="174" rx="10"/><rect class="ci-soft" x="108" y="46" width="304" height="142" rx="7"/><rect class="ci-accent-fill" x="132" y="70" width="256" height="94" rx="5"/><rect class="ci-soft" x="156" y="92" width="208" height="50" rx="5"/><path class="ci-line" d="M92 20h336M108 214h304"/><circle class="ci-dot" cx="122" cy="58" r="5"/><circle class="ci-dot" cx="139" cy="58" r="5"/><circle class="ci-dot" cx="156" cy="58" r="5"/>`,
    branch: `<rect class="ci-soft" x="190" y="20" width="140" height="48" rx="12"/><path class="ci-line ci-heavy" d="M260 68v35m0 0H145v33m115-33h115v33"/><path class="ci-arrow" d="M145 134v18m-8-8 8 8 8-8m107-18v18m-8-8 8 8 8-8m107-18v18m-8-8 8 8 8-8"/><rect class="ci-accent-fill" x="88" y="152" width="114" height="50" rx="12"/><rect class="ci-accent-fill" x="318" y="152" width="114" height="50" rx="12"/><path class="ci-line" d="M202 176h116"/>`,
    loop: `<path class="ci-line ci-heavy" d="M260 30a88 88 0 1 1-79 49"/><path class="ci-arrow" d="M177 44l4 35 34-4m-12-22 12 22"/><path class="ci-line" d="M260 62v54l42 24"/><circle class="ci-accent-fill" cx="260" cy="116" r="28"/><path class="ci-line" d="M260 92v48m-16-16 16 16 16-16"/>`,
    function: `<rect class="ci-soft" x="36" y="75" width="105" height="76" rx="12"/><path class="ci-arrow" d="M145 113h72m-12-9 12 9-12 9"/><rect class="ci-accent-fill" x="222" y="54" width="112" height="118" rx="15"/><path class="ci-line" d="M244 83h68m-68 22h68m-68 22h44"/><path class="ci-arrow" d="M339 113h65m-12-9 12 9-12 9"/><rect class="ci-soft" x="407" y="75" width="78" height="76" rx="12"/>`,
    probability: `<rect class="ci-soft" x="150" y="34" width="220" height="166" rx="18"/><path class="ci-line" d="M260 34v166M150 117h220"/><circle class="ci-dot" cx="190" cy="76" r="9"/><circle class="ci-dot" cx="330" cy="76" r="9"/><circle class="ci-dot" cx="190" cy="158" r="9"/><circle class="ci-dot" cx="260" cy="158" r="9"/><circle class="ci-dot" cx="330" cy="158" r="9"/><circle class="ci-dot" cx="260" cy="76" r="9"/>`,
    network: `<path class="ci-line" d="M260 115L130 54m130 61 130-61m-130 61L130 183m130-68 130 68"/><circle class="ci-accent-fill" cx="260" cy="115" r="33"/><circle class="ci-soft" cx="130" cy="54" r="24"/><circle class="ci-soft" cx="390" cy="54" r="24"/><circle class="ci-soft" cx="130" cy="183" r="24"/><circle class="ci-soft" cx="390" cy="183" r="24"/><circle class="ci-dot" cx="260" cy="115" r="8"/><circle class="ci-dot" cx="130" cy="54" r="6"/><circle class="ci-dot" cx="390" cy="54" r="6"/><circle class="ci-dot" cx="130" cy="183" r="6"/><circle class="ci-dot" cx="390" cy="183" r="6"/>`,
    generic: `<circle class="ci-soft" cx="260" cy="115" r="67"/><circle class="ci-accent-fill" cx="260" cy="115" r="34"/><path class="ci-line ci-heavy" d="M260 25v37m0 106v37M170 115h-45m270 0h-45M196 51l-32-32m192 192-32-32m0-128 32-32M164 211l32-32"/><circle class="ci-dot" cx="260" cy="115" r="10"/><circle class="ci-soft" cx="115" cy="115" r="16"/><circle class="ci-soft" cx="405" cy="115" r="16"/><circle class="ci-soft" cx="260" cy="18" r="12"/><circle class="ci-soft" cx="260" cy="212" r="12"/>`
};

function chooseConceptIllustration(subject, title, description) {
    const text = `${title} ${description}`.toLowerCase();

    if (/dna|gene|chromosome|allele|hereditary|inheritance/.test(text)) return "dna";
    if (/photosynthesis|chloroplast|chlorophyll|leaf|leaves/.test(text)) return "plant";
    if (/food web|ecosystem|producer|consumer|biotic|abiotic|decomposer/.test(text)) return "foodweb";
    if (/cell|organelle|membrane|cytoplasm|ribosome|mitochond/.test(text)) return "cell";
    if (/homeostasis|respiratory|circulatory|digestive|organ system|tissue|human body/.test(text)) return "body";
    if (/classification|taxonomic|species|kingdom|genus|phyla/.test(text)) return "classify";

    if (/plate tectonic|tectonic plate|plate boundary|seafloor spreading/.test(text)) return "tectonics";
    if (/crust|mantle|outer core|inner core|earth layer|earthquake wave/.test(text)) return "earth";
    if (/climate|weather|greenhouse|rainfall|humidity|precipitation/.test(text)) return "climate";
    if (/rock|mineral|igneous|sedimentary|metamorphic|crystal/.test(text)) return "rock";
    if (/ocean|marine|sea floor|ocean zone|depth|water column/.test(text)) return "ocean";
    if (/hazard|disaster|risk|volcanic eruption|earthquake|tsunami/.test(text)) return "hazard";

    if (/moon phase|lunar|new moon|full moon|quarter moon/.test(text)) return "moon";
    if (/solar system|planet|orbit|gravity|asteroid|comet/.test(text)) return "solar";
    if (/galaxy|milky way|spiral arm|elliptical galaxy/.test(text)) return "galaxy";
    if (/star|stellar|protostar|fusion|supernova|nebula/.test(text)) return "star";

    if (/probability|chance|random|outcome|die roll|dice/.test(text)) return "probability";
    if (/mean|median|mode|frequency|histogram|bar chart|data display|statistics|statistical/.test(text)) return "chart";
    if (/sampling|sample|survey|population|bias|respondent/.test(text)) return "network";
    if (/correlation|scatter|relationship between variables|trend|graph|coordinate plane|function/.test(text)) return "graph";

    if (/triangle|angle|polygon|circle|perimeter|area|volume|surface area|prism|pyramid|solid figure|geometry/.test(text)) {
        return /volume|surface area|prism|pyramid|solid figure|3d/.test(text) ? "solids" : "geometry";
    }
    if (/equation|inequality|variable|algebra|polynomial|factor|exponent|expression|coefficient|like terms/.test(text)) {
        return /equation|balance|linear/.test(text) ? "scale" : "graph";
    }

    if (/html|element|tag|dom|semantic|heading|paragraph|table|form|list|href|attribute/.test(text)) return "html";
    if (/css|box model|padding|margin|border|flexbox|selector|responsive|media query|layout|style/.test(text)) return "css";
    if (/javascript|conditional|if statement|loop|function|array|object|variable|operator|event|programming/.test(text)) {
        return /loop|repeat|iteration/.test(text) ? "loop" :
            /conditional|if statement|decision|branch/.test(text) ? "branch" :
            /function|parameter|argument|return/.test(text) ? "function" : "network";
    }

    if (subject === "biology") return "cell";
    if (subject === "earthScience") return "earth";
    if (subject === "astronomy") return "solar";
    if (subject === "algebra") return "scale";
    if (subject === "geometry") return "geometry";
    if (subject === "statistics") return "chart";
    if (subject === "html") return "html";
    if (subject === "css") return "css";
    if (subject === "javascript") return "network";
    return "generic";
}

function renderCoreConceptIllustration(subject, title, description) {
    const variant = chooseConceptIllustration(subject, title, description);
    const drawing = conceptIllustrationMarkup[variant] || conceptIllustrationMarkup.generic;
    return `<svg class="lesson-concept-illustration lesson-concept-illustration--${variant}" viewBox="0 0 520 230" role="img" aria-label="${escapeHTML(title)} illustration" focusable="false">
        <title>${escapeHTML(title)} illustration</title>
        ${drawing}
    </svg>`;
}


export function LessonPage(subject = "biology", lessonIndex = 0) {
    const subjectKey = subjectKeys[subject] || subject;
    const course = lessons[subjectKey];

    if (!course) {
        return `<section class="lesson-page lesson-page--not-found"><div class="lesson-not-found">
            <p class="lesson-eyebrow">HIRAYA HUB</p><h1>Lesson not found</h1>
            <p>We couldn't find this subject. Return to the subject list and choose a lesson.</p>
            <a href="/" data-lesson-route>Back to Home <span aria-hidden="true">→</span></a>
        </div></section>`;
    }

    const index = Number(lessonIndex);
    const currentLesson = course.lessons[index];
    if (!Number.isInteger(index) || index < 0 || !currentLesson) {
        return `<section class="lesson-page lesson-page--not-found"><div class="lesson-not-found">
            <p class="lesson-eyebrow">${escapeHTML(course.category)}</p><h1>Lesson not found</h1>
            <p>This lesson number isn't available in ${escapeHTML(course.title)}.</p>
            <a href="/${subjectSlugs[subjectKey] || subjectKey}" data-lesson-route>Back to ${escapeHTML(course.title)} <span aria-hidden="true">→</span></a>
        </div></section>`;
    }

    const detail = lessonContent[subjectKey]?.[index];
    const visual = lessonIllustrations[subjectKey]?.[index];
    if (!detail) {
        return `<section class="lesson-page lesson-page--not-found"><div class="lesson-not-found">
            <h1>Lesson content unavailable</h1><p>Content for this lesson has not been added yet.</p>
        </div></section>`;
    }

    const slug = subjectSlugs[subjectKey] || subjectKey;
    const accent = subjectAccents[subjectKey] || "#537b70";
    const safeTitle = escapeHTML(currentLesson);
    const safeCourse = escapeHTML(course.title);
    const safeCategory = escapeHTML(course.category);

    const sidebarLessons = course.lessons.map((item, lessonNumber) => {
        const active = lessonNumber === index;
        return `<a class="lesson-link ${active ? "active" : ""}" href="/lesson/${slug}/${lessonNumber}"
            data-lesson-route ${active ? 'aria-current="page"' : ""}>
            <span class="lesson-link-number">L${lessonNumber + 1}</span>
            <span class="lesson-link-title">${escapeHTML(item)}</span>
            ${active ? '<span class="lesson-link-indicator" aria-hidden="true">●</span>' : ""}
        </a>`;
    }).join("");

    const concepts = detail.concepts.map((item, i) => `<div class="lesson-topic-card">
        <span class="lesson-topic-number">${String.fromCharCode(65 + i)}</span>
        <div class="lesson-concept-visual">
            ${renderCoreConceptIllustration(subjectKey, item.title, item.text)}
        </div>
        <h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p>
    </div>`).join("");

    // Use a lesson-specific fact already supported by its researched core concepts.
    // Every lesson has at least one concept; this keeps the fact aligned with the current lesson.
    const factConcept = detail.concepts.find(item => item?.text?.trim()) || detail.concepts[0];
    const didYouKnow = factConcept?.text?.trim() || detail.overview;

    const takeaways = detail.takeaways.map(item => `<li>${escapeHTML(item)}</li>`).join("");
    const sources = detail.refs.map(ref => {
        const source = lessonSources[ref];
        if (!source) return "";
        return `<li><a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.title)}</a>
            <span class="lesson-source-kind">${escapeHTML(source.kind)}</span></li>`;
    }).join("");

    const previousLesson = index > 0
        ? `<a class="lesson-step lesson-step--previous" href="/lesson/${slug}/${index - 1}" data-lesson-route><span>← Previous Lesson</span><strong>${escapeHTML(course.lessons[index - 1])}</strong></a>`
        : '<span class="lesson-step lesson-step--disabled"><span>← Previous Lesson</span><strong>You are at the beginning</strong></span>';
    const nextLesson = index < course.lessons.length - 1
        ? `<a class="lesson-step lesson-step--next" href="/lesson/${slug}/${index + 1}" data-lesson-route><span>Next Lesson →</span><strong>${escapeHTML(course.lessons[index + 1])}</strong></a>`
        : '<span class="lesson-step lesson-step--disabled"><span>Next Lesson →</span><strong>You have reached the final lesson</strong></span>';

    return `
        <section class="lesson-page lesson-page--${subjectKey}" style="--lesson-accent: ${accent};">
            <aside class="lesson-sidebar" aria-label="Course lessons">
                <div class="lesson-sidebar-heading">
                    <p class="lesson-eyebrow">${safeCategory} COURSE</p>
                    <h1 class="subject-title">${safeCourse}</h1>
                    <p class="lesson-count">${course.lessons.length} lessons in this learning path</p>
                </div>
                <nav class="lesson-index" aria-label="${safeCourse} lesson list">
                    <p class="lesson-index-title">LESSON CONTENTS</p>${sidebarLessons}
                </nav>
                <aside class="lesson-did-you-know" aria-label="Did you know">
                    <p class="lesson-did-you-know-label"><span aria-hidden="true">✦</span> DID YOU KNOW??</p>
                    <p class="lesson-did-you-know-fact">${escapeHTML(didYouKnow)}</p>
                </aside>
                <div class="lesson-guide"><span class="lesson-guide-icon" aria-hidden="true">✦</span>
                    <div><h2>Study at your pace</h2><p>Choose any lesson from this list. Your current lesson is highlighted.</p></div>
                </div>
            </aside>

            <main class="lesson-content">
                <header class="lesson-banner" data-lesson-art="${escapeHTML([currentLesson, detail.overview, ...detail.concepts.map(item => item.title + ": " + item.text)].join(". "))}">
                    <div class="lesson-banner-backdrop" aria-hidden="true"></div>
                    <div class="lesson-banner-copy">
                        <p class="lesson-eyebrow">${safeCategory} / ${safeCourse}</p>
                        <p class="lesson-banner-number">LESSON ${String(index + 1).padStart(2, "0")}</p>
                        <h2>${safeTitle}</h2>
                        <p class="lesson-banner-caption">Explore, understand, and learn with Hiraya Hub.</p>
                    </div>
                    <div class="lesson-banner-art" aria-hidden="true">
                        <span class="lesson-art-orbit lesson-art-orbit--one"></span>
                        <span class="lesson-art-orbit lesson-art-orbit--two"></span>
                        <span class="lesson-art-core">${String(index + 1).padStart(2, "0")}</span>
                    </div>
                </header>

                <article class="lesson-article">
                    <section class="content-section lesson-introduction">
                        <p class="lesson-section-kicker">WELCOME TO THE LESSON</p>
                        <h2>What is ${safeTitle}?</h2>
                        <p>${escapeHTML(detail.overview)}</p>
                    </section>

                    ${renderLessonIllustration(visual)}

                    <section class="content-section">
                        <div class="lesson-section-heading"><div>
                            <p class="lesson-section-kicker">01 / GO DEEPER</p><h2>Core Concepts</h2>
                        </div><span class="lesson-section-mark" aria-hidden="true">01</span></div>
                        <div class="lesson-topic-grid">${concepts}</div>
                    </section>

                    <section class="content-section lesson-example">
                        <p class="lesson-section-kicker">02 / SEE IT IN ACTION</p>
                        <h2>Example</h2><p>${escapeHTML(detail.example)}</p>
                    </section>

                    <section class="content-section lesson-review">
                        <p class="lesson-section-kicker">03 / REMEMBER</p><h2>Key Takeaways</h2>
                        <ul class="lesson-takeaways">${takeaways}</ul>
                    </section>

                    <section class="content-section lesson-sources">
                        <p class="lesson-section-kicker">FURTHER READING</p><h2>Sources and References</h2>
                        <p class="lesson-sources-note">Sources are linked so you can check the evidence and explore the topic further. Technical lessons also cite the standards that define browser behavior.</p>
                        <ul>${sources}</ul>
                    </section>

                    <div class="lesson-completion">
                        <button
                            type="button"
                            class="lesson-complete-btn"
                            data-mark-lesson-complete
                            data-subject="${subjectKey}"
                            data-lesson-index="${index}"
                        >✓ Mark this lesson complete</button>
                        <p class="lesson-completion-message" aria-live="polite"></p>
                    </div>
                    <nav class="lesson-bottom-nav" aria-label="Lesson navigation">${previousLesson}${nextLesson}</nav>
                </article>
            </main>
        </section>
    `;
}
