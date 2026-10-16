import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="text-sm text-muted">404</p>
      <h1 className="mt-3 text-4xl font-medium">الصفحة غير موجودة</h1>
      <p className="mt-4 text-muted">ربما نُقل الرابط، أو أن المادة لم تُنشر بعد.</p>
      <Button href="/" className="mt-8">
        العودة للرئيسية
      </Button>
    </Container>
  );
}
