export default function TodoItem({ tarea, toggleCompleted }) {
    return (
        <div className="flex justify-between gap-5 p-3 bg-white shadow-sm rounded">
            <span className={tarea.completed ? 'line-through text-gray-400' : 'text-black'}>{tarea.text}</span>
            <input className="form-checkbox h-5 w-5 text-blue-600" type="checkbox" checked={tarea.completed} onChange={() => toggleCompleted(tarea.id)} />
        </div>
    )
}