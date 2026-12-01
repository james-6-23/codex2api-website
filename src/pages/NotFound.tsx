import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { getLocalizedPath } from "@/i18n/routes";
import { SiteFooter } from "@/components/site/SiteFooter";

export default function NotFound() {
  const { language } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
        <span className="font-mono text-6xl font-extrabold text-primary">404</span>
        <h1 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl">
          {language === "zh" ? "页面不存在" : "Page not found"}
        </h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          {language === "zh"
            ? "你访问的路径不存在或已移动，返回首页继续浏览 Codex2API。"
            : "The page you are looking for does not exist or has moved."}
        </p>
        <Link to={getLocalizedPath("/", language)} className="mt-6">
          <Button variant="hero" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            {language === "zh" ? "返回首页" : "Back to Home"}
          </Button>
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
