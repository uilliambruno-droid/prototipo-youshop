/* YouShop Co-Pilot Creator & Compliance AI — protótipo didático (determinístico, local, sem rede) */
(function () {
  "use strict";

  var PROHIBITED = [
    { re: /cura\s+garantida/i, sug: "Auxilia no relaxamento e melhora da rotina noturna" },
    { re: /cura\b/i, sug: "auxilia no bem-estar" },
    { re: /garantid[oa]s?/i, sug: "pode auxiliar" },
    { re: /\b100\s*%/i, sug: "resultados podem variar" },
    { re: /\belimina\b/i, sug: "pode reduzir" },
    { re: /\btrata\b/i, sug: "auxilia no cuidado" },
    { re: /em\s+\d+\s+dias/i, sug: "com o tempo" }
  ];

  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function audit(text) {
    var findings = [];
    var working = String(text || "");
    var score = 100;

    // prohibited/absolute claims
    PROHIBITED.forEach(function (p) {
      var m = working.match(p.re);
      if (m) {
        findings.push({ type: "claim", message: "Claim absoluto/proibido detectado: \"" + m[0] + "\". Sugestão: \"" + p.sug + "\"." });
        working = working.replace(new RegExp(escapeRe(m[0]), "i"), p.sug);
        score -= 15;
      }
    });

    // disclaimer absence heuristic
    var hasDisclaimer = /consulte|disclaimer|n[aã]o substitui|m[eé]dico|resultados podem variar/i.test(text);
    var hasHealthClaim = /sa[uú]de|ins[oô]nia|relax|bem-estar|sono|ansiedade/i.test(text);
    if (hasHealthClaim && !hasDisclaimer) {
      findings.push({ type: "disclaimer", message: "Ausência de aviso/disclaimer para claims de saúde/bem-estar." });
      working += " (Resultados podem variar; consulte um profissional de saúde.)";
      score -= 10;
    }

    if (score < 0) score = 0;

    return { score: score, findings: findings, safeText: working };
  }

  function generateScripts(opts) {
    opts = opts || {};
    var product = String(opts.product || "produto");
    var audience = String(opts.audience || "público geral");
    var platforms = ["Reels", "TikTok", "Stories"];
    return platforms.map(function (platform) {
      return {
        platform: platform,
        hook: "Descubra como " + product + " pode ajudar " + audience + " hoje.",
        script: "Gancho: " + product + " para " + audience + ". Dor: dificuldade em alcançar resultados. Apresentação: " + product + " auxilia no dia a dia. CTA: experimente agora.",
        cta: "Clique no link e comece hoje."
      };
    });
  }

  window.YouShopDemo = { generateScripts: generateScripts, audit: audit };
})();
