import './styles.css';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.createElement('div');
  container.className = 'collapse-container';

  const btn = document.createElement('button');
  btn.className = 'collapse-btn';
  btn.textContent = 'Collapse';

  const content = document.createElement('div');
  content.className = 'collapse-content collapsed'; 
  content.innerHTML = `
    Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 
    Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident.
  `;

  container.append(btn, content);
  document.body.appendChild(container);

  btn.addEventListener('click', () => {
    content.classList.toggle('collapsed');
  });
});