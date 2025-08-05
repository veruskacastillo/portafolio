fetch('proyectos_veruska_full.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('portfolio');
    data.forEach(proj => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h2>${proj.url}</h2>
        <p><strong>CRM:</strong> ${proj.crm}</p>
        ${proj.nota ? `<p><strong>Nota:</strong> ${proj.nota}</p>` : ''}
        <a href="${proj.url}" target="_blank">Ver proyecto</a>
      `;
      container.appendChild(card);
    });
  });
