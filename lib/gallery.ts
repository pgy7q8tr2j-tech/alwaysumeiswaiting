// public/images/gallery/ に実在するファイルのみ列挙。
// 低解像度（1179px幅以下）の画像は除外済み。
// 画像を追加・削除する場合は public/images/gallery/ のファイルと合わせて編集してください。
export const galleryImages = [
  "/images/gallery/DSC00717.jpg",
  "/images/gallery/IMG_1492.jpg",
  "/images/gallery/IMG_1663.jpg",
  "/images/gallery/IMG_2003.jpg",
  "/images/gallery/IMG_2196.jpg",
  "/images/gallery/IMG_2714.jpg",
  "/images/gallery/IMG_3243.jpg",
  "/images/gallery/IMG_3341.jpg",
  "/images/gallery/IMG_3989.jpg",
  "/images/gallery/IMG_4019.jpg",
  "/images/gallery/IMG_4287.jpg",
  "/images/gallery/IMG_4520.jpg",
  "/images/gallery/IMG_4951.jpg",
  "/images/gallery/IMG_4998.jpg",
  "/images/gallery/IMG_6268.jpg",
  "/images/gallery/IMG_6736.jpg",
  "/images/gallery/IMG_6743.jpg",
  "/images/gallery/IMG_6965.jpg",
  "/images/gallery/IMG_7053.jpg",
  "/images/gallery/IMG_7696.jpg",
  "/images/gallery/IMG_8147.jpg",
  "/images/gallery/IMG_8231.jpg",
  "/images/gallery/IMG_8236.jpg",
  "/images/gallery/IMG_8254.jpg",
  "/images/gallery/IMG_8348.jpg",
  "/images/gallery/IMG_8444.jpg",
  "/images/gallery/IMG_8822.jpg",
  "/images/gallery/IMG_8956.jpg",
  "/images/gallery/IMG_5137.jpg",
  "/images/gallery/IMG_5138.jpg",
  "/images/gallery/IMG_9726.jpg",
  "/images/gallery/IMG_9781.jpg",
  "/images/gallery/IMG_5472.jpg",
  "/images/gallery/IMG_5505.jpg",
  "/images/gallery/IMG_0015.jpg",
  "/images/gallery/IMG_0029.jpg",
  "/images/gallery/IMG_0081.jpg",
  // 以下2枚は幅1179px以下だが、指定により追加
  "/images/gallery/IMG_BG01.jpg",
  "/images/gallery/IMG_0011.jpg",
  // 2026-11-24 追加
  "/images/gallery/DSC00185.jpg",
  "/images/gallery/IMG_0025.jpg",
  "/images/gallery/IMG_0409.jpg",
  "/images/gallery/IMG_1155.jpg",
  "/images/gallery/IMG_1280.jpg",
  "/images/gallery/IMG_4560.jpg",
  "/images/gallery/IMG_8117.jpg",
  "/images/gallery/IMG_8230.jpg",
  "/images/gallery/IMG_8232.jpg",
  "/images/gallery/IMG_8237.jpg",
  "/images/gallery/R0000055.jpg",
  "/images/gallery/R0000056.jpg",
  "/images/gallery/R0000078.jpg",
  "/images/gallery/R0000083.jpg",
  "/images/gallery/R0000105.jpg",
  "/images/gallery/R0000106.jpg",
  "/images/gallery/R0000115.jpg",
  "/images/gallery/R0000126.jpg",
  "/images/gallery/R0000119.jpg",
  "/images/gallery/R0000136.jpg",
  "/images/gallery/R0000166.jpg",
  "/images/gallery/R0000173.jpg",
  "/images/gallery/R0000177.jpg",
  "/images/gallery/R0000256.jpg",
  "/images/gallery/R0000286.jpg",
  "/images/gallery/R0000308.jpg",
  "/images/gallery/shell-painting.jpg",
];

// アーカイブ（背景にも days にも出さない）。画像ファイルは残してあるので、
// 上の配列に戻せば再び表示されます。
//   "/images/gallery/IMG_8823.jpg"  2026-12-29

export function pickRandom(images: string[] = galleryImages): string {
  return images[Math.floor(Math.random() * images.length)];
}

/** Picks N unique random images */
export function pickRandomN(n: number, images: string[] = galleryImages): string[] {
  const shuffled = [...images].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}
