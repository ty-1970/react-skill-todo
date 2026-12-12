import { useState } from "react"

const slills = [
  { id: 1, name:"React", goal:"コンポーネントとpropsに慣れる"},
  { id: 2, name: "Next.js", goal: "ページとルーティングを覚える" },
  { id: 3, name: "フリーランス", goal: "3ヶ月以内に初案件を取る" },
  { id: 4, name: "月収", goal: "100万円" },
]

function ProfileCard({name, goal}) {
  const[done, setDone] =useState(false)
  return (
    <section>
      <h1>{name}</h1>
      <p>目標：{goal}</p>
      <p>{done ? "完了" : "未完了"}</p>
      <button onClick={()=> setDone(!done)}>
        {done ? "未完了に戻す" : "完了にする"}
      </button>
    </section>
  )
}

export default function App() {
  return (
    <main>
      {slills.map((skill) => (
        <ProfileCard key={skill.id} name={skill.name} goal={skill.goal} />
      ))}
    </main>
  )
}

