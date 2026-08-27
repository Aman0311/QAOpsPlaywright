const { test } = require('@playwright/test');
require('dotenv').config();

const {
    RESUME_TEXT,
    MY_EXPERIENCE_YEARS,
    CORE_KEYWORDS,
    SECONDARY_KEYWORDS,
    SOFT_KEYWORDS,
    STACK_CONFLICTS
} = require('./Utils/JobUtils');

// =========================================================
// TEXT HELPERS
// =========================================================

function normalize(text) {
    return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
}

// =========================================================
// CORE STACK CONFLICT DETECTION
// =========================================================

function detectStackConflicts(jdText, resumeTextNorm) {
    const conflicts = [];
    for (const rule of STACK_CONFLICTS) {
        const jdHasSignal = rule.jdSignal.some(s => jdText.includes(s));
        const resumeHasYourStack = rule.yourStack.some(s => resumeTextNorm.includes(s));
        const resumeHasJdSignal = rule.jdSignal.some(s => resumeTextNorm.includes(s));
        if (jdHasSignal && resumeHasYourStack && !resumeHasJdSignal) {
            conflicts.push(rule.message);
        }
    }
    return conflicts;
}

// =========================================================
// EXPERIENCE MATCHER
// =========================================================

function extractRequiredExperience(jobDescription) {
    const text = jobDescription.toLowerCase();

    // Matches patterns like "4+ years", "4-6 years", "4 to 6 years", "minimum 4 years", "at least 4 years"
    const patterns = [
        /(\d+)\s*\+\s*years?/,                          // "4+ years"
        /(\d+)\s*[-–to]+\s*(\d+)\s*years?/,              // "4-6 years" / "4 to 6 years"
        /minimum\s*(?:of\s*)?(\d+)\s*years?/,            // "minimum 4 years"
        /at least\s*(\d+)\s*years?/,                     // "at least 4 years"
        /(\d+)\s*years?\s*(?:of\s*)?experience/          // "4 years experience"
    ];

    for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
            return {
                found: true,
                minYears: parseInt(match[1]),
                maxYears: match[2] ? parseInt(match[2]) : null,
                rawMatch: match[0]
            };
        }
    }

    return { found: false, minYears: null, maxYears: null, rawMatch: null };
}

function checkExperienceMatch(jobDescription, myYears) {
    const req = extractRequiredExperience(jobDescription);

    if (!req.found) {
        return { status: 'NOT_SPECIFIED', message: 'No explicit experience requirement found in JD', requirement: null };
    }

    const meetsMin = myYears >= req.minYears;
    const meetsMax = req.maxYears ? myYears <= req.maxYears : true;

    let status, message;
    if (meetsMin && meetsMax) {
        status = 'MATCH';
        message = `You meet the requirement (${req.rawMatch})`;
    } else if (!meetsMin) {
        const gap = (req.minYears - myYears).toFixed(1);
        status = 'UNDER';
        message = `You're ${gap} years short of requirement (${req.rawMatch})`;
    } else {
        status = 'OVER';
        message = `You exceed the range, may be seen as overqualified (${req.rawMatch})`;
    }

    return { status, message, requirement: req.rawMatch };
}

// =========================================================
// WEIGHTED MATCH SCORE + FINAL VERDICT
// =========================================================

