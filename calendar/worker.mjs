// The only upstream is the public GitHub calendar. No tokens or scheduled jobs.
const user = "yooongZa";
const day = 86_400_000;
const kst = 9 * 3_600_000;
const freshness = 30 * 60_000;
const lastGoodTTL = 48 * 3600;
const koreanDate = ms => new Date(ms + kst).toISOString().slice(0, 10);

async function readCalendar(now) {
  const date = koreanDate(now);
  const year = Number(date.slice(0, 4));
  const range = "from=" + year + "-01-01&to=" + year + "-12-31";
  const url = "https://github.com/users/" + user + "/contributions?" + range;
  const response = await fetch(url, {
    headers: {
      "User-Agent": "yooongZa-profile-calendar/1.0 (+https://github.com/yooongZa/yooongZa)",
      "Accept": "text/html",
      "Accept-Language": "en-US"
    },
    signal: AbortSignal.timeout(7500),
    redirect: "manual"
  });
  if (!response.ok || !response.headers.get("Content-Type")?.includes("text/html")) {
    await response.body?.cancel();
    throw Error("GitHub HTTP " + response.status);
  }

  let heading = "";
  const levels = new Map();
  const reader = new HTMLRewriter()
    .on("#js-contribution-activity-description", {
      text({text}) { if (heading.length < 512) heading += text; }
    })
    .on("td[data-date][data-level]", {
      element(el) {
        const key = el.getAttribute("data-date");
        const value = el.getAttribute("data-level");
        if (/^\d{4}-\d\d-\d\d$/.test(key) && /^[0-4]$/.test(value) && key.startsWith(year + "-")) {
          levels.set(key, Number(value));
        }
      }
    });
  // Consume the stream without buffering GitHub's document or copying any HTML.
  await reader.transform(response).body.pipeTo(new WritableStream({write() {}}));
  const match = /([\d,]+)\s+contributions?\s+in\s+(\d{4})/i.exec(heading);
  if (!match || Number(match[2]) !== year) throw Error("Missing GitHub year");
  const total = Number(match[1].replaceAll(",", ""));
  const start = Date.UTC(year, 0, 1);
  const count = (Date.UTC(year + 1, 0, 1) - start) / day;
  const cells = [];
  for (let i = 0; i < count; ++i) {
    const key = new Date(start + i * day).toISOString().slice(0, 10);
    const level = levels.get(key);
    if (level === undefined && key < date) throw Error("Incomplete public calendar");
    cells.push(level ?? 0);
  }
  const active = cells.filter(Boolean).length;
  if (!levels.size || !Number.isSafeInteger(total) || total < active ||
      (active === 0) !== (total === 0)) throw Error("Invalid contribution levels");
  return {date, total, cells, checked:now};
}

async function calendar(request, ctx) {
  const cache = caches.default;
  const url = new URL(request.url);
  // All sizes and themes share one snapshot. Refresh at the first read of each
  // Korean date, even when a request shortly before midnight filled the cache.
  const key = new Request(new URL("/__public-calendar/v1", url.origin));
  const now = Date.now();
  const saved = await cache.match(key).then(r => r?.json()).catch(() => null);
  if (saved && saved.date === koreanDate(now) && now - saved.checked < freshness) return saved;
  try {
    const data = await readCalendar(now);
    ctx.waitUntil(cache.put(key, Response.json(data, {
      headers: {"Cache-Control": "public, max-age=" + lastGoodTTL}
    })).catch(() => console.warn({event:"calendar_cache_write_failed"})));
    return data;
  } catch (error) {
    console.warn({event:"calendar_source_unavailable", reason:error.message.slice(0,80)});
    if (saved && now - saved.checked < lastGoodTTL * 1000) return saved;
    return null;
  }
}

