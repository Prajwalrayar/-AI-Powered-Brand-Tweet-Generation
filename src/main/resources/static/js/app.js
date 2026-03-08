/* ══════════════════════════════════════════════════════
   BrandTweet AI — App Page Scripts
   ══════════════════════════════════════════════════════ */

/* ── Floating brand icons (background) ── */
(function () {
    var icons = [
        '<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M12 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 01-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 01.042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 014.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 01.14-.197.35.35 0 01.238-.042l2.906.617a1.214 1.214 0 011.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 00-.231.094.33.33 0 000 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 00.029-.463.33.33 0 00-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 00-.232-.095z"/></svg>'
    ];

    var container = document.getElementById("floatingIcons");
    if (!container) return;

    for (var i = 0; i < 24; i++) {
        var el = document.createElement("div");
        el.className = "floating-icon";
        el.innerHTML = icons[i % icons.length];

        var left = Math.random() * 92 + 4;
        var duration = 16 + Math.random() * 18;
        var delay = Math.random() * 16;
        var rot = (Math.random() - 0.5) * 40;
        var scale = 0.7 + Math.random() * 0.9;

        el.style.left = left + "%";
        el.style.setProperty("--duration", duration + "s");
        el.style.setProperty("--delay", delay + "s");
        el.style.setProperty("--rot", rot + "deg");
        el.style.setProperty("--scale", scale);

        container.appendChild(el);
    }
})();

/* ── Form Logic ── */
var form = document.getElementById("brandForm");
var submitBtn = document.getElementById("submitBtn");
var btnText = document.getElementById("btnText");
var btnSpinner = document.getElementById("btnSpinner");
var errorMsg = document.getElementById("errorMsg");
var results = document.getElementById("results");
var loadingOverlay = document.getElementById("loadingOverlay");

var allTweets = [];

function setStep(n) {
    for (var i = 1; i <= 3; i++) {
        var el = document.getElementById("step" + i);
        el.classList.remove("active", "done");
        if (i < n) el.classList.add("done");
        if (i === n) el.classList.add("active");
    }
}

form.addEventListener("submit", function(e) {
    e.preventDefault();
    errorMsg.style.display = "none";
    results.style.display = "none";

    var campaignObj = document.getElementById("campaign_objective").value;
    if (!campaignObj) {
        showError("Please select a campaign objective.");
        return;
    }

    submitBtn.disabled = true;
    btnText.textContent = "Working...";
    btnSpinner.style.display = "block";
    var btnIcon = document.getElementById("btnIcon"); if (btnIcon) btnIcon.style.display = "none";
    loadingOverlay.classList.add("active");
    setStep(1);

    var payload = {
        brandName: document.getElementById("brand_name").value,
        industry: document.getElementById("industry").value,
        campaignObjective: campaignObj,
        aboutProducts: document.getElementById("about_products").value,
        additionalContext: document.getElementById("additional_context").value
    };

    var stepTimer1 = setTimeout(function() { setStep(2); }, 3000);
    var stepTimer2 = setTimeout(function() { setStep(3); }, 7000);

    fetch("/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(function(res) {
        clearTimeout(stepTimer1);
        clearTimeout(stepTimer2);
        setStep(3);
        return res.json().then(function(data) {
            return { ok: res.ok, data: data };
        });
    })
    .then(function(result) {
        if (!result.ok) {
            showError(result.data.error || "Something went wrong. Please try again.");
            return;
        }
        setTimeout(function() { renderResults(result.data); }, 400);
    })
    .catch(function() {
        clearTimeout(stepTimer1);
        clearTimeout(stepTimer2);
        showError("Network error. Please ensure the server is running.");
    })
    .finally(function() {
        submitBtn.disabled = false;
        btnText.textContent = "Generate Tweets";
        btnSpinner.style.display = "none";
        var btnIcon = document.getElementById("btnIcon"); if (btnIcon) btnIcon.style.display = "";
        loadingOverlay.classList.remove("active");
    });
});

function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.style.display = "block";
}

