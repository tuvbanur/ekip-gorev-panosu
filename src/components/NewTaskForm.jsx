import { useRef, useState } from 'react'
import { EMPTY_FORM, validateNewTask } from '../utils/newTask.js'
import { PRIORITIES } from '../utils/priorities.js'
import FormField from './FormField.jsx'

export default function NewTaskForm({ users, onCreate }) {
  const dialogRef = useRef(null)
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  function openForm() {
    setValues(EMPTY_FORM)
    setErrors({})
    dialogRef.current.showModal()
  }

  function closeForm() {
    dialogRef.current.close()
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const fields = event.target.elements
    const newErrors = validateNewTask(values)

    // Yarım yazılan tarihi tarayıcı boş metin olarak verir; ayrıca kontrol ediyoruz.
    if (fields.dueDate.validity.badInput) {
      newErrors.dueDate = 'Tarihi eksiksiz yaz veya boş bırak.'
    }

    setErrors(newErrors)
    const firstInvalidField = Object.keys(newErrors)[0]
    if (firstInvalidField) {
      fields[firstInvalidField].focus()
      return
    }

    onCreate(values)
    closeForm()
  }

  // Her alanın ortak özellikleri: değeri, değişimi ve hatasıyla bağlantısı.
  function getFieldProps(name) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    }
  }

  return (
    <>
      <button type="button" onClick={openForm}>
        Yeni görev
      </button>

      <dialog ref={dialogRef} aria-labelledby="new-task-title">
        {/* noValidate: tarayıcının uyarıları yerine kendi mesajlarımız görünür. */}
        <form onSubmit={handleSubmit} noValidate>
          <h2 id="new-task-title">Yeni görev</h2>

          <FormField id="title" label="Başlık" error={errors.title}>
            <input type="text" required {...getFieldProps('title')} />
          </FormField>

          <FormField id="assigneeId" label="Atanan kişi" error={errors.assigneeId}>
            <select required {...getFieldProps('assigneeId')}>
              <option value="">Kişi seç</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="priority" label="Öncelik">
            <select required {...getFieldProps('priority')}>
              {PRIORITIES.map((priority) => (
                <option key={priority.id} value={priority.id}>
                  {priority.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="dueDate"
            label="Son tarih (isteğe bağlı)"
            error={errors.dueDate}
          >
            <input type="date" {...getFieldProps('dueDate')} />
          </FormField>

          <div className="form-actions">
            <button type="button" className="button-secondary" onClick={closeForm}>
              Vazgeç
            </button>
            <button type="submit">Görevi ekle</button>
          </div>
        </form>
      </dialog>
    </>
  )
}
