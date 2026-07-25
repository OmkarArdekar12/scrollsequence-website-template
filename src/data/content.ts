//CONTENT DATA FILE
//This is the only file you need to edit to reuse this template for ANY
//topic. Nothing else needs to change.
//HOW IT WORKS
//1. Drop any number of images/frames into /public/images
//   (they're sorted naturally - frame-1.jpg, frame-2.jpg, frame-10.jpg...)
//2. Write your story below. `intro` is slide 1, `outro` is the last
//   slide, and everything in the `content` array sits in between -
//   that's the full sequence of slides.
//3. Each string is raw HTML and is rendered exactly as written, so you
//   can use <h1>, <h2>, <p>, <strong>, <em>, <span class="...">, links, etc.
//Slide N pairs with image N. You can have more images than text, more
//text than images, or zero images at all - the page adapts automatically
//(extra images repeat the last caption, extra text repeats the last
//image, missing images fall back to a plain color background).

export const intro = `
  <span class="eyebrow">A ScrollSequence Website</span>
  <h1>Every Scroll<br/>Reveals a Frame.</h1>
  <p>Drop your images into <code>/public/images</code>, write your story in
  <code>data/content.ts</code> - this page turns it into a full-screen,
  scroll-driven reveal. Scroll, swipe, or press <strong>Take the Tour</strong>
  to watch it play itself.</p>
`;

export const content: string[] = [
  `<span class="eyebrow">Frame 02</span>
   <h2>This template works for <em>any</em> topic.</h2>
   <p>Replace this sentence with the first real beat of your story - a
   product launch, a travel diary, a case study, a manifesto. The mechanics
   stay exactly the same.</p>`,

  `<span class="eyebrow">Frame 03</span>
   <h2>Add as <strong>many frames</strong> as you need.</h2>
   <p>Just append another string to the <code>content</code> array. There's
   no hard limit - the progress bar above updates itself automatically.</p>`,

  `<span class="eyebrow">Frame 04</span>
   <h2>Images live in <code>/public/images</code>.</h2>
   <p>Name them however you like - <code>01-hero.jpg</code>,
   <code>frame_02.png</code> - they're sorted naturally and matched to your
   text in order, filling the entire screen behind it.</p>`,

  `<span class="eyebrow">Frame 05</span>
   <h2>Rich <strong>HTML</strong> is fully supported.</h2>
   <p>Bold, <em>italics</em>, line breaks, custom spans - anything you put
   in a string here renders exactly as written, formatting and all.</p>`,

  `<span class="eyebrow">Frame 06</span>
   <h2>Scroll, swipe, or hit play.</h2>
   <p>Mouse wheel, trackpad, arrow keys, and touch swipes all move between
   frames. <strong>Take the Tour</strong> advances through them on its own.</p>`,
];

export const outro = `
  <span class="eyebrow">End of Reel</span>
  <h2>Now tell your own story.</h2>
  <p>Edit <code>data/content.ts</code> and add images to
  <code>/public/images</code> - everything above updates automatically.</p>
`;
