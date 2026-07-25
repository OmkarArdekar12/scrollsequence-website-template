export type FramePair = {
  index: number;
  image: string | null;
  html: string | null;
};

export type Slide = {
  image: string | null;
  html: string;
};

export function naturalSort(a: string, b: string): number {
  const chunk = (s: string) => s.match(/(\d+|\D+)/g) ?? [s];
  const ac = chunk(a);
  const bc = chunk(b);
  const len = Math.max(ac.length, bc.length);
  for (let i = 0; i < len; i++) {
    const av = ac[i] ?? "";
    const bv = bc[i] ?? "";
    const an = Number(av);
    const bn = Number(bv);
    if (!Number.isNaN(an) && !Number.isNaN(bn) && av !== "" && bv !== "") {
      if (an !== bn) return an - bn;
    } else if (av !== bv) {
      return av < bv ? -1 : 1;
    }
  }
  return 0;
}

export function pairFramesAndContent(
  images: string[],
  content: string[],
): FramePair[] {
  const length = Math.max(images.length, content.length);
  if (length === 0) return [];

  const pairs: FramePair[] = [];
  for (let i = 0; i < length; i++) {
    const image =
      images.length > 0 ? (images[i] ?? images[images.length - 1]) : null;
    const html =
      content.length > 0 ? (content[i] ?? content[content.length - 1]) : null;
    pairs.push({ index: i, image, html });
  }
  return pairs;
}

export function buildSlides(
  images: string[],
  intro: string,
  content: string[],
  outro: string,
): Slide[] {
  const pairs = pairFramesAndContent(images, content);

  const introSlide: Slide = {
    image: images[0] ?? null,
    html: intro,
  };

  const frameSlides: Slide[] = pairs
    .filter((p) => p.html !== null)
    .map((p) => ({ image: p.image, html: p.html as string }));

  const outroSlide: Slide = {
    image: images.length > 0 ? images[images.length - 1] : null,
    html: outro,
  };

  return [introSlide, ...frameSlides, outroSlide];
}
