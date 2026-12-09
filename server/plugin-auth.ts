// server/plugin-auth.ts — проверка секрета, который Minecraft-плагин присылает в заголовке x-plugin-secret
export function validatePluginSecret(request: Request): boolean {
  const secret = request.headers.get("x-plugin-secret");
  return secret === process.env.PLUGIN_SECRET;
}
