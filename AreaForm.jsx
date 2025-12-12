import React, { useState } from 'react'

const API_BASE = 'http://localhost:3000'

export default function AreaForm() {
  const [forma, setForma] = useState('')
  const [inputs, setInputs] = useState({})
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setInputs(prev => ({ ...prev, [name]: value }))
  }

  function resetResultado() {
    setResultado(null)
    setErro(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    resetResultado()

    if (!forma) {
      setErro('Por favor, selecione uma forma.')
      return
    }

    // Validações mínimas no frontend
    if (forma === 'circulo' && (!inputs.raio && inputs.raio !== 0)) {
      setErro('Informe o raio.')
      return
    }
    if (forma === 'retangulo' && ((inputs.largura === undefined || inputs.largura === '') || (inputs.altura === undefined || inputs.altura === ''))) {
      setErro('Informe largura e altura.')
      return
    }
    if (forma === 'triangulo' && ((inputs.base === undefined || inputs.base === '') || (inputs.altura === undefined || inputs.altura === ''))) {
      setErro('Informe base e altura.')
      return
    }

    const body = { forma }
    if (forma === 'circulo') body.raio = inputs.raio
    if (forma === 'retangulo') {
      body.largura = inputs.largura
      body.altura = inputs.altura
    }
    if (forma === 'triangulo') {
      body.base = inputs.base
      body.altura = inputs.altura
    }

    try {
      const resp = await fetch(`${API_BASE}/area`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      const data = await resp.json()

      if (!resp.ok) {
        setErro(data.error || 'Erro ao calcular área')
        return
      }

      setResultado(data)
    } catch (err) {
      setErro('Erro de conexão: ' + err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <div style={{ marginBottom: 12 }}>
        <label htmlFor="forma">Forma:</label>
        <select id="forma" value={forma} onChange={(e) => { setForma(e.target.value); setInputs({}); resetResultado(); }} style={{ marginLeft: 8 }}>
          <option value="">-- selecione --</option>
          <option value="circulo">Círculo (raio)</option>
          <option value="retangulo">Retângulo (largura, altura)</option>
          <option value="triangulo">Triângulo (base, altura)</option>
        </select>
      </div>

      {forma === 'circulo' && (
        <div style={{ marginBottom: 12 }}>
          <label>Raio: </label>
          <input name="raio" value={inputs.raio || ''} onChange={handleChange} type="number" step="any" min="0" />
        </div>
      )}

      {forma === 'retangulo' && (
        <>
          <div style={{ marginBottom: 12 }}>
            <label>Largura: </label>
            <input name="largura" value={inputs.largura || ''} onChange={handleChange} type="number" step="any" min="0" />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>Altura: </label>
            <input name="altura" value={inputs.altura || ''} onChange={handleChange} type="number" step="any" min="0" />
          </div>
        </>
      )}

      {forma === 'triangulo' && (
        <>
          <div style={{ marginBottom: 12 }}>
            <label>Base: </label>
            <input name="base" value={inputs.base || ''} onChange={handleChange} type="number" step="any" min="0" />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>Altura: </label>
            <input name="altura" value={inputs.altura || ''} onChange={handleChange} type="number" step="any" min="0" />
          </div>
        </>
      )}

      <div style={{ marginTop: 12 }}>
        <button type="submit">Calcular Área</button>
      </div>

      {erro && (
        <div style={{ marginTop: 12, color: 'crimson' }}>
          <strong>Erro:</strong> {erro}
        </div>
      )}

      {resultado && (
        <div style={{ marginTop: 12, color: 'green' }}>
          <strong>Resultado:</strong>
          <div>Forma: {resultado.forma}</div>
          <div>Área: {resultado.area}</div>
        </div>
      )}
    </form>
  )
}