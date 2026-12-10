// Syntax highlighting: a saturated light theme that sits well on the THA grey
// code background. Keywords use a darkened THA red; the rest stay clearly apart.
import { defineShikiSetup } from '@slidev/types'

const thaLight = {
  name: 'tha-light',
  type: 'light' as const,
  colors: {
    'editor.background': '#f2f2f2',
    'editor.foreground': '#000000',
  },
  tokenColors: [
    { settings: { foreground: '#000000' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#7a7a7a', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.operator.new', 'keyword.control'], settings: { foreground: '#d4003f' } },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: '#585858' } },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: '#008a2e' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'support.constant'], settings: { foreground: '#0050d8' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function'], settings: { foreground: '#7a1fd1' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class'], settings: { foreground: '#b25800' } },
    { scope: ['variable.parameter'], settings: { foreground: '#b25800' } },
    { scope: ['entity.name.tag', 'entity.name.tag.yaml'], settings: { foreground: '#d4003f' } },
    { scope: ['entity.other.attribute-name', 'support.type.property-name', 'meta.object-literal.key'], settings: { foreground: '#0050d8' } },
    { scope: ['variable.other.property', 'variable.other.object.property'], settings: { foreground: '#000000' } },
    { scope: ['punctuation.definition.template-expression', 'punctuation.section.embedded'], settings: { foreground: '#d4003f' } },
    { scope: ['markup.heading'], settings: { foreground: '#d4003f', fontStyle: 'bold' } },
    { scope: ['markup.bold'], settings: { fontStyle: 'bold' } },
    { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
  ],
}

export default defineShikiSetup(() => ({
  themes: { light: thaLight, dark: thaLight },
}))
