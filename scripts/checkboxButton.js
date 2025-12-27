
export function createCheckboxButton() {
  const button = document.createElement('button')

  button.innerText = 'Assistido'
  button.classList.add('checkbox-button')

  button.addEventListener('click', () => {
    const li = button.closest('li')

    if (!li) return 

    const content = li.querySelector('[data-paragraph-content]')
    if (!content) return
    console.log(content)
    content.classList.toggle('watched-anime')
  })

  return button

}
