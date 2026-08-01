/* eslint-disable @typescript-eslint/no-require-imports */
// Some restricted CI sandboxes do not expose /proc, causing Node's RSS call to
// throw. Normal computers and deployment platforms do not need this fallback.
const original = process.memoryUsage.bind(process);
function safeMemoryUsage() {
  try { return original(); }
  catch { return { rss: 0, heapTotal: 0, heapUsed: 0, external: 0, arrayBuffers: 0 }; }
}
safeMemoryUsage.rss = () => {
  try { return original.rss ? original.rss() : original().rss; }
  catch { return 0; }
};
Object.defineProperty(process, "memoryUsage", { value: safeMemoryUsage });

const os = require("node:os");
const originalNetworkInterfaces = os.networkInterfaces.bind(os);
os.networkInterfaces = () => {
  try { return originalNetworkInterfaces(); }
  catch { return { loopback: [{ address: "127.0.0.1", netmask: "255.0.0.0", family: "IPv4", mac: "00:00:00:00:00:00", internal: true, cidr: "127.0.0.1/8" }] }; }
};

// Avoid forwarding this local preload flag to Next.js worker processes.
const cleanExecArgv = [];
for (let index = 0; index < process.execArgv.length; index += 1) {
  const arg = process.execArgv[index];
  if (arg === "-r" || arg === "--require") { index += 1; continue; }
  if (arg.startsWith("--require=")) continue;
  cleanExecArgv.push(arg);
}
process.execArgv = cleanExecArgv;
