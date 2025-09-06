async function fetchPaper() {
  const doi = document.getElementById("doiInput").value;
  if (!doi) return alert("Enter a DOI!");

  const res = await fetch(`http://localhost:5000/api/paper/${doi}`);
  const data = await res.json();

  if (data.error) {
    document.getElementById("paperInfo").innerHTML = `<p style="color:red;">${data.error}</p>`;
    return;
  }

  document.getElementById("paperInfo").innerHTML = `
    <h2>${data.title}</h2>
    <p><b>Year:</b> ${data.year}</p>
    <p><b>Citations:</b> ${data.citationCount}</p>
  `;

  // References
  const refsList = document.getElementById("references");
  refsList.innerHTML = "";
  if (data.references && data.references.length) {
    data.references.forEach(ref => {
      const li = document.createElement("li");
      li.textContent = ref.title || "Untitled reference";
      refsList.appendChild(li);
    });
  } else {
    refsList.innerHTML = "<li>No references available</li>";
  }

  // Citations
  const citList = document.getElementById("citations");
  citList.innerHTML = "";
  if (data.citations && data.citations.length) {
    data.citations.forEach(cit => {
      const li = document.createElement("li");
      li.textContent = cit.title || "Untitled citation";
      citList.appendChild(li);
    });
  } else {
    citList.innerHTML = "<li>No citations available</li>";
  }
}
