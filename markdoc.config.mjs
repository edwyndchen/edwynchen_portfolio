import { defineMarkdocConfig, component } from '@astrojs/markdoc/config';

// Keystatic's content components, rendered by Astro components
export default defineMarkdocConfig({
  tags: {
    gallery: {
      render: component('./src/components/Gallery.astro'),
      selfClosing: true,
      attributes: {
        label: { type: String },
        items: { type: Array },
      },
    },
    sectionImage: {
      render: component('./src/components/SectionImage.astro'),
      selfClosing: true,
      attributes: {
        image: { type: String },
        alt: { type: String },
        caption: { type: String },
      },
    },
    beforeAfter: {
      render: component('./src/components/BeforeAfter.astro'),
      selfClosing: true,
      attributes: { items: { type: Array }, caption: { type: String } },
    },
    jargonDecoder: {
      render: component('./src/components/JargonDecoder.astro'),
      selfClosing: true,
      attributes: { caption: { type: String } },
    },
    indexPhone: {
      render: component('./src/components/IndexPhone.astro'),
      selfClosing: true,
      attributes: { caption: { type: String } },
    },
    quickForm: {
      render: component('./src/components/QuickFormHover.astro'),
      selfClosing: true,
      attributes: { caption: { type: String } },
    },
    animation: {
      render: component('./src/components/Animation.astro'),
      selfClosing: true,
      attributes: { src: { type: String, required: true }, alt: { type: String }, caption: { type: String }, poster: { type: String }, framed: { type: Boolean } },
    },
    phoneShots: {
      render: component('./src/components/PhoneShots.astro'),
      selfClosing: true,
      attributes: { shots: { type: Array }, caption: { type: String } },
    },
    oddsButtons: {
      render: component('./src/components/OddsButtons.astro'),
      selfClosing: true,
      attributes: { caption: { type: String } },
    },
    bookieRefresh: {
      render: component('./src/components/BookieRefresh.astro'),
      selfClosing: true,
      attributes: { caption: { type: String } },
    },
    headerAnatomy: {
      render: component('./src/components/HeaderAnatomy.astro'),
      selfClosing: true,
      attributes: { caption: { type: String } },
    },
    annotated: {
      render: component('./src/components/Annotated.astro'),
      selfClosing: true,
      attributes: { image: { type: String }, width: { type: Number }, height: { type: Number }, alt: { type: String }, markers: { type: Array }, caption: { type: String } },
    },
    comparePair: {
      render: component('./src/components/ComparePair.astro'),
      selfClosing: true,
      attributes: { sides: { type: Array }, layout: { type: String }, caption: { type: String } },
    },
  },
});
