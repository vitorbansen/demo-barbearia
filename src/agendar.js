// Todo "Agendar" do site (nav, hero, cardápio, cortes, clube e fecho) leva ao sistema de agendamento da RV Tech.
// O link fica só aqui: troque AGENDA_URL pelo endereço da agenda da barbearia.
export const AGENDA_URL = '';

export function agendar() {
  const botoes = document.querySelectorAll('[data-agendar]');
  if (!AGENDA_URL) console.warn('[agendar] AGENDA_URL vazio em src/agendar.js: os botões "Agendar" ainda não levam a lugar nenhum');
  for (const b of botoes) {
    b.addEventListener('click', () => {
      if (AGENDA_URL) window.open(AGENDA_URL, '_blank', 'noopener');
    });
  }
}
