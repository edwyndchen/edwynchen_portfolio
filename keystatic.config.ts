import { collection, config, fields } from '@keystatic/core';
import { block } from '@keystatic/core/content-components';

const text = (label: string, description?: string) => fields.text({ label, description });

// A wide image after a case study section (Problem, Outcomes, Process). Until an image is added, the site shows a
// placeholder frame in its place. Rendered by src/components/SectionImage.astro (see markdoc.config.mjs).
// Several images for one section (Outcomes, Process), shown as a carousel. Empty slots show placeholder frames.
// Rendered by src/components/Gallery.astro (see markdoc.config.mjs).
const gallery = block({
  label: 'Gallery (carousel)',
  description: 'Several images for one section, shown as a carousel.',
  schema: {
    label: fields.text({ label: 'What it shows', description: 'Names the carousel for screen readers, e.g. "Process"' }),
    items: fields.array(
      fields.object({
        image: fields.image({ label: 'Image', directory: 'public/images/case-studies', publicPath: '/images/case-studies/' }),
        alt: fields.text({ label: 'Alt text' }),
        caption: fields.text({ label: 'Caption (optional)' }),
      }),
      { label: 'Images', itemLabel: (p) => p.fields.caption.value || p.fields.alt.value || 'Image' },
    ),
  },
});

const sectionImage = block({
  label: 'Section image',
  description: 'A wide image with an optional caption. Shows a placeholder frame until an image is added.',
  schema: {
    image: fields.image({ label: 'Image', directory: 'public/images/case-studies', publicPath: '/images/case-studies/' }),
    alt: fields.text({ label: 'Alt text', description: 'What the image shows. Leave blank only if it is decorative.' }),
    caption: fields.text({ label: 'Caption (optional)' }),
  },
});

// Form guide visuals (rendered by BeforeAfter, JargonDecoder and IndexPhone in src/components; see markdoc.config.mjs)
const beforeAfter = block({
  label: 'Before and after',
  description: 'Pairs of screens; one Before / After switch swaps them all.',
  schema: {
    items: fields.array(
      fields.object({
        label: fields.text({ label: 'Label', description: 'What these screens are, e.g. Form guide' }),
        before: fields.image({ label: 'Before image', directory: 'public/images/case-studies', publicPath: '/images/case-studies/' }),
        after: fields.image({ label: 'After image (same size as before)', directory: 'public/images/case-studies', publicPath: '/images/case-studies/' }),
        beforeAlt: fields.text({ label: 'Before alt text' }),
        afterAlt: fields.text({ label: 'After alt text' }),
      }),
      { label: 'Screen pairs', itemLabel: (p) => p.fields.label.value || 'Screen pair' },
    ),
    caption: fields.text({ label: 'Caption (optional)' }),
  },
});
const jargonDecoder = block({
  label: 'Form guide: jargon tooltips',
  description: 'The table header with its explainer tooltips popping up in turn.',
  schema: { caption: fields.text({ label: 'Caption (optional)' }) },
});
const indexPhone = block({
  label: 'Form index: phone animation',
  description: 'A phone scrolling the form index, tapping Today then International.',
  schema: { caption: fields.text({ label: 'Caption (optional)' }) },
});

const headerAnatomy = block({
  label: 'Form guide: header anatomy',
  description: 'The new form guide header with numbered parts and a key.',
  schema: { caption: fields.text({ label: 'Caption (optional)' }) },
});

