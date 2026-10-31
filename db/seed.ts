import { config } from "dotenv";

config({ path: ".env" });

async function seed() {
  const { eq, ne } = await import("drizzle-orm");
  const { db } = await import("@/db");
  const { adminUsers, categories, productSolutions, products, projectProducts, projectSolutions, projects, settings, solutions } =
    await import("@/db/schema");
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
      name: localized("بلاط الموكيت"),
      description: localized(
        "بلاط موكيت للمساجد والشركات والمكاتب. الاختيار يراعي الراحة، والصوت، وسهولة العناية، وإمكانية استبدال البلاطة المتضررة دون رفع الأرضية كلها.",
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
      description: localized("بلاط موكيت يراعي الوقوف والجلوس والحركة المتكررة، مع سطح مريح وسهل العناية في القاعة الواسعة."),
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
        { title: localized("حضور المادة"), body: localized("خشب أو بلاط موكيت يرفع المكان من غير ضجيج بصري.") },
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

  const categoryRecords = await db.select().from(categories);
  const solutionRecords = await db.select().from(solutions);
  const categoryId = new Map(categoryRecords.map((row) => [row.slug, row.id]));
  const solutionId = new Map(solutionRecords.map((row) => [row.slug, row.id]));

  const productRows = [
    {
      slug: "wood-parquet",
      categorySlug: "parquet",
      gallery: "parquet",
      name: localized("باركيه خشب"),
      description: localized(
        "أرضية خشبية للمنازل والمجالس والضيافة. اللون والعرق يظهران مع الضوء، والعناية تبقى في حدود التنظيف المعتاد.",
      ),
      material: localized("خشب"),
      applications: [localized("المنازل"), localized("الضيافة"), localized("المداخل")],
      specifications: [
        { label: localized("السطح"), value: localized("عروق خشب ظاهرة") },
        { label: localized("العناية"), value: localized("تنظيف جاف، ومسح رطب خفيف") },
        { label: localized("الاستخدام"), value: localized("مشي يومي وضيافة") },
      ],
      solutions: ["homes", "hospitality"],
      featured: true,
    },
    {
      slug: "carpet-tiles",
      categorySlug: "carpet",
      gallery: "carpet",
      name: localized("بلاط موكيت"),
      description: localized(
        "بلاط موكيت للمكاتب والمساجد والمساحات الواسعة. يهدّئ الصوت، ويمكن استبدال البلاطة المتضررة دون رفع الأرضية كلها.",
      ),
      material: localized("بلاط موكيت"),
      applications: [localized("المكاتب"), localized("المساجد"), localized("المساحات التجارية")],
      specifications: [
        { label: localized("التركيب"), value: localized("بلاطات تُستبدل موضعيًا") },
        { label: localized("الصوت"), value: localized("يخفف ضوضاء الحركة والكراسي") },
        { label: localized("العناية"), value: localized("شفط وتنظيف دوري") },
      ],
      solutions: ["mosques", "offices", "commercial"],
      featured: false,
    },
    {
      slug: "gym-rubber",
      categorySlug: "rubber-flooring",
      gallery: "gyms",
      name: localized("أرضية مطاطية للصالات"),
      description: localized("سطح مطاطي يمتص وقع الأوزان والحركة السريعة، ويثبت تحت الأجهزة والاستخدام الكثيف."),
      material: localized("مطاط"),
      applications: [localized("الصالات الرياضية"), localized("مناطق الأوزان")],
      specifications: [
        { label: localized("الأداء"), value: localized("امتصاص الصدمة") },
        { label: localized("السطح"), value: localized("قبضة تقلل الانزلاق أثناء التمرين") },
        { label: localized("التحمّل"), value: localized("مناسب لحركة المعدات") },
      ],
      solutions: ["gyms"],
      featured: false,
    },
    {
      slug: "stable-mats",
      categorySlug: "rubber-flooring",
      gallery: "stables",
      name: localized("أرضية مطاطية للاصطبلات"),
      description: localized("حصائر مطاطية لحظائر الخيل وممرات الاصطبل. تلطّف الوقوف الطويل وتبقى قابلة للتنظيف تحت الوزن."),
      material: localized("مطاط"),
      applications: [localized("الاصطبلات"), localized("ممرات الخيل")],
      specifications: [
        { label: localized("الراحة"), value: localized("سطح ألطف للحافر عند الوقوف الطويل") },
        { label: localized("العناية"), value: localized("تنظيف ممكن من غير أن تتفكك الحصيرة") },
        { label: localized("التحمّل"), value: localized("ثبات تحت حركة الخيل والمعدات") },
      ],
      solutions: ["stables"],
      featured: false,
    },
    {
      slug: "foam-flooring",
      categorySlug: "rubber-flooring",
      gallery: "children",
      name: localized("أرضية فوم"),
      description: localized("ألواح فوم للمساحات التي تحتاج سطحًا لينًا، حيث يهم امتصاص السقوط وسهولة المسح اليومي."),
      material: localized("فوم"),
      applications: [localized("مساحات الأطفال"), localized("غرف اللعب")],
      specifications: [
        { label: localized("الأمان"), value: localized("سطح لين يمتص أثر السقوط") },
        { label: localized("التركيب"), value: localized("ألواح متجاورة") },
        { label: localized("العناية"), value: localized("مسح وغسل خفيف") },
      ],
      solutions: ["children"],
      featured: false,
    },
    {
      slug: "vinyl-flooring",
      categorySlug: "vinyl",
      gallery: "vinyl",
      name: localized("أرضية فينيل"),
      description: localized(
        "سطح عملي للمساحات التي تُستخدم طوال اليوم. سهل العناية، وهادئ بصريًا، ويتحمل الحركة من غير أن يطغى على المكان.",
      ),
      material: localized("فينيل"),
      applications: [localized("المساحات التجارية"), localized("الممرات"), localized("المكاتب")],
      specifications: [
        { label: localized("العناية"), value: localized("مسح متكرر من غير امتصاص للسوائل") },
        { label: localized("الحركة"), value: localized("يتحمل المرور المستمر") },
        { label: localized("المظهر"), value: localized("سطح متجانس وهادئ") },
      ],
      solutions: ["commercial", "offices"],
      featured: false,
    },
    {
      slug: "healthcare-vinyl",
      categorySlug: "vinyl",
      gallery: "healthcare",
      name: localized("فينيل للمنشآت الصحية"),
      description: localized(
        "فينيل للممرات والغرف في المنشآت الصحية. سطح يسهّل التنظيف المتكرر ويبقى واضحًا تحت حركة الأسرة والعربات.",
      ),
      material: localized("فينيل"),
      applications: [localized("الممرات الصحية"), localized("غرف الرعاية")],
      specifications: [
        { label: localized("النظافة"), value: localized("تنظيف وتعقيم متكرر") },
        { label: localized("الحركة"), value: localized("مقاومة مناسبة للممرات الرطبة") },
        { label: localized("الاستعمال"), value: localized("أسرة وعربات طوال اليوم") },
      ],
      solutions: ["healthcare"],
      featured: false,
    },
    {
      slug: "garden-grass",
      categorySlug: "artificial-grass",
      gallery: "artificial-grass",
      name: localized("عشب صناعي"),
      description: localized("للحدائق والتراسات والمساحات الخارجية. مظهر أخضر مرتب مع عناية أقل من العشب الطبيعي."),
      material: localized("عشب صناعي"),
      applications: [localized("الحدائق"), localized("التراسات"), localized("المساحات الخارجية")],
      specifications: [
        { label: localized("المكان"), value: localized("استخدام خارجي") },
        { label: localized("العناية"), value: localized("بلا ري أو قص") },
        { label: localized("السطح"), value: localized("مستوٍ للمشي والجلوس") },
      ],
      solutions: ["outdoor"],
      featured: false,
    },
  ];

  for (const row of productRows) {
    const category = categoryId.get(row.categorySlug);
    if (!category) throw new Error(`Missing category for product ${row.slug}`);
    const linkedSolutions = row.solutions.map((slug) => {
      const id = solutionId.get(slug);
      if (!id) throw new Error(`Missing solution ${slug} for product ${row.slug}`);
      return id;
    });
    const images = catalogGallery(row.gallery).map((image) => ({ ...image, alt: row.name }));
    const values = {
      categoryId: category,
      name: row.name,
      description: row.description,
      material: row.material,
      specifications: row.specifications,
      sizes: [],
      colors: [],
      images,
      applications: row.applications,
      priceSar: null,
      availability: "on_request" as const,
      featured: row.featured,
      published: true,
      updatedAt: new Date(),
    };
    const saved = await db
      .insert(products)
      .values({ slug: row.slug, ...values })
      .onConflictDoUpdate({
        target: products.slug,
        set: values,
      })
      .returning({ id: products.id });
    const productId = saved[0]?.id;
    if (!productId) throw new Error(`Could not save product ${row.slug}`);
    await db.delete(productSolutions).where(eq(productSolutions.productId, productId));
    if (linkedSolutions.length) {
      await db.insert(productSolutions).values(linkedSolutions.map((id) => ({ productId, solutionId: id })));
    }
  }

  await db.update(products).set({ featured: false }).where(ne(products.slug, "wood-parquet"));

  const productRecords = await db.select().from(products);
  const productId = new Map(productRecords.map((row) => [row.slug, row.id]));

  const projectRows = [
    {
      slug: "narjis-villa",
      name: localized("فيلا في حي النرجس"),
      description: localized(
        "باركيه خشب في المجلس والمدخل. العروق تظهر مع ضوء النهار، والعناية بقيت في التنظيف المعتاد للبيت.",
      ),
      location: localized("الرياض"),
      projectType: localized("منزل"),
      gallery: "parquet",
      products: ["wood-parquet"],
      solutions: ["homes"],
    },
    {
      slug: "jeddah-prayer-hall",
      name: localized("قاعة صلاة"),
      description: localized(
        "بلاط موكيت لقاعة واسعة. السطح يريح الوقوف والجلوس، والبلاطة المتضررة تُستبدل من غير رفع بقية الأرضية.",
      ),
      location: localized("جدة"),
      projectType: localized("مسجد"),
      gallery: "mosques",
      products: ["carpet-tiles"],
      solutions: ["mosques"],
    },
    {
      slug: "jeddah-training-hall",
      name: localized("صالة تدريب"),
      description: localized("أرضية مطاطية تحت الأوزان والأجهزة. الوقع أخف، والسطح يبقى ثابتًا أثناء التمرين."),
      location: localized("جدة"),
      projectType: localized("صالة رياضية"),
      gallery: "gyms",
      products: ["gym-rubber"],
      solutions: ["gyms"],
    },
    {
      slug: "riyadh-garden",
      name: localized("حديقة منزل"),
      description: localized("عشب صناعي في الحديقة والتراس. المظهر يبقى مرتبًا من غير ري أو قص."),
      location: localized("الرياض"),
      projectType: localized("مساحة خارجية"),
      gallery: "outdoor",
      products: ["garden-grass"],
      solutions: ["outdoor"],
    },
    {
      slug: "olaya-offices",
      name: localized("مكاتب في العليا"),
      description: localized("بلاط موكيت للمكاتب المفتوحة وغرف الاجتماع. الحركة أهدأ، والصيانة لا توقف العمل في الطابق كله."),
      location: localized("الرياض"),
      projectType: localized("مكاتب"),
      gallery: "offices",
      products: ["carpet-tiles"],
      solutions: ["offices"],
    },
    {
      slug: "dammam-care-corridors",
      name: localized("ممرات مركز رعاية"),
      description: localized("فينيل في الممرات وغرف الرعاية. السطح يُمسح مرارًا ويبقى واضحًا تحت الأسرة والعربات."),
      location: localized("الدمام"),
      projectType: localized("منشأة صحية"),
      gallery: "healthcare",
      products: ["healthcare-vinyl"],
      solutions: ["healthcare"],
    },
    {
      slug: "riyadh-majlis",
      name: localized("مجلس ضيافة"),
      description: localized("باركيه في المجلس والاستقبال. المادة ترفع المكان بهدوء وتتحمل مرور الضيوف."),
      location: localized("الرياض"),
      projectType: localized("ضيافة"),
      gallery: "hospitality",
      products: ["wood-parquet"],
      solutions: ["hospitality"],
    },
    {
      slug: "jeddah-showroom",
      name: localized("معرض تجاري"),
      description: localized("فينيل في أرضية المعرض. السطح يتحمل المرور طوال اليوم ويبقى خلف المنتجات."),
      location: localized("جدة"),
      projectType: localized("مساحة تجارية"),
      gallery: "commercial",
      products: ["vinyl-flooring"],
      solutions: ["commercial"],
    },
    {
      slug: "khobar-play-corner",
      name: localized("ركن لعب"),
      description: localized("ألواح فوم في غرفة اللعب. السطح يلين أثر السقوط، والمسح اليومي يكفي للعناية."),
      location: localized("الخبر"),
      projectType: localized("مساحة أطفال"),
      gallery: "children",
      products: ["foam-flooring"],
      solutions: ["children"],
    },
    {
      slug: "qassim-stable",
      name: localized("اصطبل خيل"),
      description: localized("حصائر مطاطية في الحظائر والممر. الوقوف الطويل ألطف على الحافر، والتنظيف ممكن من غير تفكيك الأرضية."),
      location: localized("القصيم"),
      projectType: localized("اصطبل"),
      gallery: "stables",
      products: ["stable-mats"],
      solutions: ["stables"],
    },
  ];

  for (const [index, row] of projectRows.entries()) {
    const linkedProducts = row.products.map((slug) => {
      const id = productId.get(slug);
      if (!id) throw new Error(`Missing product ${slug} for project ${row.slug}`);
      return id;
    });
    const linkedSolutions = row.solutions.map((slug) => {
      const id = solutionId.get(slug);
      if (!id) throw new Error(`Missing solution ${slug} for project ${row.slug}`);
      return id;
    });
    const images = catalogGallery(row.gallery).map((image) => ({ ...image, alt: row.name }));
    const values = {
      name: row.name,
      description: row.description,
      location: row.location,
      projectType: row.projectType,
      images,
      published: true,
      updatedAt: new Date(Date.now() - index * 60_000),
    };
    const saved = await db
      .insert(projects)
      .values({ slug: row.slug, ...values })
      .onConflictDoUpdate({
        target: projects.slug,
        set: values,
      })
      .returning({ id: projects.id });
    const projectId = saved[0]?.id;
    if (!projectId) throw new Error(`Could not save project ${row.slug}`);
    await db.delete(projectProducts).where(eq(projectProducts.projectId, projectId));
    await db.delete(projectSolutions).where(eq(projectSolutions.projectId, projectId));
    if (linkedProducts.length) {
      await db.insert(projectProducts).values(linkedProducts.map((id) => ({ projectId, productId: id })));
    }
    if (linkedSolutions.length) {
      await db.insert(projectSolutions).values(linkedSolutions.map((id) => ({ projectId, solutionId: id })));
    }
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

  console.log(`Seed complete. Products: ${productRows.length}. Projects: ${projectRows.length}. Admin: ${email}`);
  const { sql } = await import("@/db");
  await sql.end({ timeout: 5 });
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
