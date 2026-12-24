# Resume sources

Edit these, then rebuild:

- `resume.html` → main resume (`../../Whitney_Kotlewski_Resume_VP_Product.pdf`):
  `node build-pdf.js "$PWD/resume.html" ../../Whitney_Kotlewski_Resume_VP_Product.pdf`
- `cover-letter.html` → cover letter (`../Whitney_Kotlewski_Cover_Letter.pdf`):
  `node build-pdf.js "$PWD/cover-letter.html" ../Whitney_Kotlewski_Cover_Letter.pdf`
- `cv.html` → academic CV (`../Whitney_Kotlewski_CV.pdf`):
  `node build-pdf.js "$PWD/cv.html" ../Whitney_Kotlewski_CV.pdf "Whitney Kotlewski, PhD | Curriculum Vitae"` (the last argument adds the footer with page numbers)
- `ats.js` → Workday/ATS Word file (`../Whitney_Kotlewski_Resume_ATS.docx`):
  `node ats.js ../Whitney_Kotlewski_Resume_ATS.docx`, then convert to PDF with LibreOffice.

## References

References lists contain other people's contact details, so they are kept in the private `wkotlewski/purple-rain` repo under `references/`, not here.