const quickForm = block({
  label: 'Form guide: quick form tooltip',
  description: 'The first runner row with the quick form tooltip popping up over its ticks and crosses.',
  schema: { caption: fields.text({ label: 'Caption (optional)' }) },
});
const oddsButtons = block({
  label: 'Form guide: odds buttons before and after',
  description: 'The old and new partner buttons side by side, with what changed under each.',
  schema: { caption: fields.text({ label: 'Caption (optional)' }) },
});
const bookieRefresh = block({
  label: 'Form index: offer refresh animation',
  description: 'A phone pulling the form index down to refresh, with a different bookie offer each time.',
  schema: { caption: fields.text({ label: 'Caption (optional)' }) },
});
const animation = block({
  label: 'Animation',
  description: 'A short looping screen recording (mp4) that plays while in view, with a pause button. Put a matching -poster.webp next to it.',
  schema: {
    src: fields.text({ label: 'Video path (.mp4, under /images/case-studies/)' }),
    alt: fields.text({ label: 'Alt text', description: 'What the animation shows, start to finish.' }),
    caption: fields.text({ label: 'Caption (optional)' }),
    framed: fields.checkbox({ label: 'Thin border around it', defaultValue: true }),
  },
});

// Numbered markers on a screenshot with a key underneath, and two states side by side on white cards.
// Rendered by Annotated.astro and ComparePair.astro. Style rules: Portfolio/Resources/diagram-style-guide.md.
const annotated = block({
  label: 'Annotated screenshot',
  description: 'A screenshot with numbered markers and a key underneath (form guide style).',
  schema: {
    image: fields.text({ label: 'Image path (under /images/case-studies/)' }),
    width: fields.integer({ label: 'Image width (px)' }),
    height: fields.integer({ label: 'Image height (px)' }),
    alt: fields.text({ label: 'Alt text' }),
    markers: fields.array(
      fields.object({
        x: fields.number({ label: 'x (% from left, blank = left edge)' }),
        y: fields.number({ label: 'y (% from top)' }),
        title: fields.text({ label: 'Title' }),
        body: fields.text({ label: 'Text' }),
      }),
      { label: 'Markers', itemLabel: (p) => p.fields.title.value || 'Marker' },
    ),
    caption: fields.text({ label: 'Caption (optional)' }),
  },
});
const comparePair = block({
  label: 'Compare two states',
  description: 'Two images on white cards with a label above and notes under each (form guide style).',
  schema: {
    sides: fields.array(
      fields.object({
        label: fields.text({ label: 'Label' }),
        image: fields.text({ label: 'Image path (under /images/case-studies/)' }),
        width: fields.integer({ label: 'Image width (px)' }),
        height: fields.integer({ label: 'Image height (px)' }),
        alt: fields.text({ label: 'Alt text' }),
        notes: fields.array(fields.text({ label: 'Note' }), { label: 'Notes', itemLabel: (p) => p.value || 'Note' }),
        marks: fields.array(
          fields.object({ box: fields.text({ label: 'Box: x y w h as % of the image' }), label: fields.text({ label: 'Label' }) }),
          { label: 'Highlight boxes', itemLabel: (p) => p.fields.label.value || 'Box' },
        ),
      }),
      { label: 'Sides', itemLabel: (p) => p.fields.label.value || 'Side' },
    ),
    layout: fields.select({ label: 'Layout', options: [{ label: 'Side by side', value: 'side' }, { label: 'Stacked', value: 'stack' }], defaultValue: 'side' }),
    caption: fields.text({ label: 'Caption (optional)' }),
  },
});

const phoneShots = block({
  label: 'Phone screens',
  description: 'One or two still screens in phone frames, side by side.',
  schema: {
    shots: fields.array(
      fields.object({
        src: fields.image({ label: 'Screen (720 x 1560)', directory: 'public/images/case-studies', publicPath: '/images/case-studies/' }),
        alt: fields.text({ label: 'Alt text' }),
        label: fields.text({ label: 'Label above the phone (optional)' }),
        chrome: fields.select({
          label: 'Bottom bar',
          options: [{ label: 'Safari toolbar (mobile web)', value: 'safari' }, { label: 'Home indicator only (app)', value: 'app' }],
          defaultValue: 'safari',
        }),
        nav: fields.select({
          label: 'Punters bottom nav',
          options: [{ label: 'None (full-screen modal)', value: '' }, { label: 'Mobile web', value: 'web' }, { label: 'iOS app', value: 'ios' }],
          defaultValue: '',
        }),
        mark: fields.text({ label: 'Highlight box (optional): x y w h as % of the screen, e.g. "2 75 96 12"' }),
        note: fields.text({ label: 'Note under the phone (optional)' }),
      }),
      { label: 'Screens', itemLabel: (p) => p.fields.label.value || p.fields.alt.value || 'Screen' },
    ),
    caption: fields.text({ label: 'Caption (optional)' }),
  },
});

