/*
 * caai.js
 *
 * Author:      WenyanLiu, Kai Chen, dozed, Frank Lee (Jiang Li)
 * Website:     https://lijfrank.github.io/
 * Repository:  https://github.com/lijfrank-open/CAAI-Rank-Display/
 * License:     MIT License
 */

const caai = {};

const checkConsecutiveWords = (key, targetWords, requiredCount) => {
  const stopWords = new Set(["ON", "IN", "OF", "TO", "FOR", "A", "AN", "THE", "AND", "PROCEEDINGS"]);
  const keyWords = key.split(/[\s\-_]+/).map(w => w.toUpperCase()).filter(word => !stopWords.has(word));
  const targetSegments = targetWords.split(/[\s,]+/).map(w => w.toUpperCase()).filter(word => !stopWords.has(word));
  
  const actualRequiredCount = Math.min(requiredCount, targetSegments.length);
  if (targetSegments.length < actualRequiredCount || actualRequiredCount === 0) {
    return false;
  }

  return Array.from({ length: targetSegments.length - actualRequiredCount + 1 }, (_, i) => {
    const segment = targetSegments.slice(i, i + actualRequiredCount).join(' ');
    return keyWords.join(' ').includes(segment);
  }).some(Boolean);
};

caai.getRankInfo = function (refine, type) {
  let rankInfo = {
    ranks: [],
    info: ""
  };
  let rank = "none";
  let url = "";

  const cleanRefine = (typeof refine === 'string') ? refine.trim() : refine;

  if (type === "url") {
    url = cleanRefine;
    rank = caai.rankUrl[url] || "none";
  } else if (type === "abbr") {
    if (cleanRefine === undefined || cleanRefine === "") {
      rankInfo.info += "Not Found\n";
    } else {
      let full = caai.abbrFull[cleanRefine];
      if (full === undefined) {
        let res;
        const wordCount = cleanRefine.split(/\s+/).length;
        
        if (wordCount > 5) {
          res = Object.keys(caai.fullUrl).find(k => checkConsecutiveWords(k, cleanRefine, 4));
        } else {
          res = Object.keys(caai.fullUrl).find(k => k.toUpperCase().startsWith(cleanRefine.toUpperCase()));
        }
        
        url = res ? caai.fullUrl[res] : "";
      } else {
        url = caai.fullUrl[full] || "";
      }
      rank = caai.rankUrl[url] || "none";
    }
  } else if (type === "meeting") {
    const full = caai.abbrFull[cleanRefine];
    url = full ? (caai.fullUrl[full] || "") : "";
    rank = caai.rankUrl[url] || "none";
  } else {
    // 🌟 修正 1：统一转为大写进行精确查找，解决大小写敏感导致的 undefined 问题
    const fullKey = (typeof cleanRefine === 'string') ? cleanRefine.toUpperCase() : cleanRefine;
    url = caai.fullUrl[fullKey] || "";
    
    // 🌟 修正 2：如果精确查找失败，增加模糊匹配兜底（与 abbr 分支逻辑对齐）
    if (!url && typeof cleanRefine === 'string') {
      const wordCount = cleanRefine.split(/\s+/).length;
      let res;
      if (wordCount > 5) {
        res = Object.keys(caai.fullUrl).find(k => checkConsecutiveWords(k, cleanRefine, 4));
      } else {
        res = Object.keys(caai.fullUrl).find(k => k.toUpperCase().startsWith(fullKey));
      }
      url = res ? caai.fullUrl[res] : "";
    }
    
    rank = caai.rankUrl[url] || "none";
  }

  if (rank === "none") {
    // 预印本兜底识别
    if (typeof cleanRefine === 'string' && /(arxiv|preprint|\bcorr\b|abs\/\d{4}\.\d+)/i.test(cleanRefine)) {
      rank = "P";
      rankInfo.info = "Preprint\n";
    } else {
      rankInfo.info += "Not Found\n";
    }
  } else {
    rankInfo.info += caai.rankFullName[url] || "";
    let abbrname = caai.rankAbbrName[url] || "";
    if (abbrname) {
      rankInfo.info += ` (${abbrname})`;
    }
    
    if (rank === "E") {
      rankInfo.info += ": Expanded\n";
    } else if (rank === "P") {
      rankInfo.info += ": Preprint\n";
    } else {
      rankInfo.info += `: CAAI-${rank}\n`;
    }
  }

  rankInfo.ranks.push(rank);
  return rankInfo;
};

caai.getRankClass = function (ranks) {
  const rankOrder = ["T1", "T2", "T3", "E", "P"];
  for (let rank of rankOrder) {
    if (ranks.includes(rank)) {
      return `caai-${rank.toLowerCase()}`;
    }
  }
  return "caai-none";
};

caai.getRankSpan = function (refine, type) {
  let rankInfo = caai.getRankInfo(refine, type);
  
  let span = $("<span>")
    .addClass("caai-rank")
    .addClass(caai.getRankClass(rankInfo.ranks));

  if (rankInfo.ranks[0] === "E") {
    span.text("Expanded");
  } else if (rankInfo.ranks[0] === "P") {
    span.text("Preprint");
  } else if (rankInfo.ranks[0] === "none") {
    span.text("CAAI-None");
  } else {
    span.text(`CAAI-${rankInfo.ranks.join("/")}`);
  }

  if (rankInfo.info) {
    span
      .addClass("caai-tooltip")
      .append($("<pre>").addClass("caai-tooltiptext").text(rankInfo.info));
  }

  return span;
};