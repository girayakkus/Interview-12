import React, { useState } from 'react'

const INITIAL_LIST = [
  { name: 'Domates', value: 55.0 },
  { name: 'Marul', value: 25.5 },
  { name: 'Ekmek', value: 10.99 },
]

function App() {
  return <ItemValueList />
}

const ItemValueList = () => {
  const [list, setList] = useState(INITIAL_LIST)
  const [name, setName] = useState('')
  const [value, setValue] = useState('')

  const isValidValue = (val) => {
    return /^\d+(\.\d{0,2})?$/.test(val)
  }

  const canAdd = name.trim() !== '' && isValidValue(value) && Number(value) >= 0

  const handleAdd = () => {
    if (!canAdd) return
    setList((prev) => [...prev, { name: name.trim(), value: Number(value) }])
    setName('')
    setValue('')
  }

  const handleRemove = (index) => {
    setList((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div
      style={{
        maxWidth: 400,
        margin: '0 auto',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h2>Ürün Listesi</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Ürün adı"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: 8, width: '60%', marginRight: 8 }}
        />
        <input
          type="text"
          placeholder="Fiyat"
          value={value}
          onChange={(e) => {
            if (e.target.value === '' || isValidValue(e.target.value)) {
              setValue(e.target.value)
            }
          }}
          style={{ padding: 8, width: '30%', marginRight: 8 }}
        />
        <button
          onClick={handleAdd}
          disabled={!canAdd}
          style={{
            padding: '8px 12px',
            cursor: canAdd ? 'pointer' : 'not-allowed',
            backgroundColor: canAdd ? '#007bff' : '#aaa',
            color: 'white',
            border: 'none',
            borderRadius: 4,
          }}
        >
          Ekle
        </button>
      </div>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {list.map((item, index) => (
          <li
            key={index}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '6px 0',
              borderBottom: '1px solid #ddd',
              alignItems: 'center',
            }}
          >
            <span>{item.name}</span>
            <span>
              ${item.value.toFixed(2)}{' '}
              <button
                onClick={() => handleRemove(index)}
                style={{
                  marginLeft: 12,
                  cursor: 'pointer',
                  backgroundColor: 'red',
                  border: 'none',
                  color: 'white',
                  borderRadius: 4,
                  padding: '2px 6px',
                  fontSize: 12,
                }}
                aria-label={`Remove ${item.name}`}
              >
                Sil
              </button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