function render(data, compact, night) {
  const width = compact ? 336 : 842;
  const labelH = compact ? 24 : 29;
  const height = labelH + (compact ? 91 : 166);
  const colors = night ? ["#161b22","#0e4429","#006d32","#26a641","#39d353"]
                       : ["#eff2f5","#aceebb","#4ac26b","#2da44e","#116329"];
  const ink = night ? "#f0f6fc" : "#1f2328";
  const muted = night ? "#abb5c0" : "#59636e";
  const border = night ? "#3d444d" : "#d1d9e0";
  const n = value => Math.round(value*100)/100;
  const text = (x,y,value,size,color=ink,align="start") =>
    '<text x="' + n(x) + '" y="' + n(y) + '" text-anchor="' + align + '" font-size="' + size + '" fill="' + color + '">' + value + '</text>';
  const cell = (x,y,s,i) =>
    '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(s) + '" height="' + n(s) + '" rx="' + n(s*.19) + '" fill="' + colors[i] + '"/>';
  let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'" role="img" aria-labelledby="title"><style>text{font-family:-apple-system,BlinkMacSystemFont,Arial,"Apple SD Gothic Neo","Malgun Gothic",sans-serif}</style>';
  if (!data) {
    return svg + '<title id="title">GitHub 공개 기여 기록 열기</title>' + text(width/2,height/2,"GitHub 기여 기록 보기 ↗",15,ink,"middle") + '</svg>';
  }
  const year = Number(data.date.slice(0,4));
  const start = Date.UTC(year,0,1);
  const offset = new Date(start).getUTCDay();
  const weeks = Math.ceil((offset+data.cells.length)/7);
  const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  const left = compact ? 8 : 53, top = labelH + (compact ? 25 : 34);
  const step = (width-left-(compact ? 7 : 14))/weeks;
  const side = step*(compact ? .81 : .797);
  const label = data.total.toLocaleString("en-US") + (data.total===1 ? " contribution in " : " contributions in ") + year;
  svg += '<title id="title">' + label + '</title>' + text(0,compact?15:18,label,compact?14.5:18);
  svg += '<rect x=".5" y="'+(labelH+.5)+'" width="'+(width-1)+'" height="'+(height-labelH-1)+'" rx="6" fill="none" stroke="'+border+'"/>';
  for (let m=0; m<12; ++m) {
    const col = Math.floor((offset+(Date.UTC(year,m,1)-start)/day)/7);
    svg += text(left+col*step, top-(compact?8:9), months[m], compact?9.6:13);
  }
  data.cells.forEach((level,i) => {
    const d = i + offset;
    svg += cell(left + Math.floor(d/7)*step, top+(d%7)*step,side,level);
  });
  if (!compact) for (const [row,word] of [[1,"Mon"],[3,"Wed"],[5,"Fri"]]) {
    svg += text(left-9,top+row*step+side-.6,word,13,ink,"end");
  }
  const y = height-(compact?8:12);
  svg += text(compact?9:18,y,data.date.split("-").join(". ")+". 기준",compact?10:12.25,muted);
  const x = width-(compact?89:124), p = compact?10.5:14.4;
  svg += text(x-5,y,"Less",compact?10:12.3,muted,"end");
  colors.forEach((_,j)=>{svg += cell(x+j*p,y-p*.74,p*.76,j);});
  return svg + text(x+p*5+2,y,"More",compact?10:12.3,muted) + "</svg>";
}

export default {
  async fetch(request, env, ctx) {
    const {pathname} = new URL(request.url);
    if (!["HEAD","GET"].includes(request.method)) return new Response(null,{status:405,headers:{Allow:"GET, HEAD"}});
    if (pathname === "/year") {
      const year = koreanDate(Date.now()).slice(0,4);
      // GitHub inserts the graph asynchronously, after ordinary fragment navigation.
      // A text fragment also finds its heading when the graph arrives later.
      const anchor = "#js-contribution-activity-description:~:text=contributions%20in%20"+year+
        "&text=contribution%20in%20"+year;
      return new Response(null,{status:302,headers:{
        Location:"https://github.com/"+user+"?tab=overview&from="+year+"-01-01&to="+year+"-12-31"+anchor,
        "Cache-Control":"no-store"
      }});
    }
    if (!/^\/calendar(-compact)?(-dark)?\.svg$/.test(pathname)) return new Response(null,{status:404});
    const data = await calendar(request,ctx);
    const svg = render(data,pathname.includes("-compact"),pathname.includes("-dark"));
    return new Response(request.method==="HEAD" ? null : svg, {headers:{
      "Content-Type":"image/svg+xml; charset=utf-8",
      "Cache-Control":"no-cache, max-age=0, must-revalidate",
      "Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'",
      "X-Content-Type-Options":"nosniff",
      "X-Calendar-Date":data?.date || "unavailable",
      "X-Calendar-Total":data ? String(data.total) : "unavailable"
    }});
  }
};
