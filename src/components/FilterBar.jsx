import { EMPTY_FILTERS, UNASSIGNED } from '../utils/filterTasks.js'
import { PRIORITIES } from '../utils/priorities.js'
import FormField from './FormField.jsx'

export default function FilterBar({ users, filters, onChange }) {
  function handleChange(event) {
    const { name, value } = event.target
    onChange({ ...filters, [name]: value })
  }

  return (
    <div className="filters" role="search">
      <FormField id="filter-search" label="Başlıkta ara">
        <input
          type="search"
          id="filter-search"
          name="search"
          value={filters.search}
          onChange={handleChange}
        />
      </FormField>

      <FormField id="filter-assignee" label="Atanan kişi">
        <select
          id="filter-assignee"
          name="assigneeId"
          value={filters.assigneeId}
          onChange={handleChange}
        >
          <option value="">Herkes</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
          <option value={UNASSIGNED}>Atanmamış</option>
        </select>
      </FormField>

      <FormField id="filter-priority" label="Öncelik">
        <select
          id="filter-priority"
          name="priority"
          value={filters.priority}
          onChange={handleChange}
        >
          <option value="">Hepsi</option>
          {PRIORITIES.map((priority) => (
            <option key={priority.id} value={priority.id}>
              {priority.label}
            </option>
          ))}
        </select>
      </FormField>

      <button
        type="button"
        className="button-secondary"
        onClick={() => onChange(EMPTY_FILTERS)}
      >
        Filtreleri temizle
      </button>
    </div>
  )
}