function checkMatch(jobDescription, resumeText, myExperienceYears) {
    const jdText = normalize(jobDescription);
    const resumeTextNorm = normalize(resumeText);

    function scoreTier(keywords) {
        const jdHits = keywords.filter(k => jdText.includes(k));
        const matched = jdHits.filter(k => resumeTextNorm.includes(k));
        const missing = jdHits.filter(k => !resumeTextNorm.includes(k));
        return { jdHits, matched, missing };
    }

    const core = scoreTier(CORE_KEYWORDS);
    const secondary = scoreTier(SECONDARY_KEYWORDS);
    const soft = scoreTier(SOFT_KEYWORDS);

    // Weighted score: core counts 3x, secondary 2x, soft 1x
    const totalPossible = (core.jdHits.length * 3) + (secondary.jdHits.length * 2) + (soft.jdHits.length * 1);
    const totalEarned = (core.matched.length * 3) + (secondary.matched.length * 2) + (soft.matched.length * 1);
    const weightedPercent = totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 0;

    const stackConflicts = detectStackConflicts(jdText, resumeTextNorm);
    const experienceCheck = checkExperienceMatch(jobDescription, myExperienceYears);

    // Final verdict — combines everything into one call
    let verdict;
    if (stackConflicts.length > 0) {
        verdict = 'SKIP — Core stack mismatch';
    } else if (experienceCheck.status === 'UNDER' && parseFloat(experienceCheck.message.match(/[\d.]+/)?.[0] || 0) >= 2) {
        verdict = 'SKIP — Experience gap too large (2+ years short)';
    } else if (core.missing.length > core.matched.length && core.jdHits.length > 0) {
        verdict = 'STRETCH — More core skills missing than matched';
    } else if (weightedPercent >= 70 && experienceCheck.status !== 'UNDER') {
        verdict = 'APPLY';
    } else {
        verdict = 'REVIEW MANUALLY';
    }

    return {
        weightedPercent,
        core, secondary, soft,
        stackConflicts,
        experienceCheck,
        verdict
    };
}

// =========================================================
// PLAYWRIGHT TEST — LinkedIn scrape + match
// =========================================================

test("Today's Suggestions", async ({ browser }) => {
    test.setTimeout(0);
    let jobDescription;
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.linkedin.com/feed/');
    await page.locator("input[type='email']").last().fill('saman5653@gmail.com');
    await page.locator("input[type='password']").last().fill('Jharkhand@0326');
    await page.getByRole('button', { name: 'Sign in' }).last().click();
    await page.locator("#msg-overlay-list-bubble-header__button").waitFor();
    await page.getByPlaceholder("I'm looking for…").fill('selenium');
    await page.keyboard.press('Enter');
    await page.locator("div[aria-label='Filter by Jobs']").waitFor();
    await page.locator("div[aria-label='Filter by Jobs']").click();
    await page.locator("div[aria-label='Filter by Easy Apply']").first().waitFor();
    await page.locator("div[aria-label='Filter by Easy Apply']").first().click();
    await page.locator("div[aria-label='Filter by Date posted']").first().click();
    await page.locator("div[aria-label='Past 24 hours']").click();
    await page.locator("span:text-is('Show results')").click();

    const jobCards = page.locator("div[componentkey='SearchResultsMainContent'] div[role='button']");
    await jobCards.first().waitFor();
    const jobPageCount = await jobCards.count() - 2;
    console.log(`Found ${jobPageCount} job cards`);

    for (let i = 0; i < jobPageCount; i++) {
        await jobCards.nth(i).click();
        await page.locator("span[data-testid='expandable-text-box']").first().waitFor();
        jobDescription = await page.locator("span[data-testid='expandable-text-box']").first().textContent();
        console.log(jobDescription);

        const result = checkMatch(jobDescription, RESUME_TEXT, MY_EXPERIENCE_YEARS);

        console.log('--- MATCH RESULT ---');
        console.log(`VERDICT: ${result.verdict}`);
        console.log(`Weighted Score: ${result.weightedPercent}%`);
        console.log(`Core matched: ${result.core.matched.join(', ') || 'none'}`);
        console.log(`Core missing: ${result.core.missing.join(', ') || 'none'}`);
        if (result.stackConflicts.length > 0) {
            console.log('STACK CONFLICT:', result.stackConflicts.join(' | '));
        }
        console.log(`Experience: [${result.experienceCheck.status}] ${result.experienceCheck.message}`);
    }
    // await page.pause();
});