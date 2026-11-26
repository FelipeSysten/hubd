import { googleConfigured } from "@/lib/google";
import { cloudflareConfigured, falConfigured, pollinationsKey } from "@/lib/free";
import { textProviderName } from "@/lib/text";
import { storageKind } from "@/lib/store";
import { mediaStorage } from "@/lib/media";

export const dynamic = "force-dynamic";

/** Quais integrações estão configuradas no servidor (sem expor nenhuma chave). */
export async function GET() {
  return Response.json({
    higgsfield: !!process.env.HF_CREDENTIALS,
    google: googleConfigured(),
    pollinationsKey: !!pollinationsKey(),
    cloudflare: cloudflareConfigured(),
    fal: falConfigured(),
    text: textProviderName(),
    storage: storageKind(),
    media: mediaStorage(),
    passwordProtected: !!process.env.APP_PASSWORD,
  });
}
