import { config } from "dotenv";

config({ path: ".env" });

async function seed() {
  const { eq } = await import("drizzle-orm");
  const { db } = await import("@/db");
  const { adminUsers, categories, settings, solutions } = await import("@/db/schema");
  const { hashPassword } = await import("@/lib/password");
  const { localized } = await import("@/lib/text");
  const { catalogGallery, scenePhotos } = await import("@/content/photos");

  const categoryRows = [
    {
      slug: "parquet",
      name: localized("الأرضيات الخشبية"),
      description: localized(
        "باركيه خشب للمنازل والفلل والمكاتب والضيافة. الدفء هنا في المادة نفسها: لونها، وعروقها، وطريقة عيشها مع الضوء.",
      ),
      sortOrder: 1,
    },
    {
      slug: "carpet",
      name: localized("الموكيت"),
      description: localized(
        "موكيت للمساجد، وبلاط موكيت للشركات والمكاتب. الاختيار يراعي الراحة، والصوت، وسهولة العناية في المساحات الواسعة.",
      ),
      sortOrder: 2,
    },
    {
      slug: "rubber-flooring",
      name: localized("الأرضيات المطاطية"),
      description: localized(
        "للصالات الرياضية، والاصطبلات، ومساحات الأطفال، والحدائق. أرضية تتحمل الوقع وتبقى ثابتة تحت الاستخدام الكثيف.",
      ),
      sortOrder: 3,
    },
    {
      slug: "vinyl",
      name: localized("الأرضيات الفينيل"),
      description: localized(
        "فينيل للمنشآت الصحية والمساحات التي تحتاج سطحًا عمليًا سهل العناية، من غير أن يفقد المكان هدوءه البصري.",
      ),
      sortOrder: 4,
    },
    {
      slug: "artificial-grass",
      name: localized("العشب الصناعي"),
      description: localized(
        "للحدائق والتراسات والمساحات الخارجية. مظهر أخضر هادئ مع عناية أقل، مناسب للجو والاستخدام الخارجي.",
      ),
      sortOrder: 5,
    },
  ];

  for (const row of categoryRows) {
    const image = scenePhotos[row.slug] ?? null;
    await db
      .insert(categories)
      .values({ ...row, image })
      .onConflictDoUpdate({
        target: categories.slug,
        set: {
          name: row.name,
          description: row.description,
          sortOrder: row.sortOrder,
          image,
        },
      });
  }

  const solutionRows = [
    {
      slug: "homes",
      name: localized("المنازل"),
      description: localized("أرضيات تعيش مع البيت يوميًا: دفء تحت القدم، وسهولة في العناية، ومظهر يهدأ مع الأثاث."),
      requirements: [
        { title: localized("راحة يومية"), body: localized("ملمس يناسب المشي الطويل والجلوس القريب من الأرض.") },
        { title: localized("عناية واضحة"), body: localized("تنظيف لا يحتاج طقوسًا معقدة داخل منزل مأهول.") },
        { title: localized("انسجام بصري"), body: localized("لون وخامة يكملان الضوء الطبيعي والأثاث، لا منافسة لهما.") },
      ],
      sortOrder: 1,
    },
    {
      slug: "mosques",
      name: localized("المساجد"),
      description: localized("موكيت يراعي الوقوف والجلوس والحركة المتكررة، مع سطح مريح وسهل العناية في القاعة الواسعة."),
      requirements: [
        { title: localized("راحة تحت القدم"), body: localized("سماكة ومداس يناسبان الصلاة والجلوس لوقت أطول.") },
        { title: localized("تحمّل الاستخدام"), body: localized("خامة تبقى متماسكة مع الامتلاء اليومي والجمع.") },
        { title: localized("سهولة التنظيف"), body: localized("عناية عملية لمساحة كبيرة تُستخدم باستمرار.") },
      ],
      sortOrder: 2,
    },
    {
      slug: "offices",
      name: localized("المكاتب والشركات"),
      description: localized("أرضيات للمكاتب المفتوحة وغرف الاجتماع: صوت أهدأ، ومظهر منضبط، وصيانة لا تعطّل العمل."),
      requirements: [
        { title: localized("هدوء صوتي"), body: localized("تقليل الضوضاء الناتجة عن الحركة والكراسي.") },
        { title: localized("تحمل الكراسي"), body: localized("سطح يتعامل مع الحركة اليومية من غير أن يفقد انتظامه.") },
        { title: localized("استبدال موضعي"), body: localized("في بلاط الموكيت، يمكن معالجة الجزء المتضرر دون إعادة كامل الأرضية.") },
      ],
      sortOrder: 3,
    },
    {
      slug: "healthcare",
      name: localized("المنشآت الصحية"),
      description: localized("فينيل وأرضيات عملية للممرات والغرف: نظافة، ومقاومة للرطوبة، وحركة مستمرة."),
      requirements: [
        { title: localized("سهولة التعقيم"), body: localized("سطح يقلل امتصاص السوائل ويسهّل التنظيف المتكرر.") },
        { title: localized("سلامة الحركة"), body: localized("مقاومة انزلاق مناسبة للممرات والمناطق الرطبة.") },
        { title: localized("استمرارية"), body: localized("تحمّل الأسرة والعربات والحركة طوال اليوم.") },
      ],
      sortOrder: 4,
    },
    {
      slug: "gyms",
      name: localized("الصالات الرياضية"),
      description: localized("أرضيات مطاطية تمتص الوقع وتحمي المفاصل والمعدات، مع ثبات تحت التدريب الكثيف."),
      requirements: [
        { title: localized("امتصاص الصدمة"), body: localized("طبقة تخفف أثر الأوزان والحركة السريعة.") },
        { title: localized("ثبات السطح"), body: localized("قبضة واضحة تقلل الانزلاق أثناء التمرين.") },
        { title: localized("تحمّل المعدات"), body: localized("مقاومة للضغط والحركة المستمرة للأجهزة.") },
      ],
      sortOrder: 5,
    },
    {
      slug: "stables",
      name: localized("الاصطبلات"),
      description: localized("أرضيات مطاطية لممرات الاصطبل وحظائر الخيل: امتصاص، وتصريف، وراحة للحافر."),
      requirements: [
        { title: localized("راحة الحافر"), body: localized("سطح يلطّف الوقوف الطويل ويقلل الإجهاد.") },
        { title: localized("تصريف وعناية"), body: localized("تنظيف ممكن من غير أن تتفكك الأرضية.") },
        { title: localized("تحمّل الوزن"), body: localized("ثبات تحت حركة الخيل والمعدات.") },
      ],
      sortOrder: 6,
    },
    {
      slug: "children",
      name: localized("مساحات الأطفال"),
      description: localized("أرضيات لينة للملاعب والغرف: أمان عند السقوط، وألوان هادئة، وتنظيف يومي سهل."),
      requirements: [
        { title: localized("امتصاص السقوط"), body: localized("سماكة تقلل أثر اللعب والحركة المفاجئة.") },
        { title: localized("سطح آمن"), body: localized("ملمس ثابت وتنظيف لا يترك بقايا مزعجة.") },
        { title: localized("وضوح العناية"), body: localized("خامة تتحمل اللعب اليومي وتبقى قابلة للغسل.") },
      ],
      sortOrder: 7,
    },
    {
      slug: "outdoor",
      name: localized("الحدائق والمساحات الخارجية"),
      description: localized("عشب صناعي وأرضيات خارجية للتراسات والحدائق وممرات الاستخدام الخفيف."),
      requirements: [
        { title: localized("تحمّل الجو"), body: localized("مادة تبقى مستقرة تحت الشمس والاستخدام الخارجي.") },
        { title: localized("عناية أقل"), body: localized("مظهر مرتب من غير جدول ري أو قص مستمر.") },
        { title: localized("أمان المشي"), body: localized("سطح مستوٍ يناسب المرور والجلوس الخارجي.") },
      ],
      sortOrder: 8,
    },
    {
      slug: "hospitality",
      name: localized("الضيافة"),
      description: localized("للفنادق والمجالس والاستقبال: انطباع أول هادئ، وخامة تتحمل الضيف المتكرر."),
      requirements: [
        { title: localized("حضور المادة"), body: localized("خشب أو نسيج يرفع المكان من غير ضجيج بصري.") },
        { title: localized("تحمّل الضيافة"), body: localized("استخدام متكرر في المداخل والأروقة وغرف الضيوف.") },
        { title: localized("صيانة مدروسة"), body: localized("إمكانية معالجة الأجزاء عالية الحركة.") },
      ],
      sortOrder: 9,
    },
    {
      slug: "commercial",
      name: localized("المساحات التجارية"),
      description: localized("للمعارض والمحلات والممرات التجارية: تحمل أقدام كثيرة، ومظهر يبقى واضحًا طوال اليوم."),
      requirements: [
        { title: localized("حركة كثيفة"), body: localized("سطح لا يفقد استواءه مع المرور المستمر.") },
        { title: localized("وضوح بصري"), body: localized("لون وخامة يدعمان عرض المنتجات لا ينافسانها.") },
        { title: localized("إيقاف قصير للصيانة"), body: localized("عناية يمكن جدولتها خارج ساعات العمل.") },
      ],
      sortOrder: 10,
    },
  ];

  for (const row of solutionRows) {
    const images = catalogGallery(row.slug).map((image) => ({ ...image, alt: row.name }));
    await db
      .insert(solutions)
      .values({ ...row, images })
      .onConflictDoUpdate({
        target: solutions.slug,
        set: {
          name: row.name,
          description: row.description,
          requirements: row.requirements,
          sortOrder: row.sortOrder,
          images,
        },
      });
  }

  await db
    .insert(settings)
    .values({
      id: 1,
      whatsappNumber: process.env.WHATSAPP_NUMBER ?? "",
      contactEmail: "hello@witaa.sa",
      contactPhone: process.env.WHATSAPP_NUMBER ?? "",
      deliveryNote: localized("التوصيل داخل المملكة يُؤكد حسب المدينة ونوع المادة والكمية."),
      address: localized("المملكة العربية السعودية"),
    })
    .onConflictDoUpdate({
      target: settings.id,
      set: {
        whatsappNumber: process.env.WHATSAPP_NUMBER ?? "",
      },
    });

  const email = (process.env.ADMIN_EMAIL ?? "admin@witaa.sa").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "WitaaAdmin#2026";
  const name = process.env.ADMIN_NAME ?? "مدير وِطاء";
  const passwordHash = await hashPassword(password);
  const existing = await db.query.adminUsers.findFirst({ where: eq(adminUsers.email, email) });

  if (!existing) {
    await db.insert(adminUsers).values({ email, passwordHash, name });
  } else {
    await db.update(adminUsers).set({ passwordHash, name }).where(eq(adminUsers.email, email));
  }

  console.log(`Seed complete. Admin: ${email}`);
  const { sql } = await import("@/db");
  await sql.end({ timeout: 5 });
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
