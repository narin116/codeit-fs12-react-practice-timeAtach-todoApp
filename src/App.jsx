import { useState } from "react";
import "./App.css";
import SortButtons from "./components/SortButtons";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { getTodosApi } from "./Api";
//상태(todos, sortOrder)는 App.jsx에서 관리합니다
//자식 컴포넌트에 함수를 props로 전달하여 상태를 변경합니다
function App() {
  // const getTodos = getTodosApi();
  const [todos, setTodos] = useState([
    // getTodos,
    {
      //TODO: GET으로 가져오기
      id: 1,
      title: "할일",
      completed: false,
      createdAt: "2026-03-18T12:00:00.000Z",
    },
  ]);
  return (
    <>
      <h1>Todo List</h1>
      <TodoForm setTodos={setTodos} />
      <SortButtons />
      <TodoList todos={todos} setTodos={setTodos} />
    </>
  );
}

export default App;

/*
┌─────────────────────────────────┐
│          Todo List              │
│                                 │
│  [할일 입력...        ] [추가]    │
│                                 │
│  [최신순]  [오래된순]             │
│                                 │
│  ── 할일 목록 ──                 │
│                                 │
│  리액트 공부하기                  │
│  2026. 3. 18. 오후 1:00          │
│                                 │
│  (수정 모드일 때)                 │
│  [리액트 공부하기    ]            │
│  [저장] [삭제]                   │
│                                 │
│  ── 완료 목록 ──                 │
│                                 │
│  장보기                          │
│  2026. 3. 18. 오후 12:30         │
│  [취소] [수정] [삭제]             │
└─────────────────────────────────┘
*/
