import React from "react";
import TodoItem from "./TodoItem";
/*
    ── 할일 목록 ──                 │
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
│  [취소] [수정] [삭제]    
*/

/*
2. 할일 목록 / 완료 목록 분리 표시 (Read)
할일 목록: completed가 false인 항목만 표시
완료 목록: completed가 true인 항목만 표시
각 섹션에 제목(h2)이 있어야 합니다 v
각 할일에는 제목과 생성 시간이 보여야 합니다
*/
const TodoList = ({ todos, setTodos }) => {
  return (
    <div>
      <div>
        <h2>할 일 목록</h2>
        <ul>
          {todos
            .filter((todo) => {
              return todo.completed === false;
            })
            .map((todo) => {
              return <TodoItem todo={todo} setTodos={setTodos} />;
            })}
        </ul>
      </div>
      <div>
        <h2>완료 목록</h2>
        <ul>
          {todos
            .filter((todo) => {
              return todo.completed === true;
            })
            .map((todo) => {
              return <TodoItem todo={todo} setTodos={setTodos} />;
            })}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;
