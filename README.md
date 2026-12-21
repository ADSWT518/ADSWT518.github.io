## Welcome to GitHub Pages

This is my personal website.

## Publications

Edit `assets/pub.bib` or refresh it with `cp ../resume/pub.bib assets/pub.bib`.
The site builds from this copy with Hugo alone. In `content/publications/index.md`, use
`{{< publications "oopsla26" "ebpf2026" >}}` to select and order entries,
or `{{< publications >}}` to show all entries in file order.

Use the existing article and inproceedings entries as examples. Start each
entry on a new line, separate authors with `and`, and use `Surname *, Given`
or `Surname {✉}, Given` for contribution markers. Prefer UTF-8 names:
the template handles the resume's BibTeX subset, not arbitrary LaTeX.

In the front matter of `content/publications/index.md`, use the lowercase citation key
under `publications` to set a short venue and any number of links, in order:

```yaml
publications:
  oopsla26:
    venue: OOPSLA
    links:
      - { label: PDF, url: "/files/oopsla-26-paper.pdf" }
      - { label: Slides, url: "/files/oopsla-26-slides.pdf" }
```

DOI (or URL) and Abstract come from BibTeX. Put local PDFs in `content/files/`.
