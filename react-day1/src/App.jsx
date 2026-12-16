import { useState, useEffect } from "react"


const initialSkills = [
  { id: 1, name: "React", goal: "コンポーネントとpropsに慣れる" },
  { id: 2, name: "Next.js", goal: "ページとルーティングを覚える" },
  { id: 3, name: "フリーランス", goal: "3ヶ月以内に初案件を取る" },
  { id: 4, name: "Github", goal: "チーム開発に必要なスキルを身につける" },
]



function ProfileCard({ name, goal, done, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftName, setDraftName] = useState(name)
  const [draftGoal, setDraftGoal] = useState(goal)

  function handleSave() {
    if (draftName.trim() === "") return
    onUpdate(draftName, draftGoal)
    setIsEditing(false)
  }

  function handleCancel() {
    setDraftName(name)
    setDraftGoal(goal)
    setIsEditing(false)
  }


  return (
    <section className={done ? "card done" : "card"}>
      {isEditing ? (
        <div>
          <input value={draftName} onChange={(e) => setDraftName(e.target.value)} />
          <input value={draftGoal} onChange={(e) => setDraftGoal(e.target.value)} />
          <button onClick={handleSave}>保存</button>
          <button onClick={handleCancel}>キャンセル</button>

        </div>
      ) : (
        <button onClick={() => setIsEditing(true)}>編集</button>

      )}

      <h2>{name}</h2>
      <p>目標：{goal}</p>
      <p>{done ? "完了" : "未完了"}</p>
      <button onClick={onToggle}>
        {done ? "未完了に戻す" : "完了にする"}
      </button>
      <button onClick={onDelete}>削除</button>
    </section>
  )
}

export default function App() {
  const [skills, setSkills] = useState(() => {
    const saved = localStorage.getItem("skills")
    return saved ? JSON.parse(saved) : initialSkills
  })
  const [text, setText] = useState("")
  const [filter, setFilter] = useState("all")


  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills))
  }, [skills])

  function handleSubmit(event) {
    event.preventDefault()
    if (text.trim() === "") return

    setSkills([
      ...skills,
      { id: Date.now(), name: text, goal: "これから決める", done: false },
    ])
    setText("")
  }

  function handleToggle(id) {
    setSkills(
      skills.map((skill) =>
        skill.id === id ? { ...skill, done: !skill.done } : skill
      )
    )
  }

  function handleDelete(id) {
    setSkills(skills.filter((skill) => skill.id !== id))
  }


  function handleUpdate(id, name, goal) {
    setSkills(
      skills.map((skill) =>
        skill.id === id ? { ...skill, name, goal }
          : skill)
    )
  }


  const filteredSkills = skills.filter((skill) => {
    if (filter === "done") return skill.done
    if (filter === "todo") return !skill.done
    return true
  })



  return (
    <main>
    <h1>スキル管理</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="新しいスキル名"
        />
        <button type="submit">追加</button>
      </form>

      <div>
        <button onClick={() => setFilter("all")}>すべて</button>
        <button onClick={() => setFilter("todo")}>未完了</button>
        <button onClick={() => setFilter("done")}>完了</button>
      </div>
      <p>
        {skills.filter((skill) => skill.done).length} / {skills.length}完了
      </p>

      {filteredSkills.map((skill) => (
        <ProfileCard
          key={skill.id}
          name={skill.name}
          goal={skill.goal}
          done={skill.done}
          onToggle={() => handleToggle(skill.id)}
          onDelete={() => handleDelete(skill.id)}
          onUpdate={(name, goal) => handleUpdate(skill.id, name, goal)}
        />
      ))}
    </main>
  )
}