export default config({
  storage: { kind: 'local' },
  ui: { brand: { name: 'Edwyn Chen portfolio' } },
  collections: {
    caseStudies: collection({
      label: 'Case studies',
      slugField: 'title',
      path: 'src/content/case-studies/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'order'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        dek: fields.text({ label: 'Dek', description: 'One line under the title', validation: { length: { min: 1 } } }),
        discipline: fields.select({
          label: 'Discipline',
          options: [
            { label: 'Product design', value: 'product-design' },
            { label: 'Design system', value: 'design-system' },
            { label: 'Branding (second tab on the home page)', value: 'branding' },
          ],
          defaultValue: 'product-design',
        }),
        draft: fields.checkbox({
          label: 'Unpublished',
          description: 'Tick to take this case study off the live site. It still shows when you run the site locally.',
          defaultValue: false,
        }),
        order: fields.integer({ label: 'Order on home page', defaultValue: 1 }),
        outcome: fields.text({ label: 'Outcome (one line, numbers first)', validation: { length: { min: 1 } } }),
        overview: fields.text({
          label: 'Overview',
          description: 'Shown in the band at the top of the case study. Leave a blank line between paragraphs.',
          multiline: true,
        }),
        role: text('Role'),
        timeline: text('Timeline'),
        team: text('Team'),
        platforms: text('Platforms', 'Leave blank if not relevant'),
        tags: text('Extra tags', 'Shown with the case study\'s tags, comma separated, e.g. Data analytics'),
        context: text('Context', 'Leave blank if not relevant'),
        cover: fields.image({
          label: 'Cover art',
          directory: 'public/images/case-studies',
          publicPath: '/images/case-studies/',
        }),
        coverAlt: text('Cover alt text', 'Describe the image for screen readers. Required when a cover is set.'),
        hoverImage: fields.image({
          label: 'Hover image',
          description: 'Shown on the home page card when the pointer is over it. Only used when there is no before and after pair.',
          directory: 'public/images/case-studies',
          publicPath: '/images/case-studies/',
        }),
        hero: fields.image({
          label: 'Hero image',
          description: 'Full-width image at the top of the case study. Falls back to the cover art when empty.',
          directory: 'public/images/case-studies',
          publicPath: '/images/case-studies/',
        }),
        heroAlt: text('Hero alt text', 'Required when a hero image is set.'),
        showreel: fields.file({
          label: 'Finished work showreel',
          description: 'A screen recording of the finished work: MP4 or WebM (best: small and sharp) or a GIF. It loops silently in place of the gallery below. Keep it under about 8 MB.',
          directory: 'public/images/case-studies',
          publicPath: '/images/case-studies/',
        }),
        showreelAlt: text('Showreel description', 'What the recording shows, for screen readers. Required when a showreel is set.'),
        finals: fields.array(
          fields.object({
            image: fields.image({ label: 'Image', directory: 'public/images/case-studies', publicPath: '/images/case-studies/' }),
            alt: fields.text({ label: 'Alt text', description: 'What the screen shows.' }),
            caption: fields.text({ label: 'Caption (optional)' }),
          }),
          {
            label: 'Finished work (gallery)',
            description: 'The finished screens, shown as a carousel above the story when there is no showreel.',
            itemLabel: (p) => p.fields.caption.value || p.fields.alt.value || 'Image',
          },
        ),
        compare: fields.array(
          fields.object({
            label: fields.text({ label: 'Label', description: 'What these screens are, e.g. Form guide' }),
            before: fields.image({ label: 'Before image', directory: 'public/images/case-studies', publicPath: '/images/case-studies/' }),
            after: fields.image({ label: 'After image (same size as before)', directory: 'public/images/case-studies', publicPath: '/images/case-studies/' }),
            beforeAlt: fields.text({ label: 'Before alt text' }),
            afterAlt: fields.text({ label: 'After alt text' }),
          }),
          {
            label: 'Before and after',
            description: 'Pairs of screens, before and after. One Before / After switch swaps them all. Shown first in the finished work.',
            itemLabel: (p) => p.fields.label.value || 'Screen pair',
          },
        ),
        metrics: fields.array(
          fields.object({
            value: fields.text({ label: 'Value', description: 'Whole numbers, e.g. 52%' }),
            label: fields.text({ label: 'Label' }),
          }),
          { label: 'Stat panels', itemLabel: (p) => `${p.fields.value.value}  ${p.fields.label.value}` },
        ),
        body: fields.markdoc({
          label: 'Body',
          options: {
            image: {
              directory: 'public/images/case-studies',
              publicPath: '/images/case-studies/',
              schema: { alt: fields.text({ label: 'Alt text', validation: { length: { min: 1 } } }) },
            },
          },
          components: { sectionImage, gallery, beforeAfter, jargonDecoder, indexPhone, headerAnatomy, quickForm, phoneShots, bookieRefresh, oddsButtons, animation, annotated, comparePair },
        }),
      },
    }),
    workshop: collection({
      label: 'Workshop',
      slugField: 'title',
      path: 'src/content/workshop/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'date', 'status'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        draft: fields.checkbox({
          label: 'Draft',
          description: 'Drafts show in dev and here, never on the live site. Untick to publish.',
          defaultValue: true,
        }),
        date: fields.date({ label: 'Date', description: 'When you started (or shipped) it. Newest shows first.', validation: { isRequired: true } }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'On the easel (in progress)', value: 'in-progress' },
            { label: 'Fired (shipped)', value: 'shipped' },
            { label: 'Sketch (experiment)', value: 'experiment' },
          ],
          defaultValue: 'in-progress',
        }),
        blurb: fields.text({ label: 'Blurb', description: 'One or two lines for the card', multiline: true, validation: { length: { min: 1 } } }),
        overview: fields.text({ label: 'Overview', description: 'A short paragraph or two for the blue band on the project page. Blank lines start new paragraphs.', multiline: true }),
        role: text('Role', 'e.g. "Design and build". Shows in the At a glance block.'),
        timeline: text('Timeline', 'e.g. "Two weekends", "Aug 2026 to now".'),
        skills: fields.array(fields.text({ label: 'Skill or tool' }), {
          label: 'Skills and tools',
          description: 'e.g. Figma, React, GSAP. These build the skills filter on the Workshop page.',
          itemLabel: (p) => p.value,
        }),
        image: fields.image({ label: 'Image', description: 'The card image, and the image across the top of the project page.', directory: 'public/images/workshop', publicPath: '/images/workshop/' }),
        imageAlt: text('Image alt text', 'Describe the image for screen readers. Required when an image is set.'),
        link: fields.url({ label: 'Link', description: 'Live demo, GitHub, Figma, etc. Optional. Shows as a button on the card and the project page.' }),
        linkLabel: text('Link text', 'e.g. "Try it", "View on GitHub". Defaults to "Visit".'),
        body: fields.markdoc({
          label: 'Write-up (optional)',
          description: 'Leave empty for a card only. Anything here gets its own page.',
          options: {
            image: {
              directory: 'public/images/workshop',
              publicPath: '/images/workshop/',
              schema: { alt: fields.text({ label: 'Alt text', validation: { length: { min: 1 } } }) },
            },
          },
          // the same blocks as the case studies: a full-width image, and a carousel of screens
          components: { sectionImage, gallery },
        }),
      },
    }),
  },
});
