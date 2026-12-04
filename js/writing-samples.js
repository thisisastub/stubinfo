/* Writing samples page. Rows come from js/writing-samples-data.js. Hover and focus are CSS only. */
class Component extends DCLogic {
  renderVals() {
    return {
      samples: (window.WRITING_SAMPLES || []).map((s) => Object.assign({}, s, {
        writer: s.role !== 'Co-writer', cowriter: s.role === 'Co-writer',
        blog: s.format !== 'Case study', caseStudy: s.format === 'Case study',
      })),
    };
  }
}
