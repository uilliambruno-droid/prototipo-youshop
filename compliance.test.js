// Minimal local tests (no deps). Run: node compliance.test.js
const fs = require("fs");
const code = fs.readFileSync(__dirname + "/compliance.js", "utf8");
const window = {};
eval(code.replace("window.YouShopDemo", "global.YouShopDemo"));
const D = global.YouShopDemo;

let pass = 0, fail = 0;
function check(name, cond) { if (cond) { pass++; console.log("PASS", name); } else { fail++; console.log("FAIL", name); } }

const scripts = D.generateScripts({ product: "Suplemento X", audience: "mulheres 30+" });
check("generateScripts returns 3", Array.isArray(scripts) && scripts.length === 3);
check("each has platform/hook/script/cta", scripts.every(s => s.platform && s.hook && s.script && s.cta));
check("platforms include Reels/TikTok/Stories", scripts.map(s=>s.platform).join(",") === "Reels,TikTok,Stories");

const audit = D.audit("Cura garantida da insônia em 3 dias");
check("audit flags claim", audit.findings.some(f => f.type === "claim"));
check("safeText suggests replacement", /Auxilia no relaxamento e melhora da rotina noturna/.test(audit.safeText));
check("score < 100", audit.score < 100);

const audit2 = D.audit("Produto para relaxamento e bem-estar.");
check("audit detects missing disclaimer", audit2.findings.some(f => f.type === "disclaimer"));

console.log("TOTAL", pass, "pass,", fail, "fail");
process.exit(fail > 0 ? 1 : 0);
