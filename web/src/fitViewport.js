// Loome sizes the iframe, so scrollable tables take the remaining viewport height instead of a fixed cap.
const SELECTOR = '[class*="table-container"]';
const MIN_HEIGHT = 200;

const px = (value) => parseFloat(value) || 0;

// Space below `el` that other content (pagination, padding, margins) will occupy.
function trailingSpace(el) {
    let total = 0;
    for (let node = el; node && node !== document.body; node = node.parentElement) {
        total += px(getComputedStyle(node).marginBottom);
        for (let s = node.nextElementSibling; s; s = s.nextElementSibling) {
            const cs = getComputedStyle(s);
            if (cs.display === 'none' || cs.position === 'fixed' || cs.position === 'absolute') continue;
            total += s.offsetHeight + px(cs.marginTop) + px(cs.marginBottom);
        }
        const pcs = getComputedStyle(node.parentElement);
        total += px(pcs.paddingBottom) + px(pcs.borderBottomWidth);
    }
    return total;
}

function fit() {
    document.querySelectorAll(SELECTOR).forEach((el) => {
        if (!el.offsetParent) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const available = window.innerHeight - top - trailingSpace(el);
        el.style.maxHeight = `${Math.max(MIN_HEIGHT, Math.floor(available))}px`;
    });
}

let queued = false;
function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
        queued = false;
        fit();
    });
}

window.addEventListener('resize', schedule);
new ResizeObserver(schedule).observe(document.body);
new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, attributeFilter: ['class'], attributes: true });
schedule();
