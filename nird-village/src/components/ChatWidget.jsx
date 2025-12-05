import { useEffect, useMemo, useRef, useState } from "react"
import { Bot } from "lucide-react"

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Salut 👋 Je suis le chatbot NIRD. Pose‑moi toutes tes questions concernant NIRD." },
  ])

  const DEFAULT_API_KEY = ""
  const [apiKeyState, setApiKeyState] = useState(
    (import.meta.env.VITE_CHAT_API_KEY || localStorage.getItem("chat_api_key") || DEFAULT_API_KEY)
  )
  const [logoUrlState, setLogoUrlState] = useState(
    (import.meta.env.VITE_CHAT_LOGO_URL || localStorage.getItem("chat_logo_url") || "")
  )
  const [settingsOpen, setSettingsOpen] = useState(false)
  const baseUrl = import.meta.env.DEV ? "/api/chat" : "https://rafiqai.memoactai.com/api/chat"
  const [lastAuthMode, setLastAuthMode] = useState("")

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading])
  const bottomRef = useRef(null)
  const chatSessionIdRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, open])

  useEffect(() => {
    function onOpen() { setOpen(true) }
    window.addEventListener('open-chat', onOpen)
    return () => {
      window.removeEventListener('open-chat', onOpen)
    }
  }, [])

  useEffect(() => {
    try {
      if (apiKeyState) localStorage.setItem("chat_api_key", apiKeyState)
    } catch {}
  }, [apiKeyState])

  useEffect(() => {
    try {
      if (logoUrlState) localStorage.setItem("chat_logo_url", logoUrlState)
    } catch {}
  }, [logoUrlState])

  async function ensureSession() {
    if (chatSessionIdRef.current) return chatSessionIdRef.current
    const sessionBody = JSON.stringify({ persona_id: 14, description: "mouna", project_id: null })
    let res = await fetch(`${baseUrl}/create-chat-session`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(apiKeyState ? { Authorization: `Bearer ${apiKeyState}` } : {}),
      },
      body: sessionBody,
    })
    if (res.status === 401 || res.status === 403) {
      // Fallback to x-api-key only
      res = await fetch(`${baseUrl}/create-chat-session`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          ...(apiKeyState ? { "x-api-key": apiKeyState } : {}),
        },
        body: sessionBody,
      })
      if (res.ok) setLastAuthMode("x-api-key")
    } else if (res.ok) {
      setLastAuthMode(apiKeyState ? "bearer" : "")
    }

    if (!res.ok) {
      const text = await res.text().catch(() => "")
      throw new Error(`Session HTTP ${res.status} ${res.statusText} ${text}`)
    }
    const data = await res.json().catch(() => ({}))
    const sid = data?.chat_session_id || data?.id || data?.session_id
    if (!sid) throw new Error("Impossible de créer une session de chat")
    chatSessionIdRef.current = sid
    return sid
  }

  function parseApiResponseText(txt) {
    if (!txt) return ""
    let acc = ""
    const lines = txt.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
    for (const line of lines) {
      try {
        const obj = JSON.parse(line)
        // Common streaming shapes
        if (obj?.obj?.type === "message_delta" && typeof obj?.obj?.content === "string") {
          acc += obj.obj.content
        } else if (obj?.type === "message_delta" && typeof obj?.content === "string") {
          acc += obj.content
        } else if (obj?.message) {
          acc = obj.message
        } else if (obj?.content && typeof obj.content === "string") {
          acc = obj.content
        }
      } catch {
        // ignore non-JSON lines
      }
    }
    if (acc && acc.trim().length) return acc
    // fallback: if it's a single JSON
    try {
      const data = JSON.parse(txt)
      const parsed = extractAssistantText(data)
      if (parsed && parsed.trim().length) return parsed
    } catch {}
    return txt
  }

  function extractAssistantText(data) {
    if (!data) return ""
    if (typeof data === "string") return data
    if (data.message && typeof data.message === "string") return data.message
    if (data.content && typeof data.content === "string") return data.content
    if (data.reply && typeof data.reply === "string") return data.reply
    if (data.answer && typeof data.answer === "string") return data.answer
    if (Array.isArray(data.choices) && data.choices[0]?.message?.content) return data.choices[0].message.content
    if (data.data?.answer) return data.data.answer
    if (data.data?.message) return data.data.message
    return ""
  }

  function LinkifiedText({ text }) {
    const parts = String(text).split(/(https?:\/\/[\w.-]+(?:\/[\w\-._~:/?#[\]@!$&'()*+,;=.]+)?)/g)
    return (
      <span>
        {parts.map((part, i) =>
          /^(https?:\/\/)/.test(part) ? (
            <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="underline text-blue-600 dark:text-blue-400 break-words">
              {part}
            </a>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </span>
    )
  }

  async function sendMessage(e) {
    e?.preventDefault()
    if (!canSend) return

    const text = input.trim()
    setInput("")
    setMessages((m) => [...m, { role: "user", content: text }])
    setLoading(true)

    try {
      const sid = await ensureSession()
      const payload = {
        alternate_assistant_id: 14,
        chat_session_id: sid,
        parent_message_id: null,
        message: text,
        prompt_id: null,
        search_doc_ids: null,
        current_message_files: [],
        regenerate: false,
        retrieval_options: {
          run_search: "auto",
          real_time: true,
          filters: {
            source_type: ["web", "jira", "file", "notion", "gmail", "google_drive", "hubspot"],
            document_set: null,
            time_cutoff: null,
            tags: [],
          },
        },
        prompt_override: null,
        llm_override: {
          model_provider: "gpt-4o",
          model_version: "gpt-4o",
        },
        use_agentic_search: false,
        forced_tool_ids: [1],
        user_message_id: Date.now(),
        reserved_assistant_message_id: Date.now() + 1,
      }

      const sendBody = JSON.stringify(payload)
      let res = await fetch(`${baseUrl}/send-message`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          ...(apiKeyState ? { Authorization: `Bearer ${apiKeyState}` } : {}),
        },
        body: sendBody,
      })

      if (res.status === 401 || res.status === 403) {
        // Fallback to x-api-key only
        res = await fetch(`${baseUrl}/send-message`, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...(apiKeyState ? { "x-api-key": apiKeyState } : {}),
          },
          body: sendBody,
        })
        if (res.ok) setLastAuthMode("x-api-key")
      } else if (res.ok) {
        setLastAuthMode(apiKeyState ? "bearer" : "")
      }

      if (!res.ok) {
        const text = await res.text().catch(() => "")
        throw new Error(`HTTP ${res.status} ${res.statusText} ${text}`)
      }

      const raw = await res.text().catch(() => "")
      const content = parseApiResponseText(raw)
      setMessages((m) => [...m, { role: "assistant", content }])
    } catch (err) {
      // Retry once if 401/403: recreate session then resend with auth fallback
      if ((err?.message || "").match(/\b(401|403)\b/)) {
        try {
          chatSessionIdRef.current = null
          const sid2 = await ensureSession()
          const retryBody = JSON.stringify({
              alternate_assistant_id: 14,
              chat_session_id: sid2,
              parent_message_id: null,
              message: text,
              prompt_id: null,
              search_doc_ids: null,
              current_message_files: [],
              regenerate: false,
              retrieval_options: { run_search: "auto", real_time: true, filters: { source_type: ["web", "jira", "file", "notion", "gmail", "google_drive", "hubspot"], document_set: null, time_cutoff: null, tags: [] } },
              prompt_override: null,
              llm_override: { model_provider: "gpt-4o", model_version: "gpt-4o" },
              use_agentic_search: false,
              forced_tool_ids: [1],
              user_message_id: Date.now(),
              reserved_assistant_message_id: Date.now() + 2,
            })
          let retryRes = await fetch(`${baseUrl}/send-message`, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              ...(apiKeyState ? { Authorization: `Bearer ${apiKeyState}` } : {}),
            },
            body: retryBody,
          })
          if (retryRes.status === 401 || retryRes.status === 403) {
            retryRes = await fetch(`${baseUrl}/send-message`, {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                ...(apiKeyState ? { "x-api-key": apiKeyState } : {}),
              },
              body: retryBody,
            })
          }
          if (!retryRes.ok) {
            const text2 = await retryRes.text().catch(() => "")
            throw new Error(`HTTP ${retryRes.status} ${retryRes.statusText} ${text2}`)
          }
          const raw2 = await retryRes.text().catch(() => "")
          const content2 = parseApiResponseText(raw2)
          setMessages((m) => [...m, { role: "assistant", content: content2 }])
          return
        } catch (e2) {
          // Fallthrough to error bubble below
          err = e2
        }
      }
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: `Je n'ai pas pu contacter le service de chat. ${err?.message ?? "Erreur inconnue"}`,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-[9999]">
      <div
        className={`relative rounded-2xl border border-border/60 bg-card shadow-xl shadow-black/5 overflow-hidden transition-all duration-300 ${
          open ? "w-[92vw] max-w-md min-w-[18rem] h-[65vh] min-h-[20rem]" : "w-24 h-24"
        }`}
      >
        {open ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/60 bg-gradient-to-r from-primary/10 to-accent/10">
              <div className="flex items-center gap-2 min-w-0">
                {logoUrlState ? (
                  <img src={logoUrlState} alt="Logo" className="w-6 h-6 rounded-md object-cover" />
                ) : (
                  <div className="w-6 h-6 rounded-md bg-primary text-primary-foreground grid place-items-center text-[10px] font-bold">N</div>
                )}
                <div className="text-sm font-semibold truncate">Assistant NIRD</div>
              </div>
              <div className="flex items-center gap-2">
                {loading && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <span className="h-3 w-3 rounded-full border-2 border-primary border-r-transparent animate-spin" />
                    Envoi…
                  </span>
                )}
                {/* Hide sensitive debug chips in production */}
                <span className={`h-2 w-2 rounded-full ${apiKeyState ? "bg-green-500" : "bg-amber-500"}`} title={apiKeyState ? "Clé API définie" : "Aucune clé API"} />
                <button
                  onClick={() => setOpen(false)}
                  className="px-2 py-1 text-xs rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                >
                  Fermer
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background">
              {messages.map((m, i) => (
                <div key={i} className={`max-w-[85%] ${m.role === "user" ? "ml-auto" : "mr-auto"}`}>
                  <div
                    className={`rounded-2xl px-4 py-2 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                      m.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border/60 text-foreground"
                    }`}
                  >
                    {(() => {
                      const t = String(m.content ?? "")
                      if ((t.startsWith("{") && t.endsWith("}")) || (t.startsWith("[") && t.endsWith("]"))) {
                        return (
                          <pre className="text-xs overflow-x-auto whitespace-pre-wrap">
                            {t}
                          </pre>
                        )
                      }
                      return <LinkifiedText text={t} />
                    })()}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <form onSubmit={sendMessage} className="p-3 border-t border-border/60 bg-card">
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={apiKeyState ? "Écrire un message..." : "Saisissez votre message"}
                  className="flex-1 rounded-xl border border-border/60 bg-background px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={!canSend}
                  className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                    canSend
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "bg-muted text-foreground/50 cursor-not-allowed"
                  }`}
                >
                  {loading ? "Envoi…" : "Envoyer"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="w-full h-full grid place-items-center">
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-background border border-border/60 text-[11px] text-foreground shadow-sm animate-bounce select-none">
              Hi!
            </div>
            <button
              onClick={() => setOpen(true)}
              className="w-full h-full rounded-full bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all shadow-2xl grid place-items-center animate-float"
              aria-label="Ouvrir le chat"
              title="Dis‑moi bonjour !"
            >
              <Bot className="w-12 h-12 drop-shadow-[0_8px_12px_rgba(0,0,0,0.25)]" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
