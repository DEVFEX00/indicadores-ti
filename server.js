const { createServer } = require("node:http");
const { readFileSync, renameSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");
const { isDeepStrictEqual } = require("node:util");

const port = Number(process.env.PORT ?? 4173);
const storagePath = process.env.INDICADORES_TI_PREVIEW_DATA || join(__dirname, "preview-periods.local");
const maxBodySize = 8 * 1024 * 1024;
const assets = {
  "/": ["index.html", "text/html"],
  "/index.html": ["index.html", "text/html"],
  "/dashboard-ti.html": ["dashboard-ti.html", "text/html"],
  "/style.css": ["style.css", "text/css"],
  "/app.js": ["app.js", "text/javascript"],
  "/data.json": ["data.json", "application/json"],
};

function respond(response, status, data) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}

function readPreviewPeriods() {
  try {
    return JSON.parse(readFileSync(storagePath, "utf8")).periods;
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
}

async function handlePreviewPeriods(request, response) {
  if (request.method === "GET") return respond(response, 200, { periods: readPreviewPeriods() });
  if (request.method !== "PUT") return respond(response, 405, { error: "Método inválido." });
  if (request.headers.origin !== `http://${request.headers.host}`) {
    return respond(response, 403, { error: "Origem inválida." });
  }
  if (!/^application\/json(?:;|$)/i.test(request.headers["content-type"] || "")) {
    return respond(response, 415, { error: "Formato inválido." });
  }

  let size = 0;
  const body = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBodySize) return respond(response, 413, { error: "O histórico excede o tamanho aceito." });
    body.push(chunk);
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.concat(body).toString("utf8"));
  } catch {
    return respond(response, 400, { error: "JSON inválido." });
  }
  const updates = Object.entries(payload?.periods || {});
  const previous = payload?.previous;
  if (!updates.length || !previous || !updates.every(([period, data]) =>
    /^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(period) && Object.hasOwn(previous, period)
    && Array.isArray(data?.tickets?.team) && data.general && data.certificates && data.marketing
    && data.communities && data.systems && data.planning
  )) {
    return respond(response, 400, { error: "O histórico contém períodos inválidos." });
  }

  const current = readPreviewPeriods();
  const conflict = updates.some(([period, data]) =>
    !isDeepStrictEqual(current[period] ?? null, previous[period]) && !isDeepStrictEqual(current[period], data)
  );
  if (conflict) {
    return respond(response, 409, { error: "Este período foi atualizado em outro navegador.", periods: current });
  }

  const periods = { ...current, ...Object.fromEntries(updates) };
  const temporaryPath = `${storagePath}.tmp.local`;
  writeFileSync(temporaryPath, JSON.stringify({ periods }, null, 2) + "\n", { mode: 0o600 });
  renameSync(temporaryPath, storagePath);
  return respond(response, 200, { periods });
}

const server = createServer(async (request, response) => {
  response.setHeader("Cache-Control", "no-store");
  const localPort = request.socket.localPort;
  if (![ `127.0.0.1:${localPort}`, `localhost:${localPort}` ].includes(request.headers.host)) {
    return respond(response, 403, { error: "Endereço inválido." });
  }

  const path = request.url.split("?", 1)[0];
  try {
    if (path === "/api/preview-periods") return await handlePreviewPeriods(request, response);
    if (!Object.hasOwn(assets, path)) return respond(response, 404, { error: "Arquivo não encontrado." });
    if (request.method !== "GET" && request.method !== "HEAD") {
      return respond(response, 405, { error: "Método inválido." });
    }
    const [filename, mime] = assets[path];
    const content = readFileSync(join(__dirname, filename));
    response.writeHead(200, { "Content-Type": `${mime}; charset=utf-8` });
    response.end(request.method === "HEAD" ? null : content);
  } catch (error) {
    console.error(error.message);
    return respond(response, 500, { error: "Não foi possível acessar os dados da prévia." });
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Prévia disponível em http://127.0.0.1:${server.address().port}/`);
});
