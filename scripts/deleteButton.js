
export function deleteButton(index, onDelete) {
  const removeItem = document.createElement('button')
  removeItem.classList.add('delete-button')
  removeItem.innerText = 'Deletar'

  removeItem.addEventListener('click', () => {
    // const li = removeItem.closest('li')
    // if (!li) return
    // li.remove()
    onDelete(index)
  })

  return removeItem
}