function renderResults(data) {
    var bullets = document.getElementById("voiceBullets");
    bullets.innerHTML = "";
    var voiceSummary = (data.brandVoice && data.brandVoice.brand_voice_summary) || [];
    voiceSummary.forEach(function(b) {
        var li = document.createElement("li");
        li.textContent = b;
        bullets.appendChild(li);
    });

    var metaTags = document.getElementById("metaTags");
    metaTags.innerHTML = "";

    if (data.brandVoice && data.brandVoice.tone) {
        var t = document.createElement("span");
        t.className = "tag tone";
        t.textContent = "Tone: " + data.brandVoice.tone;
        metaTags.appendChild(t);
    }
    if (data.brandVoice && data.brandVoice.target_audience) {
        var t2 = document.createElement("span");
        t2.className = "tag audience";
        t2.textContent = "Audience: " + data.brandVoice.target_audience;
        metaTags.appendChild(t2);
    }
    var themes = (data.brandVoice && data.brandVoice.content_themes) || [];
    themes.forEach(function(theme) {
        var t3 = document.createElement("span");
        t3.className = "tag theme";
        t3.textContent = theme;
        metaTags.appendChild(t3);
    });

    allTweets = data.tweets || [];
    var tweetsList = document.getElementById("tweetsList");
    tweetsList.innerHTML = "";
    document.getElementById("tweetsCount").textContent = allTweets.length + " tweets generated";

    allTweets.forEach(function(tweet, i) {
        var card = document.createElement("div");
        card.className = "tweet-card";
        card.style.opacity = "0";
        card.style.transform = "translateY(12px)";

        var style = (tweet.style || "engaging").toLowerCase();
        var styleClass = (style.indexOf("engag") >= 0 || style.indexOf("conver") >= 0) ? "engaging"
            : style.indexOf("promo") >= 0 ? "promotional"
            : (style.indexOf("witt") >= 0 || style.indexOf("meme") >= 0) ? "witty"
            : "informative";

        card.classList.add("tc-" + styleClass);

        var charPct = Math.min(100, Math.round((tweet.text.length / 280) * 100));
        var barColor = charPct > 90 ? "var(--danger)" : charPct > 70 ? "var(--witty)" : "var(--accent)";

        card.innerHTML =
            '<div class="tweet-header">' +
                '<span class="tweet-number">#' + (i + 1) + '</span>' +
                '<span class="tweet-style ' + styleClass + '">' + escapeHtml(tweet.style) + '</span>' +
            '</div>' +
            '<div class="tweet-text">' + escapeHtml(tweet.text) + '</div>' +
            '<div class="tweet-footer">' +
                '<span class="char-count">' + tweet.text.length + ' / 280 ' +
                    '<span class="char-bar"><span class="char-bar-fill" style="width:' + charPct + '%;background:' + barColor + '"></span></span>' +
                '</span>' +
                '<button class="copy-btn" data-index="' + i + '">&#x1F4CB; Copy</button>' +
            '</div>';

        tweetsList.appendChild(card);

        setTimeout(function() {
            card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 60 * i);
    });

    tweetsList.onclick = function(e) {
        var btn = e.target.closest(".copy-btn");
        if (!btn) return;
        var idx = parseInt(btn.dataset.index);
        if (isNaN(idx) || !allTweets[idx]) return;
        navigator.clipboard.writeText(allTweets[idx].text).then(function() {
            btn.classList.add("copied");
            btn.innerHTML = "&#x2713; Copied";
            setTimeout(function() {
                btn.classList.remove("copied");
                btn.innerHTML = "&#x1F4CB; Copy";
            }, 1800);
        });
    };

    results.style.display = "block";
    results.classList.add("results-enter");
    setTimeout(function() {
        results.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}

function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

document.getElementById("copyAllBtn").addEventListener("click", function() {
    if (!allTweets.length) return;
    var text = allTweets.map(function(t, i) { return (i + 1) + ". " + t.text; }).join("\n\n");
    navigator.clipboard.writeText(text).then(function() {
        var btn = document.getElementById("copyAllBtn");
        btn.innerHTML = "&#x2713; Copied All!";
        setTimeout(function() { btn.innerHTML = "&#x1F4CB; Copy All"; }, 2000);
    });
});

/* ── Theme Toggle ── */
(function() {
    var toggle = document.getElementById("themeToggle");
    var label = document.getElementById("themeLabel");
    var html = document.documentElement;

    var saved = localStorage.getItem("brandtweet-theme") || "dark";
    if (saved === "light") {
        html.setAttribute("data-theme", "light");
        label.textContent = "Dark Mode";
    }

    toggle.addEventListener("click", function() {
        var isLight = html.getAttribute("data-theme") === "light";
        if (isLight) {
            html.removeAttribute("data-theme");
            label.textContent = "Light Mode";
            localStorage.setItem("brandtweet-theme", "dark");
        } else {
            html.setAttribute("data-theme", "light");
            label.textContent = "Dark Mode";
            localStorage.setItem("brandtweet-theme", "light");
        }
    });
})();
