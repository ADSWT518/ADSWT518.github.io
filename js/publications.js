document.querySelectorAll(".pub-copy").forEach((button) => {
  const citation = button.closest(".pub").querySelector(".pub-bibtex");
  let timer;
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(citation.value);
      citation.hidden = true;
      button.textContent = "Copied!";
    } catch {
      citation.hidden = false;
      citation.focus();
      citation.select();
      button.textContent = "Copy manually";
    }
    timer = setTimeout(() => { button.textContent = "Copy BibTeX"; }, 2000);
  });
});
