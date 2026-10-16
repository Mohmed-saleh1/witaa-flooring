/** Unsplash photographs used as atmospheric references, not as وِطاء projects. */
export function unsplash(id: string, width = 1800) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`;
}

export const scenePhotos: Record<string, string> = {
  hero: unsplash("photo-1600210492486-724fe5c67fb0"),
  parquet: unsplash("photo-1601760561233-ce085e1e4a53"),
  carpet: unsplash("photo-1582618941813-affa4f219d9f"),
  "rubber-flooring": unsplash("photo-1534438327276-14e5300c3a48"),
  vinyl: unsplash("photo-1519494026892-80bbd2d6fd0d"),
  "artificial-grass": unsplash("photo-1464226184884-fa280b87c399"),
  homes: unsplash("photo-1600607687939-ce8a6c25118c"),
  mosques: unsplash("photo-1540567736792-f78f6242e4e0"),
  offices: unsplash("photo-1497366216548-37526070297c"),
  healthcare: unsplash("photo-1517120026326-d87759a7b63b"),
  gyms: unsplash("photo-1571902943202-507ec2618e8f"),
  stables: unsplash("photo-1553284965-83fd3e82fa5a"),
  children: unsplash("photo-1575783970733-1aaedde1db74"),
  outdoor: unsplash("photo-1558904541-efa843a96f01"),
  hospitality: unsplash("photo-1566073771259-6a8506099945"),
  commercial: unsplash("photo-1441986300917-64674bd600d8"),
};

export const sceneAlt: Record<string, string> = {
  hero: "غرفة معيشة معاصرة بأرضية دافئة وضوء طبيعي",
  parquet: "غرفة جلوس بأرضية باركيه خشبية",
  carpet: "ممر واسع مفروش يُستخدم للعبور والوقوف",
  "rubber-flooring": "صالة رياضية بأرضية تتحمل التدريب",
  vinyl: "منشأة صحية بأرضية عملية وسهلة العناية",
  "artificial-grass": "مساحة خضراء خارجية",
  homes: "منزل حديث تظهر فيه الأرضية مع الأثاث",
  mosques: "قاعة مسجد مفروشة بالموكيت",
  offices: "مكتب مفتوح بأرضية هادئة",
  healthcare: "ممر في منشأة صحية",
  gyms: "صالة تدريب بأرضية رياضية",
  stables: "خيل في مساحة خارجية قريبة من الاصطبل",
  children: "مساحة لعب للأطفال",
  outdoor: "حديقة خضراء",
  hospitality: "ردهة فندق",
  commercial: "مساحة تجارية بحركة يومية",
};
