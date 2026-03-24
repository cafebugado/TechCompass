import { useState, useEffect } from 'react'

const ResultsScreen = ({ resultKey, resultsData, githubUser, onRestart }) => {
  const [isCalculating, setIsCalculating] = useState(true)
  const [studyPlanVisible, setStudyPlanVisible] = useState(false)
  const [dayInLifeVisible, setDayInLifeVisible] = useState(false)
  const [studyPlanContent, setStudyPlanContent] = useState('')
  const [dayInLifeContent, setDayInLifeContent] = useState('')
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false)
  const [isGeneratingDay, setIsGeneratingDay] = useState(false)

  useEffect(() => {
    if (resultKey) {
      setIsCalculating(false)
    }
  }, [resultKey])

  const callGeminiAPI = async (prompt, retries = 3, delay = 1000) => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`

    const payload = {
      contents: [{ parts: [{ text: prompt }] }]
    }

    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)

        const result = await response.json()
        const candidate = result.candidates?.[0]

        if (candidate && candidate.content?.parts?.[0]?.text) {
          return candidate.content.parts[0].text
        } else {
          throw new Error("Invalid API response or missing text.")
        }
      } catch (error) {
        console.error(`API Call Error (Attempt ${i + 1}/${retries}):`, error)
        if (i === retries - 1) {
          return "<p>Desculpe, não foi possível obter uma resposta da IA no momento. Tente novamente mais tarde.</p>"
        }
        await new Promise(res => setTimeout(res, delay * Math.pow(2, i)))
      }
    }
  }

  const generateStudyPlan = async () => {
    setDayInLifeVisible(false)
    setStudyPlanVisible(true)
    setIsGeneratingPlan(true)
    setStudyPlanContent('')

    const careerTitle = resultsData[resultKey].title
    const prompt = `Aja como um mentor de carreira sênior em tecnologia. Um estudante brasileiro chamado(a) ${githubUser.name} acabou de descobrir que tem interesse em '${careerTitle}'. Crie um plano de estudos conciso e amigável para iniciantes em 3 passos para que ele(a) possa começar nesta área. Para cada passo, sugira 1-2 tecnologias ou conceitos específicos para aprender e um mini-projeto concreto para construir. Formate a saída como HTML com cabeçalhos <h4> para os passos e listas <ul>/<li> para os detalhes. Não inclua a tag <html> ou <body>.`

    const responseText = await callGeminiAPI(prompt)
    setStudyPlanContent(responseText)
    setIsGeneratingPlan(false)
  }

  const generateDayInTheLife = async () => {
    setStudyPlanVisible(false)
    setDayInLifeVisible(true)
    setIsGeneratingDay(true)
    setDayInLifeContent('')

    const careerTitle = resultsData[resultKey].title
    const prompt = `Aja como um escritor criativo. Escreva uma narrativa curta e envolvente em primeira pessoa (cerca de 150 palavras) descrevendo um dia típico na vida de um(a) '${careerTitle}' trabalhando em uma startup de tecnologia em São Paulo, Brasil. O personagem principal se chama ${githubUser.name}. Mencione um desafio específico que ele(a) enfrentou e como o resolveu. O tom deve ser inspirador e realista. Formate a resposta como parágrafos HTML simples (<p>). Não inclua a tag <html> ou <body>.`

    const responseText = await callGeminiAPI(prompt)
    setDayInLifeContent(responseText)
    setIsGeneratingDay(false)
  }

  if (!resultKey || isCalculating) {
    return (
      <div className="results-screen">
        <div className="results-loading">
          <div className="results-loader"></div>
          <p className="results-loading-text">Analisando suas respostas...</p>
        </div>
      </div>
    )
  }

  const result = resultsData[resultKey]

  return (
    <div className="results-screen">
      <div className="result-content">
        <p className="result-subtitle">
          <span className="result-username">
            {githubUser.name !== 'Visitante' ? `${githubUser.name}, ` : ''}
          </span>
          Seu perfil ideal é:
        </p>
        
        <h2 className="result-title">{result.title}</h2>
        <p className="result-description">{result.description}</p>
        
        <h3 className="result-activities-title">
          O que faz um profissional dessa área?
        </h3>
        
        <div className="result-activities">
          <ul>
            {result.activities.map((activity, index) => (
              <li key={index}>{activity}</li>
            ))}
          </ul>
        </div>

        <div className="gemini-section">
          <h3 className="gemini-title">Explore mais com IA</h3>
          <p className="gemini-subtitle">
            Use a IA do Gemini para aprofundar seu conhecimento sobre esta carreira.
          </p>
          
          <div className="gemini-buttons">
            <button
              onClick={generateStudyPlan}
              disabled={isGeneratingPlan || isGeneratingDay}
              className="gemini-btn plan-btn"
            >
              ✨ Gerar Plano de Estudos
            </button>
            <button
              onClick={generateDayInTheLife}
              disabled={isGeneratingPlan || isGeneratingDay}
              className="gemini-btn day-btn"
            >
              ✨ Simular um Dia de Trabalho
            </button>
          </div>

          {studyPlanVisible && (
            <div className="content-container">
              {isGeneratingPlan ? (
                <div className="content-loading">
                  <p>Gerando seu plano de estudos com Gemini...</p>
                </div>
              ) : (
                <div 
                  className="content-text"
                  dangerouslySetInnerHTML={{ __html: studyPlanContent }}
                />
              )}
            </div>
          )}

          {dayInLifeVisible && (
            <div className="content-container">
              {isGeneratingDay ? (
                <div className="content-loading">
                  <p>Imaginando um dia na sua futura carreira com Gemini...</p>
                </div>
              ) : (
                <div 
                  className="content-text"
                  dangerouslySetInnerHTML={{ __html: dayInLifeContent }}
                />
              )}
            </div>
          )}
        </div>

        <button onClick={onRestart} className="restart-btn">
          Refazer o Teste
        </button>
      </div>
    </div>
  )
}

export default ResultsScreen