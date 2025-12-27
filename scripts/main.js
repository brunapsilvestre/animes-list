import {getSubmitButton} from './submitButton.js'
import {createCheckboxButton} from './checkboxButton.js';
import { deleteButton } from './deleteButton.js';

const submitButton = getSubmitButton();

let list = document.querySelector('[data-list]');

submitButton.addEventListener('click', addAnime)

renderAnimesStorage()

function addAnime(event) {
  event.preventDefault()

  let getInput = document.querySelector('[data-input-list]')
  let inputValue = getInput.value
  if (!inputValue) return

  const animes = JSON.parse(localStorage.getItem('animes')) || []
  const listItem = document.createElement('li')
  const checkboxButton = createCheckboxButton()
  const deleteItem = deleteButton()
  const content = `<p data-paragraph-content>${inputValue}</p>`

  listItem.innerHTML = content
  listItem.classList.add('anime-list-item')
  list.appendChild(listItem)
  listItem.appendChild(checkboxButton)
  listItem.appendChild(deleteItem)
  
  const updatedAnimes = [...animes, inputValue]

  localStorage.setItem('animes', JSON.stringify(updatedAnimes))

  getInput.value = ''

}

function renderAnimesStorage() {
  const animes = JSON.parse(localStorage.getItem('animes')) || []
  list.innerHTML = ''
  
  animes.forEach((anime, index) => {
    const listItem = document.createElement('li')
    listItem.classList.add('anime-list-item')

    const content = `<p data-paragraph-content>${anime}</p>`

    const checkboxButton = createCheckboxButton()
    const deleteItem = deleteButton(index, deleteAnime)

    listItem.innerHTML = content
    listItem.appendChild(checkboxButton)
    listItem.appendChild(deleteItem)

    list.appendChild(listItem)

  })
}

function deleteAnime(index) {
  const animes = JSON.parse(localStorage.getItem('animes')) || []

  animes.splice(index, 1)

  localStorage.setItem('animes', JSON.stringify(animes))

  renderAnimesStorage()

}
